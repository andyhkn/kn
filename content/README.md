# K/N website

A small static website for GitHub Pages. The page content is written in Markdown and converted to HTML in the visitor's browser.

## Files

- `index.html`, `areas-of-work.html`, `about.html`, `contact.html`: the four website pages.
- `content/`: one Markdown file for each page.
- `js/main.js`: loads the Markdown file for the current page and displays it.
- `vendor/`: locally stored JavaScript libraries and their licence files.
- `images/`: place image files here.

## Editing the website

1. Edit the relevant `.md` file in `content/`.
2. Commit and push your changes to GitHub.
3. GitHub Pages will publish the updated files. Visitors may need to refresh their browser.

Markdown supports headings, paragraphs, bold, italic, links, lists, tables and images.

Example table:

```markdown
| Area | Example |
|---|---|
| Climate | Adaptation planning |
| Carbon | Greenhouse gas inventories |
```

Example image (put the image in the `images` folder):

```markdown
![Description of the image](images/example.jpg)
```

Use relative links. For example, link to the contact page with `[Get in touch](contact.html)` and to an image with `![Description](images/example.jpg)`. This keeps the site portable between the GitHub Pages project URL and a custom domain.

## GitHub Pages setup

In the GitHub repository, open **Settings → Pages**. Choose **Deploy from a branch**, select the branch containing the site (usually `main`) and the repository root (`/`). Save. The site will be published at the GitHub Pages project address.

## Important: test through a web server

Do not open the HTML files directly from your computer using a `file://` address. Browsers generally block `fetch()` in that situation. Test using GitHub Pages or a local web server.

## Security and scope

The Markdown is treated as content, not trusted executable code. Marked converts Markdown to HTML; DOMPurify sanitises the generated HTML before it is inserted into the page. Keep both libraries up to date. Do not add scripts or event-handler attributes to Markdown content.

This is a public static website. Do not put passwords, private data or unpublished confidential material in the repository.

## Search engine metadata

Each HTML page has its own title and description metadata. Update these in the corresponding HTML file if the page's subject or wording changes. Search engines decide independently whether and how to display these descriptions. A custom domain and a sitemap can be added later if useful.

## Local library files (required before publishing)

The starter archive includes the library instructions but not the two third-party JavaScript binaries. Before publishing, follow `vendor/README.md` to add the Marked 18.4.2 browser build and DOMPurify 3.5.2 browser build, plus their original licence files. The HTML files already load them from `vendor/`.

## Search engine note

The title and description tags are present in each HTML page. The main page copy is loaded and rendered by JavaScript from Markdown, however, so search engines must execute JavaScript to see that copy. Google generally can render JavaScript, but indexing may be less immediate or predictable than with pre-generated HTML. If search visibility becomes a priority, the next step would be to pre-render the Markdown into HTML during publishing while keeping Markdown as the editable source.
