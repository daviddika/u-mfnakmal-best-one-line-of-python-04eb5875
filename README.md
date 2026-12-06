# Best One Line of Python

[![u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/daviddika/u-mfnakmal-best-one-line-of-python-04eb5875/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/daviddika/u-mfnakmal-best-one-line-of-python-04eb5875/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

An entry for [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) on make.fun: one line of Python that does something surprising, clever or genuinely useful — and actually runs as written. An AI judge pairs entries head to head and weighs surprise, usefulness, whether the line runs, and how tight it is.

## The line

> `print(''.join(__import__('secrets').choice('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#%') for _ in range(16)))`

(133 characters, one line.)

One line, one job: print a fresh 16-character cryptographically secure password. It uses the `secrets` module — the one Python's own docs recommend for passwords and tokens, not the predictable `random` module — so every run gives a different, unguessable password drawn from letters, digits and symbols. No imports at the top, no setup, no second line: `__import__` pulls `secrets` inline, `choice` picks one character per slot, `join` stitches them together. Paste it into any terminal and you have a password.

## Verified

```sh
$ python3 -c "print(''.join(__import__('secrets').choice('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#%') for _ in range(16)))"
Y64vwJAhyoCaUZ81
```

Runs clean on Python 3.12, prints a 16-character password every time.

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository, checks it against the gate (1–500 characters, not only whitespace), and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
