// Images in src/assets/photos and src/assets/3d are picked up by file name: hero.webp, delhi.webp, books.webp...
const files = import.meta.glob("../assets/{photos,3d}/*.{webp,jpg,jpeg,png,avif}", { eager: true, import: "default" });

export const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url]),
);
