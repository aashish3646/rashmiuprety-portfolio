import photo6 from '@assets/images/_J9A8103.jpg';
import photo7 from '@assets/images/_J9A8111.jpg';
import photo2 from '@assets/images/DSC07418.JPG';
import photo9 from '@assets/images/IMG-20230316-WA0006.jpg';
import photo4 from '@assets/images/IMG_0534.JPG';
import photo5 from '@assets/images/IMG_0564.JPG';
import mainPhoto from '@assets/images/Main Photo.jpg';
import photo3 from '@assets/images/PMB03284.jpg';
import photo1 from '@assets/images/PMB04429.jpg';
import photo8 from '@assets/images/received_1526618845739251.jpeg';

export interface TheatreProduction {
  id: string;
  title: string;
  role: string;
  venueOrFestival: string;
  location?: string;
  description?: string;
  isInternational?: boolean;
}

export interface CharacterExperience {
  characterName: string;
  production: string;
  description: string;
  tags: string[];
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    profession: string;
    tagline: string;
    intro: string;
    bioParagraphs: string[];
    education: {
      degree: string;
      institution: string;
      university: string;
    };
    theatreBackground: {
      theatre: string;
      batch: string;
      location: string;
    };
    interests: string[];
    actingFocus: string[];
  };
  images: {
    hero: string;
    portrait: string;
    stage: string;
    gallery: {
      id: string;
      src: string;
      caption: string;
      category: 'editorial' | 'film' | 'event' | 'personal';
    }[];
  };
  experience: {
    performingArts: string[];
    productionSkills: string[];
    otherSkills: string[];
    mentorship: {
      institution: string;
      role: string;
      description: string;
    };
    festivalsAndInternational: {
      title: string;
      event: string;
      location: string;
      significance: string;
    }[];
  };
  productions: TheatreProduction[];
  featuredCharacters: CharacterExperience[];
  workshops: {
    title: string;
    organizer: string;
    description: string;
  }[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: 'Rashmi Uprety',
    profession: 'Actor',
    tagline: 'Theatre Artist, Screen Performer & Cultural Practitioner',
    intro: `Namaste! I'm Rashmi Uprety, a passionate actor who loves bringing stories and characters to life. I believe every role is an opportunity to connect with people, express genuine emotions, and continue growing as an artist.\n\nI'm always excited to collaborate on meaningful projects, embrace new challenges, and create performances that leave a lasting impact.\n\nThank you for visiting my portfolio. I look forward to connecting with creative teams, filmmakers, and storytellers who share the same passion for creating meaningful work.`,
    bioParagraphs: [
      `Rashmi Uprety is an accomplished Nepalese actor, theatre artist, and practitioner trained through Kadam Theatre's pioneer batch in Damak. Holding a Bachelor of Business Administration (BBA) degree from Damak Multiple Campus (Tribhuvan University), she uniquely blends analytical strategic thinking with deep artistic intuition.`,
      `Her artistic range spans theatre productions, street performances with social impact, and screen acting. Beyond acting, Rashmi possesses hands-on expertise in props management, costume coordination, set design, and student mentoring.`,
      `Driven by a passion for strong female characters, emotionally layered roles, and woman-centric narratives, Rashmi continues to expand her craft across national and international stages.`,
    ],
    education: {
      degree: 'Bachelor of Business Administration (BBA)',
      institution: 'Damak Multiple Campus',
      university: 'Tribhuvan University',
    },
    theatreBackground: {
      theatre: 'Kadam Theatre',
      batch: '1st Batch (Pioneer Batch)',
      location: 'Damak, Nepal',
    },
    interests: [
      'Acting & Character Work',
      'Theatre & Screen Performance',
      'Classical Dance',
      'Set Design & Props',
      'Student Mentoring',
    ],
    actingFocus: [
      'Strong Female Characters',
      'Woman-Centric Stories',
      'Brave / Warrior-Type Roles',
      'Emotionally Layered Characters',
      'Independent Women Portrayals',
    ],
  },
  images: {
    hero: mainPhoto,
    portrait: photo1,
    stage: photo2,
    gallery: [
      { id: '1', src: mainPhoto, caption: 'Portrait — Rashmi Uprety', category: 'editorial' },
      { id: '2', src: photo1, caption: 'Editorial Portrait', category: 'editorial' },
      { id: '3', src: photo2, caption: 'Stage Performance', category: 'event' },
      { id: '4', src: photo3, caption: 'Dramatic Character Study', category: 'film' },
      { id: '5', src: photo4, caption: 'Theatre Production Still', category: 'event' },
      { id: '6', src: photo5, caption: 'Classical & Expressive Movement', category: 'personal' },
      { id: '7', src: photo6, caption: 'On Set Moment', category: 'film' },
      { id: '8', src: photo7, caption: 'Character Expression', category: 'editorial' },
      { id: '9', src: photo8, caption: 'Festival Performance', category: 'event' },
      { id: '10', src: photo9, caption: 'Theatre Backstage & Craft', category: 'personal' },
    ],
  },
  experience: {
    performingArts: [
      'Acting (Screen & Stage)',
      'Theatre Performance',
      'Character Development',
      'Dialogue Delivery',
      'Emotional Expression',
      'Improvisation',
      'Voice & Expression Modulation',
      'Body Language & Movement',
      'Classical Dance',
    ],
    productionSkills: [
      'Props Management',
      'Costume Coordination',
      'Set Design & Execution',
      'Production Support',
      'Stage Management Assistance',
    ],
    otherSkills: [
      'Public Speaking & Communication',
      'Team Leadership & Teamwork',
      'Event & Performance Coordination',
      'Student Mentoring & Workshop Facilitation',
      'Basic Marketing & Strategic Planning (BBA background)',
      'Research & Survey Methodology',
    ],
    mentorship: {
      institution: 'Reliance English School',
      role: 'Theatre & Performance Mentor',
      description:
        'Mentored school students in drama, character portrayal, and stage performance for school theatrical productions including "Sathru".',
    },
    festivalsAndInternational: [
      {
        title: 'Malami',
        event: 'Doksiri Festival',
        location: 'Jorhat, Assam, India',
        significance:
          'International theatre festival exposure demonstrating cross-border cultural exchange.',
      },
      {
        title: 'Gotham Theatre Showcase',
        event: 'KIMFF (Kathmandu International Mountain Film Festival)',
        location: 'Kathmandu, Nepal',
        significance: 'Performance and event involvement at Nepal premier film festival.',
      },
      {
        title: 'Disability Awareness Street Drama',
        event: 'Karuna Foundation Campaign',
        location: 'Nepal',
        significance:
          'Socially impactful street theatre promoting community awareness and inclusivity.',
      },
    ],
  },
  productions: [
    {
      id: 'prod-1',
      title: 'Pratyansha',
      role: 'Senapati (Military Commander)',
      venueOrFestival: 'Kadam Theatre',
      description:
        'Commanding lead role requiring strong posture, authority, and emotional gravitas.',
    },
    {
      id: 'prod-2',
      title: 'Malami',
      role: 'Lead Performer',
      venueOrFestival: 'Doksiri Festival',
      location: 'Jorhat, Assam, India',
      description: 'Acclaimed international showcase play representing Nepalese theatre abroad.',
      isInternational: true,
    },
    {
      id: 'prod-3',
      title: 'Taj Mahal Ka Tender',
      role: 'Key Ensemble / Character Role',
      venueOrFestival: 'Nepali Stage Adaptation',
      description:
        'Satirical classic adaptation highlighting comedic timing and character flexibility.',
    },
    {
      id: 'prod-4',
      title: 'Sathru',
      role: 'Actor & Student Mentor',
      venueOrFestival: 'Reliance School Production',
      description:
        'Collaborative theatrical project combining performance with student mentorship.',
    },
    {
      id: 'prod-5',
      title: 'Awareness Street Dramas',
      role: 'Performer & Facilitator',
      venueOrFestival: 'Karuna Foundation Inclusivity Drive',
      description:
        'Community-centric street theatre focused on disability rights and social awareness.',
    },
  ],
  featuredCharacters: [
    {
      characterName: 'Senapati',
      production: 'Pratyansha',
      description:
        'A powerful, authoritative female military leader exhibiting bravery, strategic mind, and resilience.',
      tags: ['Warrior', 'Leader', 'Strong Female'],
    },
    {
      characterName: 'Jayamaya',
      production: 'Character Exploration',
      description:
        'A pure, naturally innocent character bringing warmth, raw vulnerability, and subtle emotional depth.',
      tags: ['Innocent', 'Subtle', 'Emotional'],
    },
  ],
  workshops: [
    {
      title: 'Classical Dance Workshop',
      organizer: 'Kadam Theatre',
      description:
        'Intensive training in rhythm, body poise, hand gestures (mudras), and expressive storytelling through classical movement.',
    },
    {
      title: 'Pioneer Theatre Training Batch',
      organizer: 'Kadam Theatre Damak',
      description:
        'Comprehensive inaugural batch training covering voice modulation, improvisation, set design, props, and stagecraft.',
    },
  ],
};
