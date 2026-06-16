export const SITE = {
  name: "The Off White Bar & Grill",
  tagline: "Global Flavours. Timeless Experiences.",
  description:
    "Award-winning global cuisine and unforgettable experiences in South Goa — Level 4 Fine Dining & Bar | Level 5 Events Venue.",
  phone: "+91 8767811778",
  whatsapp: "918767811778",
  email: "hello@offwhitegoa.com",
  eventsEmail: "events@offwhitegoa.com",
  address: {
    line1: "4th Floor, Sitara Building",
    line2: "Colmorod, Navelim, Sanscar Society",
    city: "Margao, South Goa",
    full: "4th Floor, Sitara Building, Colmorod, Navelim, Sanscar Society, Margao, South Goa",
  },
  mapsUrl: "https://maps.app.goo.gl/ZQMy97uzUpSXjcBU8",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3840.5!2d73.985!3d15.289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDE3JzIwLjQiTiA3M8KwNTknMDYuMCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  instagram: "https://instagram.com/offwhitegoa",
  facebook: "https://facebook.com/offwhitegoa",
  hours: {
    weekday: "12:00 PM – 11:00 PM",
    weekend: "12:00 PM – 12:00 AM",
    kitchen: "Kitchen closes 30 mins before closing time.",
  },
} as const;

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Level 4", to: "/level-4", sub: "Fine Dining & Bar" },
  { label: "Level 5", to: "/level-5", sub: "Events & Parties" },
  { label: "Reservations", to: "/reservations" },
  { label: "Gallery", to: "/gallery" },
  { label: "Journal", to: "/journal" },
  { label: "Contact / Location", to: "/contact" },
] as const;

export const HOME_SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "story", label: "Story" },
  { id: "culinary", label: "Culinary" },
  { id: "atmosphere", label: "Atmosphere" },
  { id: "levels", label: "Levels" },
  { id: "reserve", label: "Reserve" },
  { id: "testimonials", label: "Reviews" },
  { id: "living-wall", label: "Gallery" },
  { id: "location", label: "Location" },
] as const;

export const SIGNATURE_DISHES = [
  {
    name: "Gourmet Plated Course",
    price: "₹1,295",
    notes: "Chef's Selection · Seasonal Garnish · Wine Pairing",
    img: "dish1",
    category: "Main Course",
  },
  {
    name: "Paneer Tikka",
    price: "₹695",
    notes: "Mint Chutney · Pickled Onion · Fresh Lime",
    img: "dish2",
    category: "Starters",
  },
  {
    name: "Fine Dining Special",
    price: "₹1,495",
    notes: "Seared Protein · Herb Crust · White Wine",
    img: "dish3",
    category: "Main Course",
  },
  {
    name: "Signature Cocktail",
    price: "₹595",
    notes: "Craft Spirits · Fresh Garnish · Rooftop Views",
    img: "dish4",
    category: "Cocktails",
  },
] as const;

export const ATMOSPHERE = [
  { icon: "lantern", label: "Woven Lanterns", desc: "Warm ambient glow throughout" },
  { icon: "interior", label: "Handcrafted Interiors", desc: "Artisan details at every turn" },
  { icon: "flavour", label: "Global Flavours", desc: "Award-winning fusion cuisine" },
  { icon: "music", label: "Music & Laughter", desc: "Evenings that linger" },
] as const;

export const SIGNATURE_EXPERIENCES = [
  "Multi-course tasting menus that celebrate seasonal ingredients",
  "Curated wine and cocktail pairings from our extensive cellar",
  "Intimate beachside dining with breathtaking sunset views",
  "Private chef tables and bespoke events",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "A hidden gem in South Goa! The ambiance, the food, everything was absolutely perfect. Level 4 is refined elegance — Level 5 is pure magic for celebrations.",
    name: "Priya M.",
    rating: 5,
  },
  {
    quote:
      "The attention to detail is unmatched. From the handcrafted interiors to the global flavours — simply outstanding. Our corporate event at Level 5 was flawless.",
    name: "Arjun R.",
    rating: 5,
  },
  {
    quote:
      "Mrs. Arati Menon's vision shines through every corner. Chef Santosh Kumar's tasting menu was a journey. Will come back again and again.",
    name: "Neha D.",
    rating: 5,
  },
] as const;

export const TEAM = [
  {
    name: "Mrs. Arati Menon",
    role: "Founder & Visionary",
    bio: "The creative force behind The Off White — blending artistic ambience with award-winning hospitality in South Goa.",
  },
  {
    name: "Chef Santosh Kumar",
    role: "Executive Chef",
    bio: "Crafting global fusion cuisine with seasonal ingredients and a devotion to flavour that has earned recognition across Goa.",
  },
] as const;

export const AWARDS = [
  "Award-winning Global Cuisine — South Goa",
  "Top Rated Fine Dining — Margao & Navelim",
  "Preferred Events Venue — Level 5",
] as const;

export const LEVEL5_CAPACITY = 50;

export const AMENITIES = [
  "Ample Parking",
  "Elevator Access",
  "Easy Accessibility",
  "Perfect for Dining & Events",
] as const;
