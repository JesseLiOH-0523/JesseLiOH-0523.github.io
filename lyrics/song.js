const songId = new URLSearchParams(location.search).get("id");
const song = lyricCatalog.find(entry => entry.id === songId);
const songTitle = document.getElementById("title");
const statusMessage = document.getElementById("status");
const reader = document.getElementById("reader");
const versionButtons = document.getElementById("versions");
const furigana = document.getElementById("furigana");
const lines = document.getElementById("lines");

function makeLine(segments) {
  const line = document.createElement("p");
  for (const segment of segments) {
    if (typeof segment === "string") {
      line.append(segment);
    } else {
      const ruby = document.createElement("ruby");
      const reading = document.createElement("rt");
      reading.textContent = segment.reading;
      ruby.append(segment.text, reading);
      line.append(ruby);
    }
  }
  return line;
}

function showVersion(version, selectedButton) {
  for (const button of versionButtons.children) {
    button.setAttribute("aria-pressed", String(button === selectedButton));
  }
  const credit = document.getElementById("credit");
  credit.textContent = version.singer ? version.label + " · " + version.singer : version.label;
  lines.lang = version.lang;
  lines.replaceChildren(...version.lines.map(makeLine));
  document.getElementById("furigana-control").hidden = !lines.querySelector("ruby");
}

if (song) {
  document.title = song.title + " · Lyrics · FrSCN";
  songTitle.textContent = song.title;
  if (song.versions.length) {
    statusMessage.hidden = true;
    reader.hidden = false;
    for (const version of song.versions) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = version.label;
      button.addEventListener("click", () => showVersion(version, button));
      versionButtons.append(button);
    }
    versionButtons.hidden = song.versions.length === 1;
    furigana.addEventListener("change", () => {
      lines.classList.toggle("hide-furigana", !furigana.checked);
    });
    showVersion(song.versions[0], versionButtons.firstElementChild);
  } else {
    statusMessage.textContent = "No lyrics have been added to this song yet.";
  }
} else {
  songTitle.textContent = "Song not found";
  statusMessage.textContent = "Return to the collection to choose a song.";
}
