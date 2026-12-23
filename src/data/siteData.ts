export interface ContactInfo {
  phoneRaw: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  instagramHandle: string;
  instagramUrl: string;
  officeMapUrl: string;
}

export const CONTACT_INFO: ContactInfo = {
  phoneRaw: "7570008940",
  phoneDisplay: "+91 75700 08940",
  phoneHref: "tel:+917570008940",
  whatsappHref:
    "https://wa.me/917570008940?text=Hi%20Anup%20Interiors%2C%20I%20would%20like%20to%20discuss%20an%20interior%20design%20project.",
  email: "anupsharmawe@gmail.com",
  emailHref: "mailto:anupsharmawe@gmail.com",
  instagramHandle: "@anup_interior_work",
  instagramUrl:
    "https://www.instagram.com/anup_interior_work?avpt=MWpjczBzNXNod3AyOA==",
  officeMapUrl: "https://maps.app.goo.gl/mosZubJSerfgpKbs7",
};

export interface PortfolioCategory {
  slug: string;
  name: string;
  subtitle: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  categoryName: string;
  title: string;
  description: string;
  features: string[];
  images: string[];
  imageFileIds?: string[];
  city: string;
  area: string;
  year: number;
  featured?: boolean;
}

export interface ClientStory {
  id: string;
  clientName: string;
  homeType: string;
  location: string;
  avatar: string;
  avatarFileId?: string;
  images: string[];
  imageFileIds?: string[];
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FestiveOffer {
  isActive: boolean;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  validUntil: string;
}

export interface LocationSummary {
  city: string;
  areas: string[];
  projectsCount: number;
  highlight: string;
  coverImage: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    "slug": "modular-kitchen",
    "name": "Modular Kitchens",
    "subtitle": "Ergonomic modular layouts tailored for modern cooking & storage."
  },
  {
    "slug": "wardrobe-design",
    "name": "Wardrobes",
    "subtitle": "Floor-to-ceiling sliding, hinged, and walk-in wardrobe systems."
  },
  {
    "slug": "bedroom-design",
    "name": "Bedrooms",
    "subtitle": "Restful sanctuaries with bespoke beds, storage, and study nooks."
  },
  {
    "slug": "living-room",
    "name": "Living Rooms",
    "subtitle": "Statement TV units, bespoke seating walls, and welcoming lounges."
  },
  {
    "slug": "dining-room",
    "name": "Dining Rooms",
    "subtitle": "Refined dining spaces with crockery showcases and bar units."
  },
  {
    "slug": "bathroom-design",
    "name": "Bathrooms",
    "subtitle": "Spa-inspired vanities, glass enclosures, and smart storage."
  },
  {
    "slug": "tv-unit",
    "name": "TV Units",
    "subtitle": "Statement media walls, marble panels, and bespoke wooden display cabinets."
  },
  {
    "slug": "pooja-unit",
    "name": "Pooja Unit",
    "subtitle": "Sacred mandirs, carved wooden panels, jaali doors, and warm backlit niches."
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    "id": "modular-kitchen-1",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "A Bold Navy Blue And White Modular Kitchen Design",
    "description": "This royal blue and white modular kitchen with floral tiles is for those who want to make a statement. This kitchen design with clever storage options makes working easier and much cleaner.",
    "features": [
      "An oil and spice pull out.",
      "Bi-fold lift up kitchen wall module.",
      "A tall unit with in-built microwave and grill."
    ],
    "images": [
      "/modular-kitchen/blue-and-white-modular-kitchen-design.jpg",
      "/modular-kitchen/oil-spice-pull-out-drawer-blue-white-kitchen-design.jpg",
      "/modular-kitchen/bi-fold-lift-up-blue-white-kitchen-design-images.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "modular-kitchen-2",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "Vibrant Red and Yellow Parallel Kitchen Design",
    "description": "This kitchen is designed in vibrant shades of red and yellow for a youthful vibe. The modular storage mechanisms give you a comfortable cooking experience, while the laundry utilises the space beautifully, making it a multifunctional area.",
    "features": [
      "A parallel kitchen designed in bright red and yellow colour combination for a cheerful vibe.",
      "A microwave unit to free up your counter space.",
      "A laundry area on the side makes maximum use of available space",
      "In-built hob with three wired drawers to store your utensils of different sizes neatly."
    ],
    "images": [
      "/modular-kitchen/parallel-kitchen-design-in-red-and-yellow.jpg",
      "/modular-kitchen/small-space-parallel-kitchen-design-with-laundry-area.jpg",
      "/modular-kitchen/parallel-kitchen-with-mops-and-brooms-sliding-unit.jpg",
      "/modular-kitchen/parallel-modular-kitchen-open-and-closed-cabinets.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "modular-kitchen-3",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "G Shaped Kitchen Design In Blush Pink And White",
    "description": "This G shaped kitchen looks pretty with its blush pink with white colour scheme. A quartz countertop, a tiled backsplash and patterned floor tiles add an element of fun to this kitchen's interiors.",
    "features": [
      "A quartz countertop in white.",
      "Blush pink and white base and top cabinets for a balanced look.",
      "A under the sink cabinet with a pullout dustbin.",
      "A multicoloured tiled backsplash."
    ],
    "images": [
      "/modular-kitchen/g-shaped-kitchen-design-in-pink-and-white.jpg",
      "/modular-kitchen/g-shaped-kitchen-with-patterned-floor-tiles.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "modular-kitchen-4",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "A Modular Island Kitchen Design With An Accent Wall",
    "description": "Island kitchen design featuring a modular layout and a striking accent wall. Yellow and grey cabinets along with an accent wall make this kitchen look stylish and chic.",
    "features": [
      "An island in the centre with a hob unit and chimney above to cook and eat together.",
      "Handleless cabinets in yellow and grey blend together beautifully.",
      "An accent wall in textured paint brings in character to the space.",
      "A tiled backsplash breaks the monotony of solid colours.",
      "Two upholstered high chairs with gold legs have been placed as seating options at the island."
    ],
    "images": [
      "/modular-kitchen/modular-kitchen-design-in-island-shaped-with-yellow-and-grey-cabinets.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "modular-kitchen-5",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "An L-Shaped Kitchen With A Breakfast Counter",
    "description": "A petit kitchen in a Duco finish with multiple storage units makes it a perfect choice for small apartments. The light colour makes the space look bigger and provides a soothing vibe, whereas the breakfast counter makes the kitchen area look stylish.",
    "features": [
      "An L-shaped kitchen with pastel colour cabinets for an airy vibe.",
      "A patterned tile backsplash gives the space a charming look.",
      "Combination or open and closed storage in the overhead area to store and display your pantry essentials.",
      "A wooden breakfast counter with two tall chairs to enjoy quick meals with friends and family."
    ],
    "images": [
      "/modular-kitchen/50.jpg",
      "/modular-kitchen/51.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "modular-kitchen-6",
    "category": "modular-kitchen",
    "categoryName": "Modular Kitchens",
    "title": "A U-Shaped Classic Styled Kitchen Design In Green",
    "description": "This kitchen in pastel green is designed for large, spacious homes. Ample storage option with cabinets and drawers help with better organisation.",
    "features": [
      "An inbuilt cutlery tray in the drawer for clean organisation",
      "50 Kg tandem drawer for storing heavy groceries",
      "Built-in dustbin under the sink that saves space"
    ],
    "images": [
      "/modular-kitchen/60.jpg",
      "/modular-kitchen/61.jpg",
      "/modular-kitchen/62.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  },
  {
    "id": "wardrobe-design-1",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "A Wardrobe With Attached Study-Cum-Dressing Unit",
    "description": "This floor-to-ceiling wardrobe is finished with a combination of walnut wood and white laminate. The wardrobe has a plethora of modular storage compartments.",
    "features": [
      "This modern wardrobe is finished with walnut wood and white laminate.",
      "The wardrobe has separate types of compartments to maintain a clutter-free look.",
      "The four-door wardrobe has a combination of glass-front and handleless drawers for a modern appeal."
    ],
    "images": [
      "/wardrobe-design/a1.jpg",
      "/wardrobe-design/a2.jpg",
      "/wardrobe-design/a3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "wardrobe-design-2",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "Sliding Door Wardrobe With An Attached Dresser Unit",
    "description": "This charming floor-to-ceiling ivory wardrobe has an uber-cool appeal to it. Its sliding-door mechanism provides a clutter-free and clean design that create a long-lasting impression.",
    "features": [
      "An ivory wardrobe with a cutting-edge sliding doors mechanism.",
      "The wardrobe comes with a variety of compartments such as handleless drawers.",
      "The black mirrored glass strip adds a glamorous touch to the wardrobe.",
      "The wardrobe also comes with loft storage that efficiently uses space."
    ],
    "images": [
      "/wardrobe-design/b1.jpg",
      "/wardrobe-design/b2.jpg",
      "/wardrobe-design/b3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "wardrobe-design-3",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "A Wardrobe Designed With An In-built TV Unit",
    "description": "A white and brown wardrobe with sliding doors, a TV unit and hidden storage. This wardrobe is designed for a small bedroom.",
    "features": [
      "A flip up TV panel with hidden storage behind.",
      "Push to open drawers take make storage simple and neat.",
      "Sliding doors lend a seamless look and is perfect for small rooms."
    ],
    "images": [
      "/wardrobe-design/c1.jpg",
      "/wardrobe-design/c2.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "wardrobe-design-4",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "A Stunning Wardrobe Design That Comes With An Attached Workstation",
    "description": "This pink and white wardrobe boasts of a modern design with space-saving features. The sliding-door mechanism helps you save room while various drawers and racks help you efficiently organise your belongings.",
    "features": [
      "A wardrobe design with a pink doors and a zig-zag pattern.",
      "The wardrobe has a sliding door mechanism to save space in the bedroom.",
      "Various drawers, shelves and racks help you neatly organise your stuff.",
      "The wardrobe has an attached study desk with an open box unit above to store books.",
      "The study desk in turn has an attached tall unit on one side with open shelves for extra display/storage space."
    ],
    "images": [
      "/wardrobe-design/d1.jpg",
      "/wardrobe-design/d2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "wardrobe-design-5",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "A Multi-Door Wardrobe With Smart Storage Options",
    "description": "A handleless three-door wardrobe in orange adds a pop of colour to the space. The intelligent storage option inside enhances the functionality of the room.",
    "features": [
      "A functional three-door handleless wardrobe with a peppy orange front adds a chic touch to the space.",
      "The wardrobe has a portion with lots of vertical space to hang clothes.",
      "A sequence of closed drawers helps organise the room neatly without any clutter."
    ],
    "images": [
      "/wardrobe-design/e1.jpg",
      "/wardrobe-design/e2.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "wardrobe-design-6",
    "category": "wardrobe-design",
    "categoryName": "Wardrobes",
    "title": "A Frosty White And Wooden Wardrobe With A Dressing Unit",
    "description": "This premium wardrobe design flaunts an impeccable combination of glossy frost white laminate and classic walnut. The floor-to-ceiling wardrobe has a four-door design with loft storage.",
    "features": [
      "The wardrobe is finished with a combination of glossy ivory and classic walnut laminate.",
      "It has various types of storage compartments including an accessory tray.",
      "The wardrobe has an attached dressing unit with drawers.",
      "There are loft cabinets that provide more storage.",
      "The wardrobe has mesh baskets to keep linen."
    ],
    "images": [
      "/wardrobe-design/f1.jpg",
      "/wardrobe-design/f2.jpg",
      "/wardrobe-design/f3.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  },
  {
    "id": "bedroom-design-1",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "Modern Blue and White Bedroom Interior Design",
    "description": "This modern bedroom dominated by a blue and white colour palette is large and spacious. Glass sliding door wardrobe built across the source of natural light make this room appear spacious.",
    "features": [
      "A five-door modular wardrobe with separate his and her section.",
      "A padded cushion headboard which adds comfort of the space."
    ],
    "images": [
      "/bedroom-design/a1.jpg",
      "/bedroom-design/a2.jpg",
      "/bedroom-design/a3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "bedroom-design-2",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "An Industrial Style Bedroom Design",
    "description": "An industrial style bedroom with an exposed brick wall and pops of colour. An all black, sleek sliding door wardrobe lends an edgy look to this space.",
    "features": [
      "A sliding door wardrobe with multiple compartments.",
      "A study table adjoins the wardrobe built with overhead cabinets and shelves.",
      "A walk in dresser unit with tall shelves on the side."
    ],
    "images": [
      "/bedroom-design/b1.jpg",
      "/bedroom-design/b2.jpg",
      "/bedroom-design/b3.jpg",
      "/bedroom-design/b4.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "bedroom-design-3",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "An Off White Bedroom With An Hydraulic Lift Space-Saving Bed",
    "description": "This bedroom exhibits a calm and soothing vibe thanks to a neutral colour scheme used across the space. The main highlight of this bedroom is a hydraulic bed designed with a tufted headboard in white. The bed has space for storage and helps keep the room clutter-free at all times.",
    "features": [
      "A bedroom designed with a neutral colour scheme for a soothing vibe.",
      "A grey floor rug ties the look together.",
      "The bedroom wall is decorated with artwork to bring in character to the space."
    ],
    "images": [
      "/bedroom-design/c1.jpg",
      "/bedroom-design/c2.jpg",
      "/bedroom-design/c3.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "bedroom-design-4",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "A Modern Bedroom With A Separate Study Area",
    "description": "This bedroom, designed in gray and wood, creates an elegant yet bold statement. While the smart design blends style and functionality, the multifunctional furniture pieces make the space ideal for millennial working couples.",
    "features": [
      "A king-sized bed with twin bedside cabinets and an accent wall.",
      "A four-door lightwood laminate wardrobe with separate His and Her section.",
      "An ergonomic study area separated by a partition with a wall-mounted desk and overhead cabinets.",
      "The study table comes with two handleless drawers to arrange your books and stationaries in a clutter-free manner."
    ],
    "images": [
      "/bedroom-design/d1.jpg",
      "/bedroom-design/d2.jpg",
      "/bedroom-design/d3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "bedroom-design-5",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "A Bright Bedroom With A Study Unit",
    "description": "Designed with a white and orange colour pallette, this bedroom has a minimalistic yet charming look. The study unit accentuates the functionality of the room, while the decorous accent wall makes this room soothing to the eye. The perfect combination of aesthetics and functionality makes this bedroom one of a kind.",
    "features": [
      "A queen-sized bed with and side cabinet for extra storage.",
      "A pendant light above the side cabinet for some mood lighting.",
      "LED-lit back wooden wall panelling to create a cosy vibe in your bedroom."
    ],
    "images": [
      "/bedroom-design/e1.jpg",
      "/bedroom-design/e2.jpg",
      "/bedroom-design/e3.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "bedroom-design-6",
    "category": "bedroom-design",
    "categoryName": "Bedrooms",
    "title": "A Modern Bedroom With A Compact Study Corner",
    "description": "This bedroom in muted colours and patterned wallpaper exudes an elegant yet youtful vibe. The study nook and the window bay seater make the bedroom perfect for working as well as spending some leisure time. The wood-finish laminates lend a sense of warmth to the bedroom, making it perfect for urban couples who love simple and minimal aesthetics in their space.",
    "features": [
      "A queen-size bed with an extended headboard with golden borders for a luxurious appeal.",
      "Two bedside cabinets with drawers on either side for extra storage options.",
      "A wardrobe with sliding doors to keep all your clothes and other essentials."
    ],
    "images": [
      "/bedroom-design/f1.jpg",
      "/bedroom-design/f2.jpg",
      "/bedroom-design/f3.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  },
  {
    "id": "living-room-1",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "An Industrial Rustic Living Room In Soothing Earthy Tones",
    "description": "This is a spacious, orderly living room setup in a neutral colour scheme with a pop of yellow. The living room is equipped with a TV unit finished in dark wood laminate and storage cabinets at the bottom. A white brick wall brings in a mix of textures to the space.",
    "features": [
      "The TV unit has a TV unit finished in dark wood and white laminate with handleless drawer storage.",
      "A large sectional sofa in beige makes this space feel comfortable and warm.",
      "A foldable centre table completes the look of this space."
    ],
    "images": [
      "/living-room/a1.jpg",
      "/living-room/a2.jpg",
      "/living-room/a3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "living-room-2",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "A Modern Minimalist Living Room With TV Unit And Bookshelf",
    "description": "Designed in neutral tones of beige and cream, this living room boasts modern luxury and cosiness. The grand living space features a lovely TV unit with a cabinet as well as a wall-mounted bookshelf for leisurely evenings.",
    "features": [
      "The TV unit is designed with a sleek cabinet below with open shelves and drawers at the bottom. It is complemented with a floating shelf above.",
      "The living room comprises of a geometric 3D wall on the accent wall and the adjacent bookshelf wall as well."
    ],
    "images": [
      "/living-room/b1.jpg",
      "/living-room/b2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "living-room-3",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "A WFH Friendly Living Room For Working Professionals",
    "description": "This contemporary living room boasts a striking combination of whites, blues and greys to create the perfect atmosphere. It works as a multi-functional room with bookshelves, study and work unit alongside a TV unit, perfect for young urban couples and working professionals.",
    "features": [
      "A contemporary living room with mid-century furnishing.",
      "The seating features a 3-seater sofa, a comfortable accent chair and two-tiered wooden round coffee table in mid-century design.",
      "The study/work unit comprises a desk with a pull-to-open drawers and an EAMES chair with a comfortable backrest."
    ],
    "images": [
      "/living-room/c1.jpg",
      "/living-room/c2.jpg",
      "/living-room/c3.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "living-room-4",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "An Industrial Style Living Room Design",
    "description": "This spacious living room design is a perfect blend of raw and refined interiors. The space incorporates a combination of exposed brick wall, rustic finish and stylish matte black, setting a stage for a dramatic aesthetic.",
    "features": [
      "Rustic finish L-shaped TV unit with a mix of open shelves and drawers",
      "Leather sectional sofa with matte black legs",
      "Industrial-style wall art and centre table to complement the sofa"
    ],
    "images": [
      "/living-room/d1.jpg",
      "/living-room/d2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "living-room-5",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "A Modern Living Room With A Japandi Vibe",
    "description": "This minimalistic living room design, adorned in neutral tones, has the power to transform any small space into a charming haven. The inclusion of simple wooden furniture, complemented by a soothing blue, evokes a relaxing and zen-like ambiance.",
    "features": [
      "A modular TV unit in white with a combination of open box shelves and drawers",
      "A floating box shelf for displaying books and decor",
      "The TV unit extends into an open storage unit that utilises corner space"
    ],
    "images": [
      "/living-room/e1.jpg",
      "/living-room/e2.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "living-room-6",
    "category": "living-room",
    "categoryName": "Living Rooms",
    "title": "A Modern Living Room With A Spacious TV Unit",
    "description": "This uber cool living room in gray and sage green with delightful pops of peach features an elaborate entertainment unit as the focal point. The perfect combination of ample storage and seating space creates an entertainment hub for hosting friends and family.",
    "features": [
      "A TV unit in grey with open shelves above and beneath for displaying art and electronics.",
      "Identical storage cabinets on both sides of the TV unit with shutter units, drawers and an open shelf.",
      "A comfortable sofa and a bench in green with comfortable cushions adding a pop of colour."
    ],
    "images": [
      "/living-room/f1.jpg",
      "/living-room/f2.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  },
  {
    "id": "dining-room-1",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "Dining Room Design In Modern Minimal Style",
    "description": "A modern minimal style dining room designed for wine connoisseurs. A sleek bar/ crockery unit doubles up as storage for crockery with tandem drawers for wine bottles.",
    "features": [
      "A cluster of pendant lights puts the spotlight on your plate",
      "A crockery cum bar unit with ample storage",
      "Tandem drawers designed to store for wine bottles",
      "Handleless drawers to stackheavy crockery"
    ],
    "images": [
      "/dining-room-design/a1.jpg",
      "/dining-room-design/a2.jpg",
      "/dining-room-design/a3.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "dining-room-2",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "A Dining Room In Grey And Pastel Blue",
    "description": "The dining area exhibits a modern interior setup with a soothing mix of neutrals and pastel colour tones. At the centre, there is a walnut dark wood dining table with a white marble top. The dining table for four comes with comfortable, uptown dining chairs in grey and blue upholstery. Behind the dining table there is a laminate finished crockery unit with seamless push-to-open drawers. The crockery unit also serves as a showcase to display decor. A grey accent wall and marble flooring complete the look of this area.",
    "features": [
      "A dark walnut wood dining table with a white marble top.",
      "A dark grey shag rug compliments the colour scheme of this space."
    ],
    "images": [
      "/dining-room-design/b1.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "dining-room-3",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "Neo Classical Style Dining Room Interior Design",
    "description": "This dining room uniquely blends colours of grey, emerald, beige and white. It has been designed with style and simplicity in equal measure. A smartly designed crockery unit to store dinnerware, cutlery and other dining related items is a clever addition to this area.",
    "features": [
      "A crockery unit with tinted glass for an upscale look and easy visibility.",
      "Spacious tandem drawers to store large pieces of crockery."
    ],
    "images": [
      "/dining-room-design/c1.jpg",
      "/dining-room-design/c2.jpg",
      "/dining-room-design/c3.jpg",
      "/dining-room-design/c4.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "dining-room-4",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "A Neo-Classical Dining Room With Space Saving Bar Unit",
    "description": "This Neo-classical style dining room exhibits an elegant vibe. The white walls and marble flooring brings in a uber sleek look to the dining area, while the statement chandelier above the table amps up the style quotient of the space.",
    "features": [
      "A wooden dining table with two chairs and a bench provide ample space to sit and enjoy meals with friends and family.",
      "A Neo-Classical dining room with a space-saving bar unit."
    ],
    "images": [
      "/dining-room-design/d1.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "dining-room-5",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "A Gorgeous Neo Classical Dining Room In A Neutral Colour Scheme",
    "description": "This neoclassical interiors exhibit a gorgeous periodic style dining setup. The table here is a round wooden table in white with cabriole legs. This dining room has a yesteryear vibe across the space that takes you back to your growing years. White is used in abundance across the space while light wood flooring adds a nice countryside vibe to this dining room. A wall is adorned with wallpaper to complete the vintage look.",
    "features": [
      "A neo-classical white wooden round dining table with cabriole legs."
    ],
    "images": [
      "/dining-room-design/e1.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "dining-room-6",
    "category": "dining-room",
    "categoryName": "Dining Rooms",
    "title": "A Dining Room With An Elegant Crockery Unit Cum Showcase",
    "description": "This dining area is set by a beautiful balcony that brings a natural vibe to the place. The place has a dark coloured veneer finished dining table that looks both classy and minimalist. The dining room has an elegant appeal combined that si complemented with natural greens and lots of smart storage solutions.",
    "features": [
      "A dining table finished in dark coloured veneer for four adds elegance to the place."
    ],
    "images": [
      "/dining-room-design/f1.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  },
  {
    "id": "bathroom-design-1",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "A Small Modern Organic Bathroom Design With Marble Tiles",
    "description": "This classy looking bathroom is designed with a white and brown colour scheme. Marble tiles add a luxue touch to the space and a custom designed vanity provides ample storage.",
    "features": [
      "A full-length custo mised vanity with handleless drawers, cabinets and a laundry section.",
      "A shower area with a glass partition and wall niches to store essentials.",
      "A marble countertop with mirror back lighting."
    ],
    "images": [
      "/bathroom-design/a1.jpg",
      "/bathroom-design/a2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Whitefield",
    "year": 2024,
    "featured": true
  },
  {
    "id": "bathroom-design-2",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "A Minimalistic Style Bathroom Design In Grey Tones With Wood Finishes",
    "description": "This elegant bathroom is designed with on the principles of minimalism. The colour scheme is grey for the tiles and wood finishes on cabinets add a touch of warmth to this space. Rose-gold coloured lighting adds a soft glow.",
    "features": [
      "A floating vanity with drawers.",
      "A laundry unit.",
      "Open shelf storage near the sink to store personal care essentials."
    ],
    "images": [
      "/bathroom-design/b1.jpg",
      "/bathroom-design/b2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Indiranagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "bathroom-design-3",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "A Small Bathroom Design With Slate Tiles And A Space Saving Vanity Unit",
    "description": "This sleek, stylish bathroom features charcoal coloured slate tiles with a smart space saving vanity unit. Storage options have been custom designed to suit lifestyle and budget of the user.",
    "features": [
      "A tall customised vanity unit with cabinets, drawers, and an overhead loft storage.",
      "A pull-out unit with the vanity makes use of corner space against the wall.",
      "Mirror back lighting."
    ],
    "images": [
      "/bathroom-design/c1.jpg",
      "/bathroom-design/c2.jpg",
      "/bathroom-design/c3.jpg"
    ],
    "city": "Bengaluru",
    "area": "HSR Layout",
    "year": 2026,
    "featured": false
  },
  {
    "id": "bathroom-design-4",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "A Fun Bathroom Design With Yellow Patterned Tiles And A Wooden Vanity",
    "description": "This fun mix of a sunny yellow and walnut finished cabinets add a bright pop of colour in an otherwise white bathroom. An inviting bathroom design like this is perfect for a kids' or guest bathroom.",
    "features": [
      "A vanity with marble counter top, a bowl sink, and mirror back lighting.",
      "A wall mounted storage units floor space.",
      "A shower area with bright yellow patterned tiles and a glass partition.",
      "Use of marble tiles on the floor and walls."
    ],
    "images": [
      "/bathroom-design/d1.jpg",
      "/bathroom-design/d2.jpg"
    ],
    "city": "Bengaluru",
    "area": "Koramangala",
    "year": 2024,
    "featured": true
  },
  {
    "id": "bathroom-design-5",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "An Understated Modern Bathroom Design With Ample Storage And A Laundry Area",
    "description": "This modern utilitarian bathroom design combines the functionality of a bathroom and a laundry area.",
    "features": [
      "A customised laundry section in light wood with a variety of storage solutions.",
      "A floating vanity designed with a wood finish and twin drawers.",
      "Shower unit with a glass partition along with wall niches for shower essentials.",
      "Anti-slip tiles for flooring."
    ],
    "images": [
      "/bathroom-design/e1.jpg",
      "/bathroom-design/e2.jpg"
    ],
    "city": "Mysuru",
    "area": "Vijayanagar",
    "year": 2025,
    "featured": false
  },
  {
    "id": "bathroom-design-6",
    "category": "bathroom-design",
    "categoryName": "Bathrooms",
    "title": "A Modern Classical Bathroom With A Blue Eggshell Wall Finish And Ceramic Tiles",
    "description": "A modern classical bathroom designed in white and navy make this space look chic and classy. Ample storage options makes it a functional bathroom where you can neatyl organise all your bathing and personal care essentials.",
    "features": [
      "A vanity with dual-drawers and open shelf for storage.",
      "A shower area with glass partition and wall niches to store essentials.",
      "Ceramic tiles for the flooring and walls."
    ],
    "images": [
      "/bathroom-design/f1.jpg",
      "/bathroom-design/f2.jpg",
      "/bathroom-design/f3.jpg"
    ],
    "city": "Hyderabad",
    "area": "Jubilee Hills",
    "year": 2026,
    "featured": false
  }
];

export const CATEGORY_FAQS: Record<string, FaqItem[]> = {
  "modular-kitchen": [
    {
      "question": "What is the cost of a modular kitchen?",
      "answer": "The cost of a modular kitchen can vary between 2.5 Lakh and go right up to 4 Lakh depending on the materials, finishes and accessories you choose."
    },
    {
      "question": "Whats the difference between a modular kitchen and a carpenter-made kitchen?",
      "answer": "Modular kitchens are exactly what they say they are - kitchens divided into ergonomic modules, each with a specialised role. Carpenter-made kitchens, conversely, aren't always perfectly optimised to the space available, risking cramping your style and space. Explore the detailed guide to the difference between Modular Kitchen vs Civil Kitchen"
    },
    {
      "question": "What modular kitchen design styles do you offer?",
      "answer": "We cater to a plethora of kitchen styles and designs. We have custom-designed kitchens for many homeowners. Speak to our designers to translate your dream kitchen into your home. Check some of our popular modular kitchen design styles"
    },
    {
      "question": "Can you customise a design to any kitchen shape?",
      "answer": "Yes, we can customise a design to any kitchen shape or size. Anup Interiors is one of the best modular kitchen designers in India and has won multiple awards for its designs.Check out kitchen customisation options at Anup Interiors."
    },
    {
      "question": "What is the life of a modular kitchen?",
      "answer": "There's no easy answer to this question. The life of your kitchen rests on how well you treat it, and the materials you choose. The more resilient the materials, and the better your care and maintenance, the longer your kitchen will last. Our modular kitchen packages are tailor-made to your requirements. Let us know what you need, and we'll create an accessories suite to your liking!"
    }
  ],
  "wardrobe-design": [
    {
      "question": "What is a modular wardrobe?",
      "answer": "Modular wardrobes as the name suggests are easy fit storage spaces, can be made and dismantled easily, are sleek and run unobtrusively against walls. Unlike heavy wooden, almirahs that rarely deviated from a standard design, today's wardrobes are outfitted with glass, chrome and metal, in colours as varied as white to red and styles that go from L-shaped to parallel designs. Some of these contemporary modular wardrobes also have enhanced functionalities - retrofitted with a folding bed or table as a space-saving measure or floor to ceiling to maximise storage space."
    },
    {
      "question": "What are the most popular bedroom wardrobe designs today?",
      "answer": "Contemporary designs are definitely the ones that are trendy. They can be found in most homes and complement interiors and design. Be it all glass, with sleek/rimless frames or a combination of textures, you can get creative to make your wardrobe an elegant statement piece. Wardrobes aren't just functional but reflect the design aesthetics of a homeowner. We do also find a taste for classical and early modernist designs, with trims and wood finish that work well for people who love these styles."
    },
    {
      "question": "Are walking closets/ wardrobes still popular? How does one go about designing it?",
      "answer": "Closet wardrobes are popular, though it depends on the space one has. You can either choose a fully open wardrobe with a door to the walk-in closet or create a perception of a walk-in wardrobe by having closed units in space."
    },
    {
      "question": "How do I choose a wardrobe for my bedroom?",
      "answer": "Wardrobes are essential pieces of bedroom furniture, that come a close second to your bed. Choosing one is not as easy as walking into a store or picking an idea of the internet. There are several factors to note before you choose a wardrobe for your bedroom. What it requires is a carefully thought out style and structure based on your requirements and lifestyle."
    },
    {
      "question": "How do you design a wardrobe?",
      "answer": "There are several types of wardrobes you can design today based on your individual requirements and the type and size of the bedroom it will be placed in. However, one thing that is common, irrespective of the bedroom it is used in, is that wardrobes are frequently used. And every bedroom in your house needs a wardrobe that is easy to access, offers ample storage space, and blends in with the overall interior design of your bedroom."
    },
    {
      "question": "How do I build a wardrobe for my bedroom?",
      "answer": "There are several types of wardrobes you can design today based on your individual requirements and the type and size of the bedroom it will be placed in. However, one thing that is common, irrespective of the bedroom it is used in, is that wardrobes are frequently used. And every bedroom in your house needs a wardrobe that is easy to access, offers ample storage space, and blends in with the overall interior design of your bedroom. You can also look at our guide to wardrobe designs for different types of bedroom"
    }
  ],
  "bedroom-design": [
    {
      "question": "What is the best way to design a bedroom?",
      "answer": "Furniture, wall art, cabinets, shelves, cupboards, colours and decorative pieces are must-haves for any bedroom. Every bedroom needs furniture, storage solutions, lighting apart from accessories like rugs, throw pillows, a good display case, a nightstand to complete the look."
    },
    {
      "question": "Which color is best for bedroom?",
      "answer": "The colour of your bedroom depends on your personal style and taste. While there are endless colour combinations you cna choose from some of the popular ones these days are: Classic blue and white, Pink, Yellow And Beige, bottle green and brown, pink and white, grey and teal, red and copper, peach and olive green, lime green and yellow, shades of brown, white an beige, blue and brown, coral and white among others. Check out Bedroom Colour Combinations from Anup Interiors guides section."
    },
    {
      "question": "Do you provide customised bedrooms or pre-designed bedrooms?",
      "answer": "Our bedrooms are fully customised and completely manufactured in-house."
    },
    {
      "question": "Is every Anup Interiors bedroom different?",
      "answer": "We believe each bedroom ought to have its own spirit and character. It's why we design each one independently, as a unique labour of love."
    },
    {
      "question": "Can I offer suggestions during the bedroom design process?",
      "answer": "Our bedroom designs are inspired by the personality, hobbies, interests, tastes and preferences of the people that call it home. Before we take on your bedroom design project, we'll get to know you personally in order to infuse pieces of your personality into your bedroom aesthetic. We welcome your suggestions throughout the design process!"
    }
  ],
  "living-room": [
    {
      "question": "What are the different living room styles?",
      "answer": "The most common interior design styles for living room include: modern, minimalistic, eclectic, rustic, industrial, traditional, Scandinavian, Mid Century and Asian styles."
    },
    {
      "question": "What are best colors for living room?",
      "answer": "Living room colour combinations include class blue, white and grey, lavender and white, all white, black and white, white and beige, yellow and white."
    },
    {
      "question": "What should I put on my living room walls?",
      "answer": "Living room walls must not be left bland or boring! You can style your living room walls with decor, art/ painting, wallpaper, shelves, a vertical garden with indoor plants, wall paint or wall textures, mirrors, murals, objects (like your old bike!) or mount that TV set!"
    },
    {
      "question": "How can I make my living room look bigger?",
      "answer": "A few common interior design tricks to make a living room is to use a lot of white on the walls or even furnishings. Mirrors lend the illusion of space too so mount some on one wall. Use corners well and place furniture strategically here. Also, choose the right furniture such as an L shaped sofa that gives more seating and takes up less space."
    },
    {
      "question": "How do you arrange furniture in a small living room?",
      "answer": "Small living rooms require multifunctional furniture that saves space. To utilise small living rooms well consider leg-free pieces of furniture and attach units directly to the wall. We are talking about wall mounted shelves. Also opt for tables with lean exposed legs and tight-back sofas as they are friendlier in spaces that are small."
    },
    {
      "question": "How can I make my living room beautiful?",
      "answer": "A living room can be made to look beautiful in multiple ways. Apart from decor, artwork, paintings and furnishings other elements like lighting fixtures, flooring, wall paint/ textures, ceiling design and furniture play an important role in beautifying a space. Also, how you place and arrange everything together makes all the difference too."
    }
  ],
  "dining-room": [
    {
      "question": "What are the best ways to design a dining room space?",
      "answer": "This heart of the home can be a place you show off your interior design style. Take into consideration the space, functionalities you want it to serve and then experiment with furniture, furnishings, colour palettes, and lighting for a perfect setting to host meals and create memories. Every dining room needs right sized table, with chairs that complement it, good lighting fixtures so you don't eat in the dark, crockery unit and side cabinets to store/ display dinnerware and decor to amp up the style."
    },
    {
      "question": "Which color is best for dining room?",
      "answer": "The most common colour combinations for a dining room include white and beige, grey, red and white, yellow, blue and black, purple, yellow and white, black and gold, muted green and orange. White and blue, crimson red and white, mauve and green."
    },
    {
      "question": "What are the best styles of interior design for dining rooms?",
      "answer": "Popular styles of interior design for dining rooms include minimalistic, eclectic, rustic, industrial and Indian."
    },
    {
      "question": "How do I choose a dining room table for a small home?",
      "answer": "A newer design but one is becoming increasingly popular is the drop or foldable dining table design.This works well for tables that have to accommodate varying numbers of people from time to time. Converting a four-seater to six, making it concise and small when not in use, are many options for the expandable dining table. Many homes, especially apartments, are gravitating towards them, as they work well in small homes. A popular small dining table design is circular, supported by a central base. Although not seen in many homes, round tables add refined aesthetics to a place especially when designed in glass. It's easy to seat several people, fits into any kind of corner space including kitchen design with dining table and merges into the design of older homes."
    },
    {
      "question": "How do you divide a living room and dining room?",
      "answer": "There are many smart design hacks you can use to separate a dining from living area. First you can add a partition or a screen. Next you can add a sectional sofa in one corner that will act as natural divider. Next you can try zooming. Carpets are a fool-proof way to zone areas - keeping them large ensures that furniture does not appear to float."
    },
    {
      "question": "What type of dining table should I get?",
      "answer": "The dining table you get depends largely on the dimensions on the room you are placing it in. Round or square shaped tables work best in smaller spaces. You can even try a foldable or expandable dining table if you have a small apartment. For larger spaces you can try a rectangular or oval shaped table or even a large round shaped one. Also, a four, six or eighter seater depends on the number of members in your family. Further you can opt for metal or wooden tables or one with glass tops depending on your taste and budget."
    }
  ],
  "bathroom-design": [
    {
      "question": "What should every bathroom have?",
      "answer": "Every bathroom needs the following basic elements to make it functional: A toilet, a countertop with a sink, a vanity unit, anti skid flooring, shower fixtures, good lighting, corner shelves, cabinets, towel rods, and shower niches."
    },
    {
      "question": "How can I make my bathroom look luxurious?",
      "answer": "Even the most simple bathroom can be made to look expensive and luxurious with the right design hacks. Use marble for your countertop or bathtub as this natural stones lends a luxurious appeal to it. Further you can incorporate patterned tiled flooring with gold fixtures and accents to add a luxurious touch."
    },
    {
      "question": "What kind of toilet do I choose for my bathroom?",
      "answer": "This is the first piece of sanitary ware you need to work on as you plan the plumbing requirements for your bathroom. Although it will be the last to be installed in your bathroom it is important to work out where you want it placed as you start planning your bathroom interiors. Toilet designs have evolved from the standard and western style to several advanced ones. So as a homeowner you will be spoilt for choice even with the most basic element needed in every bathroom. The options these days include wall-mounted, floor-standing, rimless, close-coupled, and one-piece toilets. You can pick the right one based on your personal needs and comfort. For instance, if the user of the bathroom is an elderly person or a kid, a wall-mounted or rimmed seat will be an ideal pick. This is because wall-mounted toilets can be fixed to your preference while rimmed toilet seats avoid the risk of slipping."
    },
    {
      "question": "What colors are good for a bathroom?",
      "answer": "The best colours for a bathroom are white and navy, white and beige, grey and white, white, pink and copper, green, white and gold, black and white, all white, white and gold, muave, red and rose gold. Check out Bathroom Color Ideas For 2020."
    },
    {
      "question": "What are the different types of flooring materials available for a bathroom?",
      "answer": "Picking the right material for your bathroom floor is much more than choosing a colour scheme or just some shiny tiles. The idea is to design a floor that is durable, low on maintenance, resistant to moisture and looks stylish too. There's a variety of bathroom flooring materials you can choose from. Some popular ones are porcelain, ceramic, marble, anti slip tiles, vitrified tiles, granite, and slate tiles."
    },
    {
      "question": "How much does it cost to remodel a small bathroom?",
      "answer": "The cost to remodel a bathroom purely depends on the types of material and finishes you use for the cabinets and shelves. Also, if you choose you redo floor and wall tiling then your costs will go up significantly."
    }
  ]
};

export const WORK_LOCATIONS: LocationSummary[] = [
  {
    city: "Bengaluru",
    areas: ["Whitefield", "Indiranagar", "HSR Layout", "Koramangala", "Jayanagar"],
    projectsCount: 48,
    highlight: "Turnkey 2 BHK, 3 BHK & Villa interiors with modular kitchens and bespoke wardrobes.",
    coverImage: "/images/bangluru-home.jpg",
  },
  {
    city: "Mysuru",
    areas: ["Vijayanagar", "Gokulam", "Saraswathipuram"],
    projectsCount: 16,
    highlight: "Warm timber living spaces, pooja units, and classic dining room cabinetry.",
    coverImage: "/living-room/e1.jpg",
  },
  {
    city: "Hyderabad",
    areas: ["Jubilee Hills", "Gachibowli", "Kondapur"],
    projectsCount: 19,
    highlight: "Contemporary island kitchens, walk-in wardrobes, and luxury master suites.",
    coverImage: "/modular-kitchen/modular-kitchen-design-in-island-shaped-with-yellow-and-grey-cabinets.jpg",
  },
  {
    city: "Chennai",
    areas: ["Adyar", "Velachery", "Anna Nagar"],
    projectsCount: 12,
    highlight: "Moisture-resistant modular kitchens, airy coastal palettes, and smart storage.",
    coverImage: "/bedroom-design/f1.jpg",
  },
  {
    city: "Pune",
    areas: ["Baner", "Kothrud", "Wakad"],
    projectsCount: 14,
    highlight: "Compact apartment space-saving units, study nooks, and modern dining setups.",
    coverImage: "/dining-room-design/a1.jpg",
  },
];

export const SERVICES_OFFERED = [
  {
    title: "Living & Dining Spaces",
    description: "TV units, wall panelling, crockery showcases, bar units, and custom bookshelves.",
    categorySlug: "living-room",
    image: "/living-room/b1.jpg",
  },
  {
    title: "Bespoke Bedrooms",
    description: "Hydraulic storage beds, sliding wardrobes, dressing units, and ergonomic study corners.",
    categorySlug: "bedroom-design",
    image: "/bedroom-design/e1.jpg",
  },
  {
    title: "Modular Kitchens",
    description: "Precision countertops, pull-out pantries, magic corners, and soft-close shutters.",
    categorySlug: "modular-kitchen",
    image: "/modular-kitchen/50.jpg",
  },
  {
    title: "Wardrobes & Dressing",
    description: "Floor-to-ceiling wardrobes with loft storage, tinted glass shutters, and organizers.",
    categorySlug: "wardrobe-design",
    image: "/wardrobe-design/a1.jpg",
  },
  {
    title: "Dining & Entertaining",
    description: "Sculpted dining backdrops, wine racks, showcase cabinetry, and ambient lighting.",
    categorySlug: "dining-room",
    image: "/dining-room-design/c1.jpg",
  },
  {
    title: "Spa-Grade Bathrooms",
    description: "Floating vanity units, anti-skid tiling, glass partitions, and recessed mirror cabinets.",
    categorySlug: "bathroom-design",
    image: "/bathroom-design/a1.jpg",
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: "story-1",
    clientName: "Mrs. Deepa Rajesh",
    homeType: "3 BHK Home",
    location: "Bengaluru",
    avatar: "/images/deepaMaam.jpg",
    images: ["/bedroom-design/e1.jpg", "/modular-kitchen/50.jpg", "/living-room/e1.jpg"],
    quote:
      "Anup Interiors gave us a home we always wanted. High quality products were used overall in the project. Feedback and concerns if any were solved immediately. The final outcome is great and suitable to every family member.",
  },
  {
    id: "story-2",
    clientName: "Bhavana Thuppada",
    homeType: "2 BHK Home",
    location: "Bengaluru",
    avatar: "/images/bhavana.jpg",
    images: ["/bedroom-design/f1.jpg", "/modular-kitchen/60.jpg", "/living-room/b1.jpg"],
    quote:
      "Overall an excellent job done by Anup Interiors. Truly overwhelmed by the complete design and execution of the project. Love the storage solutions provided in the kitchen and friendly execution team.",
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "How does Anup Interiors deliver custom home interiors?",
    answer:
      "We follow a transparent 4-step workflow: free 3D design consultation, material & finish selection at your budget, factory-precision manufacturing, and timely on-site installation with post-handover support.",
  },
  {
    question: "Which cities and locations do you currently serve?",
    answer:
      "We actively execute residential and commercial interior projects across Bengaluru, Mysuru, Hyderabad, Chennai, and Pune—with dedicated on-site supervision in each region.",
  },
  {
    question: "Can I customize furniture pieces and finishes for my home?",
    answer:
      "Yes. Every modular kitchen, wardrobe, TV unit, bed, and crockery cabinet is built to your room measurements with your choice of laminates, acrylics, PU/Duco, veneers, and hardware.",
  },
  {
    question: "How long does a full 2 BHK or 3 BHK interior project take?",
    answer:
      "Typical modular installations take 35–45 working days from final design sign-off, depending on scope and custom civil or false-ceiling work.",
  },
];
