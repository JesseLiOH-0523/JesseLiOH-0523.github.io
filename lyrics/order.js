function numericCatalogueId(value) {
  const text = String(value ?? "").trim();
  const id = Number(text);
  return text && Number.isSafeInteger(id) && id >= 0 ? id : Infinity;
}

function compareCatalogueIds(left, right) {
  const a = numericCatalogueId(left);
  const b = numericCatalogueId(right);
  return a === b ? 0 : a - b;
}

// Sort once so the index, filters, and song reader see the same order.
for (const song of lyricCatalog) {
  song.characters?.sort((a, b) => compareCatalogueIds(a.id, b.id));
}

// Equal keys retain the manager's ascending numeric song_id export order.
// The public song.id is a URL identifier and does not encode that number.
lyricCatalog.sort((a, b) =>
  compareCatalogueIds(a.work?.id, b.work?.id) ||
  compareCatalogueIds(a.characters?.[0]?.id, b.characters?.[0]?.id)
);
