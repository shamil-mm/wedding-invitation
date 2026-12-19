/*
 * The single place where artwork is wired into the site.
 *
 * To replace an illustration or photo: drop the new file into this folder
 * (WebP, PNG or JPG) and change the matching import below.
 * Nothing else in the codebase references image files directly.
 *
 * Cut-out pieces (hands, flowers, lamps…) need a transparent background.
 */

// Couple photographs — PLACEHOLDERS. Replace with real photos, portrait 3:4.
import photoGroom from './photo-groom.webp';
import photoBride from './photo-bride.webp';

// Cover and hero
import coverArch from './cover-arch.webp';
import clouds from './clouds.webp';
import handsClasped from './hands-clasped.webp'; // the last frame of the cover film
import coupleScene from './couple-scene.webp';
import coupleSceneLean from './couple-scene-lean.webp';

// Cover film: the hands reaching and clasping (plays after "Tap to open")
import handsFilm from '../video/hands.mp4';
import handsPoster from '../video/hands-poster.webp';

// Gold emblems
import om from './om.webp';
import ganesha from './ganesha.webp';
import shivaParvati from './shiva-parvati.webp';
import tridentRibbon from './trident-ribbon.webp';
import tridentDamaru from './trident-damaru.webp';

// Hanging decorations
import bells from './bells.webp';
import garland from './garland.webp';

// Flowers and foliage
import lotusCluster from './lotus-cluster.webp';
import lotusSpray from './lotus-spray.webp';
import lotusPond from './lotus-pond.webp';
import jasmineBranch from './jasmine-branch.webp';
import autumnVine from './autumn-vine.webp';
import marigold from './marigold.webp';

// Section paintings and props
import divineUnion from './divine-union.webp';
import pillar from './pillar.webp';
import kalash from './kalash.webp';
import lamp from './lamp.webp';
import envelope from './envelope.webp';
import mountains from './mountains.webp';
import potStool from './pot-stool.webp';

// Event medallions, keyed by the event `id` in weddingData.js
import eventThalikettu from './event-thalikettu.webp';
import eventWedding from './event-wedding.webp';
import eventReception from './event-reception.webp';

// Falling rose petals: seven different petals, so no two neighbours look alike.
// Add or remove files freely — the animation uses whatever is listed in `petals` below.
import petal1 from './petals/petal-1.webp';
import petal2 from './petals/petal-2.webp';
import petal3 from './petals/petal-3.webp';
import petal4 from './petals/petal-4.webp';
import petal5 from './petals/petal-5.webp';
import petal6 from './petals/petal-6.webp';
import petal7 from './petals/petal-7.webp';

// Small vector ornament (thin gold line work that must stay crisp at any size)
import flourish from './flourish.svg';

export const video = { hands: handsFilm, handsPoster };

export const petals = [petal1, petal2, petal3, petal4, petal5, petal6, petal7];

export const photos = { groom: photoGroom, bride: photoBride };

export const eventIcons = {
  thalikettu: eventThalikettu,
  wedding: eventWedding,
  reception: eventReception,
};

export const art = {
  coverArch, clouds, handsClasped, coupleScene, coupleSceneLean,
  om, ganesha, shivaParvati, tridentRibbon, tridentDamaru,
  bells, garland,
  lotusCluster, lotusSpray, lotusPond, jasmineBranch, autumnVine, marigold,
  divineUnion, pillar, kalash, lamp, envelope, mountains, potStool,
  flourish,
};
