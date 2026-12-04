const songList = document.getElementById("songs");
const emptyMessage = document.getElementById("empty");

function numericEntityId(entity) {
  const raw = String(entity?.id ?? "").trim();
  const id = Number(raw);
  return raw && Number.isSafeInteger(id) && id >= 0 ? id : Infinity;
}

function orderedSongs(catalogue) {
  // The manager exports in ascending numeric song_id order. song.id is the public URL key.
  const entries = catalogue.map((song, songIdOrder) => ({
    song,
    songIdOrder,
    workId: numericEntityId(song.work),
    characterId: (song.characters || []).reduce(
      (lowest, character) => Math.min(lowest, numericEntityId(character)),
      Infinity
    )
  }));
  entries.sort((a, b) => {
    if (a.workId !== b.workId) return a.workId - b.workId;
    if (a.characterId !== b.characterId) return a.characterId - b.characterId;
    return a.songIdOrder - b.songIdOrder;
  });
  return entries.map(entry => entry.song);
}

for (const song of orderedSongs(lyricCatalog)) {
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
