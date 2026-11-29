/**
 * Pure TypeScript ISO/IEC 18004 QR Code Generator (Byte Mode, Error Correction Level M)
 *
 * Eliminates reliance on external third-party QR image servers (`api.qrserver.com`)
 * so UPI payment QR codes render deterministically offline/on-page with zero data leaks.
 */

const ALPHANUMERIC_EXP = new Uint8Array(256);
const ALPHANUMERIC_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    ALPHANUMERIC_EXP[i] = x;
    ALPHANUMERIC_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return ALPHANUMERIC_EXP[(ALPHANUMERIC_LOG[a] + ALPHANUMERIC_LOG[b]) % 255];
}

function polyMul(p: number[], q: number[]): number[] {
  const res = new Array<number>(p.length + q.length - 1).fill(0);
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) {
      res[i + j] ^= gfMul(p[i], q[j]);
    }
  }
  return res;
}

function getGeneratorPoly(ecCount: number): number[] {
  let g = [1];
  for (let i = 0; i < ecCount; i++) {
    g = polyMul(g, [1, ALPHANUMERIC_EXP[i]]);
  }
  return g;
}

function computeEcc(data: number[], ecCount: number): number[] {
  const gen = getGeneratorPoly(ecCount);
  const work = [...data, ...new Array<number>(ecCount).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const coef = work[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        work[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return work.slice(data.length);
}

interface VersionSpec {
  version: number;
  size: number;
  totalDataCodewords: number;
  ecPerBlock: number;
  blocksGroup1: [number, number]; // [count, dataCodewordsPerBlock]
  blocksGroup2?: [number, number];
  alignments: number[];
}

// Level M capacity specs (Versions 1..8 support up to 152 data bytes cleanly)
const VERSION_SPECS_M: VersionSpec[] = [
  { version: 1, size: 21, totalDataCodewords: 16, ecPerBlock: 10, blocksGroup1: [1, 16], alignments: [] },
  { version: 2, size: 25, totalDataCodewords: 28, ecPerBlock: 16, blocksGroup1: [1, 28], alignments: [6, 18] },
  { version: 3, size: 29, totalDataCodewords: 44, ecPerBlock: 26, blocksGroup1: [1, 44], alignments: [6, 22] },
  { version: 4, size: 33, totalDataCodewords: 64, ecPerBlock: 18, blocksGroup1: [2, 32], alignments: [6, 26] },
  { version: 5, size: 37, totalDataCodewords: 86, ecPerBlock: 24, blocksGroup1: [2, 43], alignments: [6, 30] },
  { version: 6, size: 41, totalDataCodewords: 108, ecPerBlock: 16, blocksGroup1: [4, 27], alignments: [6, 34] },
  { version: 7, size: 45, totalDataCodewords: 124, ecPerBlock: 18, blocksGroup1: [4, 31], alignments: [6, 22, 38] },
  { version: 8, size: 49, totalDataCodewords: 154, ecPerBlock: 22, blocksGroup1: [2, 38], blocksGroup2: [2, 39], alignments: [6, 24, 42] },
];

// Exact ISO/IEC 18004 Table C.1 masked format strings for ECC Level M (00) and mask 0..7:
const EXACT_FORMAT_M = [
  0x5412, // mask 0
  0x5125, // mask 1
  0x5e7c, // mask 2
  0x5b4b, // mask 3
  0x45f9, // mask 4
  0x40ce, // mask 5
  0x4f97, // mask 6
  0x4aa0, // mask 7
];

function encodeCodewords(bytes: Uint8Array, spec: VersionSpec): number[] {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  // Mode indicator 0100 (Byte mode) + 8-bit character count (versions 1..9)
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) {
    pushBits(b, 8);
  }

  const maxBits = spec.totalDataCodewords * 8;
  const terminatorLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < terminatorLen; i++) bits.push(0);

  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataBytes.length < spec.totalDataCodewords) {
    dataBytes.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // Split into blocks & compute ECC
  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let offset = 0;

  const [g1Count, g1Len] = spec.blocksGroup1;
  for (let b = 0; b < g1Count; b++) {
    const block = dataBytes.slice(offset, offset + g1Len);
    offset += g1Len;
    dataBlocks.push(block);
    ecBlocks.push(computeEcc(block, spec.ecPerBlock));
  }

  if (spec.blocksGroup2) {
    const [g2Count, g2Len] = spec.blocksGroup2;
    for (let b = 0; b < g2Count; b++) {
      const block = dataBytes.slice(offset, offset + g2Len);
      offset += g2Len;
      dataBlocks.push(block);
      ecBlocks.push(computeEcc(block, spec.ecPerBlock));
    }
  }

  // Interleave data codewords, then EC codewords
  const interleaved: number[] = [];
  const maxDataBlockLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataBlockLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) interleaved.push(block[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const block of ecBlocks) {
      interleaved.push(block[i]);
    }
  }

  return interleaved;
}

