/**
 * Approved project photographs (see docs/ASSET-MAP.md).
 * Captions are factual limits from the owner: do not add towns, scopes or stories here
 * unless they have been confirmed.
 * 2026-11-13: Tony supplied the garage, addition, East Chicago and Munster kitchen photos. Towns come from
 * his file names and his messages (Munster garage rebuild, East Chicago new home built from scratch).
 */
import type { ImageMetadata } from 'astro';
import roofingA from '../assets/photos/roofing-opening-A-v3.jpg';
import bathroomB1 from '../assets/photos/bathroom-detail-B1.jpg';
import kitchenK1 from '../assets/photos/kitchen-feature-K1.jpg';
import kitchenK2 from '../assets/photos/kitchen-wide-K2.jpg';
import framingWide from '../assets/photos/framing-progress-C-desktop.jpg';
import framingTall from '../assets/photos/framing-progress-C-phone.jpg';
import framingFull from '../assets/photos/framing-progress-C-full.jpg';
import garageBefore from '../assets/photos/garage-before-munster.jpg';
import garageAfter from '../assets/photos/garage-after-munster.jpg';
import additionCrane from '../assets/photos/addition-second-floor-crane.jpg';
import newHomeEC from '../assets/photos/new-home-east-chicago.jpg';
import kitchenIsland from '../assets/photos/kitchen-munster-island.jpg';
import kitchenQuartz from '../assets/photos/kitchen-munster-quartz.jpg';
import bathShower from '../assets/photos/bathroom-walk-in-shower.jpg';
import basementBar from '../assets/photos/basement-bar.jpg';
import porchFraming from '../assets/photos/addition-screened-porch-framing.jpg';
import porchFinished from '../assets/photos/addition-screened-porch-finished.jpg';
import kitchenBlackIsland from '../assets/photos/kitchen-black-island.jpg';
import bathDoubleVanity from '../assets/photos/bathroom-double-vanity.jpg';
import newHomeWrapped from '../assets/photos/new-home-framed-wrapped.jpg';
import roofTwoStory from '../assets/photos/roof-two-story-stone.jpg';
import bathBlackShower from '../assets/photos/bathroom-black-frame-shower.jpg';
import garageAerial from '../assets/photos/garage-framing-aerial.jpg';
import crewFraming from '../assets/photos/crew-framing-walls.jpg';
import secondStoryWrapped from '../assets/photos/addition-second-story-wrapped.jpg';
import newHomeStreet from '../assets/photos/new-home-street-view.jpg';
import ownerOnSite from '../assets/photos/owner-gabriel-on-site.jpg';
import openFloor from '../assets/photos/interior-open-floor.jpg';
import garageFramingInside from '../assets/photos/garage-framing-inside.jpg';
import garageFramingRoof from '../assets/photos/garage-framing-roof.jpg';
import garageFramingDrone from '../assets/photos/garage-framing-drone.jpg';
import roofShingles from '../assets/photos/roof-new-shingles.jpg';
import stormTree from '../assets/photos/storm-tree-damage.jpg';
import garageDriveway from '../assets/photos/garage-new-driveway.jpg';
import houseDemolition from '../assets/photos/house-demolition.jpg';
import storefront from '../assets/photos/commercial-storefront.jpg';
import bathMarble from '../assets/photos/bathroom-marble-tile.jpg';
import bathDoubleVanityWide from '../assets/photos/bathroom-double-vanity-wide.jpg';

export type PhotoCategory =
  | 'New construction'
  | 'Additions'
  | 'Kitchens'
  | 'Bathrooms'
  | 'Interiors'
  | 'Restoration'
  | 'Basements'
  | 'Roofing'
  | 'Concrete'
  | 'Commercial'
  | 'In progress';

