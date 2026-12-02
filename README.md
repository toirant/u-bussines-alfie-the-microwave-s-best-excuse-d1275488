# The Microwave's Best Excuse

[![make.fun](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/toirant/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/toirant/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

Entry for the [The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) bounty on make.fun.

## The entry

**I spun the plate for two whole minutes — if the food is still cold, that's between you and the magnetron.**

The microwave did the one job everyone can see — it spun the plate, the
whole two minutes — and blames the part it doesn't control. Deadpan rather
than sorry, one sentence, and it names a specific part (the magnetron)
instead of complaining in general. It sounds like the appliance talking,
not someone explaining a microwave.

## How it works

`main.ts` (Node) writes exactly that one line to `/output/entry.txt` —
nothing else, no trailing newline, no explanation. It self-checks the gate
(UTF-8 text, 1–280 characters, not only whitespace, single line) before
writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
