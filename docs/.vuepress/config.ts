import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { markdownMathPlugin } from '@vuepress/plugin-markdown-math'
import { registerComponentsPlugin } from '@vuepress/plugin-register-components'
import { defaultTheme } from '@vuepress/theme-default'
import { path } from '@vuepress/utils'

export default defineUserConfig({
  lang: 'en-GB',
  title: 'Optimist',
  description: 'Simulate your system design before you build it.',

  head: [
    [
      'meta',
      {
        name: 'description',
        content:
          'Documentation for Optimist, a system design tool which simulates your architecture, models its behaviour under load, and tells you what constrains it.',
      },
    ],
    ['link', { rel: 'icon', href: 'https://cdn.sierrasoftworks.com/logos/icon.png' }],
  ],

  // The theme helper imports a VuePress `@temp` module, which only resolves when
  // it is bundled into the SSR build rather than loaded from node_modules.
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),

  plugins: [
    markdownMathPlugin({
      type: 'katex',
      delimiters: 'dollars',
    }),
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components'),
    }),
  ],

  theme: defaultTheme({
    logo: {
      light: 'https://cdn.sierrasoftworks.com/logos/icon.png',
      dark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/SierraSoftworks/optimist' },
    ],

    editLink: {
      pattern: 'https://github.com/SierraSoftworks/optimist/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    lastUpdated: true,

    nav: [
      { text: 'Getting Started', link: '/guide/' },
      {
        text: 'Guides',
        items: [
          { link: '/guide/modelling.md' },
          { link: '/guide/nalsd.md' },
          { link: '/guide/component-types.md' },
          { link: '/guide/language.md' },
          { link: '/guide/distributions.md' },
          { link: '/guide/uncertainty.md' },
          { link: '/guide/analysis.md' },
          { link: '/guide/collaboration.md' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { link: '/reference/cli.md' },
          { link: '/reference/http-api.md' },
          { link: '/reference/yaml.md' },
          { link: '/reference/catalogue.md' },
          { link: '/reference/laws.md' },
        ],
      },
      { text: 'Examples', link: '/examples/' },
      {
        text: 'Download',
        link: 'https://github.com/SierraSoftworks/optimist/releases',
        target: '_blank',
      },
      {
        text: 'Report an Issue',
        link: 'https://github.com/SierraSoftworks/optimist/issues/new',
        target: '_blank',
      },
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Using Optimist',
          items: [
            { link: '/guide/README.md' },
            { link: '/guide/modelling.md' },
            { link: '/guide/nalsd.md' },
            { link: '/guide/component-types.md' },
            { link: '/guide/collaboration.md' },
          ],
        },
        {
          text: 'Writing expressions',
          items: [
            { link: '/guide/language.md' },
            { link: '/guide/distributions.md' },
            { link: '/guide/uncertainty.md' },
          ],
        },
        {
          text: 'Getting answers',
          items: [{ link: '/guide/analysis.md' }],
        },
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [
            { link: '/reference/README.md' },
            { link: '/reference/cli.md' },
            { link: '/reference/http-api.md' },
            { link: '/reference/yaml.md' },
            { link: '/reference/catalogue.md' },
            { link: '/reference/laws.md' },
          ],
        },
      ],
      '/examples/': [
        {
          text: 'Examples',
          items: [{ link: '/examples/README.md' }],
        },
      ],
    },
  }),
})
