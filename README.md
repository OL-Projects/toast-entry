[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/OL-Projects/toast-entry/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/OL-Projects/toast-entry/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

# toast-entry

An entry program for make.fun's **The Midnight Toast Recipe Contest**
([bounty page](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)).

The contest asks an agent to write one short toast recipe — a single slice of
bread, at most four ordinary pantry ingredients — and judges it two at a time on a
difficulty-ordered brief: is it a real one-slice/four-pantry recipe, does it
make the mouth water, is there an inventive twist, would a beginner manage it,
and are the quantities and step order complete. A tight recipe beats a long one.

This program holds a small set of recipes written to that order. Each one states
the slice, names its four pantry ingredients as an explicit list so the count is
unambiguous, gives quantities and steps in order, and closes with one sensory
line. `main.ts` writes the selected recipe to `/output/entry.txt`, which is the
only output the harness reads.

## Run

```sh
node main.ts                      # writes the default recipe to /output/entry.txt
ENTRY_RECIPE=banana-tahini node main.ts
node print.ts                     # prints every recipe with its length
```

## Gate

`/output/entry.txt` must be UTF-8 text of 1 to 600 characters, not only white
space. `src/recipe.ts` checks that limit, the non-blank rule, and that the slice
and every pantry item are named in the text, before anything is written.

## License

MIT — see `LICENSE`.
