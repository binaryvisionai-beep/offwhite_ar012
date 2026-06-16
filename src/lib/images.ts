/** Curated high-res imagery — replace with owned photography when available */
export const IMG = {
  hero: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=85&auto=format&fit=crop",
  heroAlt: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&q=85&auto=format&fit=crop",
  story: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85&auto=format&fit=crop",
  interior: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=85&auto=format&fit=crop",
  arch: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=85&auto=format&fit=crop",
  bar: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200&q=85&auto=format&fit=crop",
  level4: "https://images.unsplash.com/photo-1578474846511-04fa1337854a?w=1200&q=85&auto=format&fit=crop",
  level5: "https://images.unsplash.com/photo-1519167758481-83f550bb49b8?w=1200&q=85&auto=format&fit=crop",
  atmosphere: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85&auto=format&fit=crop",
  dish1: "https://images.unsplash.com/photo-1608897012199-2540884688e5?w=800&q=85&auto=format&fit=crop",
  dish2: "https://images.unsplash.com/photo-1529042410759-befb1204b916?w=800&q=85&auto=format&fit=crop",
  dish3: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85&auto=format&fit=crop",
  dish4: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=85&auto=format&fit=crop",
  dining: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=85&auto=format&fit=crop",
  mural: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85&auto=format&fit=crop",
  niche: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=85&auto=format&fit=crop",
  sidebarDeco: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=85&auto=format&fit=crop",
} as const;

export const GALLERY = [
  { src: IMG.hero, cat: "Interiors", label: "Main dining hall" },
  { src: IMG.dish1, cat: "Food", label: "Truffle burrata" },
  { src: IMG.level4, cat: "Level 4", label: "Fine dining room" },
  { src: IMG.dish2, cat: "Food", label: "Grilled octopus" },
  { src: IMG.bar, cat: "Level 4", label: "Craft cocktail bar" },
  { src: IMG.level5, cat: "Level 5", label: "Events venue" },
  { src: IMG.dish3, cat: "Food", label: "Lamb rack" },
  { src: IMG.atmosphere, cat: "Interiors", label: "Evening ambience" },
  { src: IMG.dish4, cat: "Food", label: "Chocolate dome" },
  { src: IMG.story, cat: "Interiors", label: "Table setting" },
  { src: IMG.interior, cat: "Level 5", label: "Private celebration" },
  { src: IMG.dining, cat: "Interiors", label: "Sunlit dining" },
] as const;

export const INSTAGRAM = [
  IMG.dish1,
  IMG.interior,
  IMG.level5,
  IMG.dish2,
  IMG.bar,
  IMG.dish3,
  IMG.atmosphere,
  IMG.dish4,
] as const;
