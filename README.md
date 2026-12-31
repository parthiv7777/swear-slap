# swear-slap

A Claude Code mod that slaps you on screen when your prompt contains a swear word.

An ASCII hand flies at an ASCII face just above the prompt box, lands with a red
`S L A P !`, and clears itself after about two seconds. Your prompt is sent
unchanged: the slap is only visual. Only prompts you submit count, not files,
command output or Claude's replies.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install swear-slap --marketplace parthiv7777/swear-slap
```

Answer `y` to add the marketplace, then choose a scope (Enter picks user scope).

From a shell:

```
claude plugin install swear-slap --marketplace parthiv7777/swear-slap
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace
with `parthiv7777/swear-slap`, then Add plugin.

## Change the word list

Edit `hooks/swears.ts`. It matches whole words, so "class" and "cocktail" are safe.

## Test

```
claude plugin test .
```

## License

MIT. See [LICENSE](LICENSE).
