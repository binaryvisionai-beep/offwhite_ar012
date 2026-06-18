import heroMain from "@/assets2/offwhite_hero.JPG";
import heroSec from "@/assets2/OffWhite_HeroSec_Img.png";
import heroView from "@/assets2/offwhiteview.JPG";
import heroView9 from "@/assets2/offwhiteview9.JPG";
import heroView2 from "@/assets2/offwhiteview2.JPG";
import arch from "@/assets2/offwhitearch.JPG";
import interior1 from "@/assets2/offwhiteview13.JPG";
import interior2 from "@/assets2/offwhiteview15.JPG";
import interior3 from "@/assets2/offwhiteview11.JPG";
import cornerView from "@/assets2/offwhitecornerviews.JPG";
import dining from "@/assets2/dining_img.JPG";
import dining2 from "@/assets2/offwhite_dining3.JPG";
import dining3 from "@/assets2/offwhitedining.JPG";
import dining4 from "@/assets2/dining3.JPG";
import bar from "@/assets2/offwhite_drinks.JPG";
import drinks from "@/assets2/drinks7.JPG";
import drinks2 from "@/assets2/drinks32.JPG";
import events from "@/assets2/offwhite_customers.JPG";
import food1 from "@/assets2/food1.JPG";
import food2 from "@/assets2/food2.JPG";
import food3 from "@/assets2/food3.JPG";
import food4 from "@/assets2/food4.JPG";
import food5 from "@/assets2/food5.JPG";
import food7 from "@/assets2/food7.JPG";
import food9 from "@/assets2/food9.JPG";
import food10 from "@/assets2/food10.JPG";
import food11 from "@/assets2/food11.JPG";
import food12 from "@/assets2/food12.JPG";
import food44 from "@/assets2/food44.JPG";
import gourmet from "@/assets2/offwhite_food2.JPG";
import foods from "@/assets2/offwhite_foods.JPG";
import dessert from "@/assets2/desserts.JPG";
import dessert2 from "@/assets2/desserts2.JPG";
import dessert5 from "@/assets2/desserts5.JPG";
import view3 from "@/assets2/offwhiteview3.JPG";
import view4 from "@/assets2/offwhiteview4.JPG";
import view6 from "@/assets2/offwhiteview6.JPG";
import view7 from "@/assets2/offwhiteview7.JPG";
import view8 from "@/assets2/offwhiteview8.JPG";
import view12 from "@/assets2/offwhiteview12.JPG";
import view14 from "@/assets2/offwhiteview14.JPG";
import view33 from "@/assets2/offwhiteview33.JPG";
import view43 from "@/assets2/offwhiteview43.JPG";
import founder from "@/assets2/owners.JPG";
import founder2 from "@/assets2/owner2.JPG";
import emblem from "@/assets2/emblem22.png";
import sidebarFrame from "@/assets2/sidebar.png";
import buttonFilled from "@/assets2/button.png";
import buttonOutline from "@/assets2/buttonborder.png";
import goldTexture from "@/assets2/goldaestheic_texturedimage.png";
import atmosphereCardBorder from "@/assets2/atmosphere_cardborder.png";
import textureWatercolor from "@/assets2/Abstract_beige_watercolor_paper_texture_or_background.jpg";
import textureTropicalWallpaper from "@/assets2/Elegant_beige_wallpaper_texture_with_embossed_tropical_leaves_and_golden_glitter_contours.jpg";
import textureHandmadePaper from "@/assets2/Light_beige_handmade_paper_texture_with_subtle_fibers_and_natural_imperfections_Natural_fiber_paper_with_subtle_grain.jpg";
import textureWatercolourPaper from "@/assets2/Water_colour_paper_texture_background_in_light_beige_tone.jpg";
import textureCreamPaper from "@/assets2/Texture_of_light_cream_paper_for_watercolor_and_artwork_gentle_background.jpg";
import texturePalmPattern from "@/assets2/Seamless_pattern_with_tropical_leaf_palm.jpg";
import offWhiteView from "@/assets2/OffWhite_View.png";

export const UI = {
  sidebar: sidebarFrame,
  buttonFilled,
  buttonOutline,
  goldTexture,
  emblem,
  atmosphereCardBorder,
} as const;

export const TEXTURES = {
  watercolor: textureWatercolor,
  tropicalWallpaper: textureTropicalWallpaper,
  handmadePaper: textureHandmadePaper,
  watercolourPaper: textureWatercolourPaper,
  creamPaper: textureCreamPaper,
  palmPattern: texturePalmPattern,
} as const;

/** Site photography — `assets2` */
export const IMG = {
  hero: heroMain,
  heroAlt: heroView,
  story: arch,
  interior: interior1,
  arch,
  bar,
  level4: foods,
  level5: view4,
  atmosphere: interior2,
  dish1: food44,
  dish2: food7,
  dish3: gourmet,
  dish4: drinks2,
  dining: dining,
  mural: cornerView,
  niche: interior3,
  neonArchway: view3,
  paneerAlt: food9,
  founder,
  founder2,
  chef: founder2,
  offWhiteView,
} as const;

export const HOME_HERO = heroSec;

export const HERO_SLIDES = [heroSec] as const;

export const PAGE_HERO = {
  about: offWhiteView,
  menu: heroSec,
  level4: offWhiteView,
  level5: heroSec,
  reservations: heroSec,
  gallery: foods,
} as const;

export const GALLERY = [
  { src: heroMain, cat: "Interiors", label: "Main dining hall" },
  { src: heroView, cat: "Interiors", label: "Woven lantern dining room" },
  { src: arch, cat: "Interiors", label: "Arched alcove wall" },
  { src: cornerView, cat: "Interiors", label: "Mural arch seating" },
  { src: view3, cat: "Interiors", label: "The Off White archway" },
  { src: dining2, cat: "Level 4", label: "Fine dining & bar" },
  { src: interior2, cat: "Interiors", label: "Palm-lit atmosphere" },
  { src: events, cat: "Level 5", label: "Events & celebrations" },
  { src: food44, cat: "Food", label: "Gourmet plated course" },
  { src: food7, cat: "Food", label: "Paneer tikka appetizer" },
  { src: gourmet, cat: "Food", label: "Fine dining with wine" },
  { src: drinks2, cat: "Drinks", label: "Signature cocktail" },
  { src: food9, cat: "Food", label: "Tandoori starter" },
  { src: food1, cat: "Food", label: "Chef's selection" },
  { src: food11, cat: "Food", label: "Seasonal plate" },
  { src: drinks, cat: "Drinks", label: "Craft cocktails" },
  { src: dessert, cat: "Food", label: "Dessert course" },
  { src: view4, cat: "Interiors", label: "Evening ambience" },
  { src: view6, cat: "Interiors", label: "Sunlit corners" },
  { src: view7, cat: "Level 4", label: "Bar lounge" },
  { src: view8, cat: "Events", label: "Celebration evening" },
  { src: view12, cat: "Interiors", label: "Artisan details" },
  { src: view14, cat: "Level 5", label: "Events venue" },
  { src: founder, cat: "Team", label: "Founder" },
  { src: founder2, cat: "Team", label: "Executive chef" },
  { src: food5, cat: "Food", label: "Global flavours" },
  { src: food12, cat: "Food", label: "Signature starter" },
  { src: dessert5, cat: "Food", label: "Pastry selection" },
] as const;

export const INSTAGRAM = [
  food44,
  arch,
  drinks2,
  interior1,
  food7,
  bar,
  gourmet,
  view3,
  events,
  food11,
  view14,
  dessert2,
] as const;
