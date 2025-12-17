
import { Project, Service, RoadmapItem, StatData, Review, BlogPost } from './types';

export const HERO_TEXT = {
  title: "Master of the Digital Forge",
  subtitle: "Forging reality from polygons since 2018.",
  description: "I am a 3D Design Engineer specializing in hard-surface modeling, environmental storytelling, and retro-futuristic assets. Welcome to my workshop."
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neon Cathedral',
    category: 'Architecture',
    description: 'A procedural gothic structure rendered in a cyberpunk dystopian setting.',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    tools: ['Blender', 'Unreal Engine 5'],
    year: '2023'
  },
  {
    id: '2',
    title: 'Mecha-Paladin mk.IV',
    category: 'Character',
    description: 'High-poly character sculpt for a cancelled RTS game featuring medieval aesthetics on robots.',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    tools: ['ZBrush', 'Substance Painter'],
    year: '2022'
  },
  {
    id: '3',
    title: 'Quantum Anvil Animation',
    category: 'Animation',
    description: 'Particle simulation and rigid body physics showcase.',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    tools: ['Houdini', 'Nuke'],
    year: '2024'
  },
  {
    id: '4',
    title: 'Void Drifter Ship',
    category: 'Modeling',
    description: 'Low-poly vehicle asset optimized for mobile VR experiences.',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    tools: ['Maya', 'Unity'],
    year: '2023'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Asset Forging',
    description: 'Creation of game-ready 3D assets from concept to optimization.',
    priceRange: '$500 - $2,000',
    features: ['High/Low Poly Workflow', 'PBR Texturing', 'LOD Generation', 'Engine Integration']
  },
  {
    id: 's2',
    title: 'Environment Architecture',
    description: 'Full-scale level design and environmental storytelling.',
    priceRange: '$2,000 - $10,000',
    features: ['Level Layout', 'Lighting & Atmosphere', 'Prop Placement', 'Performance Optimization']
  },
  {
    id: 's3',
    title: 'Technical Consultation',
    description: 'Optimization pipelines and shader development for your studio.',
    priceRange: '$150/hr',
    features: ['Pipeline Audit', 'Shader Graphing', 'Render Optimization', 'Workshops']
  }
];

export const ROADMAP: RoadmapItem[] = [
  {
    id: 'r1',
    phase: 'Phase I',
    title: 'The Foundation',
    status: 'Completed',
    date: 'Q1 2023',
    details: 'Establish core asset library and master procedural workflows.'
  },
  {
    id: 'r2',
    phase: 'Phase II',
    title: 'Project: Iron Skies',
    status: 'In Progress',
    date: 'Q3 2024',
    details: 'Developing a standalone indie demo showcasing vertical mobility in steam-powered cities.'
  },
  {
    id: 'r3',
    phase: 'Phase III',
    title: 'The Guild Expansion',
    status: 'Planned',
    date: '2025',
    details: 'Launching a community marketplace for retro-futuristic assets and tutorials.'
  }
];

export const SKILL_STATS: StatData[] = [
  { name: 'Modeling', value: 95, fullMark: 100 },
  { name: 'Texturing', value: 85, fullMark: 100 },
  { name: 'Rigging', value: 60, fullMark: 100 },
  { name: 'Lighting', value: 90, fullMark: 100 },
  { name: 'Scripting', value: 75, fullMark: 100 },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    clientName: 'Sarah J. Connor',
    company: 'SkyNet Systems',
    rating: 5,
    text: "The assets provided were remarkably optimized. The mecha designs fit perfectly into our post-apocalyptic simulation. Highly recommended.",
    date: '2023-11-15'
  },
  {
    id: 'rev2',
    clientName: 'Geralt R.',
    company: 'White Wolf Studios',
    rating: 5,
    text: "Forged a sword model that looked better than the real thing. Textures were impeccable. The lighting setup for the tavern scene was moody and perfect.",
    date: '2024-01-20'
  },
  {
    id: 'rev3',
    clientName: 'Dr. Freeman',
    company: 'Black Mesa Ops',
    rating: 4,
    text: "Great environmental work on the Xen borderlands level. Slight delay in delivery due to resonance cascade, but quality was top notch.",
    date: '2024-02-10'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Art of Procedural Rust',
    excerpt: 'Exploring node-based weathering techniques in Substance Designer to create realistic aged metal without manual painting.',
    content: "Rust is not just a color; it's a story of time and neglect. In this breakdown, I explore how to use Substance Designer's localized slope blurs and moisture noise maps to generate procedurally accurate oxidation patterns. We start by defining the base iron properties, then layer on the hematite reactions based on occlusion and curvature maps...",
    date: '2023-10-05',
    readTime: '5 min read',
    tags: ['Texturing', 'Substance', 'Tutorial'],
    imageUrl: 'https://picsum.photos/800/400?random=10'
  },
  {
    id: 'b2',
    title: 'Optimizing Polycounts for VR',
    excerpt: 'How to maintain silhouette integrity while aggressively reducing triangle counts for mobile chipsets.',
    content: "When forging assets for the virtual realm, every polygon counts. The challenge lies in baking high-fidelity normal maps onto low-poly cages that retain the visual weight of the object. By using weighted normals and careful UV island placement, we can hide seams and trick the light into seeing detail that simply isn't there geometry-wise...",
    date: '2024-01-12',
    readTime: '8 min read',
    tags: ['Optimization', 'VR', 'Workflow'],
    imageUrl: 'https://picsum.photos/800/400?random=11'
  },
  {
    id: 'b3',
    title: 'Lighting the Void',
    excerpt: 'Setting up volumetric fog and emissive materials in Unreal Engine 5 to create atmospheric depth.',
    content: "Lighting is the breath of the scene. In my latest project 'Void Drifter', I utilized UE5's Lumen system combined with localized volumetric fog actors to create a dense, breathable atmosphere. The key is contrasting cool ambient fill lights with sharp, warm emissive sources from the machinery...",
    date: '2024-03-20',
    readTime: '6 min read',
    tags: ['Lighting', 'UE5', 'Environment'],
    imageUrl: 'https://picsum.photos/800/400?random=12'
  }
];