function buildMatrixBase(spec: VersionSpec): {
  modules: number[][];
  isFunc: boolean[][];
} {
  const n = spec.size;
  const modules = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const isFunc = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));

  const setFunc = (r: number, c: number, val: number) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    modules[r][c] = val;
    isFunc[r][c] = true;
  };

  const placeFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          setFunc(top + r, left + c, 0);
        } else if (
          r === 0 ||
          r === 6 ||
          c === 0 ||
          c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          setFunc(top + r, left + c, 1);
        } else {
          setFunc(top + r, left + c, 0);
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  // Alignment patterns
  const pts = spec.alignments;
  for (const ar of pts) {
    for (const ac of pts) {
      if (
        (ar <= 8 && ac <= 8) ||
        (ar <= 8 && ac >= n - 9) ||
        (ar >= n - 9 && ac <= 8)
      ) {
        continue;
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const val =
            Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0) ? 1 : 0;
          setFunc(ar + dr, ac + dc, val);
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    const bit = i % 2 === 0 ? 1 : 0;
    if (!isFunc[6][i]) setFunc(6, i, bit);
    if (!isFunc[i][6]) setFunc(i, 6, bit);
  }

  // Dark module
  setFunc(n - 8, 8, 1);

  // Reserve format info zones
  for (let i = 0; i <= 8; i++) {
    if (!isFunc[8][i]) setFunc(8, i, 0);
    if (!isFunc[i][8]) setFunc(i, 8, 0);
  }
  for (let i = n - 8; i < n; i++) {
    if (!isFunc[8][i]) setFunc(8, i, 0);
    if (!isFunc[i][8]) setFunc(i, 8, 0);
  }

  // Version 7+ reserves 6x3 version info areas (bottom-left and top-right)
  if (spec.version >= 7) {
    // Version 7 and 8 exact 18-bit BCH version info (MSB..LSB)
    const VERSION_INFO_7_8: Record<number, number> = {
      7: 0x07c94,
      8: 0x085bc,
    };
    const vBits = VERSION_INFO_7_8[spec.version];
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >> i) & 1;
      const a = Math.floor(i / 3);
      const b = i % 3;
      setFunc(n - 11 + b, a, bit);
      setFunc(a, n - 11 + b, bit);
    }
  }

  return { modules, isFunc };
}

function applyDataAndMask(
  baseModules: number[][],
  isFunc: boolean[][],
  codewords: number[],
  maskIndex: number
): number[][] {
  const n = baseModules.length;
  const grid = baseModules.map((row) => [...row]);

  const dataBits: number[] = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) dataBits.push((cw >> b) & 1);
  }

  const maskCondition = (r: number, c: number): boolean => {
    switch (maskIndex) {
      case 0:
        return (r + c) % 2 === 0;
      case 1:
        return r % 2 === 0;
      case 2:
        return c % 3 === 0;
      case 3:
        return (r + c) % 3 === 0;
      case 4:
        return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5:
        return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6:
        return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7:
      default:
        return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  };

  let bitIdx = 0;
  let upward = true;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5; // skip vertical timing column
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step;
      for (let colOffset = 0; colOffset < 2; colOffset++) {
        const c = right - colOffset;
        if (!isFunc[r][c]) {
          const bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          grid[r][c] = maskCondition(r, c) ? bit ^ 1 : bit;
        }
      }
    }
    upward = !upward;
  }

  // Write 15-bit format information
  const fmt = EXACT_FORMAT_M[maskIndex];
  for (let i = 0; i <= 5; i++) grid[8][i] = (fmt >> (14 - i)) & 1;
  grid[8][7] = (fmt >> 8) & 1;
  grid[8][8] = (fmt >> 7) & 1;
  grid[7][8] = (fmt >> 6) & 1;
  for (let i = 9; i <= 14; i++) grid[14 - i][8] = (fmt >> (14 - i)) & 1;

  for (let i = 0; i <= 6; i++) grid[n - 1 - i][8] = (fmt >> (14 - i)) & 1;
  for (let i = 7; i <= 14; i++) grid[8][n - 15 + i] = (fmt >> (14 - i)) & 1;

  return grid;
}

function penaltyScore(grid: number[][]): number {
  const n = grid.length;
  let score = 0;

  // Rule 1: 5+ consecutive modules in a row or column
  for (let r = 0; r < n; r++) {
    let runColor = grid[r][0];
    let runLen = 1;
    for (let c = 1; c < n; c++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }
  for (let c = 0; c < n; c++) {
    let runColor = grid[0][c];
    let runLen = 1;
    for (let r = 1; r < n; r++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5);
  }

  // Rule 2: 2x2 uniform blocks
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const v = grid[r][c];
      if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
        score += 3;
      }
    }
  }

  return score;
}

export function generateQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  // 4-bit mode + 8-bit count = 1.5 bytes overhead -> +2 bytes safety
  const neededBytes = bytes.length + 2;
  const spec = VERSION_SPECS_M.find((s) => s.totalDataCodewords >= neededBytes);
  if (!spec) {
    throw new Error(`QR payload length (${bytes.length}) exceeds supported encoder capacity.`);
  }

  const codewords = encodeCodewords(bytes, spec);
  const { modules: base, isFunc } = buildMatrixBase(spec);

  let bestGrid = applyDataAndMask(base, isFunc, codewords, 0);
  let bestScore = penaltyScore(bestGrid);

  for (let mask = 1; mask < 8; mask++) {
    const candidate = applyDataAndMask(base, isFunc, codewords, mask);
    const s = penaltyScore(candidate);
    if (s < bestScore) {
      bestScore = s;
      bestGrid = candidate;
    }
  }

  return bestGrid.map((row) => row.map((cell) => cell === 1));
}
