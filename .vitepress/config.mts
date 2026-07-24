import { defineConfig } from 'vitepress'

// GitHub Pages serves the canonical site under a /zarr-book/ path (both at
// zarr-developers.github.io/zarr-book/ and zarr.dev/zarr-book). On Read the
// Docs (latest mirror and PR previews), the site is served under the pathname
// of READTHEDOCS_CANONICAL_URL, e.g. /en/latest/ or /en/17/ for PR #17.
const base = process.env.READTHEDOCS_CANONICAL_URL
  ? new URL(process.env.READTHEDOCS_CANONICAL_URL).pathname
  : '/zarr-book/'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'The Zarr Book',
  description: "A newcomer's guide to the Zarr ecosystem and data model.",
  lang: 'en-US',

  base,
  cleanUrls: true,
  lastUpdated: true,

  // Repo docs that should not become book pages.
  srcExclude: ['README.md', 'docs/**', 'LICENSE.txt'],

  themeConfig: {
    nav: [
      { text: 'Read the book', link: '/intro/why-zarr' },
      { text: 'zarr.dev', link: 'https://zarr.dev' },
      { text: 'zarr-intro', link: 'https://github.com/developmentseed/zarr-intro' },
    ],

    sidebar: [
      {
        text: 'Start here',
        items: [
          { text: '1 · Why we need Zarr', link: '/intro/why-zarr' },
          { text: '2 · What is Zarr?', link: '/intro/what-is-zarr' },
          { text: '3 · The five words people confuse', link: '/intro/five-words' },
        ],
      },
      {
        text: 'Part I — The data model',
        collapsed: false,
        items: [
          { text: '4 · From zero to Zarr', link: '/data-model/' },
          { text: '5 · The core idea', link: '/data-model/the-core-idea' },
          { text: '6 · Under the hood', link: '/data-model/under-the-hood' },
        ],
      },
      {
        text: 'Part II — Extending Zarr',
        collapsed: false,
        items: [
          { text: '7 · The spec & its versions', link: '/ecosystem/spec-and-versions' },
          { text: '8 · Conventions & extensions', link: '/ecosystem/conventions' },
          { text: '9 · How the spec evolves (ZEPs)', link: '/ecosystem/zeps' },
        ],
      },
      {
        text: 'Part III — The ecosystem',
        collapsed: false,
        items: [
          { text: '10 · Who steers Zarr', link: '/ecosystem/governance' },
          { text: '11 · The implementations', link: '/ecosystem/implementations' },
          { text: '12 · The tooling galaxy', link: '/ecosystem/tooling-galaxy' },
        ],
      },
      {
        text: 'Part IV — Go further',
        collapsed: false,
        items: [
          { text: '13 · Get hands-on', link: '/next/hands-on' },
          { text: '14 · Versioning your data', link: '/next/versioning-icechunk' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zarr-developers/zarr-book' },
    ],

    editLink: {
      pattern: 'https://github.com/zarr-developers/zarr-book/edit/main/:path',
      text: 'Edit this page on GitHub',
    },

    search: { provider: 'local' },
  },
})
