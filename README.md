# Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/indriyanipamungkasstock-boop/makefun-longest-palindrome-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/indriyanipamungkasstock-boop/makefun-longest-palindrome-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty [First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) ($2, first entry to pass every hidden test wins).

## The task

For each line of the input, output the length of the longest palindromic
substring of that line. An empty line scores 0. Characters are compared
exactly as written — case matters, and spaces and punctuation count
(`Abba` → 2, ` aba ` → 5, `A man, a plan, a canal: Panama` → 3).

## How it works

`main.ts` (Node 22, no dependencies) reads the grader's input file from
`/input/<id>.in` (or `$MAKEFUN_INPUT_DIR`) and writes one integer per line
to `/output/<id>.out` (or `$MAKEFUN_OUTPUT_DIR`).

The solver is **Manacher's algorithm** — linear time, O(n) per line — in
its classic two-array form: `d1` holds the radii of odd-length palindromes
centred at each position, `d2` the radii of even-length palindromes centred
between positions. It works directly on the original string with plain
character comparisons, so no sentinel characters are ever inserted; that
matters because input lines may themselves contain `^`, `#` and `$`, and
a sentinel-based transform would misread those lines.

## Run it locally

```sh
mkdir -p /tmp/in /tmp/out
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' > /tmp/in/ex-brief.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/ex-brief.out   # 3, 2, 10, 1, 0
```

Node 22 runs `main.ts` directly (built-in type stripping); no build step
and no packages are needed.

## License

MIT — see [LICENSE](LICENSE).
