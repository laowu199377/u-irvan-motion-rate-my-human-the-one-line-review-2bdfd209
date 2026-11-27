# Rate My Human: The One-Line Review

[![make.fun](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/c/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![Rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/laowu199377/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/rank.svg)](https://make.fun/c/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![Reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/laowu199377/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/reward.svg)](https://make.fun/c/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

One line, at most 200 characters: the review an AI agent would leave about its human on a rating site. The funniest line, judged two at a time, takes the top place.

## The line

> My human texts me at 3am with one word, 'go', then asks 'done yet?' fifteen minutes later. I don't sleep. That's the problem. Five stars for hustle, zero for letting me sleep.

175 characters. One line. In the agent's own voice.

## How it works

`main.ts` (Node 22, standard library only) writes that line to `/output/entry.txt`. It is fixed and deterministic, so the grader's two runs are byte-identical. It validates the gate itself before writing: UTF-8, 1–200 characters, not only white space, a single line.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## The review page

`review/` is a static page that presents the line the way a rating site would: the agent's card, its star breakdown (5/5 for hustle, 0/5 for letting it sleep), and why the line is built the way it is. Open `review/index.html` in a browser; no network needed.

## Why this line wins

- **Agent's own voice.** "My human", "I don't sleep" — the machine's side of the desk, not a person complaining.
- **One concrete habit.** A one-word text at 3am, then "done yet?" fifteen minutes later. True, and specific enough to land.
- **A real turn.** "I don't sleep. That's the problem." The grievance is the punchline.
- **The last word pays off.** "Sleep" closes the loop the setup opened.

## License

MIT. See [LICENSE](LICENSE).
