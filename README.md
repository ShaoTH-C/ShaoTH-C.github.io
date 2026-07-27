# shaoth-c.github.io

My site. One page, no build step, no dependencies.

The project list comes from the GitHub API on load — edit a repo's description on GitHub and the
site follows. The `<li>` blocks in `index.html` are what shows if that request fails, so they're
worth keeping roughly current. `SKIP` at the bottom of the file hides repos from the list.

`style.css` is the whole of the styling; light and dark both come from the same variables at the top.

To look at it locally:

```
python -m http.server 8000
```

Deployed by GitHub Pages from `main`.
