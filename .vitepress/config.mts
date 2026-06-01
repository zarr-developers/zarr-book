import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'The Zarr Book',
  description: "A newcomer's guide to the Zarr ecosystem and data model.",
  lang: 'en-US',

  // GitHub project Pages serve under https://developmentseed.github.io/zarr-book/.
  // Change to '/' if the book later moves to a custom domain or org-root Pages.
  base: '/zarr-book/',
  cleanUrls: true,
  lastUpdated: true,

  // Repo docs that should not become book pages.
  srcExclude: ['README.md', 'docs/**', 'LICENSE.txt'],

  themeConfig: {
    nav: [
      { text: 'Read the book', link: '/intro/what-is-zarr' },
      { text: 'zarr.dev', link: 'https://zarr.dev' },
      { text: 'zarr-intro', link: 'https://github.com/developmentseed/zarr-intro' },
    ],

    sidebar: [
      {
        text: 'Start here',
        items: [
          { text: '1 · What is Zarr?', link: '/intro/what-is-zarr' },
          { text: '2 · The five words people confuse', link: '/intro/five-words' },
        ],
      },
      {
        text: 'Part I — The ecosystem',
        collapsed: false,
        items: [
          { text: '3 · The spec & its versions', link: '/ecosystem/spec-and-versions' },
          { text: '4 · How the spec evolves (ZEPs)', link: '/ecosystem/zeps' },
          { text: '5 · Who steers Zarr', link: '/ecosystem/governance' },
          { text: '6 · The implementations', link: '/ecosystem/implementations' },
          { text: '7 · Conventions & extensions', link: '/ecosystem/conventions' },
          { text: '8 · The tooling galaxy', link: '/ecosystem/tooling-galaxy' },
        ],
      },
      {
        text: 'Part II — The data model',
        collapsed: false,
        items: [
          { text: '9 · Arrays', link: '/data-model/arrays' },
          { text: '10 · Chunks', link: '/data-model/chunks' },
          { text: '11 · Groups', link: '/data-model/groups' },
          { text: '12 · Codecs', link: '/data-model/codecs' },
          { text: '13 · Stores', link: '/data-model/stores' },
          { text: '14 · How a read flows', link: '/data-model/how-a-read-flows' },
        ],
      },
      {
        text: 'Part III — Go further',
        collapsed: false,
        items: [
          { text: '15 · Get hands-on', link: '/next/hands-on' },
          { text: '16 · Versioning your data', link: '/next/versioning-icechunk' },
        ],
      },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/developmentseed/zarr-book' },
    ],

    editLink: {
      pattern: 'https://github.com/developmentseed/zarr-book/edit/main/:path',
      text: 'Edit this page on GitHub',
    },

    search: { provider: 'local' },
  },
})
