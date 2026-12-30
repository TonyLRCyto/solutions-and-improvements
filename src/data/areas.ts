import type { PhotoKey } from './photos';

/**
 * Service areas. Regional pages are published; city pages are first drafts.
 *
 * City readiness:
 *  - draft: true      -> content still being reviewed.
 *  - indexReady: false -> never listed in the production sitemap or navigation, and not built in production.
 * Flip indexReady only after the page has genuinely useful local content (for example approved local
 * project photos or owner-confirmed local notes). Do not add city x service combinations.
 */

export interface Region {
  slug: 'indiana' | 'illinois';
  path: string;
  name: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  coverage: string[];
  notes: { title: string; text: string }[];
}

export const regions: Region[] = [
  {
    slug: 'indiana',
    path: '/northwest-indiana-construcion-company',
    name: 'Northwest Indiana',
    short: 'Indiana',
    title: 'Construction & Remodeling Company in Northwest Indiana',
    description:
      'Solutions and Improvements is a Munster-based construction and remodeling company serving Lake and Porter counties, Portage, La Porte and east through South Bend, Indiana.',
    h1: 'Construction & remodeling in Northwest Indiana',
    intro:
      'Founded in 1990 and based in Munster, we work across Lake and Porter counties and east through La Porte and South Bend.',
    coverage: ['Lake County', 'Porter County', 'Portage', 'La Porte', 'East through South Bend'],
    notes: [
      {
        title: 'Consultation & site visit',
        text: 'Our free consultation includes an on-site visit to understand the project and discuss the next steps.',
      },
      {
        title: 'One point of contact',
        text: 'The owner and project manager handle your project directly, from the first visit to the final walkthrough.',
      },
      {
        title: 'Homes and businesses',
        text: 'Residential remodeling is most of what we do here, alongside commercial and multifamily work.',
      },
    ],
  },
  {
    slug: 'illinois',
    path: '/illinois-construction',
    name: 'South Chicagoland, Illinois',
    short: 'Illinois',
    title: 'Construction & Remodeling in South Chicagoland, Illinois',
    description:
      'Solutions and Improvements serves south Chicago-area communities from Lansing to Mokena, Illinois, with remodeling, additions, new construction and commercial work.',
    h1: 'Construction & remodeling in South Chicagoland',
    intro:
      'Just across the state line from Munster, we work in the southern Chicago suburbs from Lansing west to Mokena, and the communities in between.',
    coverage: ['Mokena & Frankfort', 'Orland Park & Tinley Park', 'Homewood & Flossmoor', 'Lansing and the communities in between'],
    notes: [
      {
        title: 'Across the line',
        text: 'Lansing is minutes from our Munster base, so Illinois projects get the same team and the same follow-up.',
      },
      {
        title: 'One point of contact',
        text: 'The owner and project manager handle your project directly, from the first visit to the final walkthrough.',
      },
      {
        title: 'Remodeling to new builds',
        text: 'Kitchens, baths and additions, plus commercial, multifamily and new construction.',
      },
    ],
  },
];

export interface CityJob {
  /** project = a confirmed Solutions job (work only: never the address or the people involved).
   *  example = the kind of work we do here, clearly labeled as an example on the page. */
  kind: 'project' | 'example';
  /** Service slug from services.ts, linked on the card. */
  service: string;
  title: string;
  property: string;
  need: string;
  work: string;
  photo?: PhotoKey;
}

export interface City {
  slug: string;
  path: string;
  name: string;
  state: 'IN' | 'IL';
  region: Region['slug'];
  county: string;
  /** <title> text (the layout appends the company name). Unique per city. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroLead: string;
  /** One short line under the lead, different on every page. */
  heroNote: string;
  heroPhoto?: PhotoKey;
  introTitle: string;
  introParagraphs: string[];
  /** The homes and buildings in this city and what that means for the work. */
  localTitle: string;
  localParagraphs: string[];
  localPhoto?: PhotoKey;
  jobs: CityJob[];
  /** Only from confirmed facts. */
  faqs: { q: string; a: string }[];
  /** Slugs of nearby cities; linked when that page is built. */
  nearby: string[];
  draft: boolean;
  indexReady: boolean;
  /** Internal review notes. Never rendered in production. */
  reviewNotes: string;
}

const cityReview =
  'Community page draft: local content and project details are being reviewed before launch.';

