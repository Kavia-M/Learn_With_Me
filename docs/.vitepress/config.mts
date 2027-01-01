import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Learn With Me',
  description: 'Clear, practical articles for curious learners.',
  cleanUrls: true,
  // The custom domain serves the site from the root path.
  base: '/',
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
          { text: 'Java Streams', link: '/java/streams-guide' },
          { text: 'Bitwise vs Logical', link: '/java/bitwise-vs-logical' },
          { text: 'Hashing', link: '/java/Hashing' }
        ]
      },
      {
        text: 'System Design',
        collapsed: true,
        items: [
          { text: 'Caching', link: '/system-design/caching-basics' }
        ]
      },
      {
        text: 'General Tech',
        collapsed: false,
        items: [
          { text: 'Website Launch', link: '/general-tech-learnings/making-my-website-live' },
          { text: 'Domain & Hosting', link: '/general-tech-learnings/domain-and-hosting-guide' },
          { text: 'Tablet vs Laptop', link: '/general-tech-learnings/tablet-vs-laptop' },
          { text: 'Chromebook vs Laptop', link: '/general-tech-learnings/chromebook-vs-laptop' }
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
