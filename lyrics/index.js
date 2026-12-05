const songList = document.getElementById("songs");
const emptyMessage = document.getElementById("empty");

for (const song of lyricCatalog) {
  const row = document.createElement("section");
  row.className = "row";
  const title = document.createElement("h2");
  const link = document.createElement("a");
  link.href = "song.html?id=" + encodeURIComponent(song.id);
  link.textContent = song.title;
  title.append(link);
  row.append(title);
  songList.append(row);
}

emptyMessage.hidden = lyricCatalog.length > 0;
songList.hidden = lyricCatalog.length === 0;

// The manager adds the filter menus on DOMContentLoaded. Keep “All” first
// and retain the selection when arriving from a work or character link.
document.addEventListener("DOMContentLoaded", () => {
  for (const select of document.querySelectorAll(".lyric-filters select")) {
    const selected = select.value;
    const options = Array.from(select.options).filter(option => option.value !== "");
    options.sort((a, b) => compareCatalogueIds(a.value, b.value));
    select.append(...options);
    select.value = selected;
  }
});

