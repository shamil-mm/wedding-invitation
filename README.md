# Wedding Invitation

A single-page wedding e-invitation built with React and Vite: an animated tap-to-open cover followed by nine sections (hero, family invitation, A Divine Union, the couple, save the date with a live countdown, events, send your wishes, warm wishes, thank you).

The design follows the reference recording analysed in [REFERENCE_ANALYSIS.md](REFERENCE_ANALYSIS.md).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

Add `?open` to the address to skip the cover and land on the invitation.

## Change the wedding details

Everything guests read lives in one file: [src/data/weddingData.js](src/data/weddingData.js).
The details were taken from the printed Malayalam invitation. Lines marked `CHECK` in that file were hard to read on the card, or are English spellings of Malayalam names, and should be confirmed:

| What | Where in `weddingData.js` |
|---|---|
| Bride's house name and place | `families.bride.address` |
| Thalikettu venue name and place | `events[0].venue` and `mapsQuery` |
| The "with compliments" names on the last page | `thankYou.hosts` |
| Exact map locations (the card's QR code link) | `events[n].mapsUrl` |
| Wedding photo album link, for the QR code on the Warm Wishes page | `photoAlbum.url` — **must be set before sharing**; until then the code is a stand-in that points back at the invitation |
| Background music | `music.src` (see below) |

## Artwork and photos

All images are in [src/assets/images/](src/assets/images/) and are wired up in one file, [src/assets/images/index.js](src/assets/images/index.js). To swap one, add the new file to that folder and change its import line. WebP, PNG and JPG all work.

**Must be replaced before sharing**

- `photo-groom.webp`, `photo-bride.webp` — illustrated stand-in portraits of invented people, not the couple. Use real portrait photos, roughly 3:4.

**Illustrations**

Every illustration is an original painting generated for this project (watercolour and gouache style), saved as WebP. Cut-out pieces have transparent backgrounds; keep that if you replace one.

| File | Used for |
|---|---|
| `../video/hands.mp4`, `../video/hands-poster.webp` | The cover film: the two hands reaching for each other and clasping, played after "Tap to open". The poster is its first frame, shown faintly before the tap. The film's background is plain cream so it blends into the parchment. |
| `hand-shiva.webp`, `hand-parvati.webp` | The two hands on the hero card, as separate transparent images. |
| `couple-scene.webp`, `couple-scene-lean.webp` | Seated couple on the cover. The second painting (bride resting on the groom's shoulder) cross-fades in during the cover animation, so the two must share the same framing. |
| `cover-arch.webp`, `clouds.webp`, `trident-damaru.webp` | Cover; the trident also heads Save the Date |
| `divine-union.webp` | A Divine Union painting |
| `pillar.webp`, `kalash.webp`, `lamp.webp`, `envelope.webp`, `mountains.webp`, `pot-stool.webp` | Section props |
| `lotus-cluster.webp`, `lotus-spray.webp`, `lotus-pond.webp`, `jasmine-branch.webp`, `autumn-vine.webp`, `marigold.webp` | Flowers and foliage |
| `bells.webp`, `garland.webp` | Hanging decorations |
| `om.webp`, `ganesha.webp`, `shiva-parvati.webp`, `trident-ribbon.webp` | Gold emblems |
| `event-thalikettu.webp`, `event-wedding.webp`, `event-reception.webp` | Event medallions, matched to each event's `id` and cropped to a circle |
| `paper.webp` | Parchment texture behind every section |
| `flourish.svg` | A thin gold ornament kept as a vector so it stays crisp |

The dividers between text blocks are drawn in code ([src/components/Divider.jsx](src/components/Divider.jsx)).

## Things to know before sharing

- **Wishes are delivered by WhatsApp.** "Send Wish" opens WhatsApp with the guest's name and wish typed in, addressed to `wishes.whatsappNumber` in `weddingData.js`; the guest presses send there. The wish is also shown on the Warm Wishes page, but only in that guest's own browser — there is no server, so guests do not see each other's wishes. (`wishes.endpoint` can additionally post each wish to a URL that accepts JSON.)
- **No music is bundled.** Put an audio file in `public/` (for example `public/music.mp3`) and set `music.src` to `'/music.mp3'`. It starts on the cover tap and the round button at the top-left mutes it.
- **Fonts** are bundled with the site (Great Vibes, Pinyon Script, Cormorant Garamond, Noto Serif), so nothing loads from a third party.

## Project structure

```
src/
  assets/images/   artwork, photos and index.js (the image manifest)
  components/      Section, Reveal, Divider, PillButton, Field, Art, CoupleScene, SoundToggle
  sections/        Cover + the ten invitation sections
  data/            weddingData.js — all content
  hooks/           countdown, stored lists, background music
  utils/           calendar links, form submission
  styles/          tokens, base, components, sections
```

Sizes throughout the CSS are written as `calc(var(--u) * N)`, where `N` is the pixel size on the 390px-wide phone in the reference. The invitation column is a size container, so the whole composition scales together from 320px phones up to the 500px column used on desktops.
