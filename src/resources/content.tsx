import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Crowley",
  lastName: "Yiu",
  name: `Crowley Yiu`,
  role: "Assistant BIM Manager",
  avatar: "/media/portrait.png",
  email: "ywk1005@gmail.com",
  location: "Asia/Hong_Kong", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: [], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates on BIM, digital construction and innovation</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/crowleyyiu/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+85269323032",
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} – ${person.role}`,
  description:
    "Assistant BIM Manager & CG Artist bridging 3D visual storytelling and advanced Building Information Modelling.",
  headline: <>Bridging 3D visual storytelling and advanced BIM</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">HKIBIM</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Young BIMer of the Year 2025
        </Text>
      </Row>
    ),
    href: "/about",
  },
  subline: (
    <>
      I'm {person.firstName} (Yiu Wai Kong), an {person.role.toLowerCase()} and CG artist at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Manly-Tech Engineering
      </Text>
      , leading BIM delivery for infrastructure, aviation, housing and healthcare projects in Hong
      Kong and overseas.
    </>
  ),
  availability: "MSc BIM · CCBM · CCBC · PMP® · BEAM Affiliate",
  ticker: [
    "Autodesk Revit",
    "Navisworks",
    "AutoCAD",
    "Dynamo",
    "Synchro 4D",
    "Unity 3D",
    "Enscape",
    "Maya",
    "3ds Max",
    "Adobe Creative Suite",
    "ISO 19650",
  ],
  contact: {
    title: "Let's build the future together",
    description:
      "I look forward to discussing how my BIM management and innovation expertise can add value to your team.",
    links: ["Email", "LinkedIn", "Phone"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Leadership, Training & Sharing",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from Hong Kong`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        A multidisciplinary journey bridging high-end CG visual storytelling, ISO standards,
        professional training, and full-scale BIM project leadership. Msc BIM / BIM Trainer / CCBM
        / CCBC / PMP® / BEAM Affiliate.
        <br />
        <br />
        <strong>Achievement &amp; Recognition</strong>
        <br />
        🏆 <strong>HKIBIM Young BIMer of the Year 2025</strong> – Bronze Award &amp; Special
        Mention Award, recognised for individual excellence and commitment to innovation, directly
        contributing to the Silver Award-winning C21W02 Automated Car Park A at HKBCF (Phase 1).
        <br />
        🏆 <strong>Autodesk Hong Kong BIM Award 2024</strong> – Automated Carpark A and B at HKBCF.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Career Evolution",
    experiences: [
      {
        company: "Manly-Tech Engineering Ltd",
        timeframe: "Sep 2023 – Present",
        role: "Assistant BIM Manager",
        achievements: [
          <>
            <strong>Full-spectrum leadership:</strong> lead complex multi-disciplinary projects,
            drive ISO 19650 certification compliance, and establish company-wide BIM standards and
            BEP.
          </>,
          <>
            <strong>Project leadership:</strong> overseeing 10+ mega-scale infrastructure,
            aviation, housing and healthcare BIM portfolios across Hong Kong and overseas.
          </>,
          <>
            <strong>Tender &amp; bid strategy:</strong> formulated technical proposals by analysing
            scoring criteria and optimising resource allocation to increase bid success rates.
          </>,
          <>
            <strong>Staff training &amp; development:</strong> delivered structured training on
            Revit, Navisworks and Gamma AR to drive software adoption and project efficiency.
          </>,
          <>
            <strong>IT support &amp; licensing:</strong> managed company hardware, administered
            software licences and provided ongoing technical support for internal teams.
          </>,
          <>
            <strong>BIM automation R&amp;D:</strong> utilised Claude, Cursor and Monica.im for code
            generation, script development and intelligent data processing for BIM.
          </>,
        ],
        images: [
          {
            src: "/media/youngbimer2.jpeg",
            alt: "HKIBIM Young BIMer of the Year 2025",
            width: 16,
            height: 10.7,
          },
          {
            src: "/media/bim20242.jpeg",
            alt: "Autodesk Hong Kong BIM Award 2024",
            width: 16,
            height: 10.7,
          },
        ],
      },
      {
        company: "Hong Kong Interior Design and Architecture Institute (HKIAI)",
        timeframe: "Sep 2023 – Present",
        role: "Part-Time CCBC Instructor",
        achievements: [
          <>
            Instructor for the CIC Accredited Professional Certificate in BIM Coordination (QF4 &amp;
            CEF), training industry talents.
          </>,
        ],
        images: [],
      },
      {
        company: "Manly-Tech Engineering Ltd",
        timeframe: "Jul 2021 – Aug 2023",
        role: "BIM Coordinator",
        achievements: [
          <>
            Managed BIM coordination, clash detection, and 4D construction programming simulations
            (Synchro 4D).
          </>,
          <>
            Integrated interactive tech by developing VR Safety Training Games (Unity) and digital
            review workflows.
          </>,
        ],
        images: [],
      },
      {
        company: "Manly-Tech Engineering Ltd",
        timeframe: "Nov 2020 – Jul 2021",
        role: "BIM Modeller",
        achievements: [
          <>
            Transitioned into the BIM industry, leveraging strong spatial and modelling foundations
            to execute high-precision construction models.
          </>,
        ],
        images: [],
      },
      {
        company: "EYEEYESTUDIO",
        timeframe: "Aug 2019 – Aug 2020",
        role: "CG Artist",
        achievements: [
          <>
            Spearheaded high-impact visual storytelling and commercial real estate advertising.
            Self-taught Revit during a pivotal property advertisement project, exporting BIM data to
            elevate cinematic visual quality – igniting the transition into full-time BIM.
          </>,
        ],
        images: [],
      },
      {
        company: "Lovely Tour Company Ltd",
        timeframe: "Jul 2018 – Aug 2019",
        role: "Production Assistant",
        achievements: [
          <>
            Managed pre-production, on-set execution, logistics, and visual storytelling
            consistency.
          </>,
        ],
        images: [],
      },
      {
        company: "Greater Design Consultants",
        timeframe: "Feb 2014 – Aug 2016",
        role: "Architectural Designer Assistant",
        achievements: [
          <>Generated detailed CAD designs, 3D modelling and rendering with on-site inspection.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Middlesex University London",
        description: <>MSc in BIM Management &amp; Integrated Digital Delivery (2021 – 2022)</>,
      },
      {
        name: "The Open University of Hong Kong",
        description: <>Bachelor of Fine Arts (Animation &amp; Visual Effects) (2015 – 2019)</>,
      },
      {
        name: "Chinese University of Hong Kong",
        description: <>Associate Degree of Science (Creative Animation) (2011 – 2013)</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Credentials & Skills",
    skills: [
      {
        title: "Professional Certifications & Memberships",
        description: (
          <>
            CIC-Certified BIM Manager (CCBM) CCBM26022 · CIC-Certified BIM Coordinator (CCBC)
            CCBC23008 · PMI Project Management Professional (PMP®) · HKGBC BEAM Affiliate · HKIBIM
            &amp; HKICBIM Professional Member
          </>
        ),
        tags: [{ name: "CCBM" }, { name: "CCBC" }, { name: "PMP®" }, { name: "BEAM Affiliate" }],
        images: [],
      },
      {
        title: "Specialized Training & Certificates",
        description: (
          <>
            Mastering AI &amp; BIM Integration (2025) · Project Management Professional
            Certification (2024) · BIM Data Management with Dynamo (2023) · CIC CDE Master Class
            (2023) · BIM-AMs for EMSD (2022) · Advanced MEP Modelling – Revit (2022)
          </>
        ),
        images: [],
      },
      {
        title: "Core Software Skillset",
        description: (
          <>BIM authoring, coordination, 4D simulation, real-time visualisation and VR/AR.</>
        ),
        tags: [
          { name: "Autodesk Revit" },
          { name: "Navisworks" },
          { name: "AutoCAD" },
          { name: "Dynamo" },
          { name: "Synchro 4D" },
          { name: "Unity 3D" },
          { name: "Enscape" },
          { name: "Maya" },
          { name: "3ds Max" },
          { name: "Adobe Creative Suite" },
        ],
        images: [],
      },
      {
        title: "Statutory Licenses",
        description: <>Hong Kong Driving License (Class 1, 2)</>,
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about BIM and digital construction",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `BIM projects, innovation and leadership by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/work/projects
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Gallery – ${person.name}`,
  description: `Awards, training, keynotes and industry sharing by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // GitHub Pages has no image optimizer: serve the original files
    optimizeImages: false,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [
    { src: "/media/youngbimer2.jpeg", alt: "HKIBIM Young BIMer of the Year 2025", title: "Young BIMer of the Year 2025", year: "2025" },
    { src: "/media/bim20242.jpeg", alt: "Autodesk Hong Kong BIM Award 2024", title: "Hong Kong BIM Award 2024", year: "2024" },
    { src: "/media/citac2.jpeg", alt: "Local industry sharing", title: "Local Industry Sharing" },
    { src: "/media/training2.png", alt: "Project specific BIM training", title: "External BIM Training" },
    { src: "/media/IntTrain.jpg", alt: "Internal team training", title: "Internal Team & Global Training" },
    { src: "/media/ex2.jpeg", alt: "Global technical exchange", title: "Global Technical Exchange" },
    { src: "/media/iso2.jpg", alt: "ISO 19650 certification", title: "ISO 19650 Certification" },
    { src: "/media/ALUMNI2.jpg", alt: "Alumni sharing at HKMU", title: "Alumni Sharing" },
    { src: "/media/gammaar3.jpg", alt: "AR and miniature promotion", title: "AR & Miniature Promotion" },
    { src: "/media/citac.jpeg", alt: "Industry keynote", title: "Industry Keynote" },
    { src: "/media/Train1.jpg", alt: "BIM training session", title: "BIM Training" },
    { src: "/media/Picture4.jpg", alt: "Automated car park visualisation", title: "Automated Car Park Visualisation" },
  ],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
