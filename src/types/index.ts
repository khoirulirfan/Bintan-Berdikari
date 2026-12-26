// ─── Core Content Types for Bintan Berdikari ───────────────────────────────

export type Category =
  | 'alam'
  | 'budaya'
  | 'kuliner'
  | 'sejarah'
  | 'umkm'
  | 'ekowisata'
  | 'desa'
  | 'aktivitas'

export type StoryCategory =
  | 'people'
  | 'culture'
  | 'food'
  | 'nature'
  | 'history'
  | 'community'
  | 'kkn-journal'

export type FoodCategory =
  | 'makanan'
  | 'seafood'
  | 'jajanan'
  | 'minuman'
  | 'traditional'

export interface Coordinates {
  lat: number
  lng: number
  isPlaceholder?: boolean
}

export interface ImageAsset {
  src: string
  alt: string
  caption?: string
  credit?: string
  isPending?: boolean // true = "[Photo documentation pending]"
}

// ─── Destination ─────────────────────────────────────────────────────────────

export interface Destination {
  id: string
  slug: string
  name: string
  nameLocal?: string
  category: Category[]
  district: string
  village?: string
  shortDescription: string
  description: string
  heroImage: ImageAsset
  gallery: ImageAsset[]
  coordinates?: Coordinates
  story?: string
  whyItMatters?: string
  activities?: string[]
  localFoodNearby?: string[]
  community?: string
  sustainabilityNotes?: string
  bestTimeToVisit?: string
  gettingThere?: string
  status: 'published' | 'placeholder' | 'draft'
  relatedStories?: string[] // story slugs
  relatedDestinations?: string[] // destination slugs
}

// ─── Story ───────────────────────────────────────────────────────────────────

export interface ContentBlock {
  type: 'paragraph' | 'pullquote' | 'image' | 'heading' | 'list'
  text?: string
  image?: ImageAsset
  items?: string[]
  level?: 2 | 3
}

export interface Story {
  id: string
  slug: string
  title: string
  titleLocal?: string
  category: StoryCategory
  excerpt: string
  openingQuote?: string
  coverImage: ImageAsset
  author: string
  authorRole?: string
  publishedAt: string // ISO date string
  updatedAt?: string
  readingTime: number // minutes
  content: ContentBlock[]
  relatedPlaces?: string[] // destination slugs
  relatedPeople?: string[] // person slugs
  relatedStories?: string[] // story slugs
  tags?: string[]
  status: 'published' | 'placeholder' | 'draft'
}

// ─── Person ──────────────────────────────────────────────────────────────────

export interface Person {
  id: string
  slug: string
  name: string // "[Name to be collected]" if pending
  occupation: string
  village: string
  district?: string
  shortBio: string
  fullBio?: string
  photo: ImageAsset
  quote?: string
  relatedStories?: string[]
  status: 'published' | 'placeholder' | 'draft'
}

// ─── Food ────────────────────────────────────────────────────────────────────

export interface FoodEntry {
  id: string
  slug: string
  name: string
  nameLocal?: string
  category: FoodCategory
  shortDescription: string
  story?: string
  origin?: string
  culturalContext?: string
  whereToFind?: string // "[Location to be documented]" if pending
  photo: ImageAsset
  ingredients?: string[]
  status: 'published' | 'placeholder' | 'draft'
}

// ─── Event ───────────────────────────────────────────────────────────────────

export interface Event {
  id: string
  slug: string
  title: string
  category: string
  date: string // ISO or descriptive
  location: string
  shortDescription: string
  description?: string
  photo: ImageAsset
  status: 'published' | 'placeholder' | 'upcoming'
}

// ─── Village ─────────────────────────────────────────────────────────────────

export interface Village {
  id: string
  slug: string
  name: string
  district: string
  shortDescription: string
  description?: string
  coordinates?: Coordinates
  photo: ImageAsset
  highlights?: string[]
  status: 'published' | 'placeholder' | 'draft'
}

// ─── Itinerary ───────────────────────────────────────────────────────────────

export interface ItineraryStop {
  time?: string
  place: string
  description: string
  category?: Category
  duration?: string
}

export interface ItineraryDay {
  day: number
  title: string
  stops: ItineraryStop[]
  notes?: string
}

export interface Itinerary {
  id: string
  slug: string
  title: string
  subtitle?: string
  duration: string // e.g. "1 Hari", "2 Hari"
  theme: string
  description: string
  coverImage: ImageAsset
  days: ItineraryDay[]
  highlights?: string[]
  disclaimer: string
  status: 'published' | 'draft'
}

// ─── KKN Journal Entry ────────────────────────────────────────────────────────

export interface JournalEntry {
  id: string
  dayNumber: number
  date?: string // ISO date or "[date TBD]"
  title: string
  excerpt: string
  content: ContentBlock[]
  photo?: ImageAsset
  location?: string
  tags?: string[]
  mood?: string
  status: 'published' | 'placeholder' | 'draft'
}

// ─── Map Marker ───────────────────────────────────────────────────────────────

export interface MapMarker {
  id: string
  name: string
  category: Category | 'beaches' | 'heritage'
  coordinates: Coordinates
  shortDescription: string
  linkedSlug?: string // destination slug
  linkedType?: 'destination' | 'food' | 'village'
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  labelId?: string
  href: string
  children?: NavItem[]
}
