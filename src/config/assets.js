const first = (files) => Object.values(files)[0] ?? null;

export const couplePhoto = first(
  import.meta.glob("../assets/couple-photo.*", { eager: true, query: "?url", import: "default" })
);

export const venueQrImage = first(
  import.meta.glob("../assets/venue-qr.*", { eager: true, query: "?url", import: "default" })
);

export const invitationCard = first(
  import.meta.glob("../assets/invitation-card.*", { eager: true, query: "?url", import: "default" })
);

// All photos in src/assets/gallery/ (shown in file-name order: 1.jpg, 2.jpg, ...)
const galleryFiles = import.meta.glob("../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const galleryPhotos = Object.entries(galleryFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

  // Background music: put one file named bgm.mp3 (or .m4a/.ogg/.wav) in src/assets/
export const bgmTrack = first(
  import.meta.glob("../assets/bgm.{mp3,m4a,ogg,wav}", { eager: true, query: "?url", import: "default" })
);