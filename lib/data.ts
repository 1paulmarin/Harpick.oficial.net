// lib/data.ts

// Define interfaces for better type safety and clarity
export interface Product {
  id: string
  name: string
  price: number
  image: string
  description: string
  category: "guitar-picks" | "accessories"
  type?: "pack" | "display-case" | "single" | "tool" // Added 'tool'
  hasFrameOption?: boolean // Specific to accessories
}

export interface Testimonial {
  id: number
  name: string
  rating: number
  quote: string
}

export interface PickColorMapping {
  name: string
  hex: string
  imagePath: string
  displaySize: string
}

// --- Product Data ---
export const guitarPicks: Product[] = [
  {
    id: "mixed-pack",
    name: "Plain Metal Picks (10 picks) Standard Celluloid Guitar Picks",
    price: 12.99, // Reverted price
    image: "/metall_dd-removebg-preview.png",
    description: "Pack of 10 plain metal guitar picks for a unique sound and feel.",
    category: "guitar-picks",
    type: "pack",
  },
  {
    id: "harpick-10-pack",
    name: "Harpick Guitar Picks (10 picks) Standard Celluloid Guitar Picks",
    price: 4.99, // Reverted price
    image: "/10 peneeee.png",
    description: "Pack of 10 standard celluloid guitar picks with Harpick logo",
    category: "guitar-picks",
    type: "pack",
  },
  {
    id: "mystery-pack",
    name: "Mystery Pack (15 picks) Standard Celluloid Guitar Picks",
    price: 3.99, // Reverted price
    image: "/mystery.png",
    description: "A surprise selection of 15 unique guitar picks",
    category: "guitar-picks",
    type: "pack",
  },
  {
    id: "wooden-picks-5-pack",
    name: "Wooden Guitar Picks (5-pack) Standard Celluloid Guitar Picks",
    price: 8.99, // Reverted price
    image: "/pene_de_lemn-removebg-preview.png", // Updated image
    description: "Natural feel, warm tone wooden guitar picks.",
    category: "guitar-picks",
    type: "pack",
  },
  {
    id: "wooden-picks-10-pack",
    name: "Wooden Guitar Picks (10-pack) Standard Celluloid Guitar Picks",
    price: 14.99, // Reverted price
    image: "/pene_de_lemn-removebg-preview.png", // Updated image
    description: "Value pack of wooden guitar picks, good margin.",
    category: "guitar-picks",
    type: "pack",
  },
]

export const accessories: Product[] = [
  {
    id: "a4-white",
    name: "Plain Transparent Guitar Pick Display",
    price: 18.0, // Reverted price
    image: "/transparent_simplu-removebg-preview.png",
    description: "Premium white A4 display case for your guitar pick collection",
    category: "accessories",
    type: "display-case",
    hasFrameOption: true,
  },
  {
    id: "a4-transparent",
    name: "Transparent A4 Guitar Pick Display",
    price: 23.81, // Reverted price
    image: "/trabsparent_displ-removebg-preview.png",
    description: "Crystal clear A4 display case for your guitar pick collection",
    category: "accessories",
    type: "display-case",
    hasFrameOption: false, // Assuming transparent doesn't have a frame option
  },
  {
    id: "single-display",
    name: "Single Pick Display Case",
    price: 3.57, // Reverted price
    image: "/cerc pana.webp", // Updated image property
    description: "Individual display case for showcasing a single guitar pick",
    category: "accessories",
    type: "single",
    hasFrameOption: false,
  },
  {
    id: "pick-puncher",
    name: "Standard Pick Puncher",
    price: 19.99, // Reverted price
    image: "/pickpuncher.png", // Updated image
    description: "Punch your own picks from cards or plastic sheets.", // Reverted description
    category: "accessories",
    type: "tool",
  },
]

// Combine all products for easier access if needed
export const allProducts: Product = [...guitarPicks, ...accessories]

// --- Testimonial Data ---
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Alex R.",
    rating: 5,
    quote:
      "These picks are incredible! The custom design process was so easy, and the quality is top-notch. My band loves them!",
  },
  {
    id: 2,
    name: "Maria S.",
    rating: 5,
    quote:
      "The display cases are perfect for my collection. Elegant and well-made. Harpick truly understands musicians' needs.",
  },
  {
    id: 3,
    name: "Chris L.",
    rating: 4,
    quote:
      "Fast shipping and great customer service. The picks feel great and have improved my playing. Highly recommend!",
  },
  {
    id: 4,
    name: "Sophie K.",
    rating: 5,
    quote:
      "I ordered a mystery pack and was pleasantly surprised! Such unique designs and excellent quality. Will definitely order again.",
  },
]

// --- Customization Data ---
export const pickColorMappings: PickColorMapping[] = [
  { name: "White", hex: "#FFFFFF", imagePath: "/pana_alba-removebg-preview.png", displaySize: "95%" },
  { name: "Black", hex: "#000000", imagePath: "/pana_neagra-removebg-preview.png", displaySize: "contain" },
  { name: "Red", hex: "#EF4444", imagePath: "/rosuuu-removebg-preview.png", displaySize: "140%" },
  { name: "Blue", hex: "#3B82F6", imagePath: "/bluey-removebg-preview.png", displaySize: "contain" },
  { name: "Green", hex: "#22C55E", imagePath: "/grun-removebg-preview.png", displaySize: "150%" },
  { name: "Yellow", hex: "#FACC15", imagePath: "/yellow-removebg-preview.png", displaySize: "90%" },
]

export const colorPalette = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#EF4444" }, // Tailwind red-500
  { name: "Blue", hex: "#3B82F6" }, // Tailwind blue-500
  { name: "Green", hex: "#22C55E" }, // Tailwind green-500
  { name: "Yellow", hex: "#FACC15" }, // Tailwind yellow-400
]

export const textColors = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#EF4444" },
  { name: "Blue", hex: "#3B82F6" },
  { name: "Green", hex: "#22C55E" },
  { name: "Yellow", hex: "#FACC15" },
]

export const fontSizes = [
  { name: "Small", value: "24px" },
  { name: "Medium", value: "36px" },
  { name: "Large", value: "48px" },
]

export const fontFamilies = [
  { name: "Sans-serif", value: "sans-serif" },
  { name: "Serif", value: "serif" },
  { name: "Monospace", value: "monospace" },
]

export const pickThicknesses = [
  { name: "0.5mm", value: "0.5mm" },
  { name: "0.71mm", value: "0.71mm" },
  { name: "1.0mm", value: "1.0mm" },
]

export const framePrice = 11.9 // Additional cost for frame in euros
export const basePickPrice = 2.99 // Standard pick price (reverted)
export const backSideCost = 3.0 // Extra for back side design
export const textCost = 2.0 // Extra for custom text
export const engravingCost = 5.0 // Extra for custom engraving
