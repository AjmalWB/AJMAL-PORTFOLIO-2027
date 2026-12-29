/* =====================================================================
   portfolio-data.js  —  THE ONLY FILE YOU NEED TO EDIT TO MANAGE CONTENT
   ---------------------------------------------------------------------
   Everything on the site (home carousel, works grid, filters, project
   pages, services previews) is generated from the PROJECTS list below.

   HOW TO ...
   • ADD A PROJECT      Copy one whole { ... } block, paste it at the end of
                        PROJECTS (don't forget the comma between blocks), and
                        give it a NEW unique `id` (a number, e.g. 38).
   • CHANGE A TITLE     Edit `title`.  Description: edit `description`.
   • REPLACE THUMBNAIL  Put your image in assets/images/projects/ and set
                        `thumbnail: "assets/images/projects/my-image.webp"`.
   • ADD MORE IMAGES    Add paths to `gallery: [ "…/a.jpg", "…/b.jpg" ]`.
                        The first one is used as the project cover.
   • ADD A VIDEO        Put the file in assets/videos/ and set
                        `video: "assets/videos/my-video.mp4"` (leave "" for none).
   • EXTERNAL LINK      `link: "https://…"` shows a "Visit / Watch" button
                        (for AI videos this is where the card sends visitors).
   • CHANGE CATEGORY    Set `category` to one of the names in CATEGORIES below.
   • MARK FEATURED      `featured: true` puts it in the Home carousel.
   • REMOVE A PROJECT   Delete its whole { ... } block (or set `hidden: true`).
   • TOOLS / YEAR       Edit `tools: ["Photoshop", …]` and `year`.
   No HTML file needs to change.
   ===================================================================== */

/* AI VIDEOS — every AI video card plays only its first 5 seconds (muted loop) and, when clicked,
   opens the Instagram profile below in a new tab.
   • Videos are picked up automatically from  assets/ai-videos/  (run UPDATE-ASSETS.bat — see README).
   • `bgVideo` (above): optional path to a looping background video (e.g. "assets/videos/bg-loop.mp4"). Leave "" for the 3D background only. */
window.AI_PREVIEW_SECONDS = 5;

/* Site-wide info used in headers, footers, contact and about pages */
window.SITE = {
  "name": "Muhammed Ajmal M",
  "short": "Ajmal",
  "role": "Multimedia Designer",
  "titles": [
    "UI/UX Designer",
    "Video Editor",
    "Multimedia Designer"
  ],
  "tagline": "Creating visually striking, user-friendly digital experiences.",
  "email": "ajmalajuz4747@gmail.com",
  "phone": "+91 77368 29649",
  "whatsapp": "https://wa.me/917736829649",
  "location": "Palakkad, Kerala, India",
  "resume": "assets/docs/Muhammed_Ajmal_Portfolio_2026.pdf",
  "instagram": "https://www.instagram.com/ajueaydoodl/",
  "bgVideo": "",
  "social": [
    {
      "label": "Instagram",
      "href": "https://www.instagram.com/ajueaydoodl/"
    },
    {
      "label": "Behance",
      "href": "https://www.behance.net/ajmalaju165"
    },
    {
      "label": "GitHub",
      "href": "https://github.com/AjmalWB"
    },
    {
      "label": "LinkedIn",
      "href": "https://www.linkedin.com/in/ajmal47/"
    },
    {
      "label": "Pinterest",
      "href": "https://in.pinterest.com/Ajueayy/"
    }
  ]
};

/* Categories shown as filters. "All Works" is added automatically.
   A category only appears if at least one project uses it. */
window.CATEGORIES = ["Graphic Design", "UI/UX Design", "Website Design", "Video Editing", "AI Videos", "Branding", "Social Media Designs", "Advertising", "Motion Graphics", "Creative Works"];

