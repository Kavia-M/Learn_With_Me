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
      },
      {
        text: 'General Tech Learnings',
        collapsed: false,
        items: [
          { text: 'How I Made My Website Live', link: '/general-tech-learnings/making-my-website-live' },
          { text: 'Buying a Domain and Choosing Hosting', link: '/general-tech-learnings/domain-and-hosting-guide' },
          { text: 'Tablet vs Laptop: Can a Tablet Get You Through a Full College Day?', link: '/general-tech-learnings/tablet-vs-laptop' }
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
