// Any image dropped in src/assets/photos is picked up by its file name: hero.webp, delhi.webp, mcgill.webp...
const files = import.meta.glob("../assets/photos/*.{webp,jpg,jpeg,png,avif}", { eager: true, import: "default" });

export const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url]),
);
