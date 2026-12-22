// Find the part of the page where the Markdown will appear.
const contentArea = document.getElementById("content");

// Choose the Markdown file that belongs to the current HTML page.
const pageFiles = {
  "index.html": "content/home.md",
  "areas-of-work.html": "content/areas-of-work.md",
  "about.html": "content/about.md",
  "contact.html": "content/contact.md"
};

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const markdownFile = pageFiles[currentPage];

// Load the Markdown, convert it to HTML, then remove unsafe HTML.
async function loadPage() {
  if (!markdownFile) {
    contentArea.textContent = "Page not found.";
    return;
  }

  try {
    const response = await fetch(markdownFile);

    if (!response.ok) {
      throw new Error("Could not load the content file.");
    }

    const markdown = await response.text();
    const html = marked.parse(markdown);
    contentArea.innerHTML = DOMPurify.sanitize(html);
  } catch (error) {
    contentArea.textContent = "Sorry, the page content could not be loaded.";
    console.error(error);
  }
}

loadPage();
