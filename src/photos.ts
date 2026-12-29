// The film photos. To add one, drop it in src/assets/photography, describe it in `list` below, then
// give it a place on the wall in App.vue. At build time each one becomes WebP in several widths, and the
// browser picks the one that fits the screen. The originals are never sent.
const srcs = import.meta.glob<string>('./assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=800&format=webp&quality=64',
})
const srcsets = import.meta.glob<string>('./assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=480;640;800;1200&format=webp&quality=64&as=srcset',
})
// Tiny copies for the blurred back of each photo.
const thumbs = import.meta.glob<string>('./assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?w=240&format=webp&quality=50',
})

type Details = {
  title: string
  camera: string
  film: string
  alt: string
}
export type Photo = Details & { id: string; src: string; srcset: string; thumb: string }

// Keyed by file name, without the extension.
const list = {
  'la-romana': { title: 'La Romana', camera: 'Nikon L35AF', film: 'Portra 400', alt: 'A swimmer at sunset in La Romana' },
  'west-village-2': { title: 'West Village', camera: 'Fuji X100VI', film: 'Portra 400 Emulation', alt: 'A couple under an umbrella in the West Village' },
  'cari-paros': { title: 'Paros', camera: 'Nikon L35AF', film: 'Kodak Gold 200', alt: 'A woman in a white dress by the harbor in Paros' },
  'collin-thao': { title: 'Brooklyn Bridge', camera: 'Fuji GA645zi', film: 'Portra 400', alt: 'A couple holding hands on the Brooklyn Bridge, looking out through its cables' },
  'paros': { title: 'Paros', camera: 'Nikon L35AF', film: 'Kodak Gold 200', alt: 'A woman in white walking a stone path up a dry hillside in Paros' },
  'vine': { title: 'West Village', camera: 'Fuji GA645zi', film: 'Portra 400', alt: 'A couple under a clear umbrella by an ivy-covered building in the West Village' },
  'fountain': { title: 'Central Park', camera: 'Fuji GA645zi', film: 'Portra 400', alt: 'A couple in silhouette under an arch in Central Park' },
  'dami': { title: 'Dami', camera: 'Bronica SQ-A', film: 'Portra 800', alt: 'A portrait of Dami in a green top, half in shadow' },
  'film-sheet': { title: 'I Love You, I\'m Sorry', camera: 'Bronica SQ-A', film: 'Portra 800', alt: 'A contact sheet of studio portraits' },
  'iloveyouimsorry': { title: 'I Love You, I\'m Sorry', camera: 'Bronica SQ-A', film: 'Portra 800', alt: 'Two blurred hands reaching for each other' },
  'joel-sittin-2': { title: 'I Love You, I\'m Sorry', camera: 'Bronica SQ-A', film: 'Portra 800', alt: 'A seated figure in silhouette with a halo of light' },
  'abuelita': { title: 'Abuelita', camera: 'Nikon L35AF', film: 'Portra 400', alt: 'Abuelita smiling, leaning on a railing beside palm trees' },
  'arizona-title-card': { title: 'Arizona', camera: 'Fuji GA645zi', film: 'Kodak Gold 200', alt: 'Palm trees over a sunny backyard, with the word Arizona in yellow' },
  'brandon-4x5': { title: 'Desert Biking', camera: 'Nikon L35AF', film: 'Kodak Gold 200', alt: 'Someone in a motorcycle helmet beside a tall cactus in the desert' },
  'brookside': { title: 'Brookside', camera: 'Olympus OM-2N', film: 'Kodak Gold 200', alt: 'A park pond on a summer evening' },
  'france-feet': { title: 'Louvre', camera: 'Olympus XA', film: 'Kodak Ultramax 400', alt: 'Two pairs of white sneakers up on a green chair in a garden by the Louvre' },
  'sevilla': { title: 'Sevilla', camera: 'Fuji GA645zi', film: 'Fuji Pro 400H', alt: 'The Giralda tower in Sevilla at dusk' },
  'madrid': { title: 'Madrid', camera: 'Olympus XA', film: 'Kodak Gold 200', alt: 'People sitting on the grass by a lake in Madrid' },
  'giustis': { title: 'The Giustis', camera: 'Bronica SQ-A', film: 'Portra 800', alt: 'A couple dressed up at a bar, one of them reading a newspaper on the counter' },
  'paddleboard': { title: 'Coastal', camera: 'Nikon L35AF', film: 'Portra 400', alt: 'A paddleboarder at sunset' },
  'solo-sitting': { title: 'Rio', camera: 'Bronica SQ-A', film: 'Kodak 400 TMax', alt: 'Someone alone on a park bench under three pines, in black and white' },
} satisfies Record<string, Details>

export type PhotoId = keyof typeof list

const pathOf = (id: string) => {
  const path = Object.keys(srcs).find(p => p.split('/').pop()!.replace(/\.\w+$/, '') === id)
  if (!path) throw new Error(`No photo named ${id} in src/assets/photography`)
  return path
}

export const photos: Photo[] = Object.entries<Details>(list).map(([id, details]) => {
  const path = pathOf(id)
  return { ...details, id, src: srcs[path], srcset: srcsets[path], thumb: thumbs[path] }
})

export const photo = (id: PhotoId) => photos.find(p => p.id === id)!
