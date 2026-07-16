import { Package, Boxes, Layers, Grid3x3, Archive, Sparkles } from "lucide-react";

export const PRODUCTS = [
  {
    id: "p1", name: "The Counter Shelf", category: "Kitchen", price: 27, icon: Package, tag: "Bestseller",
    benefit: "Catches what falls behind the stove.",
    problem: "Nothing to catch what falls behind the stove.",
    description: "A slim magnetic shelf that rests against your range, giving oils and spices a home within reach — no drilling, no tools.",
    keyBenefits: ["Installs in under a minute", "No drilling or adhesive", "Holds up to 6 standard bottles"],
    features: ["Powder-coated steel", "Reinforced magnetic base", "Fits ranges 24\"–36\" wide"],
    specs: { Material: "Steel, silicone feet", Weight: "0.6 kg", Dimensions: "38 × 10 × 4 cm" },
    faqs: [
      ["Will it fit my stove?", "It works with any range that has a metal back panel. Test with a fridge magnet first if unsure."],
      ["Does it get hot?", "No — it sits above the burners, not over them, so it stays cool to the touch."],
    ],
    reviews: [
      ["Priya M.", 5, "Wish I'd bought this years ago. Took ten seconds to install."],
      ["Jake T.", 4, "Great shelf — just balance the weight evenly if your gap is wide."],
    ],
  },
  {
    id: "p2", name: "Drawer Set, Five Ways", category: "Bedroom", price: 34, icon: Boxes, tag: "New",
    benefit: "Keeps drawers from turning into piles.",
    problem: "Drawers that turn into a pile within a week.",
    description: "Five bamboo dividers that rearrange to fit any drawer, so everything keeps the place you gave it.",
    keyBenefits: ["Reconfigures to any drawer size", "Natural bamboo, no plastic smell", "Fits deep or shallow drawers"],
    features: ["FSC-certified bamboo", "Interlocking joints, no glue", "Non-slip base pads"],
    specs: { Material: "Bamboo", Pieces: "5", Dimensions: "Adjustable, 20–40 cm" },
    faqs: [
      ["Will it fit a small dresser drawer?", "Yes — pieces interlock down to a 20cm width."],
      ["Is it real wood?", "Yes, solid FSC-certified bamboo, not veneer."],
    ],
    reviews: [
      ["Renata S.", 5, "My whole dresser looks intentional now instead of stuffed."],
      ["Mia K.", 5, "Simple to rearrange whenever I reorganize."],
    ],
  },
  {
    id: "p3", name: "The Vanity Edit", category: "Bathroom", price: 26, icon: Layers, tag: null,
    benefit: "Gives every toothbrush its own spot.",
    problem: "A counter crowded by three people's routines.",
    description: "A single caddy that gives every toothbrush, tube, and tool its own spot — dries clean, wipes clean.",
    keyBenefits: ["Ventilated drying wells", "Wipes clean in seconds", "Fits up to 4 people's essentials"],
    features: ["Water-resistant composite", "Drainage channel built in", "Non-porous, mildew resistant"],
    specs: { Material: "Composite resin", Weight: "0.4 kg", Dimensions: "22 × 12 × 9 cm" },
    faqs: [
      ["Does it mold over time?", "No — the material is non-porous and drains fully between uses."],
      ["How many toothbrushes fit?", "Comfortably holds four, snugly holds five."],
    ],
    reviews: [
      ["Dan O.", 4, "Finally our bathroom counter looks like one household, not three."],
      ["Ines V.", 5, "Cleans up in five seconds. Exactly what I needed."],
    ],
  },
  {
    id: "p4", name: "Slope Hangers, Set of 20", category: "Closet", price: 31, icon: Grid3x3, tag: "Bestseller",
    benefit: "Quietly doubles your closet space.",
    problem: "Closets that look full but hold almost nothing well.",
    description: "Velvet, non-slip, barely-there hangers that quietly double what your closet can hold.",
    keyBenefits: ["35% slimmer than standard hangers", "Non-slip velvet finish", "Matching set, no clutter"],
    features: ["Velvet-flocked ABS", "360° swivel hook", "Notched shoulders for straps"],
    specs: { Material: "ABS + velvet flocking", Pieces: "20", Weight: "1.8 kg" },
    faqs: [
      ["Will these hold coats?", "Yes, rated up to 5kg per hanger — suitable for coats and knitwear."],
      ["Do clothes slide off?", "No — the velvet finish is specifically designed to prevent slipping."],
    ],
    reviews: [
      ["Farah A.", 5, "My closet looks like a boutique now. Genuinely doubled my space."],
      ["Tomas B.", 4, "Great quality, wish they came in more colors."],
    ],
  },
  {
    id: "p5", name: "The Cable Fold", category: "Workspace", price: 18, icon: Archive, tag: null,
    benefit: "Swallows every cord on your desk.",
    problem: "A desk that looks like a drawer turned inside out.",
    description: "A fabric box that swallows every cord and power strip, so your desk reads as calm as your work should feel.",
    keyBenefits: ["Hides power strips + cords", "Ventilated for heat safety", "Collapses flat when not in use"],
    features: ["Fire-retardant fabric shell", "Reinforced base panel", "Cord access slots, front and back"],
    specs: { Material: "Fabric, steel frame", Dimensions: "30 × 15 × 12 cm", Weight: "0.5 kg" },
    faqs: [
      ["Is it safe for power strips?", "Yes, the fabric is fire-retardant and the design is ventilated."],
      ["Does it collapse for storage?", "Yes, it folds flat when you don't need it set up."],
    ],
    reviews: [
      ["Sam R.", 5, "My desk looks like a completely different room now."],
      ["Lucia P.", 4, "Simple fix, exactly as described."],
    ],
  },
  {
    id: "p6", name: "Under-Bed Flats, Set of 3", category: "Bedroom", price: 24, icon: Sparkles, tag: null,
    benefit: "Turns empty floor space into storage.",
    problem: "Storage you paid for in square feet, sitting empty.",
    description: "Flat storage bags that turn the space under your bed into the closet you never had.",
    keyBenefits: ["No vacuum required", "Reinforced flat handles", "Clear window to see contents"],
    features: ["Water-resistant oxford fabric", "Reinforced stitched seams", "Fits under standard bed frames"],
    specs: { Material: "Oxford fabric", Pieces: "3", Dimensions: "60 × 40 × 15 cm each" },
    faqs: [
      ["Do I need a vacuum?", "No, these are flat-fold bags, not vacuum-seal bags."],
      ["Will they fit under a low bed frame?", "They're 15cm tall — measure your bed's clearance first."],
    ],
    reviews: [
      ["Owen G.", 5, "Cleared half my closet by moving off-season clothes under the bed."],
      ["Beth N.", 4, "Sturdy fabric, handles haven't torn after months of use."],
    ],
  },
];
