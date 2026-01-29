export default {
  id: "justlightnovels",
  name: "Just Light Novels",
  site: "https://www.justlightnovels.com",

  async search(query) {
    const res = await fetch(`https://www.justlightnovels.com/search?keyword=${encodeURIComponent(query)}`);
    const text = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");
    const novels = [];

    doc.querySelectorAll(".novel-item").forEach(item => {
      novels.push({
        id: item.querySelector("a").href,
        name: item.querySelector(".novel-title").innerText.trim(),
        cover: item.querySelector("img")?.src || "",
        url: item.querySelector("a").href
      });
    });

    return novels;
  },

  async getChapters(novelUrl) {
    const res = await fetch(novelUrl);
    const text = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");
    const chapters = [];

    doc.querySelectorAll(".chapter-item a").forEach(a => {
      chapters.push({
        id: a.href,
        name: a.innerText.trim(),
        url: a.href
      });
    });

    return chapters.reverse(); // optional: show newest first
  },

  async getChapterContent(chapterUrl) {
    const res = await fetch(chapterUrl);
    const text = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");

    const content = doc.querySelector(".chapter-content");
    return content ? content.innerHTML.trim() : "";
  }
};