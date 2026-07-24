# The Zarr Book

A newcomer's guide to the [Zarr](https://zarr.dev) ecosystem and data model.

Newcomers to Zarr hit two walls at the same time: an unfamiliar data model built from arrays, groups, codecs, and stores, and a fog of acronyms (ZSC, ZEP, "the spec", conventions, implementations). This book walks a single path through both, starting with why Zarr exists and what it is, then how the data model actually works, then how the spec evolves and who steers it.

It is the conceptual companion to the hands-on [`zarr-intro`](https://github.com/developmentseed/zarr-intro) notebook. The book teaches the *model*; the notebook is where you *run real code*.

## Status

Work in progress. The site, the full chapter skeleton, and the interactive components are in place. The "Start here" chapters are written as finished prose and serve as the style reference for the rest:

- [`intro/why-zarr.md`](intro/why-zarr.md)
- [`intro/what-is-zarr.md`](intro/what-is-zarr.md)
- [`intro/five-words.md`](intro/five-words.md)

Part I — the data model — is also written, ported from the "From Zero to Zarr" guide:

- [`data-model/index.md`](data-model/index.md)
- [`data-model/the-core-idea.md`](data-model/the-core-idea.md)
- [`data-model/under-the-hood.md`](data-model/under-the-hood.md)

The Part II–III (`ecosystem/`) and Part IV (`next/`) chapters are still stubs: a heading plus a "what this chapter will cover" outline, ready to be written.

## Quick start

Requires Node.js 18+.

```sh
npm install
npm run dev      # local dev server with hot reload
npm run build    # static build to .vitepress/dist
npm run preview  # serve the production build
```

The book is built with [VitePress](https://vitepress.dev): a static, book-style site of prose chapters with a sidebar table of contents. Interactive widgets are Vue components that render to plain JS/SVG in the browser, so there is no Python kernel and nothing for a reader to install.

## License

MIT. See [LICENSE.txt](LICENSE.txt).
