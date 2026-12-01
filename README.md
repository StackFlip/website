<h1 align="center">
  <img src="static/favicon.svg" alt="StackFlip" width="96" />
  <br />
  StackFlip Website
</h1>

<p align="center">
  Source code for <a href="https://stackflip.dev">stackflip.dev</a> — software, flipped.
</p>

## Local Development

Built with [SvelteKit](https://svelte.dev/docs/kit) (`@sveltejs/adapter-static`), [Tailwind CSS](https://tailwindcss.com), and [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

## Production Build

```bash
bun run check
bun run build
bun run preview
```

Static output is written to `build/` and deployed automatically to GitHub Pages on pushes to `main` via `.github/workflows/pages.yml`.

If hosting under a repository subpath instead of a custom domain, set `BASE_PATH=/<repo-name>` during build.

## License

[MIT](LICENSE)
