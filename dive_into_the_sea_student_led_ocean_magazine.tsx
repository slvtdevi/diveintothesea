import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Calendar,
  MessageCircle,
  BookOpen,
  Waves,
  Instagram,
  Share2,
  X,
  CheckCircle2,
  Send,
  Sparkles,
  Menu,
  ExternalLink,
  Compass,
  Heart,
  Shield,
  Users,
  Archive,
  Feather
} from 'lucide-react';

// ============================================================================
// OFFICIAL CIRCULAR LOGO COMPONENT ("A DIVE INTO THE SEA" MAGAZINE)
// Set CUSTOM_LOGO_SRC to your exported PNG/WebP URL or path to override SVG.
// ============================================================================

const CUSTOM_LOGO_SRC = null;

function DiveIntoTheSeaLogo({ size = 42, className = '' }) {
  if (CUSTOM_LOGO_SRC) {
    return (
      <img
        src={CUSTOM_LOGO_SRC}
        alt="A Dive into the Sea Logo"
        width={size}
        height={size}
        className={`rounded-full object-cover shadow-sm border border-slate-200 shrink-0 ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`rounded-full shadow-sm shrink-0 ${className}`}
      role="img"
      aria-label="A Dive into the Sea Magazine Logo"
    >
      <defs>
        <clipPath id="dits-logo-clip">
          <circle cx="100" cy="100" r="96" />
        </clipPath>
        <linearGradient id="dits-whale-body" x1="55" y1="50" x2="120" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B4FA4" />
          <stop offset="55%" stopColor="#4357B0" />
          <stop offset="100%" stopColor="#2F3E86" />
        </linearGradient>
        <linearGradient id="dits-whale-ridge" x1="48" y1="42" x2="130" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#48A2BF" />
          <stop offset="60%" stopColor="#3D91B0" />
          <stop offset="100%" stopColor="#317B99" />
        </linearGradient>
      </defs>

      {/* Outer crisp white ring */}
      <circle cx="100" cy="100" r="98" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

      <g clipPath="url(#dits-logo-clip)">
        {/* Deep Midnight Navy Medallion Background */}
        <circle cx="100" cy="100" r="96" fill="#162751" />

        {/* Top Open Magazine Book Icon + Subtle Wavy Accents */}
        <g transform="translate(0, 1)">
          <path
            d="M84 22C90 22 96 24 99 28V44C96 41 90 39 84 39V22Z"
            fill="#4396B5"
          />
          <path
            d="M116 22C110 22 104 24 101 28V44C104 41 110 39 116 39V22Z"
            fill="#4396B5"
          />
          <path
            d="M81 24C79 26 82 28 80 31C78 34 82 36 80 39C79 41 85 41 88 43"
            stroke="#4396B5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M119 24C121 26 118 28 120 31C122 34 118 36 120 39C121 41 115 41 112 43"
            stroke="#4396B5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text
            x="100"
            y="50"
            textAnchor="middle"
            fill="#4AA1C0"
            fontSize="7.2"
            fontWeight="800"
            letterSpacing="1.1"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            MAGAZINE
          </text>
        </g>

        {/* Bottom Layered Cyan-Teal Hand-Drawn Ocean Wave Lines */}
        <g stroke="#438FB0" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.9">
          <path d="M12 146C28 130 48 136 62 148C78 160 95 142 115 138C136 134 152 146 170 136C180 130 190 134 198 140" />
          <path d="M16 156C34 140 50 148 66 158C84 168 98 150 118 148C138 146 156 156 176 144C185 139 192 142 198 148" />
          <path d="M22 166C40 152 56 158 72 168C90 176 106 160 126 158C146 156 162 166 182 154" />
          <path d="M32 176C50 164 66 170 82 178C98 184 116 170 136 168C154 166 168 176 184 166" />
          <path d="M46 186C66 176 84 184 100 188C118 192 138 180 158 180" />
          <path d="M64 193C82 188 100 194 120 192C132 190 142 190 150 192" />
        </g>

        {/* Stylized Ice-Cyan Coral-Like Squiggly Lettering Glyphs (Left & Right) */}
        <g stroke="#B2EBF2" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Left Row 1 */}
          <path d="M25 76C29 74 33 76 31 80C29 83 25 84 29 88C33 91 25 94 28 97" />
          <path d="M40 76C44 75 43 81 40 83C38 85 44 87 41 91C39 94 43 96 42 97" />
          <path d="M52 76C56 77 51 82 55 85C58 88 52 92 55 96" />
          {/* Left Row 2 */}
          <path d="M51 108C55 106 54 113 52 116C50 119 56 121 53 126" />
          <path d="M64 108C68 109 63 114 67 118C70 121 63 124 66 126" />
          <path d="M76 109C79 111 75 116 78 120C80 123 76 125 78 126" />

          {/* Right Row 1 */}
          <path d="M126 75C130 76 125 81 129 84C132 87 125 91 128 95" />
          <path d="M139 75C143 74 140 80 144 83C147 86 139 90 143 95" />
          <path d="M153 75C157 76 152 82 156 85C159 88 153 92 156 95" />
          <path d="M167 75C171 75 166 81 170 84C173 87 166 91 170 95" />
          {/* Right Row 2 */}
          <path d="M130 108C134 107 131 113 135 117C138 120 131 123 134 126" />
          <path d="M145 108C149 109 144 114 148 118C151 121 144 124 148 126" />
          <path d="M160 108C164 108 159 114 163 118C166 121 159 124 163 126" />
        </g>

        {/* Breaching Humpback Whale */}
        <g>
          {/* Upturned Aqua-Teal Pectoral Fin */}
          <path
            d="M102 72C113 58 126 48 138 44C142 43 144 47 140 51C129 61 119 71 109 82Z"
            fill="url(#dits-whale-ridge)"
          />
          <path
            d="M119 55C124 51 131 47 138 45"
            stroke="#E0F7FA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 4"
          />

          {/* Whale Main Cobalt-Periwinkle Body & Tail Flukes */}
          <path
            d="M50 42C44 45 45 55 56 69C68 84 82 99 91 115C98 128 103 146 101 160C99 167 86 168 81 178C79 182 86 185 95 182C102 180 107 177 110 175C114 180 120 185 127 187C131 188 131 181 127 174C122 167 116 163 117 156C124 144 130 122 126 101C122 83 107 69 91 58C75 48 58 39 50 42Z"
            fill="url(#dits-whale-body)"
          />

          {/* Aqua-Teal Ventral / Jaw Ridge */}
          <path
            d="M50 42C59 39 76 48 92 59C108 70 122 84 126 102C130 122 124 144 114 159C113 156 115 142 117 125C119 107 114 91 100 79C85 66 64 56 50 42Z"
            fill="url(#dits-whale-ridge)"
          />

          {/* Pleat Groove Lines on Aqua Belly */}
          <path
            d="M58 47C76 57 96 70 108 86C118 100 120 121 115 144"
            stroke="#2A6F8C"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M65 50C83 60 102 74 113 90C121 104 123 124 118 145"
            stroke="#2A6F8C"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Scalloped White Barnacle Edge Along Chin & Belly */}
          <path
            d="M49 46C52 50 56 55 61 59M99 82C105 88 110 96 114 104"
            stroke="#E6F7FF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeDasharray="1.5 5"
          />

          {/* Small Lower Fin */}
          <path
            d="M93 118C91 124 91 130 94 133C97 131 99 126 99 121Z"
            fill="#3B4FA4"
          />

          {/* Cute Round White Eye with Dark Pupil */}
          <circle cx="70" cy="72" r="4.8" fill="#FFFFFF" />
          <circle cx="70.8" cy="71.8" r="2.2" fill="#111827" />
        </g>
      </g>
    </svg>
  );
}

// ============================================================================
// HERO SLIDES DATA (1 - 2 - 3 INTERACTIVE STEPPER)
// ============================================================================

const HERO_SLIDES = [
  {
    id: 1,
    series: 'Whales',
    kicker: 'DIVE DEEP, SECRETS TO KEEP, OCEANS WE SEEK!',
    lines: ['A Dive Into', 'The Magic Of', 'Our Oceans!'],
    subtitle: 'Dive Deep, Secrets to Keep!',
    ctaText: 'Read Latest Post',
    targetPostId: 'post-1',
    image:
      'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'linear-gradient(125deg, #CBE8FA 0%, #E4F3FC 42%, #7CC4F5 78%, #2589FF 100%)'
  },
  {
    id: 2,
    series: 'Turtles',
    kicker: 'DIVE DEEP, SECRETS TO KEEP, OCEANS WE SEEK!',
    lines: ['Guardians Of', 'Our Reefs &', 'Sea Turtles!'],
    subtitle: 'Guardians of Our Reefs!',
    ctaText: 'Read Turtle Series',
    targetPostId: 'post-3',
    image:
      'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'linear-gradient(125deg, #D5EEFC 0%, #EBF6FD 45%, #6CB8F0 80%, #1D6FE0 100%)'
  },
  {
    id: 3,
    series: 'Dolphins',
    kicker: 'DIVE DEEP, SECRETS TO KEEP, OCEANS WE SEEK!',
    lines: ['Oceans We', 'Seek, Voices', 'We Protect!'],
    subtitle: 'Oceans We Seek!',
    ctaText: 'Read Dolphin Post',
    targetPostId: 'post-7',
    image:
      'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'linear-gradient(125deg, #CBE8FA 0%, #E1F2FC 45%, #84C8F7 80%, #2589FF 100%)'
  }
];

// ============================================================================
// ALL 7 REAL BLOG POSTS (VERBATIM CONTENT & INITIAL COMMENTS)
// ============================================================================

const INITIAL_POSTS = [
  {
    id: 'post-1',
    title: 'The Realm of Whales',
    date: 'January 23, 2024',
    shortDate: 'Jan 23, 2024',
    archiveMonth: 'January 2024',
    series: 'Whales',
    author: 'A dive into the sea',
    image:
      'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #EAF4FF 0%, #93C5FD 100%)',
    paragraphs: [
      "In a huge ocean, whales are one of the biggest animals to be found. There are many types of whales. For example: Blue whales, Humpback whale, Grey whale, and so many more. Let's explore the world of Blue whales and False Killer whales.",
      'Blue Whales',
      "Blue whales are the largest animal to ever exist. They reach maximum lengths of 110 feet (33.5 m) and weights of 330,000 pounds (150 metric tons). They are friendly and don't attack humans. They feed almost exclusively on krill—small shrimp-like crustaceans that grow to about 6 centimeters.",
      'Blue Whales can live for 80 to 90 years on average. To date, the only known natural predator of the blue whale is the orca. However, despite this, currently the best scientific estimates for the blue whale population are between 10,000 and 25,000 globally. That is a very small number for any species, even a large and long-lived one.',
      'FUN FACT: The scientific name of blue whales is Balaenoptera musculus.'
    ],
    initialComments: [
      {
        id: 'c-101',
        author: 'Maya R.',
        date: 'January 24, 2024',
        text: "I didn't know blue whales only have 10,000 to 25,000 left globally! Thank you for sharing such an eye-opening post."
      }
    ]
  },
  {
    id: 'post-2',
    title: 'Giants of the Deep and Guardians of the Ocean!',
    date: 'January 16, 2024',
    shortDate: 'Jan 16, 2024',
    archiveMonth: 'January 2024',
    series: 'Whales',
    author: 'PG',
    image:
      'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #E0F2FE 0%, #60A5FA 100%)',
    paragraphs: [
      "Whales, the magnificent giants of the deep, hold a special place in the heart of our oceans. These majestic creatures inspire awe and wonder with their size, intelligence, and mysterious journeys across the vast seas. In this blog, we'll dive into the fascinating world of whales, exploring their vital role in ocean ecosystems.",
      'Whales come in various shapes and sizes, from the massive blue whale, the largest animal on Earth, to the acrobatic humpback and the elusive sperm whale. Each species has unique characteristics and behaviours that contribute to the rich tapestry of marine life.',
      'Whales play a crucial role in maintaining a healthy ocean ecosystem. Their movements, feeding habits, and migrations help regulate the balance of marine life. For example, as filter feeders, they control the abundance of certain species, ensuring a peaceful coexistence in their underwater worlds. Furthermore, one of the most intriguing aspects of whales is their complex communication.'
    ],
    initialComments: []
  },
  {
    id: 'post-3',
    title: "Turtles - Let's save the day!",
    date: 'January 08, 2024',
    shortDate: 'Jan 08, 2024',
    archiveMonth: 'January 2024',
    series: 'Turtles',
    author: 'A dive into the sea',
    image:
      'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #DBEAFE 0%, #38BDF8 100%)',
    paragraphs: [
      "Last time we discussed how our precious sea turtles are in danger. This time you get to know how you can make a difference with small, everyday actions. Let's dive into some simple ways you can help save turtles and protect our oceans.",
      '1) Skip the Straw, Save a Turtle: One of the easiest changes you can make is saying no to plastic straws. Opt for reusable or paper alternatives when enjoying your favourite drinks. This small switch can prevent these harmful items from ending up in the ocean and harming marine life, including turtles.',
      "2) Be a Beach Cleanup Hero: Spend a day at the beach? Take a few extra minutes to pick up any litter you find. Items like plastic bags and discarded packaging can be dangerous for turtles if ingested. By keeping our beaches clean, you're creating a safer environment for these incredible creatures.",
      '3) Respect Their Space: Keep a respectful distance if you encounter turtles in the wild, whether on the beach or in the water. Avoid disrupting nesting sites so hatchlings can safely reach the sea.'
    ],
    initialComments: []
  },
  {
    id: 'post-4',
    title: 'Turtles - Dangers',
    date: 'December 31, 2023',
    shortDate: 'Dec 31, 2023',
    archiveMonth: 'December 2023',
    series: 'Turtles',
    author: 'PG',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #E0F2FE 0%, #7DD3FC 100%)',
    paragraphs: [
      "A turtle has to face many difficulties in its life. Some things, like predators, can't be helped. They are natural. However there are some things that can be helped. For example, pollution, climate change, and so on.",
      'Pollution',
      'Sea turtles are vulnerable to ocean pollution at all stages of life, from eggs to hatchlings to juveniles to adults. The toxic metals may concentrate in the liver and the kidney of the turtles. This can harm them greatly. Pollutants may cause immediate harm to sea turtles through direct contact or can also build up in tissues over time and lead to immunosuppression resulting in disease and death.',
      'Degradation of sea turtle habitat from pollution also poses a threat and can occur over large areas. Sea turtle habitats overlap with areas most likely to be affected by offshore oil exploration and production. Oil from spills offshore also washes up on beaches where it degrades nesting habitat, and can impact nests, nesting females, and hatchlings.'
    ],
    initialComments: [
      {
        id: 'c-401',
        author: 'Aarav K.',
        date: 'January 01, 2024',
        text: 'It is heartbreaking how pollution affects sea turtles at every single stage of life, even before they hatch.'
      },
      {
        id: 'c-402',
        author: 'Nadia S.',
        date: 'January 03, 2024',
        text: 'Looking forward to the next post on how students can help protect sea turtle nesting beaches!'
      }
    ]
  },
  {
    id: 'post-5',
    title: 'Turtles - Species',
    date: 'December 29, 2023',
    shortDate: 'Dec 29, 2023',
    archiveMonth: 'December 2023',
    series: 'Turtles',
    author: 'A dive into the sea',
    image:
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #DBEAFE 0%, #60A5FA 100%)',
    paragraphs: [
      "It's that time of the month! When we discover species of turtles together. I want to introduce you to a magnificent creature who expertly navigates underwater currents. As the oldest and largest sea turtle, the leatherback turtle has an allure.",
      'They can reach up to 7 feet and weigh about 2,000 pounds, making them the colossal giants of the sea!',
      'Distinct from their turtle relatives, leatherbacks boast a shell that defies convention. Instead of a hard, bony structure, their shell is composed of a leathery, rubbery skin with a texture that sets them apart. This unique adaptation enables them to navigate the depths of the ocean with unparalleled agility.',
      "Leatherback turtles are adept deep-sea divers, plunging into the ocean's depths in search of their prey. Their physiology allows them to withstand the pressures of the deep, leading to their success as hunters in the vast expanse of the open sea. The leathery skin of the leatherback turtle also enables it to regulate its body temperature across cold waters."
    ],
    initialComments: []
  },
  {
    id: 'post-6',
    title: 'Time for Turtles!',
    date: 'December 23, 2023',
    shortDate: 'Dec 23, 2023',
    archiveMonth: 'December 2023',
    series: 'Turtles',
    author: 'Stray dogs solution',
    image:
      'https://images.unsplash.com/photo-1591025207163-942350e47db2?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #EAF4FF 0%, #38BDF8 100%)',
    paragraphs: [
      'What do you know about turtles? The first thing that comes to my mind when I think about turtles is that they are quite slow. While this is true, did you know they are quite fast in water? Oceanic turtles move awkwardly on land as their bodies are not built for speed, however, in water they move steadily along with strong, wing-like strokes of their huge flippers.',
      'Turtles can be huge. Moreover, there are many different types of them. Some of the different types of turtles are sea turtles, tortoises, pond turtles, and so on. Out of all of the types, only seven of them are species of marine turtles.',
      'Most turtles are brownish-grey, caramel-coloured, grey, tan or dark brown. However, some turtles are black, white, yellow, orange, red, blue, purple, olive green, shades of green, and pink. Turtles are reptiles, which means they breathe air and they lay eggs. They lay their eggs and then they leave them to fend for themselves—an evolutionary survival strategy.'
    ],
    initialComments: []
  },
  {
    id: 'post-7',
    title: 'Dolphins - Resolution',
    date: 'December 20, 2023',
    shortDate: 'Dec 20, 2023',
    archiveMonth: 'December 2023',
    series: 'Dolphins',
    author: 'A dive into the sea',
    image:
      'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=900&q=80',
    fallbackGradient: 'linear-gradient(135deg, #DBEAFE 0%, #2589FF 100%)',
    paragraphs: [
      'Last week, we talked about how dolphins are in danger. Today, we will discuss how we can save these enthralling creatures.',
      '1) SAY NO TO PLASTIC!',
      "We can't ban plastic completely, because it's everywhere! However, we can reduce the amount of plastic being used. You only have to minimise the use of plastic bags and other plastic products. These products don't directly impact us, but once in the ocean, the same plastic is equivalent to poison to dolphins or any marine animal. If they ingest it, it causes them to either be heavily injured or dead. Instead, use natural or biodegradable products to cause less harm to dolphins and the ocean. For example, the next time you go to a cafe to get coffee, take your own reusable coffee cup instead of the one they offer.",
      '2) Leave dolphins alone',
      'One of the simplest ways to keep dolphins or any other animals safe is to leave them be. Most animals are harmless until humans go and mock them or act like a threat, which leads to stress and harm for the animals.'
    ],
    initialComments: [
      {
        id: 'c-701',
        author: 'Riya T.',
        date: 'December 21, 2023',
        text: 'Bringing my own reusable cup to cafes starting today! Small resolutions really add up.'
      },
      {
        id: 'c-702',
        author: 'Leo M.',
        date: 'December 22, 2023',
        text: 'Respecting wildlife by giving dolphins space is such an important reminder.'
      }
    ]
  }
];

// ============================================================================
// 3-CARD ASYMMETRIC SERIES SHOWCASE DATA
// ============================================================================

const SERIES_CARDS = [
  {
    id: 'series-whales',
    filterKey: 'Whales',
    storyCount: '2 stories',
    titleLines: ['The Realm', 'of Whales'],
    description:
      'Explore blue whales, humpbacks, sperm whales, and how ocean giants regulate marine ecosystems.',
    icon: Waves,
    circleImage:
      'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'series-turtles',
    filterKey: 'Turtles',
    storyCount: '4 stories',
    titleLines: ['Sea Turtles', 'Chronicles'],
    description:
      'From leatherback deep-sea divers to pollution threats and 3 simple ways to save sea turtles.',
    icon: Shield,
    circleImage:
      'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'series-dolphins',
    filterKey: 'Dolphins',
    storyCount: '1 story',
    titleLines: ['Dolphins &', 'Resolution'],
    description:
      'Practical everyday resolutions like ditching single-use plastics and respecting wild marine habitats.',
    icon: Sparkles,
    circleImage:
      'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=500&q=80'
  }
];

const CONTRIBUTORS = [
  { name: 'A dive into the sea', initials: 'AD', role: 'Editorial & Founder' },
  { name: 'PG', initials: 'PG', role: 'Marine Writer' },
  { name: 'Stray dogs solution', initials: 'SD', role: 'Guest Contributor' }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Hero Stepper & Posts Carousel State
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All'); // 'All' | 'Whales' | 'Turtles' | 'Dolphins'
  const [archiveFilter, setArchiveFilter] = useState(null); // null | 'January 2024' | 'December 2023'
  const [postPage, setPostPage] = useState(0);
  const [viewAllPosts, setViewAllPosts] = useState(false);

  // Asymmetric 3-Card Series Showcase (default center card active = 1)
  const [activeSeriesIdx, setActiveSeriesIdx] = useState(1);

  // Mobile Nav
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Comments State keyed by postId
  const [commentsByPost, setCommentsByPost] = useState(() => {
    const map = {};
    INITIAL_POSTS.forEach((p) => {
      map[p.id] = p.initialComments;
    });
    return map;
  });

  // Modals State
  const [activePostId, setActivePostId] = useState(null);
  const [archiveModalOpen, setArchiveModalOpen] = useState(false);
  const [writeModalOpen, setWriteModalOpen] = useState(false);

  // Comment Form State inside Article Modal
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  // Write With Us Form State
  const [pitchForm, setPitchForm] = useState({
    name: '',
    email: '',
    topic: 'Whales & Marine Giants',
    pitch: ''
  });
  const [pitchError, setPitchError] = useState('');
  const [pitchSent, setPitchSent] = useState(false);

  // Toast Notification
  const [toast, setToast] = useState(null);
  const articleScrollRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Lock body scroll & Escape key when any modal is open
  useEffect(() => {
    const anyModal = Boolean(activePostId || archiveModalOpen || writeModalOpen);
    document.body.style.overflow = anyModal ? 'hidden' : '';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePostId(null);
        setArchiveModalOpen(false);
        setWriteModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePostId, archiveModalOpen, writeModalOpen]);

  // Reset article modal scroll when switching posts
  useEffect(() => {
    if (activePostId && articleScrollRef.current) {
      articleScrollRef.current.scrollTop = 0;
    }
  }, [activePostId]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Filtered Posts Logic
  const filteredPosts = INITIAL_POSTS.filter((post) => {
    const matchesSeries = activeFilter === 'All' || post.series === activeFilter;
    const matchesArchive = !archiveFilter || post.archiveMonth === archiveFilter;
    return matchesSeries && matchesArchive;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / 3));
  const safePage = Math.min(postPage, totalPages - 1);
  const displayedPosts = viewAllPosts
    ? filteredPosts
    : filteredPosts.slice(safePage * 3, safePage * 3 + 3);

  const handleFilterChange = (series) => {
    setActiveFilter(series);
    setArchiveFilter(null);
    setPostPage(0);
  };

  const handleArchiveFilterClick = (month) => {
    setActiveFilter('All');
    setArchiveFilter(month);
    setPostPage(0);
    setViewAllPosts(true);
    scrollToSection('posts');
    showToast(`Showing posts from ${month}`);
  };

  const handleReadSeries = (seriesKey) => {
    setActiveFilter(seriesKey);
    setArchiveFilter(null);
    setPostPage(0);
    setViewAllPosts(true);
    scrollToSection('posts');
  };

  const activePost = INITIAL_POSTS.find((p) => p.id === activePostId) || null;
  const activePostIndex = activePost
    ? INITIAL_POSTS.findIndex((p) => p.id === activePost.id)
    : -1;
  const nextPost =
    activePostIndex >= 0
      ? INITIAL_POSTS[(activePostIndex + 1) % INITIAL_POSTS.length]
      : null;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!activePost || !commentAuthor.trim() || !commentText.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      author: commentAuthor.trim(),
      date: 'Just now',
      text: commentText.trim()
    };
    setCommentsByPost((prev) => ({
      ...prev,
      [activePost.id]: [...(prev[activePost.id] || []), newComment]
    }));
    setCommentAuthor('');
    setCommentText('');
    showToast('Comment posted! Thank you for joining the conversation.');
  };

  const handlePitchSubmit = (e) => {
    e.preventDefault();
    if (!pitchForm.name.trim() || !pitchForm.email.trim() || !pitchForm.pitch.trim()) {
      setPitchError('Please fill in your name, email, and story idea.');
      return;
    }
    setPitchError('');
    setPitchSent(true);
    showToast('Your pitch has been sent to A Dive into the Sea!');
  };

  const closeWriteModal = () => {
    setWriteModalOpen(false);
    setTimeout(() => {
      setPitchSent(false);
      setPitchError('');
      setPitchForm({ name: '', email: '', topic: 'Whales & Marine Giants', pitch: '' });
    }, 200);
  };

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111827] font-sans antialiased selection:bg-[#2589FF]/15 selection:text-[#2589FF] overflow-x-hidden">
      {/* Plus Jakarta Sans Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body, .font-sans {
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* ================================================================== */}
      {/* 1. TOP NAVBAR                                                      */}
      {/* ================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          {/* Left: Official Circular "A Dive into the Sea" Logo + bold wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 cursor-pointer focus:outline-none"
            aria-label="A Dive into the Sea Home"
          >
            <DiveIntoTheSeaLogo size={42} />
            <span className="text-[14px] sm:text-[15px] font-extrabold tracking-[0.06em] uppercase text-[#111827]">
              A DIVE INTO THE SEA
            </span>
          </button>

          {/* Center: 4 Clean Uppercase Nav Links */}
          <nav className="hidden md:flex items-center gap-9 text-[11px] font-bold tracking-[0.14em] uppercase text-[#64748B]">
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection('posts')}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              POSTS
            </button>
            <button
              onClick={() => scrollToSection('series')}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              SERIES
            </button>
            <button
              onClick={() => scrollToSection('contributors')}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              CONTRIBUTORS
            </button>
          </nav>

          {/* Right: Solid Black Pill Button */}
          <div className="hidden md:block">
            <button
              onClick={() => setWriteModalOpen(true)}
              className="px-6 py-2.5 rounded-full bg-[#111827] hover:bg-[#2589FF] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              Write With Us
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full border border-slate-200 text-[#111827]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-6 pb-6 pt-2 space-y-2 shadow-sm">
            {[
              { label: 'ABOUT', id: 'about' },
              { label: 'POSTS', id: 'posts' },
              { label: 'SERIES', id: 'series' },
              { label: 'CONTRIBUTORS', id: 'contributors' }
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2.5 text-xs font-bold tracking-[0.14em] text-[#111827]"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setWriteModalOpen(true);
              }}
              className="w-full mt-2 py-3 rounded-full bg-[#111827] text-white text-xs font-semibold"
            >
              Write With Us
            </button>
          </div>
        )}
      </header>

      <main className="max-w-[1180px] mx-auto px-5 sm:px-8">
        {/* ================================================================ */}
        {/* 2. HERO BANNER (Rounded-3xl Ocean Card + Bottom-Right Notch)     */}
        {/* ================================================================ */}
        <section className="pt-2 pb-8">
          <div
            className="relative rounded-[32px] overflow-hidden min-h-[490px] lg:h-[530px] flex items-center shadow-sm"
            style={{ background: currentHero.fallbackGradient }}
          >
            {/* High-Res Marine Photography */}
            <img
              src={currentHero.image}
              alt={currentHero.subtitle}
              className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700"
            />
            {/* Airy Sky-Blue / Ice-Blue Left Gradient for Crisp Readability */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(96deg, rgba(234,244,255,0.96) 0%, rgba(226,242,255,0.88) 40%, rgba(185,223,255,0.38) 68%, rgba(37,137,255,0.12) 100%)'
              }}
            />

            {/* Main Hero Content */}
            <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 py-12 pb-32 sm:pb-16 flex items-center gap-6 sm:gap-10">
              {/* Left Side: Vertical Numbered Stepper 1 — 2 — 3 */}
              <div className="hidden sm:flex flex-col items-center select-none">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroIndex;
                  return (
                    <React.Fragment key={slide.id}>
                      <button
                        onClick={() => setHeroIndex(idx)}
                        title={slide.subtitle}
                        className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#111827] shadow-sm scale-105'
                            : 'bg-white/30 text-[#111827]/70 border border-white/75 hover:bg-white/70'
                        }`}
                        aria-label={`Slide ${slide.id}: ${slide.subtitle}`}
                      >
                        {slide.id}
                      </button>
                      {idx < HERO_SLIDES.length - 1 && (
                        <div className="w-[1.5px] h-14 bg-white/75 my-1" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Center-Left Copy */}
              <div className="max-w-xl">
                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#111827]/75 mb-3">
                  {currentHero.kicker}
                </p>

                <h1 className="text-[38px] sm:text-[50px] lg:text-[56px] font-extrabold text-[#111827] leading-[1.06] tracking-[-0.025em]">
                  {currentHero.lines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </h1>

                {/* Primary Blue Pill Button + Circular White Play/Arrow Button */}
                <div className="mt-8 flex items-center gap-3.5">
                  <button
                    onClick={() => setActivePostId(currentHero.targetPostId)}
                    className="px-7 py-3.5 rounded-full bg-[#2589FF] hover:bg-[#1A74E6] text-white text-sm font-semibold shadow-md shadow-[#2589FF]/25 transition-all cursor-pointer"
                  >
                    {currentHero.ctaText}
                  </button>
                  <button
                    onClick={() => scrollToSection('posts')}
                    className="w-11 h-11 rounded-full bg-white hover:scale-105 text-[#2589FF] shadow-md flex items-center justify-center transition-transform cursor-pointer"
                    aria-label="Scroll to Latest Posts"
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </button>
                </div>

                {/* Mobile Stepper Dots */}
                <div className="flex sm:hidden items-center gap-2 mt-6">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setHeroIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === heroIndex ? 'w-7 bg-[#2589FF]' : 'w-2 bg-white/80'
                      }`}
                      aria-label={`Slide ${s.id}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom-Right White Curved Notch / Cutout Overlay */}
            <div className="absolute bottom-0 right-0 z-20 bg-white rounded-tl-[28px] pt-4 pl-5 pr-5 pb-4 sm:pt-5 sm:pl-7 sm:pr-7 sm:pb-5 w-[285px] sm:w-[350px]">
              <button
                onClick={() => setArchiveModalOpen(true)}
                className="w-full flex items-center justify-between text-[#111827] hover:text-[#2589FF] transition-colors pb-3.5 mb-3.5 border-b border-slate-100 cursor-pointer"
              >
                <span className="text-sm font-bold tracking-tight">Know More</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3.5">
                <div className="flex -space-x-2.5 shrink-0">
                  {[
                    'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=120&q=80',
                    'https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=120&q=80',
                    'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=120&q=80'
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Marine life preview"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm bg-[#EAF4FF]"
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111827] leading-tight">
                    7 Ocean Stories
                  </p>
                  <p className="text-[11px] text-[#64748B] leading-snug mt-0.5 line-clamp-2">
                    Student-led blog exploring whales, turtles &amp; dolphins
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 3. SOCIAL & SERIES STRIP                                         */}
        {/* ================================================================ */}
        <section className="py-7 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Soft Rounded "Follow" Pill */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-slate-200/80 bg-[#FFFFFF]">
            <span className="text-xs font-semibold text-[#64748B] pl-1">Follow</span>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/diveintosea_magz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-[#2589FF] text-white flex items-center justify-center hover:bg-[#1A74E6] transition-colors"
                aria-label="Instagram @diveintosea_magz"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setArchiveModalOpen(true)}
                className="w-7 h-7 rounded-full border border-slate-200 text-[#111827] hover:border-[#2589FF] hover:text-[#2589FF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Blogger Archive"
                title="Blog Archive"
              >
                <BookOpen className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => showToast('Link copied! Share A Dive into the Sea with friends.')}
                className="w-7 h-7 rounded-full border border-slate-200 text-[#111827] hover:border-[#2589FF] hover:text-[#2589FF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Share"
                title="Share"
              >
                <Share2 className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Right: 4 Clean Muted Monochrome Pillar Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-7 sm:gap-11 text-[#9CA3AF]">
            {[
              { name: 'Marine Whales', icon: Waves },
              { name: 'Sea Turtles', icon: Shield },
              { name: 'Ocean Dolphins', icon: Compass },
              { name: 'Student Advocates', icon: Users }
            ].map(({ name, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center gap-2 opacity-85 hover:opacity-100 transition-opacity select-none"
              >
                <Icon className="w-4 h-4 stroke-[2]" />
                <span className="text-[14px] font-bold tracking-tight">{name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 4. LATEST OCEAN STORIES CAROUSEL SECTION                         */}
        {/* ================================================================ */}
        <section id="posts" className="py-12 sm:py-16">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#111827] tracking-tight leading-tight">
                Latest Ocean Stories
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1.5">
                Connecting the next generation of ocean advocates
                {archiveFilter && (
                  <span className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF4FF] text-[#2589FF] text-[11px] font-bold">
                    {archiveFilter}
                    <button
                      onClick={() => setArchiveFilter(null)}
                      className="hover:text-[#111827] cursor-pointer"
                      aria-label="Clear month filter"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </p>
            </div>

            {/* Filter Pills + Prev/Next Carousel Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-[#F7F9FC] p-1 rounded-full">
                {['All', 'Whales', 'Turtles', 'Dolphins'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleFilterChange(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      activeFilter === cat && !archiveFilter
                        ? 'bg-[#2589FF] text-white shadow-sm'
                        : 'text-[#64748B] hover:text-[#111827]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setViewAllPosts((prev) => !prev)}
                className="px-3.5 py-2 rounded-full border border-slate-200 hover:border-[#2589FF] text-xs font-semibold text-[#111827] transition-colors cursor-pointer"
              >
                {viewAllPosts ? 'Show Carousel' : `View All ${filteredPosts.length} Posts`}
              </button>

              {!viewAllPosts && totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPostPage((p) => (p - 1 + totalPages) % totalPages)}
                    className="w-10 h-10 rounded-full bg-[#F7F9FC] border border-slate-200 hover:border-[#111827] text-[#111827] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous Posts"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPostPage((p) => (p + 1) % totalPages)}
                    className="w-10 h-10 rounded-full bg-[#111827] hover:bg-[#2589FF] text-white flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next Posts"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 3-Column Clean Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {displayedPosts.map((post) => {
              const commentCount = (commentsByPost[post.id] || []).length;
              return (
                <article
                  key={post.id}
                  onClick={() => setActivePostId(post.id)}
                  className="group cursor-pointer flex flex-col"
                >
                  {/* Rounded 20px Marine Thumbnail */}
                  <div
                    className="rounded-[20px] overflow-hidden aspect-[16/10] mb-4 relative"
                    style={{ background: post.fallbackGradient }}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Footer: Title + Date/Series on Left, Blue Comment Pill on Right */}
                  <div className="flex items-start justify-between gap-3 px-0.5">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#111827] group-hover:text-[#2589FF] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#64748B] mt-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                        <span>
                          {post.shortDate} · {post.series}
                        </span>
                      </p>
                    </div>

                    <span
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2589FF] text-white text-[11px] font-bold"
                      title={`${commentCount} comment${commentCount === 1 ? '' : 's'}`}
                    >
                      <MessageCircle className="w-3 h-3 fill-current" />
                      {commentCount}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. 3-CARD ASYMMETRIC SERIES SHOWCASE                             */}
        {/* ================================================================ */}
        <section id="series" className="py-14 sm:py-20">
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#111827] tracking-tight">
              Exploring Marine Life Made Simple!
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-3 leading-relaxed">
              Dive into our student-written series covering ocean giants, threatened sea turtles,
              and everyday ways to protect dolphins.
            </p>
          </div>

          {/* 3-Card Asymmetric Row (Active Card Taller & Vibrant Blue) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            {SERIES_CARDS.map((card, idx) => {
              const isActive = idx === activeSeriesIdx;
              const Icon = card.icon;

              if (isActive) {
                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveSeriesIdx(idx)}
                    className="relative rounded-[26px] bg-[#2589FF] text-white p-7 sm:p-8 min-h-[345px] flex flex-col justify-between overflow-hidden shadow-xl shadow-[#2589FF]/20 transition-all duration-300 cursor-pointer"
                  >
                    {/* Circular Cropped Marine Photo Peeking Top-Right */}
                    <div className="absolute -top-6 -right-6 w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 pointer-events-none bg-[#6CB8F0]">
                      <img
                        src={card.circleImage}
                        alt={card.titleLines.join(' ')}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Small White Icon Badge */}
                    <div className="relative z-10 w-10 h-10 rounded-full bg-white text-[#2589FF] flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Active Content */}
                    <div className="relative z-10 mt-10">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-[0.14em] text-white/80 mb-1.5">
                        {card.storyCount}
                      </span>
                      <h3 className="text-xl font-bold leading-snug">
                        {card.titleLines[0]}
                        <br />
                        {card.titleLines[1]}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed mt-3 max-w-[94%]">
                        {card.description}
                      </p>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReadSeries(card.filterKey);
                        }}
                        className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-white hover:underline cursor-pointer"
                      >
                        READ SERIES
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={card.id}
                  onClick={() => setActiveSeriesIdx(idx)}
                  className="rounded-[26px] bg-[#F7F9FC] hover:bg-[#EAF4FF]/70 p-7 sm:p-8 min-h-[240px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-full bg-white text-[#2589FF] shadow-sm flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#9CA3AF]">
                      {card.storyCount}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111827] leading-snug mt-12">
                    {card.titleLines[0]}
                    <br />
                    {card.titleLines[1]}
                  </h3>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================ */}
        {/* 6. EDITORIAL SPLIT PROMO SECTION ("DIVE DEEP / SECRETS TO KEEP") */}
        {/* ================================================================ */}
        <section id="about" className="py-12 sm:py-16 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Tall Sea Turtle Photo + 7 POSTS Highlight Box */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="rounded-[26px] overflow-hidden flex-1 min-h-[290px] bg-[#EAF4FF]">
                <img
                  src="https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=800&q=80"
                  alt="Sea turtle swimming in sunlit ocean blue"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-[20px] bg-[#F7F9FC] px-6 py-4 flex items-center justify-between gap-4">
                <span className="text-2xl font-extrabold text-[#2589FF] tracking-tight">
                  7 POSTS
                </span>
                <div className="text-right text-[11px] text-[#64748B] leading-snug font-medium">
                  <p>Dec 2023 – Jan 2024</p>
                  <p>Student Archive</p>
                </div>
              </div>
            </div>

            {/* Right Column: Bold 3-Line Uppercase Typographic Lockup + Wide CTA */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-8">
              <div className="space-y-2 sm:space-y-3 pt-2">
                {/* Line 1 */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
                  <span className="text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold text-[#111827] leading-[1.05] tracking-[-0.03em] shrink-0">
                    DIVE DEEP
                  </span>
                  <p className="text-xs text-[#64748B] leading-relaxed sm:text-right max-w-xs">
                    Student-led ocean magazine and blog dedicated to connecting the next generation
                    of marine advocates.
                  </p>
                </div>

                {/* Line 2 */}
                <div className="text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold text-[#111827] leading-[1.05] tracking-[-0.03em]">
                  SECRETS TO KEEP
                </div>

                {/* Line 3 */}
                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
                  <p className="text-xs text-[#64748B] leading-relaxed max-w-xs">
                    Small everyday habits—skipping plastic straws, beach cleanups, and raising
                    awareness—make big waves.
                  </p>
                  <span className="text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold text-[#111827] leading-[1.05] tracking-[-0.03em] shrink-0">
                    OCEANS WE SEEK
                  </span>
                </div>
              </div>

              {/* Wide Soft Sky-Blue / Ocean-Mist CTA Banner Button */}
              <button
                onClick={() => setArchiveModalOpen(true)}
                className="group w-full h-16 rounded-[20px] relative overflow-hidden flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-[#111827] hover:text-[#2589FF] transition-all cursor-pointer border border-[#CBE8FA]"
                style={{
                  background:
                    'linear-gradient(100deg, #EAF4FF 0%, #D4ECFA 50%, #EAF4FF 100%)'
                }}
              >
                <span className="relative z-10">Explore All Archive Posts</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================== */}
      {/* 7. CLEAN CONTRIBUTORS & ARCHIVE FOOTER                             */}
      {/* ================================================================== */}
      <footer id="contributors" className="border-t border-slate-100 bg-[#F7F9FC]/60">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-200/70">
            {/* Brand & Mission */}
            <div>
              <div className="flex items-center gap-3">
                <DiveIntoTheSeaLogo size={40} />
                <p className="text-sm font-extrabold tracking-[0.06em] uppercase text-[#111827]">
                  A DIVE INTO THE SEA
                </p>
              </div>
              <p className="text-xs font-semibold text-[#2589FF] mt-2.5">
                &ldquo;Dive Deep, Secrets to Keep, Oceans We Seek!&rdquo;
              </p>
              <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                Connecting the next generation of ocean advocates through student-led stories on
                whales, sea turtles, and dolphins.
              </p>
            </div>

            {/* Real Contributors List */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF] mb-3.5">
                Contributors
              </p>
              <div className="flex flex-wrap gap-2.5">
                {CONTRIBUTORS.map((c) => (
                  <div
                    key={c.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#EAF4FF] text-[#2589FF] text-[10px] font-extrabold flex items-center justify-center">
                      {c.initials}
                    </span>
                    <span className="text-xs font-semibold text-[#111827]">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Archive Month Filters */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF] mb-3.5">
                Archive
              </p>
              <div className="flex flex-col items-start gap-2">
                <button
                  onClick={() => handleArchiveFilterClick('January 2024')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] hover:text-[#2589FF] transition-colors cursor-pointer"
                >
                  <Archive className="w-3.5 h-3.5 text-[#2589FF]" />
                  January 2024 (3 posts)
                </button>
                <button
                  onClick={() => handleArchiveFilterClick('December 2023')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] hover:text-[#2589FF] transition-colors cursor-pointer"
                >
                  <Archive className="w-3.5 h-3.5 text-[#2589FF]" />
                  December 2023 (4 posts)
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
            <p>© 2024–2026 A Dive into the Sea · Student-Led Ocean Blog &amp; Magazine.</p>
            <div className="flex items-center gap-5 font-medium text-[#64748B]">
              <a
                href="https://www.instagram.com/diveintosea_magz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#2589FF] hover:underline font-semibold"
              >
                <Instagram className="w-3.5 h-3.5" />
                @diveintosea_magz
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                onClick={() => setWriteModalOpen(true)}
                className="hover:text-[#111827] cursor-pointer"
              >
                Write With Us
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* MODAL 1: ARTICLE READER MODAL + WORKING COMMENTS                   */}
      {/* ================================================================== */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#111827]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActivePostId(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] bg-white rounded-[28px] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-3 py-1 rounded-full bg-[#EAF4FF] text-[#2589FF] text-[11px] font-bold shrink-0">
                  {activePost.series}
                </span>
                <span className="text-xs text-[#64748B] truncate">{activePost.date}</span>
              </div>
              <button
                onClick={() => setActivePostId(null)}
                className="p-2 rounded-full bg-[#F7F9FC] hover:bg-slate-200 text-[#111827] cursor-pointer"
                aria-label="Close Article"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Article Content */}
            <div ref={articleScrollRef} className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] leading-tight">
                  {activePost.title}
                </h3>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#2589FF] text-white text-[11px] font-bold flex items-center justify-center">
                    {activePost.author.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold text-[#111827]">
                    By {activePost.author}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">•</span>
                  <span className="text-xs text-[#64748B]">{activePost.date}</span>
                </div>
              </div>

              <div
                className="rounded-[20px] overflow-hidden aspect-[16/9]"
                style={{ background: activePost.fallbackGradient }}
              >
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Verbatim Paragraphs */}
              <div className="space-y-4 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                {activePost.paragraphs.map((para, idx) => {
                  const isSubheading =
                    para === 'Blue Whales' ||
                    para === 'Pollution' ||
                    para === '1) SAY NO TO PLASTIC!' ||
                    para === '2) Leave dolphins alone';
                  const isFunFact = para.startsWith('FUN FACT:');

                  if (isSubheading) {
                    return (
                      <h4
                        key={idx}
                        className="text-base sm:text-lg font-extrabold text-[#111827] pt-2"
                      >
                        {para}
                      </h4>
                    );
                  }
                  if (isFunFact) {
                    return (
                      <div
                        key={idx}
                        className="rounded-[18px] bg-[#EAF4FF] border border-[#2589FF]/20 p-4 text-sm font-semibold text-[#111827]"
                      >
                        {para}
                      </div>
                    );
                  }
                  return <p key={idx}>{para}</p>;
                })}
              </div>

              {/* Interactive Comments Section */}
              <div className="pt-6 border-t border-slate-100 space-y-5">
                <h4 className="text-base font-extrabold text-[#111827] flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-[#2589FF]" />
                  Comments ({(commentsByPost[activePost.id] || []).length})
                </h4>

                {(commentsByPost[activePost.id] || []).length === 0 ? (
                  <p className="text-xs text-[#64748B]">
                    No comments yet. Be the first ocean advocate to share your thoughts!
                  </p>
                ) : (
                  <div className="space-y-3">
                    {(commentsByPost[activePost.id] || []).map((c) => (
                      <div key={c.id} className="rounded-[16px] bg-[#F7F9FC] p-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold text-[#111827]">{c.author}</span>
                          <span className="text-[11px] text-[#9CA3AF]">{c.date}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                          {c.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Post a Comment Form */}
                <form onSubmit={handleAddComment} className="space-y-3 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Post a Comment
                  </p>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#2589FF]"
                    required
                  />
                  <textarea
                    rows={3}
                    placeholder="Share your thoughts on this story..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#2589FF] resize-none"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#2589FF] hover:bg-[#1A74E6] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Post a Comment
                  </button>
                </form>
              </div>

              {/* Quick Jump to Next Article */}
              {nextPost && (
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                      Next Ocean Story
                    </p>
                    <p className="text-sm font-bold text-[#111827] truncate">{nextPost.title}</p>
                  </div>
                  <button
                    onClick={() => setActivePostId(nextPost.id)}
                    className="shrink-0 px-4 py-2 rounded-full bg-[#111827] hover:bg-[#2589FF] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    Read Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL 2: FULL 7-POST ARCHIVE MODAL                                 */}
      {/* ================================================================== */}
      {archiveModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#111827]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setArchiveModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] bg-white rounded-[28px] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2589FF]">
                  Complete Blog Archive
                </p>
                <h3 className="text-xl font-extrabold text-[#111827]">
                  All 7 Ocean Stories (Dec 2023 – Jan 2024)
                </h3>
              </div>
              <button
                onClick={() => setArchiveModalOpen(false)}
                className="p-2 rounded-full bg-[#F7F9FC] hover:bg-slate-200 text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto divide-y divide-slate-100">
              {INITIAL_POSTS.map((post) => {
                const count = (commentsByPost[post.id] || []).length;
                return (
                  <button
                    key={post.id}
                    onClick={() => {
                      setArchiveModalOpen(false);
                      setActivePostId(post.id);
                    }}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-16 h-12 rounded-xl object-cover shrink-0 bg-[#EAF4FF]"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#111827] group-hover:text-[#2589FF] transition-colors truncate">
                          {post.title}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          {post.date} · By {post.author}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAF4FF] text-[#2589FF] text-[11px] font-bold">
                      <MessageCircle className="w-3 h-3" /> {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL 3: WRITE WITH US / CONTRIBUTOR PITCH MODAL                   */}
      {/* ================================================================== */}
      {writeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#111827]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={closeWriteModal}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] bg-white rounded-[28px] shadow-2xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#2589FF]">
                  Student-Led Magazine
                </p>
                <h3 className="text-2xl font-extrabold text-[#111827] mt-0.5">Write With Us</h3>
              </div>
              <button
                onClick={closeWriteModal}
                className="p-2 rounded-full bg-[#F7F9FC] hover:bg-slate-200 text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pitchSent ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#EAF4FF] text-[#2589FF] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-extrabold text-[#111827]">Submission Received!</h4>
                <p className="text-sm text-[#64748B]">
                  Thank you, <strong>{pitchForm.name}</strong>! Our student editorial team at{' '}
                  <strong>A Dive into the Sea</strong> will review your pitch soon.
                </p>
                <button
                  onClick={closeWriteModal}
                  className="px-6 py-2.5 rounded-full bg-[#111827] text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handlePitchSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    value={pitchForm.name}
                    onChange={(e) => setPitchForm({ ...pitchForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#2589FF]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={pitchForm.email}
                    onChange={(e) => setPitchForm({ ...pitchForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#2589FF]"
                  />
                </div>

                <select
                  value={pitchForm.topic}
                  onChange={(e) => setPitchForm({ ...pitchForm, topic: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-sm text-[#111827] focus:outline-none focus:border-[#2589FF]"
                >
                  <option>Whales &amp; Marine Giants</option>
                  <option>Sea Turtles &amp; Conservation</option>
                  <option>Dolphins &amp; Plastic-Free Living</option>
                  <option>Ocean Art / Photography</option>
                </select>

                <textarea
                  rows={4}
                  placeholder="Tell us about your ocean story idea or draft *"
                  value={pitchForm.pitch}
                  onChange={(e) => setPitchForm({ ...pitchForm, pitch: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F9FC] border border-slate-200 text-sm focus:outline-none focus:border-[#2589FF] resize-none"
                />

                {pitchError && <p className="text-xs font-semibold text-red-500">{pitchError}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#2589FF] hover:bg-[#1A74E6] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Feather className="w-4 h-4" /> Submit Pitch
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* TOAST NOTIFICATION                                                 */}
      {/* ================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#111827] text-white px-5 py-3 rounded-full shadow-lg text-xs font-semibold flex items-center gap-2">
          <Heart className="w-3.5 h-3.5 text-[#2589FF] fill-current" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}