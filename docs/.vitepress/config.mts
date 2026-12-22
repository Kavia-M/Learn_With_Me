import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Learn With Me',
  description: 'Clear, practical articles for curious learners.',
  cleanUrls: true,
  // GitHub Pages serves this project repository under /Learn_With_Me/.
  base: '/Learn_With_Me/',
  themeConfig: {
    siteTitle: 'Learn With Me',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Articles', link: '/java/streams-guide' }
    ],
    search: {
      provider: 'local'
    },
    sidebar: [
      {
        text: 'Java',
        collapsed: false,
        items: [
          { text: 'Streams: A First Guide', link: '/java/streams-guide' },
          { text: 'Bitwise and Logical Operators', link: '/java/bitwise-vs-logical' },
          { text: 'Hashing: equals() and hashCode()', link: '/java/Hashing' }
        ]
      },
      {
        text: 'System Design',
        collapsed: true,
        items: [
          { text: 'Caching Basics', link: '/system-design/caching-basics' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Kavia-M/Learn_With_Me' }
    ],
    footer: {
      message: 'Made for curious learners.',
      copyright: '© Learn With Me'
    }
  }
})
