export interface PlatformItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  color: string;
  bgTint: string;
  borderTint: string;
  topics: string[];
  badgeText: string;
}

export interface TimetableRow {
  time: string;
  title: string;
  platform: string;
  category: 'Keynote' | 'Hands-on' | 'Break' | 'Networking';
  color: string;
  description: string;
}

export interface SpeakerItem {
  id: string;
  name: string;
  role: string;
  topic: string;
  revealed: boolean;
  platform: string;
}

export interface ZoneItem {
  id: string;
  zone: string;
  code: string;
  route: string;
  color: string;
  status: string;
  category: 'Stages' | 'Build & Stalls' | 'Amenities';
}

export interface FaqItem {
  q: string;
  a: string;
}

export const EVENT_CONFIG = {
  brand: {
    name: 'CODEFEST PARBHANI 2026',
    tagline: 'Walk with AI',
    stationName: 'Parbhani Tech Junction',
    stationCode: 'PBN JN',
    marathiName: 'परभणी जंक्शन',
    trainNo: '2026',
    trainName: 'CodeFest AI Express',
    organisers: 'CodeFest Parbhani Crew',
    registrationUrl: 'https://konfhub.com/codefest-parbhani',
    whatsappUrl: 'https://wa.me/918788740090',
    instagramHandle: '@codefest_parbhani',
    instagramUrl: 'https://instagram.com/codefest_parbhani',
    email: 'codefestparbhani@gmail.com',
    phone: '+91 8788740090',
    // Set your Formspree endpoint (e.g. https://formspree.io/f/your_id) to enable live newsletter signups
    newsletterEndpoint: '',
  },
  schedule: {
    date: 'December 2026, to be announced',
    time: '11:00 AM to 5:00 PM IST',
    location: 'Parbhani, Maharashtra',
    venueStatus: 'Venue to be announced',
  },
  stats: [
    { label: 'Expected Passengers', value: '300+', numeric: 300, suffix: '+' },
    { label: 'Active Platforms', value: '4', numeric: 4, suffix: '' },
    { label: 'Full Day Journey', value: '1', numeric: 1, suffix: ' Day' },
    { label: 'Student Pass', value: 'To be announced', numeric: 0, suffix: '' },
  ],
  claims: {
    freeDomainTitle: 'FREE 1-Year Custom Domain for Every Passenger',
    freeDomainPartner: 'Namefi',
    freeDomainNote: 'Subject to eligible student pass & on-site activation',
  },
  passes: {
    studentExpress: {
      name: 'Second Sitting · Student Express',
      badge: 'GEN / STUDENT',
      price: '₹399 Regular',
      soldOut: false,
      features: [
        'Access to all 4 Platforms (PF-01 to PF-04)',
        '1-Year Free Custom Domain via Namefi',
        'Reserved Express Souvenir Ticket',
        'Official Participation Certificate',
      ],
    },
    vipBuilder: {
      name: 'First AC · VIP & Builder Coach',
      badge: '1AC / VIP',
      price: '₹750 Business / VIP',
      soldOut: false,
      features: [
        'Priority Front-Row Platform Seating',
        '1-on-1 Mentor Office Hours at Build Area',
        '1-Year Free Custom Domain via Namefi',
        'Exclusive CodeFest Swag & Sticker Kit',
        'VIP Networking Lounge & Crew Access',
      ],
    },
  },
  parcelTags: [
    { id: 'tag-genai', label: 'Generative AI', color: '#FF5A1F' },
    { id: 'tag-agents', label: 'AI Agents', color: '#1A73E8' },
    { id: 'tag-prompt', label: 'Prompt Engineering', color: '#16A34A' },
    { id: 'tag-vibe', label: 'Vibe Coding', color: '#F59E0B' },
    { id: 'tag-deploy', label: 'Web Deployment', color: '#EF4444' },
    { id: 'tag-domain', label: 'Free Namefi Domain', color: '#FF5A1F' },
    { id: 'tag-oss', label: 'Open Source', color: '#1A73E8' },
    { id: 'tag-careers', label: 'Tech Careers', color: '#16A34A' },
  ],
  platforms: [
    {
      id: 'PF-01',
      code: 'PF-01',
      title: 'Explore',
      subtitle: 'AI Foundations & Local Ecosystem',
      color: '#FF5A1F',
      bgTint: 'bg-[#FF5A1F]/8',
      borderTint: 'border-[#FF5A1F]/25',
      badgeText: 'PLATFORM 01 · SIGNAL ORANGE',
      topics: [
        'How AI works under the hood (zero jargon)',
        'Marathwada tech roadmap & opportunities',
        'Choosing your first AI builder stack',
      ],
    },
    {
      id: 'PF-02',
      code: 'PF-02',
      title: 'Prompt & Vibe Coding',
      subtitle: 'Turn Ideas into Working Prototypes',
      color: '#1A73E8',
      bgTint: 'bg-[#1A73E8]/8',
      borderTint: 'border-[#1A73E8]/25',
      badgeText: 'PLATFORM 02 · EXPRESS BLUE',
      topics: [
        'Structured prompting for real apps',
        'Vibe coding UI & logic in minutes',
        'Debugging & iterating with AI copilots',
      ],
    },
    {
      id: 'PF-03',
      code: 'PF-03',
      title: 'AI Agents & APIs',
      subtitle: 'Automate Workflows & Connect Tools',
      color: '#16A34A',
      bgTint: 'bg-[#16A34A]/8',
      borderTint: 'border-[#16A34A]/25',
      badgeText: 'PLATFORM 03 · CLEARANCE GREEN',
      topics: [
        'Building tool-calling AI agents',
        'Connecting APIs, webhooks & data',
        'Safety, guardrails & cost control',
      ],
    },
    {
      id: 'PF-04',
      code: 'PF-04',
      title: 'Live Domain Launch',
      subtitle: 'Ship on Your Own Custom Domain',
      color: '#F59E0B',
      bgTint: 'bg-[#F59E0B]/10',
      borderTint: 'border-[#F59E0B]/30',
      badgeText: 'PLATFORM 04 · AMBER EXPRESS',
      topics: [
        'Deploying to Vercel / Netlify in 5 mins',
        'Claiming your 1-Year Free Namefi Domain',
        'Live student showcase on the main stage',
      ],
    },
  ] as PlatformItem[],
  timetable: [
    {
      time: '10:15 AM',
      title: 'Platform Gate Check-in & Ticket Stamp',
      platform: 'GATE 01',
      category: 'Networking',
      color: '#FF5A1F',
      description: 'Scan your KonfHub pass, collect your souvenir boarding stub, and grab morning chai.',
    },
    {
      time: '11:00 AM',
      title: 'Opening Keynote: Walk with AI from Parbhani',
      platform: 'PF-01',
      category: 'Keynote',
      color: '#FF5A1F',
      description: 'Why Marathwada students are building for the world without leaving home.',
    },
    {
      time: '11:30 AM',
      title: 'Session 1: Prompt Engineering & Vibe Coding Live',
      platform: 'PF-02',
      category: 'Hands-on',
      color: '#1A73E8',
      description: 'Build a working web app from scratch using structured prompts and AI coding tools.',
    },
    {
      time: '01:15 PM',
      title: 'Junction Lunch & Parcel Tag Networking',
      platform: 'FOOD COURT',
      category: 'Break',
      color: '#EF4444',
      description: 'Refuel, visit sponsor stalls, and swap ideas at the Junction Selfie Wall.',
    },
    {
      time: '02:00 PM',
      title: 'Session 2: AI Agents, APIs & Real Workflows',
      platform: 'PF-03',
      category: 'Hands-on',
      color: '#16A34A',
      description: 'Connect models to real APIs and build an autonomous assistant.',
    },
    {
      time: '03:45 PM',
      title: 'Namefi Domain Claim & Live Student Showcase',
      platform: 'PF-04',
      category: 'Hands-on',
      color: '#F59E0B',
      description: 'Activate your free 1-year custom domain and deploy your project live.',
    },
    {
      time: '04:30 PM',
      title: 'Q&A, Certificates, Prizes & Group Photo',
      platform: 'MAIN STAGE',
      category: 'Keynote',
      color: '#FF5A1F',
      description: 'Closing remarks, digital certificates, and the Parbhani Junction group photo.',
    },
  ] as TimetableRow[],
  speakers: [
    {
      id: 'sp-1',
      name: 'Syed Asif',
      role: 'Station Master & Organiser',
      topic: 'Opening Keynote: Walk with AI',
      revealed: true,
      platform: 'PF-01',
    },
    {
      id: 'sp-2',
      name: 'Loco Pilot 02',
      role: 'Reveal soon',
      topic: 'Prompt & Vibe Coding',
      revealed: false,
      platform: 'PF-02',
    },
    {
      id: 'sp-3',
      name: 'Loco Pilot 03',
      role: 'Reveal soon',
      topic: 'AI Agents & APIs',
      revealed: false,
      platform: 'PF-03',
    },
    {
      id: 'sp-4',
      name: 'Loco Pilot 04',
      role: 'Reveal soon',
      topic: 'Live Domain Launch',
      revealed: false,
      platform: 'PF-04',
    },
  ] as SpeakerItem[],
  zones: [
    { id: 'z1', zone: 'Check-in & Ticket Counter', code: 'GATE-01', route: 'Entry', color: '#FF5A1F', status: 'Venue to be announced', category: 'Amenities' },
    { id: 'z2', zone: 'Main Stage (PF-01)', code: 'PF-01', route: 'Keynote', color: '#FF5A1F', status: 'Venue to be announced', category: 'Stages' },
    { id: 'z3', zone: 'Workshop Hall (PF-02 & PF-03)', code: 'PF-02/03', route: 'Hands-on', color: '#1A73E8', status: 'Venue to be announced', category: 'Stages' },
    { id: 'z4', zone: 'Partner & Community Stalls', code: 'STALLS', route: 'Expo', color: '#16A34A', status: 'Venue to be announced', category: 'Build & Stalls' },
    { id: 'z5', zone: 'Build Area & Domain Desk', code: 'PF-04', route: 'Deploy', color: '#F59E0B', status: 'Venue to be announced', category: 'Build & Stalls' },
    { id: 'z6', zone: 'Chai Café', code: 'CHAI-01', route: 'Refresh', color: '#EF4444', status: 'Venue to be announced', category: 'Amenities' },
    { id: 'z7', zone: 'Food Court', code: 'FOOD-01', route: 'Lunch', color: '#EF4444', status: 'Venue to be announced', category: 'Amenities' },
    { id: 'z8', zone: 'Junction Selfie Wall', code: 'PHOTO', route: 'Memory', color: '#1A73E8', status: 'Venue to be announced', category: 'Build & Stalls' },
    { id: 'z9', zone: 'Swag & Stamp Counter', code: 'SWAG', route: 'Collect', color: '#16A34A', status: 'Venue to be announced', category: 'Amenities' },
    { id: 'z10', zone: 'Closing & Prizes', code: 'FINALE', route: 'Awards', color: '#FF5A1F', status: 'Venue to be announced', category: 'Stages' },
  ] as ZoneItem[],
  crew: {
    organiser: {
      name: 'Syed Asif',
      role: 'Station Master & Organiser',
    },
    leads: [
      { name: 'Arpita Mukund Jondhale', role: 'Media & Social Lead', image: '/team/Arpita Jondhale.png' },
      { name: 'Supriya Satish Shahane', role: 'Outreach & Sponsorship Co-Lead', image: '/team/Supriya Shahane.jpg' },
      { name: 'Rajesh Dattatray Kumbhar', role: 'Registration & Sponsorship Co-Lead', image: '/team/Rajesh Kumbhar.jpg' },
      { name: 'Sanjivani Jaiprakash Jadhav', role: 'Digital Reach & Tech Lead', image: '/team/Sanjivani Jadhav.png' },
    ],
    volunteers: [
      { name: 'Sandip Balasaheb Ayewar', image: '/team/Sandip Ayewar.jpeg' },
      { name: 'Vaishnavi Ganesh Udawant', image: '/team/VAISHNAVI UDAVANT.png' },
      { name: 'Radhika Deshmukh', image: '/team/Radhika Deshmukh.png' },
      { name: 'Samruddhi Chandrakant Chandajkar', image: '/team/Samruddhi Chandajkar.jpg' },
      { name: 'Siddi Yaseen Hussain', image: '/team/Yaseen Hussain.png' },
      { name: 'Sayyed Rehan Hashmi', image: '/team/Rehan Hashmi.jpg' },
      { name: 'Tanmay Ilag', image: '/team/Tanmay Ilag.png' },
      { name: 'Gausiya Fatema', image: '' },
      { name: 'Shaikh Fayyaz Shaikh Akbar Ali', image: '' },
      { name: 'Rohini Arjun Suryawanshi', image: '/team/Rohini Suryawanshi.jpg' },
      { name: 'Sarvadnya Kshirsagar', image: '/team/Sarvadnya Kshirsagar.jpg' },
    ],
  },
  faqs: [
    {
      q: 'Where is the exact venue in Parbhani?',
      a: 'The exact hall in Parbhani, Maharashtra is currently "to be announced". Registered passengers will receive the confirmed venue pin via email and WhatsApp.',
    },
    {
      q: 'Can I come alone without a team?',
      a: 'Yes! Most passengers board solo. We have dedicated networking breaks, a Junction Selfie Wall, and mentor desks to help you meet fellow builders.',
    },
    {
      q: 'Do I need prior AI or coding experience?',
      a: 'No prior AI experience is required. Platform PF-01 starts from zero jargon, and PF-02 to PF-04 guide you step by step.',
    },
    {
      q: 'How do I claim my free 1-year Namefi domain?',
      a: 'During Platform PF-04 (3:45 PM), our crew and Namefi activation desk will walk you through claiming your 1-year custom domain and connecting your live project.',
    },
    {
      q: 'Should I bring my own laptop?',
      a: 'Yes, bringing a charged laptop is strongly recommended for the hands-on Vibe Coding, AI Agents, and Live Domain Launch sessions.',
    },
    {
      q: 'Will I get a participation certificate?',
      a: 'Yes! All checked-in passengers who complete the day receive an official CodeFest Parbhani 2026 digital certificate.',
    },
    {
      q: 'How can my company or community sponsor?',
      a: 'Use the "Request partnership deck" button in the Partners section or call our Station Master directly at +91 8788740090.',
    },
    {
      q: 'What are the event timings?',
      a: 'Check-in opens at 10:15 AM IST, and the main programme runs from 11:00 AM to 5:00 PM IST.',
    },
  ] as FaqItem[],
};