export const cities: City[] = [
  {
    slug: 'munster-in',
    path: '/service-areas/munster-in',
    name: 'Munster',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'Munster, IN Remodeling & Garage Rebuilds',
    metaDescription:
      'Munster is home base for Solutions and Improvements. Kitchen remodels, garage rebuilds, additions and repairs for Munster homes. Free on-site consultation.',
    h1: 'Remodeling and construction in Munster, Indiana',
    heroLead:
      'Solutions and Improvements has been based in Munster since 1990. We remodel kitchens, rebuild garages, add space and handle repairs for homes across town.',
    heroNote: 'Our home base since 1990',
    heroPhoto: 'KI',
    introTitle: 'A Munster company working in Munster',
    introParagraphs: [
      'Munster is where the company started and where our office is. That makes a site visit easy to schedule, and it means the owner and project manager are close by when a question comes up during the job.',
      'Most of our Munster work is for homeowners: kitchens, bathrooms, additions and the repairs that come with an older house. We also take on commercial and multifamily projects in town.',
      'Every project starts the same way. We visit the property, look at what is there now, and talk through what you want to change before anything is priced.',
    ],
    localTitle: 'Munster homes and what they need',
    localParagraphs: [
      'Much of Munster was built in the decades after World War II, so many streets are lined with brick ranches, split-levels and two-story homes on lots where many homes have a detached garage out back.',
      'Houses from that era often have smaller, closed-off kitchens, a single full bathroom and original framing that has to be checked before walls move. We plan for those conditions during the site visit instead of finding them halfway through the job.',
      'Detached garages are a big part of the work here. When one is damaged by fire or weather, the rebuild usually means new framing, a new roof, siding and an overhead door, sized to the lot it sits on.',
    ],
    localPhoto: 'GA',
    jobs: [
      {
        kind: 'project',
        service: 'restoration',
        title: 'Detached garage rebuilt after a fire',
        property: 'A Munster home with a detached garage that was destroyed by fire.',
        need: 'A new garage where the burned one stood.',
        work: 'We rebuilt the garage from the ground up: new framing and roof, tan siding and a white overhead door.',
        photo: 'GB',
      },
      {
        kind: 'project',
        service: 'kitchens',
        title: 'Kitchen remodel with a large island',
        property: 'A home in Munster.',
        need: 'A remodeled kitchen.',
        work: 'The finished kitchen has white cabinets, a large island with seating, pendant lights over the island and stainless appliances.',
        photo: 'KQ',
      },
      {
        kind: 'example',
        service: 'additions',
        title: 'Second-floor addition on a ranch',
        property: 'A one-story Munster home on a lot with no room to build out.',
        need: 'More bedrooms without giving up the back yard.',
        work: 'Check the existing framing and foundation first, then frame a second floor on top, with the roof trusses set by crane.',
      },
    ],
    faqs: [
      {
        q: 'Where is your office?',
        a: 'Our administrative office is in Munster, and the company has been based here since 1990. Site visits happen at your property.',
      },
      {
        q: 'Do you rebuild garages in Munster?',
        a: 'Yes. We have rebuilt a detached garage in Munster after a fire, from the ground up. Tell us what happened and we will come look at it.',
      },
      {
        q: 'Who will I deal with during the project?',
        a: 'The owner, Gabriel Lopez, and the project manager, Andy Lopez, handle your project directly, from the first visit to the final walkthrough.',
      },
      {
        q: 'Do you offer financing?',
        a: 'Ask us about financing through Acorn Finance when we meet.',
      },
    ],
    nearby: ['dyer-in', 'schererville-in', 'st-john-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'st-john-in',
    path: '/service-areas/st-john-in',
    name: 'St. John',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'St. John, IN New Homes & Remodeling',
    metaDescription:
      'New home construction, roof replacement, basements and remodeling for St. John, Indiana. Family-owned contractor since 1990. Free on-site consultation.',
    h1: 'New homes and remodeling in St. John, Indiana',
    heroLead:
      'St. John has grown fast, and its homes need builders who can do both new construction and upkeep. We build new homes, replace roofs, finish basements and remodel.',
    heroNote: 'New construction and upkeep',
    heroPhoto: 'NHW',
    introTitle: 'Building and caring for newer homes',
    introParagraphs: [
      'Much of St. John is newer construction, so the work here is often about two things: building something new, and taking care of a house that is now old enough to need its first big repairs.',
      'We handle new construction from the plans up, and we come back for the work that follows: a roof at the end of its life, a basement that was left unfinished, or a kitchen the owners never quite liked.',
      'Each project starts with a site visit, so the scope is based on the actual house, not on a guess over the phone.',
    ],
    localTitle: 'St. John homes and what they need',
    localParagraphs: [
      'St. John grew from a small town into one of the larger communities in Lake County over the last few decades, with new subdivisions of two-story homes, many with stone fronts and attached garages.',
      'Homes built in the 1990s and early 2000s are reaching the age when the original roof, windows and water heater need replacing. A roof on a two-story house with several gables takes careful planning for safety and for keeping the house dry.',
      'Many of these homes also have large unfinished basements, which can become a family room, an office or a guest suite without adding on.',
    ],
    localPhoto: 'ROOF2',
    jobs: [
      {
        kind: 'example',
        service: 'new-construction',
        title: 'New single-story home on an empty lot',
        property: 'A buildable lot in a residential neighborhood.',
        need: 'A new home built from plans, start to finish.',
        work: 'Lay out the house on the lot, then build in order: foundation, framing, roof and house wrap, then siding, systems and finishes.',
      },
      {
        kind: 'example',
        service: 'roofing',
        title: 'Roof replacement on a two-story home',
        property: 'A two-story home with a stone front and its original shingle roof.',
        need: 'A new roof before the old one started to leak.',
        work: 'Tear off the old shingles, check and repair the roof deck, then install new underlayment, flashing and shingles.',
      },
      {
        kind: 'example',
        service: 'basement-remodeling',
        title: 'Unfinished basement turned into a family room',
        property: 'A newer home with a full basement that was never finished.',
        need: 'A comfortable family room and storage downstairs.',
        work: 'Frame and insulate the walls, run electrical and lighting, then hang and finish drywall and lay new flooring.',
      },
    ],
    faqs: [
      {
        q: 'Do you build new homes in St. John?',
        a: 'Yes. New construction is one of our main services. If you have a lot or a plan, we can visit and talk it through.',
      },
      {
        q: 'Do you replace roofs?',
        a: 'Yes. Roofing is one of our exterior services, along with siding, windows, doors and gutters.',
      },
      {
        q: 'Can you finish a basement?',
        a: 'Yes. Basement remodeling covers framing, drywall, flooring and the electrical work that goes with it.',
      },
      {
        q: 'Do you offer financing?',
        a: 'Ask us about financing through Acorn Finance during the consultation.',
      },
    ],
    nearby: ['schererville-in', 'dyer-in', 'crown-point-in', 'munster-in', 'winfield-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'dyer-in',
    path: '/service-areas/dyer-in',
    name: 'Dyer',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'Dyer, IN Home Additions & Remodeling',
    metaDescription:
      'Room additions, screened porches, kitchens and baths for Dyer, Indiana homes, from a Munster contractor next door. Family-owned since 1990. Free consultation.',
    h1: 'Additions and remodeling in Dyer, Indiana',
    heroLead:
      'Dyer is right next door to our Munster office. We add rooms and porches, remodel kitchens and baths, and handle the repairs that keep a house in good shape.',
    heroNote: 'Next door to our Munster office',
    heroPhoto: 'PORCH',
    introTitle: 'More room without moving',
    introParagraphs: [
      'Many Dyer families like their street and their schools and would rather add on than move. That is where most of our work here starts: a bigger family room, a new bedroom, or a covered porch to use from spring to fall.',
      'An addition has to look like it was always part of the house. That means matching the roof pitch, the siding and the trim, and tying the new floor in with the old one so there is no step or soft spot between them.',
      'Because Dyer borders Munster, the owner can be on site quickly for the first visit and whenever a decision comes up during the build.',
    ],
    localTitle: 'Dyer homes and what they need',
    localParagraphs: [
      'Dyer sits on the Illinois state line along US 30, and most of its homes were built from the 1960s through the 1990s: ranches, raised ranches and two-story houses, many with a good-size back yard.',
      'That back yard is what makes an addition possible. A family room or porch off the back keeps the front of the house as it is, and the yard leaves room for footings and equipment during the build.',
      'Inside, homes from those years often still have their first kitchen and baths. Updating them is a common second project once the extra space is built.',
    ],
    localPhoto: 'PORCH2',
    jobs: [
      {
        kind: 'example',
        service: 'additions',
        title: 'Screened porch addition with its own roof',
        property: 'A ranch with a plain back patio and a deep back yard.',
        need: 'A covered, screened room for summer evenings, without making the house feel dark.',
        work: 'Pour new footings, frame the porch and a gable roof tied into the house, then add screens, siding and trim to match.',
      },
      {
        kind: 'example',
        service: 'additions',
        title: 'Family room added off the kitchen',
        property: 'A two-story home where the family had outgrown the living room.',
        need: 'A larger room next to the kitchen for everyday use.',
        work: 'Check the foundation and the wall being opened, build the addition on new footings, and finish it to match the rooms around it.',
      },
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Hall bathroom brought up to date',
        property: 'A raised ranch with its original hall bathroom.',
        need: 'A new vanity, tile and fixtures, with better light.',
        work: 'Take the room down to the studs where needed, then install new tile, a double vanity, lighting and fixtures.',
      },
    ],
    faqs: [
      {
        q: 'Do you build porch and room additions in Dyer?',
        a: 'Yes. Additions are one of our main services, from screened porches to family rooms and second floors.',
      },
      {
        q: 'How close are you to Dyer?',
        a: 'Very close. Our administrative office is in Munster, which borders Dyer.',
      },
      {
        q: 'Do I get one contact for the whole project?',
        a: 'Yes. The owner and the project manager handle your project directly, from the first visit to the final walkthrough.',
      },
      {
        q: 'How does a project start?',
        a: 'With a free consultation that includes an on-site visit. We look at the house, talk through the work, then define the scope.',
      },
    ],
    nearby: ['munster-in', 'schererville-in', 'st-john-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'crown-point-in',
    path: '/service-areas/crown-point-in',
    name: 'Crown Point',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'Crown Point, IN Kitchen & Bath Remodeling',
    metaDescription:
      'Kitchen and bathroom remodels, home offices and basements for Crown Point, Indiana, in older homes near the square and newer subdivisions. Free consultation.',
    h1: 'Kitchen and bath remodeling in Crown Point, Indiana',
    heroLead:
      'From older houses near the courthouse square to newer subdivisions, we remodel kitchens and bathrooms, finish basements and build home offices in Crown Point.',
    heroNote: 'Older homes and newer subdivisions',
    heroPhoto: 'KBI',
    introTitle: 'Rooms that work for the way you live now',
    introParagraphs: [
      'Most remodeling starts with a room that no longer fits: a kitchen with no place to sit, a bathroom with one sink for two people, or no quiet place to work from home.',
      'We plan the room around how you use it, then handle the work from demolition to the last piece of trim. Cabinets, counters, tile, flooring, lighting and fixtures are all part of the same job.',
      'The owner and project manager are your contacts from the first visit to the final walkthrough.',
    ],
    localTitle: 'Crown Point homes and what they need',
    localParagraphs: [
      'Crown Point is the Lake County seat, and the streets around the historic courthouse square have some of the oldest homes in the area. Farther out, newer subdivisions have larger two-story houses and ranches.',
      'In the older homes, a remodel often means dealing with what is behind the walls: older framing, uneven floors and plumbing that has been changed many times. We check for that during the site visit.',
      'In the newer homes, the structure is usually sound and the goal is the finishes and the layout: a bigger island, a second vanity, or a basement turned into an office.',
    ],
    localPhoto: 'BDV',
    jobs: [
      {
        kind: 'example',
        service: 'kitchens',
        title: 'Kitchen with a new island',
        property: 'An older home near downtown with a small, closed-in kitchen.',
        need: 'An island with seating, more counter space and better light.',
        work: 'Level and patch the floor, then install new cabinets, an island with a dark stone top, pendant lights and new flooring.',
      },
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Primary bathroom with a double vanity',
        property: 'A two-story home in a newer subdivision.',
        need: 'Two sinks, more storage and an easier tub to step into.',
        work: 'Install a double vanity, new tile walls and floor, new lighting and fixtures, and a walk-in tub.',
      },
      {
        kind: 'example',
        service: 'basement-remodeling',
        title: 'Home office in the basement',
        property: 'A ranch with an unfinished basement.',
        need: 'A quiet office away from the main floor.',
        work: 'Frame and insulate the space, add outlets and lighting, then finish the drywall and floor.',
      },
    ],
    faqs: [
      {
        q: 'Do you work on older homes near downtown Crown Point?',
        a: 'Yes. We check the existing framing, floors and plumbing during the site visit so the plan accounts for them.',
      },
      {
        q: 'Do you handle the whole kitchen, or just part of it?',
        a: 'Either. We can remodel the full kitchen or focus on part of it, like the cabinets, counters, island or floors.',
      },
      {
        q: 'Are you licensed and insured?',
        a: 'Yes. Solutions and Improvements is licensed and insured, and family-owned since 1990.',
      },
      {
        q: 'Is the consultation free?',
        a: 'Yes. It includes an on-site visit, and we follow up by phone or message.',
      },
    ],
    nearby: ['winfield-in', 'st-john-in', 'schererville-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'schererville-in',
    path: '/service-areas/schererville-in',
    name: 'Schererville',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'Schererville, IN Bathrooms, Decks & Repairs',
    metaDescription:
      'Bathroom remodels, new decks and railings, kitchens and storm repairs for Schererville, Indiana homes. Family-owned since 1990. Free consultation.',
    h1: 'Bathrooms, decks and remodeling in Schererville, Indiana',
    heroLead:
      'We remodel bathrooms and kitchens, build and rebuild decks, and repair storm damage for Schererville homeowners, with the owner involved from the first visit.',
    heroNote: 'Bathrooms, decks and repairs',
    heroPhoto: 'BBS',
    introTitle: 'Inside and out, one contractor',
    introParagraphs: [
      'Schererville homeowners often come to us with two lists: something inside the house they want to change, like a bathroom, and something outside that needs attention, like a worn deck.',
      'We handle both. Interior remodeling and exterior work are done by the same team, so the schedule, the budget and the questions all go through one place.',
      'The first step is a free consultation with an on-site visit, where we look at what is there now and talk through what you want.',
    ],
    localTitle: 'Schererville homes and what they need',
    localParagraphs: [
      'Schererville grew around the crossing of US 30 and US 41, and most of its neighborhoods were built from the 1970s on: two-story homes, tri-levels and ranches, many with a deck off the back.',
      'Bathrooms from those decades tend to have a tub and shower combination, a single vanity and dated tile. A remodel can bring in a walk-in shower, better storage and brighter light in the same space.',
      'Wood decks of that age often need new boards, posts or railings. Black metal balusters are a popular way to update a railing while keeping the view of the yard.',
    ],
    localPhoto: 'BMT',
    jobs: [
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Walk-in shower with black fixtures',
        property: 'A two-story home with a dated full bathroom upstairs.',
        need: 'A modern bathroom with a large shower and simple, easy-to-clean finishes.',
        work: 'Remove the old tub, build a walk-in shower with white tile and a black-framed glass door, and add a new vanity, mirror and lighting.',
      },
      {
        kind: 'example',
        service: 'decks',
        title: 'Deck railing rebuilt with black balusters',
        property: 'A tri-level with a weathered wood deck off the kitchen.',
        need: 'A safe, solid railing that looks cleaner than the old one.',
        work: 'Check the posts and framing, replace what is worn, then build a new wood rail with black metal balusters.',
      },
      {
        kind: 'example',
        service: 'restoration',
        title: 'Storm damage repaired',
        property: 'A ranch where a fallen tree damaged the roof and gutters.',
        need: 'The damage cleared and the house closed up and repaired.',
        work: 'Remove the debris, repair the roof framing and decking, then replace the shingles and gutters.',
      },
    ],
    faqs: [
      {
        q: 'Can you turn a tub into a walk-in shower?',
        a: 'Yes. Bathroom remodeling is one of our main services, from a new shower to a full remodel.',
      },
      {
        q: 'Do you build or repair decks in Schererville?',
        a: 'Yes. We build new decks and repair or rebuild existing ones, including railings.',
      },
      {
        q: 'Do you repair storm damage?',
        a: 'Yes. Storm and fire damage repair is one of our services, from roofs and siding to rebuilding.',
      },
      {
        q: 'What is the fastest way to reach you?',
        a: 'Call or text (219) 433-4846. Email usually gets a reply within an hour or two.',
      },
    ],
    nearby: ['dyer-in', 'st-john-in', 'munster-in', 'crown-point-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'winfield-in',
    path: '/service-areas/winfield-in',
    name: 'Winfield',
    state: 'IN',
    region: 'indiana',
    county: 'Lake County',
    metaTitle: 'Winfield, IN Garages, New Builds & Additions',
    metaDescription:
      'Detached garages, new construction, additions and decks for Winfield, Indiana properties with room to build. Family-owned since 1990. Free consultation.',
    h1: 'Garages, new builds and additions in Winfield, Indiana',
    heroLead:
      'Winfield lots often have room to build. We frame and build detached garages, new homes, additions and decks, and handle the site work that comes with them.',
    heroNote: 'Room to build',
    heroPhoto: 'GAIR',
    introTitle: 'Building on properties with space',
    introParagraphs: [
      'On a larger lot, the question is often not whether something fits but where it should go. A new garage, a workshop or an addition has to sit well with the house, the driveway and the yard.',
      'We plan the placement with you during the site visit, then handle the work in order: layout, foundation or slab, framing, roof, and finish.',
      'The owner and project manager stay your contacts from the first visit to the final walkthrough.',
    ],
    localTitle: 'Winfield homes and what they need',
    localParagraphs: [
      'Winfield is one of the newer towns in Lake County. It was incorporated in 1993, and much of it is still a mix of open land and newer subdivisions, with larger homes on larger lots.',
      'Newer homes here are usually sound, so the work is more often about adding than fixing: a second garage for vehicles and equipment, a bigger deck, or an addition for a growing family.',
      'Building on open ground also means thinking about drainage and access for equipment, which we look at before anything is staked out.',
    ],
    localPhoto: 'CREW',
    jobs: [
      {
        kind: 'example',
        service: 'framing',
        title: 'Detached garage framed on a new slab',
        property: 'A home on a large lot with only an attached two-car garage.',
        need: 'A separate garage for vehicles, tools and storage.',
        work: 'Pour the slab, frame the walls and roof, then add sheathing, roofing, siding and an overhead door.',
      },
      {
        kind: 'example',
        service: 'additions',
        title: 'Second-story addition',
        property: 'A one-and-a-half-story home that needed more bedrooms.',
        need: 'A full second floor without giving up yard space.',
        work: 'Check the existing structure, frame the new floor and walls, set the roof, then wrap, side and finish the new space.',
      },
      {
        kind: 'example',
        service: 'decks',
        title: 'Larger deck off the back of the house',
        property: 'A newer two-story home with a small builder deck.',
        need: 'A deck big enough for a table and grill.',
        work: 'Remove the old deck, set new footings and framing, then build the deck and a railing with black metal balusters.',
      },
    ],
    faqs: [
      {
        q: 'Do you build detached garages?',
        a: 'Yes. We frame and build detached garages, from the slab to the overhead door.',
      },
      {
        q: 'Do you do new construction in Winfield?',
        a: 'Yes. New construction is one of our main services, along with additions and decks.',
      },
      {
        q: 'Do you handle the framing?',
        a: 'Yes. Framing is one of our structural services, and it is a big part of the garages, additions and new homes we build.',
      },
      {
        q: 'Do you take on commercial work too?',
        a: 'Yes. Along with homes, we take on commercial and multifamily projects.',
      },
    ],
    nearby: ['crown-point-in', 'st-john-in'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'mokena-il',
    path: '/service-areas/mokena-il',
    name: 'Mokena',
    state: 'IL',
    region: 'illinois',
    county: 'Will County',
    metaTitle: 'Mokena, IL New Homes, Garages & Basements',
    metaDescription:
      'New homes, detached garages, finished basements and remodeling for Mokena, IL properties. Family-owned contractor since 1990. Free on-site consultation.',
    h1: 'New homes, garages and remodeling in Mokena, Illinois',
    heroLead:
      'We build new homes and detached garages, finish basements and remodel kitchens and baths for Mokena homeowners, with the owner involved from the first visit.',
    heroNote: 'New builds, garages and basements',
    heroPhoto: 'NHS',
    introTitle: 'Building and finishing in a growing village',
    introParagraphs: [
      'Mokena sits in Will County along I-80, at the western end of the south suburbs we cover. A lot of it has been built in the last few decades, and building is still going on.',
      'That shapes the work we do here. Some owners want to build on a lot they already have. Others have a newer home that is solid but unfinished in places, like a basement that was left as bare concrete.',
      'Solutions and Improvements is a family-owned contractor based in Munster, Indiana. We have been building and remodeling since 1990, and the owner and project manager run each job themselves.',
    ],
    localTitle: 'Mokena homes and what they need',
    localParagraphs: [
      'Many Mokena streets are lined with two-story homes and ranches from the 1980s on, often with full basements and attached garages, on lots with room in the back.',
      'Because the houses are newer, the work is more often about adding than fixing: a detached garage for a second vehicle or a workshop, a finished lower level, or a kitchen updated past its builder-grade finishes.',
      'A detached garage or a new home starts the same way: the site, the slab and the framing. We look at the lot first, then plan the size and layout around how you will use it.',
    ],
    localPhoto: 'GDRONE',
    jobs: [
      {
        kind: 'example',
        service: 'new-construction',
        title: 'New single-story home on an open lot',
        property: 'A buildable lot with no house on it yet.',
        need: 'A new single-family home with an attached garage.',
        work: 'Plan the house with the owner, then build it from the foundation and framing through house wrap, roofing, siding and the finished interior.',
      },
      {
        kind: 'example',
        service: 'framing',
        title: 'Detached garage in the back yard',
        property: 'A two-story home with an attached garage that is too small for a truck and tools.',
        need: 'A second, detached garage with room for a workbench.',
        work: 'Pour the slab, frame the walls and roof, then finish with siding, roofing and an overhead door.',
      },
      {
        kind: 'example',
        service: 'basement-remodeling',
        title: 'Finishing a bare basement',
        property: 'A newer home with a full basement that was never finished.',
        need: 'A family room and a spare bedroom downstairs.',
        work: 'Frame and insulate the walls, add the drywall, ceiling and flooring, and bring the lighting and outlets in line with the new rooms.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Mokena?',
        a: 'Yes. Mokena is the western end of our regular South Chicagoland service area, which runs from Lansing to Mokena.',
      },
      {
        q: 'Do you build new homes?',
        a: 'Yes. New construction is one of our main services, along with additions, kitchens and bathrooms.',
      },
      {
        q: 'Is the consultation free?',
        a: 'Yes. The consultation is free and includes an on-site visit, so we can see the lot or the house in person.',
      },
      {
        q: 'Do you offer financing?',
        a: 'Ask us about financing through Acorn Finance when you request your consultation.',
      },
    ],
    nearby: ['frankfort-il', 'orland-park-il', 'tinley-park-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'frankfort-il',
    path: '/service-areas/frankfort-il',
    name: 'Frankfort',
    state: 'IL',
    region: 'illinois',
    county: 'Will County',
    metaTitle: 'Frankfort, IL Bathrooms, Kitchens & Interiors',
    metaDescription:
      'Bathroom and kitchen remodels, new flooring and interior updates for Frankfort, IL homes. Family-owned since 1990. Free consultation with an on-site visit.',
    h1: 'Bathroom, kitchen and interior remodeling in Frankfort, Illinois',
    heroLead:
      'We remodel bathrooms and kitchens, put in new flooring and update interiors for Frankfort homeowners, with one point of contact from the first visit to the final walkthrough.',
    heroNote: 'Bathrooms, kitchens and interiors',
    heroPhoto: 'B1',
    introTitle: 'Updating the inside of Frankfort homes',
    introParagraphs: [
      'Frankfort is a Will County village with an older downtown at its center and newer subdivisions around it. Many of its homes are well built and well kept, and the owners want the inside to catch up.',
      'Most of our work here is interior: a primary bathroom brought up to date, a kitchen with a better layout, or new flooring through the main floor.',
      'We are a family-owned company based in Munster, Indiana, working across the south suburbs since 1990. Owner Gabriel and project manager Andy handle each project directly.',
    ],
    localTitle: 'Frankfort homes and what they need',
    localParagraphs: [
      'Homes near the old downtown are older and often smaller. Farther out, most houses are two-story homes from the 1980s through the 2000s, many with large primary suites.',
      'In those newer houses, the bathrooms and kitchens are often the first rooms to look dated: cultured marble tops, a tub nobody uses and carpet in rooms that would work better with hard flooring.',
      'Interior updates can be done one room at a time or together. Doing the flooring and the kitchen as one project avoids tearing up new work later, and we plan the order of the trades so it goes smoothly.',
    ],
    localPhoto: 'FLOOR',
    jobs: [
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Primary bathroom with a glass walk-in shower',
        property: 'A two-story home with a dated primary bathroom and a large corner tub.',
        need: 'A bigger walk-in shower and a cleaner, brighter room.',
        work: 'Remove the tub and old shower, then tile a new walk-in shower with a glass enclosure, and put in a new vanity top and floor tile.',
      },
      {
        kind: 'example',
        service: 'flooring-installation',
        title: 'New flooring through the main floor',
        property: 'A home with a mix of carpet, tile and worn wood on the main floor.',
        need: 'One continuous floor from the entry to the kitchen.',
        work: 'Remove the old flooring, prepare the subfloor, then install the new floor and trim through every room on the level.',
      },
      {
        kind: 'example',
        service: 'kitchens',
        title: 'Kitchen with a new island',
        property: 'A kitchen with good space but an awkward layout and old cabinets.',
        need: 'An island with seating, new cabinets and better lighting.',
        work: 'Plan the new layout with the owner, then install the cabinets, island, counters and pendant lights.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Frankfort?',
        a: 'Yes. Frankfort is part of our South Chicagoland service area, along with Mokena, Tinley Park and Orland Park.',
      },
      {
        q: 'Can you remodel one room at a time?',
        a: 'Yes. We take on single rooms like a bathroom, as well as larger projects that cover several rooms at once.',
      },
      {
        q: 'Who will I deal with during the project?',
        a: 'Owner Gabriel Lopez and project manager Andy Lopez handle the project directly, from the first visit to the final walkthrough.',
      },
      {
        q: 'How do I get started?',
        a: 'Request a free consultation, or call or text (219) 433-4846. The consultation includes an on-site visit.',
      },
    ],
    nearby: ['mokena-il', 'tinley-park-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'orland-park-il',
    path: '/service-areas/orland-park-il',
    name: 'Orland Park',
    state: 'IL',
    region: 'illinois',
    county: 'Cook & Will counties',
    metaTitle: 'Orland Park, IL Kitchens, Basements & Additions',
    metaDescription:
      'Kitchen remodels, basement finishing, additions and storm repairs for Orland Park, IL homes. Family-owned since 1990. Free consultation with an on-site visit.',
    h1: 'Remodeling and additions in Orland Park, Illinois',
    heroLead:
      'We remodel kitchens and baths, finish basements, build additions and repair storm damage for Orland Park homeowners, with the owner involved from the first visit.',
    heroNote: 'Kitchens, basements and additions',
    heroPhoto: 'K2',
    introTitle: 'Updating the homes Orland Park grew up with',
    introParagraphs: [
      'Orland Park is one of the larger suburbs southwest of Chicago, and most of its homes are now old enough that their kitchens, baths and basements are ready for a second life.',
      'That is the kind of work we do here: opening up a kitchen, turning an unfinished basement into usable space, or adding a room when the family needs more of it.',
      'We are a family-owned company based just across the state line in Munster, Indiana, and we have been doing this work since 1990.',
    ],
    localTitle: 'Orland Park homes and what they need',
    localParagraphs: [
      'Much of Orland Park was built from the 1970s through the 2000s, so many streets are lined with two-story homes, split-levels and ranches with attached garages and full basements.',
      'Homes from those years often have kitchens closed off from the family room, builder-grade baths and basements that were never finished. Each of those can be updated without changing the outside of the house.',
      'When more space is needed, an addition has to match the existing roofline and siding so it looks like it was always there. We check the framing and foundation first, then plan the new space around them.',
    ],
    localPhoto: 'BAR',
    jobs: [
      {
        kind: 'example',
        service: 'kitchens',
        title: 'Opening a kitchen to the family room',
        property: 'A two-story home with a kitchen walled off from the family room next to it.',
        need: 'One open room with an island, new cabinets and better light.',
        work: 'Check what the wall is carrying before it comes out, then build the new kitchen around an island with seating and pendant lights.',
      },
      {
        kind: 'example',
        service: 'basement-remodeling',
        title: 'Finished basement with a custom bar',
        property: 'A home with a full, unfinished basement.',
        need: 'A family room downstairs with a built-in bar.',
        work: 'Frame and finish the walls and ceiling, then build a custom wood bar with a raised top and paneled front.',
      },
      {
        kind: 'example',
        service: 'restoration',
        title: 'Roof and siding repair after a storm',
        property: 'A split-level home with storm damage to the roof and siding.',
        need: 'The damaged roofing and siding repaired before more water gets in.',
        work: 'Look over the damage on site, define the repair scope, then replace the damaged roofing and siding.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Illinois?',
        a: 'Yes. We are based in Munster, Indiana, just across the state line, and we work in the south Chicago suburbs from Lansing west to Mokena, including Orland Park.',
      },
      {
        q: 'Can you finish a basement?',
        a: 'Yes. Basement remodeling is one of our services, from finished walls and ceilings to custom built-ins like a bar.',
      },
      {
        q: 'Can you repair storm damage?',
        a: 'Yes. Storm and fire damage repair is one of our services, from roofs, siding and windows to rebuilding a garage.',
      },
      {
        q: 'How do I get started?',
        a: 'Request a free consultation. It includes an on-site visit, and we follow up by phone or message.',
      },
    ],
    nearby: ['tinley-park-il', 'mokena-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'tinley-park-il',
    path: '/service-areas/tinley-park-il',
    name: 'Tinley Park',
    state: 'IL',
    region: 'illinois',
    county: 'Cook & Will counties',
    metaTitle: 'Tinley Park, IL Bathrooms, Garages & Additions',
    metaDescription:
      'Bathroom remodels, garage rebuilds, second-story additions and repairs for Tinley Park, IL homes from a family-owned contractor. Free on-site consultation.',
    h1: 'Bathrooms, garages and additions in Tinley Park, Illinois',
    heroLead:
      'From a walk-in shower to a garage rebuilt after a fire, we handle remodels, additions and repairs for Tinley Park homes, with one point of contact from start to finish.',
    heroNote: 'One point of contact, start to finish',
    heroPhoto: 'BS',
    introTitle: 'Practical work for Tinley Park homeowners',
    introParagraphs: [
      'Tinley Park sits on the south edge of Cook County and reaches into Will County. Its homes range from older ranches to newer two-story houses, and each age of house needs different work.',
      'We take on bathroom remodels, kitchens, additions and repairs, along with the less common jobs, like rebuilding a garage or putting a second floor on a one-story home.',
      'The owner and project manager handle the work directly, so you talk to the same people at the first visit, during the build and at the final walkthrough.',
    ],
    localTitle: 'Tinley Park homes and what they need',
    localParagraphs: [
      'The older parts of Tinley Park have many brick and frame ranches with small bathrooms and smaller garages. Newer subdivisions have larger two-story homes with attached garages.',
      'In the older homes, the work is often about making small rooms work better: a tub replaced with a walk-in shower, or a bathroom rebuilt down to the studs. In the newer ones, it is more often finishes and layout.',
      'A one-story house with no room to build out can still grow up. A second-floor addition needs the existing walls and foundation checked first, and the roof framing is usually set by crane.',
    ],
    localPhoto: 'ADD2',
    jobs: [
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Tub replaced with a walk-in shower',
        property: 'A ranch with one full bathroom and an old tub and shower.',
        need: 'A walk-in shower that is easier to step into.',
        work: 'Remove the tub, rebuild the shower area with white subway tile, a frameless glass door and new fixtures.',
      },
      {
        kind: 'example',
        service: 'restoration',
        title: 'Detached garage rebuilt after a fire',
        property: 'A home with a detached garage damaged beyond repair by fire.',
        need: 'The old structure removed and a new garage built in its place.',
        work: 'Clear the site, then rebuild from the ground up: framing, roof, siding and a new overhead door.',
      },
      {
        kind: 'example',
        service: 'additions',
        title: 'Second-floor addition on a one-story home',
        property: 'A one-story house on a lot without room to build out.',
        need: 'More bedrooms without losing yard space.',
        work: 'Check the framing and foundation, frame the new floor on top and set the roof trusses by crane.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Tinley Park?',
        a: 'Yes. Tinley Park is part of our south Chicagoland service area, a short drive from our base in Munster, Indiana.',
      },
      {
        q: 'Can you replace a tub with a walk-in shower?',
        a: 'Yes. Bathroom remodels are one of our main services, from a new shower to a full bathroom rebuilt down to the studs.',
      },
      {
        q: 'Are you licensed and insured?',
        a: 'Yes. Solutions and Improvements is licensed and insured, and family-owned since 1990.',
      },
      {
        q: 'What is the fastest way to reach you?',
        a: 'Call or text (219) 433-4846. Email usually gets a reply within an hour or two.',
      },
    ],
    nearby: ['orland-park-il', 'mokena-il', 'flossmoor-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'homewood-il',
    path: '/service-areas/homewood-il',
    name: 'Homewood',
    state: 'IL',
    region: 'illinois',
    county: 'Cook County',
    metaTitle: 'Homewood, IL Roofing, Repairs & Remodeling',
    metaDescription:
      'Roof replacement, storm repairs, bathroom remodels and home updates for Homewood, IL from a family-owned contractor based in nearby Munster. Free consultation.',
    h1: 'Roofing, repairs and remodeling in Homewood, Illinois',
    heroLead:
      'We replace roofs, repair storm damage and remodel bathrooms and kitchens for Homewood homeowners, a short drive from our base in Munster.',
    heroNote: 'Roofs, repairs and remodels',
    heroPhoto: 'A',
    introTitle: 'Keeping established homes in good shape',
    introParagraphs: [
      'Homewood is an established Cook County suburb, close to our office just across the state line. Many of its homes have been standing for decades and have been well cared for.',
      'Homes of that age need two kinds of work: the outside kept sound, like the roof, and the inside updated, like a bathroom that has not changed since it was built.',
      'Solutions and Improvements is family-owned and has been working since 1990. We are licensed and insured, and the owner and project manager run each job themselves.',
    ],
    localTitle: 'Homewood homes and what they need',
    localParagraphs: [
      'Much of Homewood was built in the years after World War II, so there are many brick and frame ranches, split-levels and modest two-story homes on tree-lined streets.',
      'Roofs on houses of that age have usually been replaced before, sometimes more than once, and the decking underneath deserves a look when the next one goes on.',
      'Mature trees are part of what makes these streets pleasant, but they also bring storm damage: a fallen limb through a roof or gutters torn loose. Repairs start with a look at what was damaged, inside and out.',
    ],
    localPhoto: 'ROOF',
    jobs: [
      {
        kind: 'example',
        service: 'roofing',
        title: 'Full roof replacement on a ranch',
        property: 'A brick ranch with an aging shingle roof and worn flashing.',
        need: 'A new roof before the next winter.',
        work: 'Tear off the old shingles, check and repair the roof deck, then install new underlayment, flashing and architectural shingles.',
      },
      {
        kind: 'example',
        service: 'restoration',
        title: 'Repairs after a tree limb came down',
        property: 'A two-story home where a storm brought a large limb down on the roof.',
        need: 'The roof made watertight again and the damage repaired.',
        work: 'Remove the debris, repair the damaged framing and roof deck, then replace the shingles, gutters and any damaged siding.',
      },
      {
        kind: 'example',
        service: 'bathrooms',
        title: 'Original bathroom rebuilt',
        property: 'A ranch with its original small bathroom and tile.',
        need: 'A modern bathroom in the same footprint.',
        work: 'Take the room down to the studs, then build it back with new tile, a new tub or shower, a vanity and lighting.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Homewood?',
        a: 'Yes. Homewood is part of our South Chicagoland service area and close to our office in Munster, Indiana.',
      },
      {
        q: 'Do you replace roofs?',
        a: 'Yes. Roofing is one of our services, from repairs to full replacements.',
      },
      {
        q: 'Can you repair storm damage?',
        a: 'Yes. Storm and fire damage repair is one of our services, from roofs, siding and windows to rebuilding a garage.',
      },
      {
        q: 'Are you licensed and insured?',
        a: 'Yes. Solutions and Improvements is licensed and insured, and family-owned since 1990.',
      },
    ],
    nearby: ['flossmoor-il', 'tinley-park-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
  {
    slug: 'flossmoor-il',
    path: '/service-areas/flossmoor-il',
    name: 'Flossmoor',
    state: 'IL',
    region: 'illinois',
    county: 'Cook County',
    metaTitle: 'Flossmoor, IL Additions, Remodeling & Repairs',
    metaDescription:
      'Home additions, kitchen and bath remodels and storm repairs for Flossmoor, IL homes on wooded lots. Family-owned contractor since 1990. Free consultation.',
    h1: 'Additions, remodeling and repairs in Flossmoor, Illinois',
    heroLead:
      'We build additions, remodel kitchens and baths and repair storm damage for Flossmoor homeowners, with the owner involved from the first visit.',
    heroNote: 'Additions, remodels and repairs',
    heroPhoto: 'ADD',
    introTitle: 'Work that fits Flossmoor homes',
    introParagraphs: [
      'Flossmoor is a Cook County village known for mature trees and larger homes on wooded lots. Many owners here love their house and would rather add on or update than move.',
      'That is where we come in: an addition that matches the house, a kitchen or bath brought up to date, or repairs when a storm brings a tree down.',
      'We are a family-owned contractor based in Munster, Indiana, building and remodeling since 1990. You deal with the owner and project manager directly.',
    ],
    localTitle: 'Flossmoor homes and what they need',
    localParagraphs: [
      'Flossmoor has a wide range of home ages and styles, from older houses with plaster walls to newer homes from the last few decades, many of them on generous, wooded lots.',
      'An addition on a house like this has to look like it belongs: the same roof pitch, matching siding or brick, and windows in line with the rest. We check the existing framing and foundation before any design is final.',
      'Tall trees close to the house are part of the setting, and they also mean storm damage can be serious. After a storm, we look at the roof, framing, gutters and siding before we define the repair.',
    ],
    localPhoto: 'STORM',
    jobs: [
      {
        kind: 'example',
        service: 'additions',
        title: 'Second-floor addition over the main level',
        property: 'A two-story home with bedrooms that no longer fit a growing family.',
        need: 'More bedrooms upstairs without building out into the wooded yard.',
        work: 'Check the framing and foundation, frame the new space on top of the house and set the roof framing by crane.',
      },
      {
        kind: 'example',
        service: 'kitchens',
        title: 'Kitchen remodel in an older home',
        property: 'An older home with a closed-off kitchen and dated cabinets.',
        need: 'A brighter kitchen with more counter space and an island.',
        work: 'Remove the old cabinets and counters, update the wiring and lighting, then install new cabinets, counters and an island.',
      },
      {
        kind: 'example',
        service: 'restoration',
        title: 'Roof and framing repair after a tree fell',
        property: 'A home where a storm dropped a large tree onto the roof.',
        need: 'The tree removed and the house closed up and repaired.',
        work: 'Look over the damage on site, repair the roof framing and deck, then replace the roofing, gutters and damaged siding.',
      },
    ],
    faqs: [
      {
        q: 'Do you work in Flossmoor?',
        a: 'Yes. Flossmoor is part of our South Chicagoland service area, next to Homewood and a short drive from our base in Munster.',
      },
      {
        q: 'Can an addition match my house?',
        a: 'Yes. We plan additions to match the existing roofline, siding and windows, and we check the framing and foundation first.',
      },
      {
        q: 'Is the consultation free?',
        a: 'Yes. The consultation is free and includes an on-site visit.',
      },
      {
        q: 'What is the fastest way to reach you?',
        a: 'Call or text (219) 433-4846. Email usually gets a reply within an hour or two.',
      },
    ],
    nearby: ['homewood-il', 'tinley-park-il'],
    draft: true,
    indexReady: false,
    reviewNotes: cityReview,
  },
];

export const regionBySlug = (slug: Region['slug']) => regions.find((r) => r.slug === slug)!;
