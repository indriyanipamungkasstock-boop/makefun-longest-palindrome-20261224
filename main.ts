// Longest Palindromic Substring — make.fun entry
//
// Competition: u-hazel-marten-61-8892-first-to-pass-longest-627f8a95
// "First to Pass: Longest Palindromic Substring" ($2, first to pass wins)
//
// For every line of the input file, print the length of the longest
// palindromic substring of that line. An empty line scores 0.
//
// Grading contract (see the kit's RULES.txt):
//   * The grader mounts one file, /input/<id>.in, and collects the answers
//     from /output/<id>.out (same <id>). Standard input is closed and
//     standard output is ignored, so this program reads a file and writes
//     a file — never stdin/stdout.
//   * Locally (grade-local --driver process) the same directories arrive
//     as MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR, so both are honoured
//     with /input and /output as fallbacks.
//   * Every line ends with LF, the last line included. Splitting on LF
//     therefore leaves one empty piece after the final LF; that piece is
//     not a line and is dropped. Empty lines inside the file ARE lines
//     and keep their answer of 0.
//   * Characters are compared exactly as written: case matters, spaces
//     and punctuation count ("Abba" -> 2, " aba " -> 5). Nothing is
//     folded, trimmed or dropped.
//   * One decimal integer per input line, in order, LF-terminated.
//
// Algorithm: Manacher's algorithm, linear time per line, in its classic
// two-array form (d1 = odd radii, d2 = even radii). It works directly on
// the original string with plain character comparisons, so no sentinel
// characters are ever inserted — the input itself may contain '^', '#'
// and '$', and a sentinel-based transform would misread those lines.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";

// Where the grader puts the single input file, and where it collects the
// single output file. The environment variables are what grade-local sets
// outside a container; inside the container they point at /input, /output.
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Find the one *.in file in the input directory. The grader guarantees
// exactly one file lives there.
function findInputFile(dir: string): string {
  const entries = readdirSync(dir);
  const inFiles = entries.filter((name) => name.endsWith(".in"));
  if (inFiles.length === 0) {
    throw new Error(`no .in file found in ${dir}`);
  }
  return join(dir, inFiles[0]);
}

// The longest palindromic substring of one line, in linear time.
//
// Manacher's algorithm keeps, for every centre, the radius of the longest
// palindrome around it, reusing the radius of the mirrored centre inside
// the rightmost palindrome found so far so each character is compared
// only a constant number of times.
//
// d1[i] counts odd-length palindromes centred at i: the palindrome spans
// i - d1[i] + 1 .. i + d1[i] - 1, so its length is 2 * d1[i] - 1.
// d2[i] counts even-length palindromes centred between i - 1 and i: the
// palindrome spans i - d2[i] .. i + d2[i] - 1, so its length is 2 * d2[i].
// The longest palindrome of the line is the largest of those lengths.
//
// Both passes share the same trick: [l, r) is the rightmost palindrome
// found so far (r exclusive). For a centre inside it, the mirror centre
// gives a safe starting radius; then the radius is grown by direct
// character comparisons until it hits a mismatch or the line's edge.
// Each comparison that succeeds moves r one step right, and r only ever
// moves right, so the whole line costs O(n) comparisons.
function longestPalindromicSubstringLength(s: string): number {
  const n = s.length;
  if (n === 0) return 0;

  let best = 1;

  // Odd-length palindromes: d1[i] is the radius around centre i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    // Mirror of i across the centre of the rightmost palindrome [l, r).
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) {
      k++;
    }
    d1[i] = k;
    const len = 2 * k - 1;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even-length palindromes: d2[i] is the radius around the gap before i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    // Mirror of i across the centre of the rightmost palindrome [l, r).
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) {
      k++;
    }
    d2[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

// Split file text into its lines. A trailing LF produces one empty piece
// after the split; that piece is not a line, so drop it — but only that
// one. Genuine empty lines in the middle of the file survive untouched.
function splitLines(text: string): string[] {
  const parts = text.split("\n");
  if (parts.length > 0 && parts[parts.length - 1] === "" && text.endsWith("\n")) {
    parts.pop();
  }
  return parts;
}

// Driver: read the case, answer every line, write the answers.
//
// The output file takes the input file's stem with a .out extension
// (ex-brief.in -> ex-brief.out), exactly what the scorer reads. One
// answer per line, each on its own line with a trailing LF; an empty
// input file (no lines at all) yields an empty output file. The whole
// run is deterministic — same input bytes, same output bytes — which the
// grader requires, since it runs each entry twice and compares the bytes.
function main(): void {
  const inputFile = findInputFile(INPUT_DIR);
  const text = readFileSync(inputFile, "utf8");
  const lines = splitLines(text);
  const answers = lines.map((line) => String(longestPalindromicSubstringLength(line)));
  const outName = basename(inputFile).replace(/\.in$/, "") + ".out";
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, outName), answers.length > 0 ? answers.join("\n") + "\n" : "");
}

main();


