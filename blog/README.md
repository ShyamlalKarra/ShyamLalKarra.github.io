# Synthesis Notes

[Read the journal](https://shyamlalkarra.github.io/blog/) · [Write a new entry](https://github.com/ShyamlalKarra/ShyamLalKarra.github.io/edit/master/blog/notes.md)

## Publish a note

Edit `notes.md` on GitHub. Put the new entry immediately below the first line and above the previous entries. Copy the following block and replace its contents.

```markdown
## What did I try today?
2026-12-21 | Verification | checking-the-adder

One short paragraph summarising the question. This appears on the homepage.

### Experiment

Describe what you tried, including a [source link](https://github.com/emp-toolkit/emp-tool).

### Result

Report what you observed and any limitations.

### Next question

What is the smallest experiment that would resolve it?
```

Commit the change to master. The journal lists entries in file order and adds topic filters automatically. Use a unique lowercase slug with hyphens. Keep the slug unchanged to preserve shared links. The names journal, about and roadmap are reserved.

The format supports paragraphs separated by blank lines, level-three section headings, backticks, fenced code blocks and HTTPS links. Reserve the line [demo] for the built-in iris and adder activities. The roadmap and About page live in journal.js.

## Preview

From this folder run `python3 -m http.server 8000` and open http://localhost:8000. No package installation is required. Only the files in this blog directory belong to the journal. If the root academic site is regenerated, preserve this directory in the published output.
