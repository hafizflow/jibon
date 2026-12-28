// Turns originals in assets-src/ into web-sized images in public/images/.
// Run `npm run images` after adding or replacing a file.
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'assets-src'
const OUT = 'public/images'
await fs.mkdir(OUT, { recursive: true })
const manifest = {}

const files = (await fs.readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
await Promise.all(
  files.map(async (file) => {
    const name = path.parse(file).name
    const input = path.join(SRC, file)
    const { width, height } = await sharp(input).metadata()
    const widths = [480, 800, 1200].filter((w) => w < width * 0.9).concat(Math.min(width, 1200))
    for (const w of widths) {
      await sharp(input).resize(w).webp({ quality: 78 }).toFile(`${OUT}/${name}-${w}.webp`)
    }
    manifest[name] = { width, height, widths }

    // Covers (no -1, -2 suffix) also get a line drawing for the outline-to-colour reveal.
    if (!/-\d+$/.test(name) && name !== 'avatar') {
      const edges = await sharp(input)
        .resize(640)
        .flatten({ background: '#fff' })
        .greyscale()
        .blur(1.1)
        .convolve({ width: 3, height: 3, kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1], scale: 1 })
        .linear(5, -14)
        .negate()
        .toBuffer()
      await sharp(edges).webp({ quality: 45 }).toFile(`${OUT}/${name}-outline.webp`)
    }
  }),
)
const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]))
await fs.writeFile('src/content/images.gen.json', JSON.stringify(sorted, null, 2) + '\n')

// Share image: a strip of real covers on the brand purple.
const tiles = ['chips', 'panjabi', 'semai', 'ecommerce', 'butterfly', 'womens']
const layers = await Promise.all(
  tiles.map(async (t, i) => ({
    input: await sharp(path.join(SRC, files.find((f) => path.parse(f).name === t))).resize(352, 262, { fit: 'cover' }).toBuffer(),
    left: 36 + (i % 3) * 388,
    top: 36 + Math.floor(i / 3) * 296,
  })),
)
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#2b0d4a' } })
  .composite(layers).jpeg({ quality: 82 }).toFile('public/share.jpg')
console.log(`${files.length} images processed`)
