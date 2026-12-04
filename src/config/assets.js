const first = (files) => Object.values(files)[0] ?? null;

export const couplePhoto = first(
  import.meta.glob("../assets/couple-photo.*", { eager: true, query: "?url", import: "default" })
);
export const venueQrImage = first(
  import.meta.glob("../assets/venue-qr.*", { eager: true, query: "?url", import: "default" })
);
// All photos in src/assets/gallery/ (shown in file-name order: 01.jpg, 02.jpg, ...)
const galleryFiles = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const galleryPhotos = Object.entries(galleryFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);