export interface Photo {
  id: string;
  src: ImageMetadata;
  /** Short factual caption shown to visitors. */
  caption: string;
  /** Descriptive alternative text. */
  alt: string;
  category: PhotoCategory;
  /** Where to keep the photo centered when a frame crops it (CSS object-position), e.g. '50% 35%'. */
  focus?: string;
  /** Same, for phones only (up to 47.5em wide). Falls back to focus. */
  focusMobile?: string;
  /** Shown in the Projects gallery. Alternate crops of the same photo are not repeated there. */
  inGallery: boolean;
}

export const photos = {
  EC: {
    id: 'EC',
    src: newHomeEC,
    caption: 'New home built from scratch · East Chicago, IN',
    alt: 'New single-story home with blue siding, a stone base and a covered front porch with white columns',
    category: 'New construction',
    inGallery: true,
  },
  ADD: {
    id: 'ADD',
    focus: '42% 50%',
    src: additionCrane,
    caption: 'Second-floor addition in progress',
    alt: 'Second-floor addition being framed on a two-story house, with roof trusses set and a crane on site',
    category: 'Additions',
    inGallery: true,
  },
  GA: {
    id: 'GA',
    src: garageAfter,
    caption: 'Garage rebuilt after a fire · Munster, IN',
    alt: 'Rebuilt detached garage with tan siding, a white overhead door and a new concrete apron',
    category: 'Restoration',
    inGallery: true,
  },
  GB: {
    id: 'GB',
    focus: '50% 72%',
    src: garageBefore,
    caption: 'The same garage after the fire, before the rebuild',
    alt: 'Burned remains of a detached garage and a vehicle, with charred framing and debris on the driveway',
    category: 'Restoration',
    inGallery: false,
  },
  KI: {
    id: 'KI',
    src: kitchenIsland,
    caption: 'Kitchen remodel · Munster, IN',
    alt: 'White kitchen with a large island, bar stools, pendant lights and stainless appliances',
    category: 'Kitchens',
    inGallery: true,
  },
  KQ: {
    id: 'KQ',
    focus: '50% 62%',
    src: kitchenQuartz,
    caption: 'Kitchen remodel · Munster, IN',
    alt: 'Kitchen with a black quartz island, white cabinets, a stainless range hood and wood floors',
    category: 'Kitchens',
    inGallery: true,
  },
  BS: {
    id: 'BS',
    src: bathShower,
    caption: 'Walk-in shower',
    alt: 'Walk-in shower with white subway tile, a frameless glass door and black fixtures',
    category: 'Bathrooms',
    inGallery: true,
  },
  BAR: {
    id: 'BAR',
    src: basementBar,
    caption: 'Custom basement bar in progress',
    alt: 'Custom wood basement bar being built, with a raised top and paneled front',
    category: 'Basements',
    inGallery: true,
  },
  A: {
    id: 'A',
    src: roofingA,
    caption: 'Roofing project',
    alt: 'Two-story house with gray shingle siding, stone entry and a dark asphalt shingle roof',
    category: 'Roofing',
    inGallery: true,
  },
  K1: {
    id: 'K1',
    src: kitchenK1,
    caption: 'Kitchen remodel · Munster, IN',
    alt: 'Kitchen with white tile wall, dark floating shelves, black range hood and marble-look counters',
    category: 'Kitchens',
    inGallery: true,
  },
  K2: {
    id: 'K2',
    src: kitchenK2,
    caption: 'Kitchen view',
    alt: 'Kitchen with white shaker cabinets, a dark island, marble-look backsplash, pendant lights and light wood-look floor',
    category: 'Kitchens',
    inGallery: true,
  },
  B1: {
    id: 'B1',
    src: bathroomB1,
    caption: 'Bathroom detail',
    alt: 'Bathroom with marble-look floor tile, a glass walk-in shower with black hardware and a marble-look vanity top',
    category: 'Bathrooms',
    inGallery: true,
  },
  C: {
    id: 'C',
    src: framingFull,
    caption: 'Framing in progress',
    alt: 'Open wood wall and roof framing on a slab, with sawhorses, a ladder and stacked lumber',
    category: 'In progress',
    inGallery: true,
  },
  Cwide: {
    id: 'C-wide',
    src: framingWide,
    caption: 'Framing in progress',
    alt: 'Wood wall and roof framing in progress on a building under construction',
    category: 'In progress',
    inGallery: false,
  },
  Ctall: {
    id: 'C-tall',
    src: framingTall,
    caption: 'Framing in progress',
    alt: 'Wood framing in progress on a building under construction',
    category: 'In progress',
    inGallery: false,
  },
  /* Provisional city-page photos (2026-12-15). Real Solutions jobs from the Showcase folders and the
     2026-11-24 picks, cropped only. Tony: OK to use for the preview; towns are not confirmed, so captions
     and alt text never name a city. */
  PORCH: {
    id: 'PORCH',
    src: porchFraming,
    caption: 'Screened porch addition, framed',
    alt: 'Owner Gabriel Lopez on site at a framed porch addition with a new gable roof',
    category: 'Additions',
    inGallery: false,
  },
  PORCH2: {
    id: 'PORCH2',
    src: porchFinished,
    caption: 'Screened porch addition, finished',
    alt: 'Finished screened porch addition with navy siding, white trim and a small wood step, on the back of a ranch house',
    category: 'Additions',
    inGallery: true,
  },
  KBI: {
    id: 'KBI',
    focus: '50% 58%',
    src: kitchenBlackIsland,
    caption: 'Kitchen remodel',
    alt: 'Kitchen with white cabinets, a white island with a black stone top, pendant lights and light wood floors',
    category: 'Kitchens',
    inGallery: true,
  },
  BDV: {
    id: 'BDV',
    focus: '50% 55%',
    src: bathDoubleVanity,
    caption: 'Bathroom remodel',
    alt: 'Bathroom with a gray double vanity, white subway tile and a walk-in tub',
    category: 'Bathrooms',
    inGallery: true,
  },
  NHW: {
    id: 'NHW',
    focus: '50% 35%',
    src: newHomeWrapped,
    caption: 'New home, framed and wrapped',
    alt: 'New single-story home framed and covered in house wrap, behind a temporary construction fence',
    category: 'New construction',
    inGallery: true,
  },
  ROOF2: {
    id: 'ROOF2',
    src: roofTwoStory,
    caption: 'Roof replacement',
    alt: 'Two-story home with gray siding, a stone front and a new dark shingle roof',
    category: 'Roofing',
    inGallery: true,
  },
  BBS: {
    id: 'BBS',
    src: bathBlackShower,
    caption: 'Bathroom remodel',
    alt: 'Bathroom with a black-framed glass shower, a black metal vanity and a round mirror',
    category: 'Bathrooms',
    inGallery: true,
  },
  GAIR: {
    id: 'GAIR',
    src: garageAerial,
    caption: 'Detached garage framing, from above',
    alt: 'Aerial view of a detached garage being framed in a back yard',
    category: 'In progress',
    inGallery: true,
  },
  CREW: {
    id: 'CREW',
    src: crewFraming,
    caption: 'Our crew framing walls',
    alt: 'Crew members in hard hats and safety vests measuring lumber inside new wall framing',
    category: 'In progress',
    inGallery: true,
  },
  ADD2: {
    id: 'ADD2',
    focus: '50% 30%',
    src: secondStoryWrapped,
    caption: 'Second-story addition, framed and wrapped',
    alt: 'Second story added on top of a brick house, wrapped and ready for siding, with a company yard sign in front',
    category: 'Additions',
    inGallery: true,
  },
  /* 2026-12-30: the rest of the approved 2026-11-24 picks (Tony: use them now, add project details later).
     Projects 15 (deck) and 16 (garage siding) were dropped. Captions stay factual: no towns or scopes
     that Solutions has not confirmed. */
  NHS: {
    id: 'NHS',
    src: newHomeStreet,
    caption: 'New home, framed and wrapped',
    alt: 'New single-story home with three front gables, covered in house wrap behind a construction fence, with a Solutions and Improvements sign',
    category: 'New construction',
    inGallery: true,
  },
  OWNER: {
    id: 'OWNER',
    src: ownerOnSite,
    caption: 'Owner Gabriel Lopez on site',
    alt: 'Owner Gabriel Lopez talking with a homeowner on a new screened porch',
    category: 'Additions',
    inGallery: false,
  },
  FLOOR: {
    id: 'FLOOR',
    src: openFloor,
    caption: 'Open main floor with new flooring',
    alt: 'Open main floor with new light wood flooring, white walls and a staircase at the back',
    category: 'Interiors',
    inGallery: true,
  },
  FRAME: {
    id: 'FRAME',
    src: garageFramingInside,
    caption: 'Detached garage framing',
    alt: 'Inside a detached garage being framed, with sheathed walls, open roof rafters and a ladder',
    category: 'In progress',
    inGallery: false,
  },
  FRAME2: {
    id: 'FRAME2',
    src: garageFramingRoof,
    caption: 'Detached garage framing',
    alt: 'Garage walls and roof rafters framed on a new slab, with sawhorses and lumber on the floor',
    category: 'In progress',
    inGallery: true,
  },
  GDRONE: {
    id: 'GDRONE',
    src: garageFramingDrone,
    caption: 'Detached garage framing, from above',
    alt: 'Drone view of a detached garage being framed in a back yard, among neighboring houses',
    category: 'In progress',
    inGallery: false,
  },
  ROOF: {
    id: 'ROOF',
    src: roofShingles,
    caption: 'New shingle roof',
    alt: 'New gray architectural shingles on a sloped roof',
    category: 'Roofing',
    inGallery: false,
  },
  STORM: {
    id: 'STORM',
    src: stormTree,
    caption: 'Storm damage: a tree down on a house',
    alt: 'Large tree fallen onto the roof of a two-story house after a storm',
    category: 'Restoration',
    inGallery: false,
  },
  CONC: {
    id: 'CONC',
    src: garageDriveway,
    caption: 'Detached garage and new concrete driveway',
    alt: 'Detached garage with tan siding and a white overhead door, behind a new concrete driveway',
    category: 'Concrete',
    inGallery: true,
  },
  DEMO: {
    id: 'DEMO',
    src: houseDemolition,
    caption: 'House demolition',
    alt: 'Excavator tearing down a damaged house, with a dump trailer and debris on the lot',
    category: 'In progress',
    inGallery: false,
  },
  STORE: {
    id: 'STORE',
    src: storefront,
    caption: 'Commercial storefront repair in progress',
    alt: 'Brick storefront with new black-framed windows, scaffolding and plywood, during repairs',
    category: 'Commercial',
    inGallery: true,
  },
  BMT: {
    id: 'BMT',
    focus: '50% 60%',
    src: bathMarble,
    caption: 'Bathroom remodel',
    alt: 'Small bathroom with marble-look shower tile, a window in the shower and a navy vanity',
    category: 'Bathrooms',
    inGallery: true,
  },
  BDVW: {
    id: 'BDVW',
    src: bathDoubleVanityWide,
    caption: 'Bathroom remodel',
    alt: 'Gray double vanity with a white top, beside a walk-in tub',
    category: 'Bathrooms',
    inGallery: false,
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Projects gallery, best first. Alternate crops of the same photo are left out. */
const galleryOrder: PhotoKey[] = [
  'EC', 'NHS', 'NHW', 'PORCH2', 'ADD', 'ADD2', 'GA', 'CONC', 'KBI', 'KI', 'KQ', 'K1', 'K2',
  'BBS', 'BDV', 'BS', 'BMT', 'B1', 'FLOOR', 'BAR', 'ROOF2', 'A', 'STORE', 'GAIR', 'FRAME2', 'CREW', 'C',
];
export const galleryPhotos: Photo[] = galleryOrder.map((k) => photos[k]);
