const fs = require("fs");
const path = require("path");

const root = process.cwd();
const dist = path.join(root, "dist");
const files = [
  "index.html",
  "commercial.html",
  "owners-rep.html",
  "residential.html",
  "contact.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  "_redirects",
  "vercel.json",
  "css/styles.css",
  "js/main.js",
  "assets/icons/favicon.png",
  "assets/logos/symetrik-black.png",
  "assets/logos/symetrik-white.png",
  "assets/images/background.jpg",
  "assets/images/home-hero.jpg",
  "assets/images/bathroom-reno.jpg",
  "assets/images/bradford-fence.jpg",
  "assets/images/kitchen-reno.jpg",
  "assets/images/new-deck-install.jpg",
  "assets/images/roof-job.jpg",
  "assets/images/slate-roof-install.jpg",
  "assets/images/holton-arms-gym-renovation.jpg",
  "assets/images/big-sky-flats.jpg",
  "assets/images/gds-lower-middle-school.jpg",
  "assets/images/van-ness-elementary-school.jpg",
  "assets/images/barry-farm-recreation-center.jpg",
];

fs.rmSync(dist, { recursive: true, force: true });

for (const file of files) {
  const source = path.join(root, file);
  const target = path.join(dist, file);

  if (!fs.existsSync(source)) {
    throw new Error(`Missing launch file: ${file}`);
  }

  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}

console.log(`Launch folder ready: ${dist}`);
