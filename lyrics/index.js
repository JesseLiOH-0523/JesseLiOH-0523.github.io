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
