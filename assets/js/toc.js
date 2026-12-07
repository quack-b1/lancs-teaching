document.addEventListener("DOMContentLoaded", () => {
  const article = document.querySelector(".page-content-main");
  const toc = document.querySelector("#page-toc");
  if (!article || !toc) return;

  const headings = article.querySelectorAll("h1:not(.page-title), h2");
  if (!headings.length) {
    document.querySelector(".page-toc")?.remove();
    return;
  }

  const list = document.createElement("ul");

  headings.forEach((heading) => {
    if (!heading.id) {
      heading.id = heading.textContent
        .trim()
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
    }

    const item = document.createElement("li");
    if (heading.tagName === "H2") item.classList.add("toc-subheading");

    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent;

    item.appendChild(link);
    list.appendChild(item);
  });

  toc.appendChild(list);
});