/* Content from your 2026 portfolio PDF (verified). Edit freely. */
window.PROFILE = {
  about: [
    "Media & Advertisement graduate turned multimedia professional — highly motivated and detail-oriented, with a diploma in Media and Advertisement.",
    "Skilled in UI/UX design, graphic design, web development, video editing, motion graphics, sound editing, digital marketing and AI content creation.",
    "I create visually striking, user-friendly and engaging digital experiences, and I’m looking to deliver innovative solutions and exceptional results in a dynamic team."
  ],
  experience: [
    { role: "Multimedia Designer", org: "SK Admaniacz", place: "Palakkad, Kerala", when: "Mar 2026 – Present", points: ["Designing websites, banners, social media creatives and branding materials.", "Video editing, motion graphics and videography for digital campaigns.", "Creating AI videos, AI content and writing effective AI prompts.", "Managing client projects from concept to final delivery.", "Handling digital marketing creatives and performance content."] },
    { role: "UI/UX Designer & Graphic Designer", org: "AM in Tech", place: "Bengaluru, Karnataka", when: "Sep 2025 – Feb 2026", points: ["Designed user interfaces and experiences for web and mobile applications.", "Created wireframes, prototypes and interactive UI designs.", "Designed graphical assets for branding and marketing requirements.", "Collaborated with developers to implement responsive designs."] },
    { role: "Graphic Designer & Video Editor", org: "Lifeline", place: "Ernakulam, Kerala", when: "Sep 2024 – Aug 2025", points: ["Designed posters, brochures, social media posts and branding materials.", "Edited corporate videos, promotional videos and event highlights.", "Worked on motion graphics and basic visual effects.", "Handled the end-to-end video production process."] }
  ],
  education: [
    { title: "Diploma in Media and Advertisement", org: "ICS India", year: "2024" },
    { title: "Diploma in Web Development", org: "ICS India", year: "2024" },
    { title: "Diploma in Digital Marketing", org: "ICS India", year: "2024" },
    { title: "Bachelor of Arts in Economics", org: "Calicut University", year: "2021" }
  ],
  languages: [["English", "Fluent"], ["Malayalam", "Fluent"], ["Tamil", "Fluent"], ["Hindi", "Intermediate"]],
  skills: ["UI/UX Design", "Graphic Design", "Web Design & Development", "Video Editing", "Motion Graphics & VFX", "Sound Editing", "Digital Marketing", "AI Content Creation", "Prompt Engineering", "Branding & Identity"],
  software: ["Figma", "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "InDesign", "HTML5", "CSS3", "JavaScript", "Bootstrap", "WordPress", "Django"],
  philosophy: [
    { t: "Clarity first", d: "Strong design is easy to read, easy to use and easy to remember." },
    { t: "Strategy + style", d: "Every layout, colour and motion choice is there for a reason: to help a brand perform." },
    { t: "End to end", d: "Concept to final delivery — design, motion, code and marketing under one roof." }
  ]
};

/* Services page. `category` links each service to your works (cover image + "see work" link).
   Leave category "" for none. */
window.SERVICES = [
  { n: "01", title: "Multimedia Design", category: "", text: "One creative partner across design, motion, video and web — consistent from concept to final delivery.", points: ["Campaign creatives", "Cross-format visuals", "Client project management"], tools: ["Photoshop", "Premiere Pro", "After Effects"] },
  { n: "02", title: "Graphic Design", category: "Graphic Design", text: "Posters, brochures and print and digital assets that make a lasting impression.", points: ["Posters & brochures", "Print & digital assets", "Typography-led layouts"], tools: ["Photoshop", "Illustrator", "InDesign"] },
  { n: "03", title: "UI/UX Design", category: "UI/UX Design", text: "User-centred web and mobile interfaces: research, wireframes, prototypes and design systems.", points: ["Wireframing & prototyping", "Usability testing", "Design systems & accessibility"], tools: ["Figma"] },
  { n: "04", title: "Website Design & Development", category: "Website Design", text: "Responsive websites built with clean front-end code, ready for speed, SEO and conversions.", points: ["Landing pages & websites", "HTML / CSS / JavaScript", "WordPress & Bootstrap"], tools: ["HTML5", "CSS3", "JavaScript", "WordPress"] },
  { n: "05", title: "Video Editing", category: "Video Editing", text: "Corporate videos, promos and event highlights — handled end to end.", points: ["Corporate & promo videos", "Event highlights", "Sound editing & design"], tools: ["Premiere Pro", "After Effects"] },
  { n: "06", title: "Motion Graphics", category: "Motion Graphics", text: "Animated graphics and basic visual effects for campaigns and social content.", points: ["Animated social posts", "Kinetic type", "Basic VFX"], tools: ["After Effects", "Premiere Pro"] },
  { n: "07", title: "AI Video Creation", category: "AI Videos", text: "AI-generated films, characters and campaign videos, with carefully written prompts.", points: ["AI video & content", "Prompt engineering", "Social-ready cuts"], tools: ["AI tools", "Premiere Pro"] },
  { n: "08", title: "Digital Marketing", category: "Social Media Designs", text: "Creatives and performance content backed by SEO, ads, analytics and A/B testing.", points: ["Google & Meta Ads", "SEO & content", "Analytics, CRO & A/B tests"], tools: ["Google Ads", "Meta Ads", "Analytics"] },
  { n: "09", title: "Branding", category: "Branding", text: "Brand identities that hold together from logo to launch campaign.", points: ["Identity systems", "Colour & typography", "Brand creatives"], tools: ["Illustrator", "Photoshop"] },
  { n: "10", title: "Creative Advertising", category: "Advertising", text: "Product and campaign creatives that sell: concept, art direction and final artwork.", points: ["Product ads", "Campaign concepts", "Print & digital formats"], tools: ["Photoshop", "Illustrator"] }
];

/* ---------------------------------------------------------------------
   PROJECTS  (37 real works from your current website + 2026 PDF)
   `id` must be unique. `hidden: true` hides a project without deleting it.
   --------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: 1,
    title: "ShopFlow — E-Commerce App",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/ui02-t.webp",
    description: "A full end-to-end redesign of a major e-commerce platform. Increased conversion rate by 38% through strategic UX research, streamlined checkout flows, and a modular design system built entirely in Figma. Shipped across iOS and Android.",
    gallery: ["assets/images/projects/ui02.webp"],
    video: "",
    link: "https://www.figma.com/proto/CfKaSJB1eR9HL98lmpNUYZ/Untitled?node-id=1-2&t=m8uOJQKBq7At9GnC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    tools: ["Figma", "UX Research", "Prototyping", "User Testing"],
    year: "2024",
    featured: false
  },
  {
    id: 2,
    title: "JUEAY Gaming Headset — Poster Design",
    category: "Advertising",
    label: "Gaming Advertisement",
    thumbnail: "assets/images/projects/game-t.webp",
    description: "Promotional poster design for the JUEAY wireless gaming headset. The concept focuses on immersive sound, futuristic lighting, and bold gaming typography. Neon gradients and floating product composition create a powerful visual that highlights comfort, surround sound quality, and long-lasting wireless performance designed for competitive gamers.",
    gallery: ["assets/images/projects/game.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Product Poster", "Advertising", "Gaming"],
    year: "2025",
    featured: true
  },
  {
    id: 3,
    title: "Precious Pearl — Jewelry Website",
    category: "Website Design",
    label: "E-Commerce Web Design",
    thumbnail: "assets/images/projects/web03-t.webp",
    description: "Luxury jewelry e-commerce website design for Precious Pearl. The layout focuses on elegance, dark premium aesthetics, and high-quality product presentation. Clean typography, refined spacing, and immersive product imagery highlight rings, necklaces, and earrings while guiding users smoothly through shopping and discovery.",
    gallery: ["assets/images/projects/web03.webp"],
    video: "",
    link: "https://ajmalwb.github.io/PRECIOUS-PEARL/#home",
    tools: ["UI Design", "Ecommerce", "Responsive Design", "Frontend"],
    year: "2025",
    featured: true
  },
  {
    id: 4,
    title: "Fintrack — Finance Dashboard",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/ui01-t.webp",
    description: "A real-time personal finance dashboard with advanced data visualization. Designed an intuitive interface for tracking budgets, investments, and spending patterns. Includes dark/light mode, custom chart components, and accessibility compliance to WCAG 2.1 AA.",
    gallery: ["assets/images/projects/ui01.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Figma", "Data Visualization", "Dashboard", "React"],
    year: "2024",
    featured: false
  },
  {
    id: 5,
    title: "Porsche 911 — Poster Design",
    category: "Graphic Design",
    label: "Automotive Poster",
    thumbnail: "assets/images/projects/porsche-t.webp",
    description: "High-end automotive poster design featuring the legendary Porsche 911. The concept focuses on timeless performance, bold typography, and premium visual composition. Textured numeric typography highlights the iconic 911 branding while the blue Porsche creates a powerful centerpiece, emphasizing speed, engineering excellence, and luxury automotive culture.",
    gallery: ["assets/images/projects/porsche.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Poster Design", "Automotive", "Typography"],
    year: "2025",
    featured: true
  },
  {
    id: 6,
    title: "KOYA — Fashion E-Commerce Store",
    category: "Website Design",
    label: "E-Commerce Web Design",
    thumbnail: "assets/images/projects/web02-t.webp",
    description: "Modern fashion e-commerce interface designed for KOYA clothing brand. The layout focuses on a premium dark theme, structured product grid, and smooth shopping experience. Advanced filtering, product categories, and clear visual hierarchy help users quickly discover clothing, accessories, and trending fashion items.",
    gallery: ["assets/images/projects/web02.webp"],
    video: "",
    link: "https://ajmalwb.github.io/KOYA-FASHION-MAIN/index.html",
    tools: ["UI Design", "Ecommerce", "Product UI", "Frontend"],
    year: "2025",
    featured: true
  },
  {
    id: 7,
    title: "FitLife — Mobile App Design",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/ui03-t.webp",
    description: "A health and fitness tracking app designed for both iOS and Android. User research revealed gaps in existing apps — FitLife solves them with a personalized AI workout planner, nutrition logger, and social accountability features. Delivered full design system + developer handoff.",
    gallery: ["assets/images/projects/ui03.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Figma", "Mobile", "iOS", "Android"],
    year: "2024",
    featured: false
  },
  {
    id: 8,
    title: "Climate Action Live — Editorial News Platform",
    category: "Website Design",
    label: "Web Development",
    thumbnail: "assets/images/projects/web06-t.webp",
    description: "Modern climate-focused editorial platform featuring news, opinion pieces, green directories, and career resources. Designed with a clean content hierarchy, strong visual storytelling, and structured category navigation. Optimized for readability, engagement, and environmental awareness campaigns.",
    gallery: ["assets/images/projects/web06.webp"],
    video: "",
    link: "https://amindtech10-ptiua.wpcomstaging.com/",
    tools: ["News Portal", "UI/UX Design", "Responsive Layout", "Content Strategy"],
    year: "2026",
    featured: false
  },
  {
    id: 9,
    title: "Free Local Delivery — Pizza Poster",
    category: "Advertising",
    label: "Food Advertisement",
    thumbnail: "assets/images/projects/og-pstr-t.webp",
    description: "Promotional poster created for a pizza brand campaign highlighting free local delivery. The design uses bold typography, vibrant gradients, and playful food illustrations in the background. A delivery scooter carrying stacked pizza boxes becomes the focal element, reinforcing speed, convenience, and local service while keeping the layout energetic and appetizing.",
    gallery: ["assets/images/projects/og-pstr.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Poster Design", "Advertising", "Food Branding"],
    year: "2025",
    featured: false
  },
  {
    id: 10,
    title: "ShopFlow — E-Commerce App",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/04-t.webp",
    description: "A full end-to-end redesign of a major e-commerce platform. Increased conversion rate by 38% through strategic UX research, streamlined checkout flows, and a modular design system built entirely in Figma. Shipped across iOS and Android.",
    gallery: ["assets/images/projects/04.webp"],
    video: "",
    link: "https://www.figma.com/proto/CfKaSJB1eR9HL98lmpNUYZ/Untitled?node-id=1-2&t=m8uOJQKBq7At9GnC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    tools: ["Figma", "UX Research", "Prototyping", "User Testing"],
    year: "2024",
    featured: false
  },
  {
    id: 11,
    title: "Elegance — Luxury Perfume Poster",
    category: "Advertising",
    label: "Luxury Product Advertising",
    thumbnail: "assets/images/projects/perfume-t.webp",
    description: "High-end luxury perfume poster design centered on elegance, refinement, and sensory appeal. The visual concept uses warm golden tones, flowing powder textures, and premium lighting to evoke sophistication and timeless beauty. Designed to highlight the fragrance as an object of desire, blending minimal typography with cinematic product composition.",
    gallery: ["assets/images/projects/perfume.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Luxury Branding", "Perfume Design", "Photoshop", "Product Advertising"],
    year: "2025",
    featured: false
  },
  {
    id: 12,
    title: "Nexxa Auto Parts — eCommerce Platform",
    category: "Website Design",
    label: "Web Development",
    thumbnail: "assets/images/projects/web07-t.webp",
    description: "High-performance automotive eCommerce platform for OEM used auto parts. Features intelligent vehicle-based search (Year/Make/Model), VIN matching system, category navigation for major brands, and conversion-focused UI. Designed to highlight trust factors like nationwide shipping, expert support, and low-mileage verified parts.",
    gallery: ["assets/images/projects/web07.webp"],
    video: "",
    link: "https://nexxaauto.com/",
    tools: ["eCommerce", "Automotive", "UI/UX", "Search System"],
    year: "2026",
    featured: true
  },
  {
    id: 13,
    title: "Nike — Upcoming Drops Sneaker Poster",
    category: "Advertising",
    label: "Brand Advertisement",
    thumbnail: "assets/images/projects/nike-t.webp",
    description: "Minimalist promotional poster design for Nike's 'Upcoming Drops' campaign. The concept highlights a premium sneaker with a clean monochromatic beige palette, bold typography, and dynamic floating composition. The oversized swoosh in the background reinforces brand identity while the elevated product placement creates anticipation and exclusivity around the release.",
    gallery: ["assets/images/projects/nike.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Product Advertising", "Poster Design", "Brand Campaign", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 14,
    title: "Fintrack — Finance Dashboard",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/ui05-t.webp",
    description: "A real-time personal finance dashboard with advanced data visualization. Designed an intuitive interface for tracking budgets, investments, and spending patterns. Includes dark/light mode, custom chart components, and accessibility compliance to WCAG 2.1 AA.",
    gallery: ["assets/images/projects/ui05.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Figma", "Data Visualization", "Dashboard", "React"],
    year: "2024",
    featured: true
  },
  {
    id: 15,
    title: "Packard Twelve Sport — Vintage Automotive Poster",
    category: "Graphic Design",
    label: "Classic Automotive Poster",
    thumbnail: "assets/images/projects/packard-t.webp",
    description: "Classic automotive poster design inspired by the 1934 Packard Twelve Sport Coupe by LeBaron. The composition emphasizes timeless luxury, craftsmanship, and heritage through dramatic lighting, atmospheric smoke, and elegant gold typography. Designed to celebrate the golden age of American automotive engineering and Packard's legacy of refinement and prestige.",
    gallery: ["assets/images/projects/packard.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Vintage Design", "Automotive Poster", "Photoshop", "Typography"],
    year: "2025",
    featured: false
  },
  {
    id: 16,
    title: "Ajueey — Gaming Brand Website",
    category: "Website Design",
    label: "Web Development",
    thumbnail: "assets/images/projects/web04-t.webp",
    description: "Immersive gaming brand website for Ajueey, showcasing the company's mission, history, and esports-focused vision. Designed with a futuristic dark UI, neon-accent visuals, and high-impact imagery to reflect performance-driven gaming culture. Emphasizes brand storytelling, premium aesthetics, and a modern gamer-centric experience.",
    gallery: ["assets/images/projects/web04.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Gaming Brand", "UI Design", "Dark Theme", "Brand Storytelling"],
    year: "2026",
    featured: false
  },
  {
    id: 17,
    title: "Adidas SL 72 OG — Lifestyle Sneaker Poster",
    category: "Advertising",
    label: "Brand Product Advertisement",
    thumbnail: "assets/images/projects/adidass-t.webp",
    description: "Lifestyle sneaker poster design for the Adidas SL 72 OG, inspired by archival racing shoes first introduced in 1972. The design uses a warm, minimal color palette, soft studio lighting, and balanced typography to highlight the shoe's heritage, comfort, and everyday versatility. The composition blends vintage sport identity with modern lifestyle aesthetics, reinforcing Adidas' legacy of turning performance into style.",
    gallery: ["assets/images/projects/adidass.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Sneaker Design", "Product Poster", "Brand Campaign", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 18,
    title: "FitLife — Mobile App Design",
    category: "UI/UX Design",
    label: "UI/UX Design",
    thumbnail: "assets/images/projects/ui04-t.webp",
    description: "A health and fitness tracking app designed for both iOS and Android. User research revealed gaps in existing apps — FitLife solves them with a personalized AI workout planner, nutrition logger, and social accountability features. Delivered full design system + developer handoff.",
    gallery: ["assets/images/projects/ui04.webp"],
    video: "",
    link: "https://www.figma.com/proto/CfKaSJB1eR9HL98lmpNUYZ/Untitled?node-id=1-2&t=m8uOJQKBq7At9GnC-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
    tools: ["Figma", "Mobile", "iOS", "Android"],
    year: "2024",
    featured: false
  },
  {
    id: 19,
    title: "Nexxa Auto Parts — Modern Automotive eCommerce",
    category: "Website Design",
    label: "Web Development",
    thumbnail: "assets/images/projects/web08-t.webp",
    description: "Modern dark-themed automotive eCommerce platform for Nexxa Auto Parts. Features an intelligent Year/Make/Model search system with VIN lookup integration, conversion-focused hero layout, and trust-driven highlights including expert support, nationwide shipping, and low-mileage OEM parts. Designed with a high-contrast gradient UI and performance-optimized structure for seamless vehicle part discovery.",
    gallery: ["assets/images/projects/web08.webp"],
    video: "",
    link: "https://nexxaauto.com/",
    tools: ["eCommerce", "Automotive UI", "Dark Theme", "Search UX"],
    year: "2026",
    featured: false
  },
  {
    id: 20,
    title: "Eko — Film Poster Design",
    category: "Graphic Design",
    label: "Movie Poster Design",
    thumbnail: "assets/images/projects/ps4-t.webp",
    description: "Cinematic movie poster design for Eko, the final chapter of the animal trilogy by the makers of Kishkindha Kaandam. The visual centers on emotional storytelling, portraying a powerful bond between a man and two dogs. Warm color grading, dramatic lighting, and expressive character composition create a soulful, character-driven poster that conveys loyalty, survival, and human–animal connection.",
    gallery: ["assets/images/projects/ps4.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Film Poster", "Cinematic Design", "Photoshop", "Visual Storytelling"],
    year: "2025",
    featured: false
  },
  {
    id: 21,
    title: "Ajueay — Brand Manifesto Poster",
    category: "Graphic Design",
    label: "Personal Branding Design",
    thumbnail: "assets/images/projects/ps1-t.webp",
    description: "Bold personal branding poster design conveying the philosophy 'Design is the silent ambassador of your brand.' The concept blends strong typographic hierarchy with moody lighting and modern portrait composition. Designed to position Ajueay as a premium brand creator, emphasizing confidence, clarity, and visual storytelling through minimal color palettes and high-contrast aesthetics.",
    gallery: ["assets/images/projects/ps1.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Brand Identity", "Typography", "Poster Design", "Visual Branding"],
    year: "2025",
    featured: false
  },
  {
    id: 22,
    title: "Nike — Just Do It Lifestyle Poster",
    category: "Advertising",
    label: "Brand Lifestyle Advertisement",
    thumbnail: "assets/images/projects/ps2-t.webp",
    description: "Lifestyle poster design inspired by Nike's iconic 'Just Do It' campaign. The composition blends fashion-forward styling with bold brand messaging, using a clean editorial layout, torn-paper textures, and vibrant accent colors. The relaxed yet confident pose highlights individuality, self-expression, and modern streetwear culture, reinforcing Nike's philosophy of action, attitude, and personal style.",
    gallery: ["assets/images/projects/ps2.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Lifestyle Poster", "Brand Campaign", "Photoshop", "Fashion Design"],
    year: "2025",
    featured: false
  },
  {
    id: 23,
    title: "JUEAY EFX — Social Media Marketing Poster",
    category: "Advertising",
    label: "Digital Marketing Advertisement",
    thumbnail: "assets/images/projects/ps8-t.webp",
    description: "Promotional poster design for JUEAY EFX, a social media strategy and brand growth service. The concept combines modern 3D composition with vibrant purple-blue gradients, showcasing a dynamic Instagram interface on a large mobile display. The relaxed, confident subject reinforces ease and trust, while bold messaging communicates clarity: 'Let us handle the strategy.' Designed to position the brand as a modern solution for businesses navigating the fast-paced social media landscape.",
    gallery: ["assets/images/projects/ps8.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Social Media Marketing", "Brand Promotion", "Poster Design", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 24,
    title: "Aquaticus — Summer '24 Footwear Campaign",
    category: "Advertising",
    label: "Fashion Product Advertisement",
    thumbnail: "assets/images/projects/ps5-t.webp",
    description: "Premium fashion poster design for Aquaticus Summer '24 Collection. The visual highlights effortless style and elevated comfort through a minimalist studio setup, warm sand-toned palette, and bold oversized footwear composition. The relaxed model styling and clean typography communicate modern resort wear aesthetics, positioning Aquaticus as a refined lifestyle brand focused on comfort, versatility, and contemporary fashion.",
    gallery: ["assets/images/projects/ps5.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Fashion Campaign", "Footwear Design", "Product Poster", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 25,
    title: "SKENA — Fashion Editorial Poster",
    category: "Graphic Design",
    label: "Fashion Editorial Design",
    thumbnail: "assets/images/projects/ps3-t.webp",
    description: "Editorial fashion poster design for SKENA's Special Edition Collection. The layout blends modern magazine-style typography with minimalist composition, creating a refined and contemporary fashion lookbook aesthetic. Strong serif headlines, asymmetrical text placement, and soft neutral tones elevate the visual identity, positioning SKENA as a sophisticated, trend-forward fashion brand.",
    gallery: ["assets/images/projects/ps3.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Fashion Poster", "Editorial Design", "Lookbook Layout", "Typography"],
    year: "2025",
    featured: false
  },
  {
    id: 26,
    title: "Explore — Street Spirit Fashion Campaign",
    category: "Graphic Design",
    label: "Streetwear Editorial Design",
    thumbnail: "assets/images/projects/ps6-t.webp",
    description: "Streetwear-inspired fashion campaign poster titled 'Explore — Street Spirit.' The design combines bold oversized typography with a clean studio backdrop and heritage-inspired color palette. Layered layout elements, inset framing, and minimal editorial text create a modern magazine-style composition. The campaign emphasizes confidence, urban rhythm, and contemporary tailoring, redefining everyday street fashion through structured silhouettes and warm neutral tones.",
    gallery: ["assets/images/projects/ps6.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Streetwear Campaign", "Fashion Poster", "Editorial Layout", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 27,
    title: "Velocity — Motorsport Magazine Cover",
    category: "Graphic Design",
    label: "Editorial Cover Design",
    thumbnail: "assets/images/projects/ps9-t.webp",
    description: "High-impact magazine cover design for Velocity, the global motorsport authority. The concept blends bold editorial typography with dramatic lighting and a commanding portrait of a rising racing star. Oversized numeric composition, high-contrast color blocking, and premium styling emphasize speed, power, and precision—capturing the adrenaline and prestige of modern motorsport culture.",
    gallery: ["assets/images/projects/ps9.webp"],
    video: "",
    link: "https://in.pinterest.com/Ajueayy/",
    tools: ["Magazine Cover", "Editorial Design", "Motorsport Branding", "Photoshop"],
    year: "2025",
    featured: false
  },
  {
    id: 28,
    title: "Brand Success — SK Ad Maniacz",
    category: "Branding",
    label: "Brand Identity",
    thumbnail: "assets/images/projects/brand-success-key-t.webp",
    description: "Brand creative for SK Ad Maniacz, a digital marketing and branding agency in Palakkad. A chrome key and violet puzzle motif carries the line “Your brand’s success key”.",
    gallery: ["assets/images/projects/brand-success-key.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Branding", "Social Creative"],
    year: "2026",
    featured: true
  },
  {
    id: 29,
    title: "We Don’t Change Colors — SK Creative",
    category: "Social Media Designs",
    label: "Social Media Creative",
    thumbnail: "assets/images/projects/sk-chameleon-t.webp",
    description: "Social creative for SK Ad Maniacz: a violet-teal chameleon carrying the message “We change the way people see your brand”.",
    gallery: ["assets/images/projects/sk-chameleon.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Social Media", "Branding"],
    year: "2026",
    featured: false
  },
  {
    id: 30,
    title: "Digital Marketing — Malayalam Social Post",
    category: "Social Media Designs",
    label: "Social Media Creative",
    thumbnail: "assets/images/projects/sk-social-malayalam-t.webp",
    description: "Malayalam-language social creative for SK Ad Maniacz built around 3D social platform icons and expressive native typography.",
    gallery: ["assets/images/projects/sk-social-malayalam.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Photoshop", "Illustrator", "Malayalam Typography"],
    year: "2026",
    featured: false
  },
  {
    id: 31,
    title: "SK Ad Maniacz — Agency Website",
    category: "Website Design",
    label: "Website Design",
    thumbnail: "assets/images/projects/sk-admaniacz-website-t.webp",
    description: "Dark, violet-accented website for a digital marketing agency in Palakkad, with a bold hero, service sections and glass widgets.",
    gallery: ["assets/images/projects/sk-admaniacz-website.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Web Design", "UI Design", "Responsive"],
    year: "2026",
    featured: true
  },
  {
    id: 32,
    title: "JUEAY Trends — Mobile Shopping App",
    category: "UI/UX Design",
    label: "Mobile UI",
    thumbnail: "assets/images/projects/jueay-trends-app-t.webp",
    description: "Mobile commerce interface for JUEAY Trends with category chips, a featured “Genz Store” banner and bottom navigation.",
    gallery: ["assets/images/projects/jueay-trends-app.webp"],
    video: "",
    link: "https://www.behance.net/ajmalaju165",
    tools: ["Figma", "Mobile UI", "E-Commerce UX"],
    year: "2026",
    featured: false
  },
  {
    id: 33,
    title: "AI Video Concept 01 — Earbuds Product Film",
    category: "AI Videos",
    label: "AI Video Production",
    thumbnail: "assets/images/projects/ai-video-01-t.webp",
    description: "Product film concept: a red earbuds case revealed in multiple colour variants with cinematic lighting.",
    gallery: ["assets/images/projects/ai-video-01.webp"],
    video: "",
    link: "",
    tools: ["AI Video", "Product Film"],
    year: "2026",
    featured: true
  },
  {
    id: 34,
    title: "AI Video Concept 02 — Digital Marketing Presenter",
    category: "AI Videos",
    label: "AI Video Production",
    thumbnail: "assets/images/projects/ai-video-02-t.webp",
    description: "Presenter-style explainer for a digital marketing agency, set in an office with analytics dashboards.",
    gallery: ["assets/images/projects/ai-video-02.webp"],
    video: "",
    link: "",
    tools: ["AI Video", "Explainer", "Marketing"],
    year: "2026",
    featured: true
  },
  {
    id: 35,
    title: "AI Video Concept 03 — Mojito & Chai Characters",
    category: "AI Videos",
    label: "AI Video Production",
    thumbnail: "assets/images/projects/ai-video-03-t.webp",
    description: "Animated food-and-drink characters for a tea hub and burger brand — a playful social video concept.",
    gallery: ["assets/images/projects/ai-video-03.webp"],
    video: "",
    link: "",
    tools: ["AI Video", "Character", "Food Ad"],
    year: "2026",
    featured: false
  },
  {
    id: 36,
    title: "AI Video Concept 04 — Hen & Rooster Delivery",
    category: "AI Videos",
    label: "AI Video Production",
    thumbnail: "assets/images/projects/ai-video-04-t.webp",
    description: "Character-driven delivery spot featuring a hen and a rooster, made for a chicken restaurant promotion.",
    gallery: ["assets/images/projects/ai-video-04.webp"],
    video: "",
    link: "",
    tools: ["AI Video", "Character", "Restaurant Ad"],
    year: "2026",
    featured: false
  },
  {
    id: 37,
    title: "AI Video Concept 05 — DJ Academy Admissions",
    category: "AI Videos",
    label: "AI Video Production",
    thumbnail: "assets/images/projects/ai-video-05-t.webp",
    description: "Admissions-open promo for a DJ and stage performance academy, with stage lights and bold offer text.",
    gallery: ["assets/images/projects/ai-video-05.webp"],
    video: "",
    link: "",
    tools: ["AI Video", "Promo", "Education"],
    year: "2026",
    featured: false
  }
];
