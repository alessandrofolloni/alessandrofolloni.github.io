export type Metric = { value: string; label: string };
export type Link = { label: string; href: string };

export type Project = {
  slug: 'fantagazze' | 'fieldbooker' | 'thesis' | 'volleyball';
  kicker: string;
  title: string;
  summary: string;
  points: string[];
  metrics: Metric[];
  stack: string[];
  links: Link[];
};

const GH = 'https://github.com/alessandrofolloni';

export const projects: Project[] = [
  {
    slug: 'fantagazze',
    kicker: 'Product · in use every week',
    title: 'FantaGazze',
    summary:
      'A fantasy-betting app for my volleyball team, played with free points. Teammates bet on our matches, scout games live from their phones and follow the standings. It has been running for the whole season.',
    points: [
      'Odds come from a Monte Carlo simulation of each match, using team strength, line-ups and per-set player stats. They are recalibrated against real outcomes as the season goes on.',
      'Live scouting from several phones at once: rotations, substitutions, timeouts and cards. The score and stats are rebuilt from the event log, and a PDF report is exported at the end.',
      'Installable PWA with push notifications, an admin flow from match setup to payout, and an optional Claude-powered bet generator with a free statistical fallback.',
    ],
    metrics: [
      { value: '214', label: 'automated tests, all green' },
      { value: '3,000', label: 'simulations per match to price odds' },
      { value: '128', label: 'API endpoints' },
    ],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'Vue 3', 'PWA', 'Claude API'],
    links: [{ label: 'Code', href: `${GH}/fantagazze` }],
  },
  {
    slug: 'fieldbooker',
    kicker: 'Full-stack · AI agent',
    title: 'Field Booker',
    summary:
      'A community map of sports venues. Ask "a padel court in Milan for tonight" and an AI agent finds the place, picks the sport and searches the database, then the map flies to the results.',
    points: [
      'Four FastAPI microservices (auth, fields, submissions, AI assistant) on Postgres, orchestrated with Docker Compose.',
      'A Gemini agent with automatic function calling over four tools: geocoding, sport catalogue, radius search and venue details.',
      'Leaflet map with clustering, list and pin hover sync, "search this area", and community corrections reviewed by an admin.',
    ],
    metrics: [
      { value: '4', label: 'microservices' },
      { value: '4', label: 'tools the agent calls' },
      { value: '25', label: 'REST endpoints' },
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Docker', 'Vue 3', 'Leaflet', 'Gemini'],
    links: [{ label: 'Code', href: `${GH}/field-booker` }],
  },
  {
    slug: 'thesis',
    kicker: "Research · GoatAI internship & master's thesis",
    title: '3D body reconstruction from multi-view video',
    summary:
      'An end-to-end pipeline that turns four synchronised gym videos into a detailed SMPL-X body model: 2D keypoints, then 3D joints, then shape and pose parameters. Built during my computer-vision internship at GoatAI as the base for an AI coach that watches you train.',
    points: [
      'YOLOv8-pose extracts 2D keypoints from each camera, and a learned model fuses the views into a 3D skeleton.',
      'A Transformer regresses 188 SMPL-X parameters (pose, shape, hands and face) from the 3D joints.',
      'Systematic comparison of Transformers, RNNs, CNNs and MLPs on the FIT3D dataset, trained on the university HPC cluster.',
    ],
    metrics: [
      { value: '4', label: 'camera views fused' },
      { value: '~50', label: 'configurations across 4 model families' },
      { value: '188', label: 'SMPL-X parameters regressed' },
    ],
    stack: ['PyTorch', 'YOLOv8-pose', 'Transformers', 'SMPL-X', 'Blender', 'Slurm / HPC'],
    links: [{ label: 'Code & thesis', href: `${GH}/smpl_study` }],
  },
  {
    slug: 'volleyball',
    kicker: 'Computer vision · sports analytics',
    title: 'Volleyball player tracking',
    summary:
      'Player detection and tracking on real amateur volleyball footage. I fine-tuned YOLOv8 on frames I labelled by hand and compared three trackers on how well they keep player identities through crossings and occlusions.',
    points: [
      'Built the dataset end to end: extracted 1,000 frames from match videos, then hand-labelled 500 of them.',
      'Swept optimisers, learning rates, epochs and dataset sizes (20–100%) on the HPC cluster to measure what really moves accuracy.',
      'BoT-SORT kept identities stable in the 1–10 range, while the default tracker drifted into the hundreds.',
    ],
    metrics: [
      { value: '95.5%', label: 'mAP@0.5 on player detection' },
      { value: '92%', label: 'precision and recall' },
      { value: '500', label: 'hand-labelled frames' },
    ],
    stack: ['PyTorch', 'YOLOv8', 'BoT-SORT', 'ByteTrack', 'OpenCV', 'Slurm / HPC'],
    links: [{ label: 'Code', href: `${GH}/volleyball_tracker` }],
  },
];

export const otherWork = [
  {
    title: 'Echocardiography auto-doctor',
    note: 'UNC Chapel Hill · with C. Tsai',
    text: 'Mask2Former segmentation of the left ventricle with temporal smoothness and mask registration, aimed at estimating ejection fraction. Includes a paper.',
    href: `${GH}/autodoctor_ecocardiography`,
    image: 'echo',
  },
  {
    title: 'Forno Spallanzani restyling',
    note: 'Web design',
    text: 'Redesign of a historic bakery website in dependency-free HTML, CSS and JS, with a privacy-compliant cookie banner. GitHub Actions take the screenshots.',
    href: `${GH}/forno-spallanzani-restyling`,
    image: 'forno',
  },
  {
    title: 'IronPulse',
    note: 'Django · PyTorch',
    text: 'Gym tracker with a recommendation model that suggests the next session’s weights. Uses adversarial training and SHAP explanations.',
    href: `${GH}/IronPulse-AI`,
  },
  {
    title: 'Bar Gemini',
    note: 'FastAPI · Vue',
    text: 'Website renovation for a local café, with a FastAPI back end and a Vue front end.',
    href: `${GH}/bargemini-renovation`,
  },
] as const;

export const experience = [
  { when: 'Sep 2025 — now', role: 'Software Developer', org: 'OT Consulting', text: 'Full-stack web development with Python, Vue and SQL, plus Git, Docker and cloud services.' },
  { when: 'Oct 2024 — Jul 2025', role: 'Computer Science Teacher', org: 'Liceo Aldo Moro', text: 'Taught C++, Python, SQL and computer networks to high-school students.' },
  { when: 'Mar 2024 — Dec 2024', role: 'Computer Vision Engineer (intern)', org: 'GoatAI', text: 'Built the pipeline that reconstructs a 3D human mesh from 4 camera views, and improved its accuracy by tuning pose estimation. PyTorch, W&B, SMPL, YOLO.' },
  { when: 'Mar 2022 — Jun 2022', role: 'Software Engineer (intern)', org: 'S.I.DE Soft', text: 'Built RPA automations for core business processes and worked with cross-functional teams on UX and documentation.' },
];

export const education = [
  { when: '2022 — 2025', title: 'MSc Artificial Intelligence', org: 'University of Bologna', text: 'Thesis: 3D Human Shape and Pose Estimation from Multi-view Images.' },
  { when: 'Aug — Dec 2023', title: 'Exchange semester, Computer Science', org: 'UNC Chapel Hill', text: 'GPA 4.0 / 4.0 · Robotics, Video Recognition, Intelligent and Physical Systems.' },
  { when: '2019 — 2022', title: 'BSc Computer Engineering', org: 'University of Modena and Reggio Emilia', text: '' },
];
