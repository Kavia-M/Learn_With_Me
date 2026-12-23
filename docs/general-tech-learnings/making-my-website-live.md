# How I Made My Website Live with GitHub Pages

Yesterday, I took an idea for sharing articles and turned it into a live website: [learnwithme.pro](https://learnwithme.pro/). The process gave me a practical introduction to static site generators, GitHub Actions, DNS, custom domains, HTTPS, and the patience that deployment sometimes requires.

## How the idea started

After I shared a post on LinkedIn, [Praveen Kumar](https://www.linkedin.com/in/itspraveenkumar1152/) suggested that I create a website where I could publish articles. That made the idea feel concrete: instead of keeping all my notes in one place, I could build a growing site and organize what I learn by topic.

I already had the `Learn_With_Me` repository on GitHub, so I used it as the starting point.

## Choosing VitePress

I chose VitePress because it turns Markdown files into a fast, static website and provides useful documentation features out of the box. I set up the site under the `docs` folder and added a home page, a Java section, and a System Design section.

Each article is a Markdown file. For example, an article saved at `docs/java/streams-guide.md` is available as `/java/streams-guide`. I added the article links to the VitePress sidebar so readers can browse by topic. I also enabled local search, which indexes the articles without requiring an external search service.

The basic project commands are:

```bash
npm run docs:dev
npm run docs:build
npm run docs:preview
```

The first command starts a local preview while writing. The build command generates the static site, and the preview command serves that generated build locally.

## Deploying with GitHub Actions

I configured GitHub Pages to use **GitHub Actions** as its publishing source. The workflow in `.github/workflows/deploy.yml` runs when I push to `main`:

1. It checks out the repository and sets up Node.js.
2. It installs the locked project dependencies with `npm ci`.
3. It runs `npm run docs:build`.
4. It uploads `docs/.vitepress/dist` as the Pages artifact.
5. It deploys that artifact to GitHub Pages.

That means a normal Git push can publish an updated article or site change. I learned that the build output is what GitHub Pages serves; the Markdown source files themselves are not the published website.

## Connecting my Hostinger domain

I bought `learnwithme.pro` through Hostinger and updated its DNS records to point to GitHub Pages. For the root domain (`@`), I added the four GitHub Pages A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

For `www`, I set a CNAME record pointing to `kavia-m.github.io`. In GitHub repository settings, I added `learnwithme.pro` as the custom domain. GitHub then reported that the DNS check was successful.

This helped me understand the difference between the domain registrar and the website host. Hostinger manages the domain and its DNS records; GitHub Pages serves the site. The DNS records connect the two.

## Working through the 404

Even after the workflow succeeded and GitHub accepted the DNS records, I initially saw a GitHub Pages 404. My first thought was that the site might need a separate `index.html` in the repository root.

Instead, I checked the actual Pages artifact. It already contained `index.html` at the artifact root, along with the generated article pages, including the Java Hashing article. That confirmed VitePress had produced the expected site files. The website started loading after the deployment and domain routing had time to catch up, so adding a separate root `index.html` was unnecessary.

I also learned that the HTTPS certificate can take time to provision after DNS is configured. A successful DNS check, a successful deployment, certificate activation, and the site becoming reachable are related steps, but they do not always finish at the same moment.

## What I learned

- Markdown files can be the source for a complete, searchable article website.
- VitePress generates static HTML and assets that GitHub Pages can host.
- GitHub Actions can build and deploy the site automatically after a push.
- DNS records point a domain to a host; they do not contain the website itself.
- The deployment artifact is the right place to inspect when troubleshooting a missing page.
- A successful workflow does not guarantee that a custom domain is reachable immediately.
- Checking one thing at a time—build output, deployment status, DNS, and HTTPS—makes troubleshooting less confusing.

## What comes next

The website is live, and now I can focus on adding useful articles and improving them over time. This was a small project, but it gave me a hands-on view of how a website moves from a folder of Markdown files to a public domain.

Visit [learnwithme.pro](https://learnwithme.pro/) to see the result.
