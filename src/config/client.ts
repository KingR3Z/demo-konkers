export const client = {
  // Business Details
  name: "Konkers",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Maidstone.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07866 928424",
  email: "",
  website: "",

  // Location
  address: "Maidstone",
  city: "Maidstone",
  county: "",
  postcode: "",
  basedIn: "Maidstone",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Mike Depledge", rating: 5, text: "A big thank you to Adam and Sue at konkers for transforming our front and back gardens . Originally we were just going to have a new patio but ended up having five jobs completed! . Our back garden has a nice new patio, large decking area …  ", date: "11 months ago" },
    { name: "Reshma", rating: 5, text: "Adam and his team did a fantastic job with preparing the ground for planting and then subsequently planted 20 cherry laurel hedge plants and also used bonemeal and fertiliser in the ground.  They then watered the hedges, cleared the area of …  ", date: "4 months ago" },
    { name: "Anne Pickford", rating: 5, text: "I feel blessed to have found Konkers. Adam and his partner are truly lovely people, hard workers and their prices are very competitive. They rescued my front neglected garden and restored it back to its bare bones, so that I can soon have …  ", date: "8 months ago" },
    { name: "Tom Everest", rating: 5, text: "Have used Adam and Sue several times for a garden tidy up and they always do a fantastic job. Most recently they also helped with waste removal and was very reasonably priced. Will be using again and would recommend to anyone in the area! ", date: "9 months ago" },
    { name: "Mike Edwards", rating: 5, text: "Adam and the team are great people to work with. We provide them with their materials and collect their waste. The jobs we’ve seen are very well presented and you can see great care and pride is taken with their work. Would highly recommend ", date: "11 months ago" },
    { name: "Matchbox Motion", rating: 5, text: "Recently Konkers came to our office in Wateringbury to do a big clear out on our garden area. They did an amazing job and exceeded our expectations at a reasonable price. …  ", date: "2 years ago" },
    { name: "Sam Brooks", rating: 5, text: "Adam and the team have looked after and maintained my garden for years. Adam has also given me great advice if I have had any queries or concerns and has helped me out with number of situations regarding neighbours' fences/boundaries over …  ", date: "6 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Konkers | Landscaper in Maidstone",
    description: "Professional landscaper in Maidstone. 5.0-star rated on Google. Call for a free quote.",
  },
};
