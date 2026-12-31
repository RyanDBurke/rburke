// Makes small WebP copies of the doodles and icons in public/, sized for how big the site
// shows them (about 2-3x their largest on-screen size, for sharp high-DPI screens).
// The original PNGs stay as the sources; the page loads the .webp files.
// Run `npm run images` after adding or redrawing one, and add new ones to the list below.
// (The film photos don't need this: Vite resizes them at build time, see src/photos.ts.)
import sharp from 'sharp'

// [source, output height in px, options]
const images = [
  ['public/images/me.png', 160],
  ['public/images/wife.png', 160],
  ['public/images/flower.png', 160],
  ['public/images/flower2.png', 120],
  ['public/images/star.png', 120],
  ['public/images/basketball.png', 520],
  // The Tray Young app's icon, from its repo (internal/art/ball.png).
  ['public/images/tray-young.png', 384],
  ['public/images/download-arrow.png', 64],
  // Claude's logo, from Blip's repo (docs/readme-images/claude-logo.png), and the NBA's, from ESPN.
  ['public/images/claude-logo.png', 148],
  ['public/images/nba.png', 160],
  // Pixel art: lossless keeps the hard edges crisp, and flat colors compress well anyway.
  ['public/images/bean.png', 200, { lossless: true }],
  ['public/icons/email.png', 192],
  ['public/icons/resume.png', 192],
  ['public/icons/linkedin.png', 192],
]

for (const [source, height, options = {}] of images) {
  const output = source.replace(/\.png$/, '.webp')
  const info = await sharp(source)
    .resize({ height, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90, effort: 6, ...options })
    .toFile(output)
  console.log(`${output}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`)
}
