// Your research library: drives the reading map (graph) and the Research page.
//
// status: 'read' | 'toread' | 'mine' (your own paper: submitted / in progress / published)
// type:   'paper' | 'book'
// topics: 1–3 topic ids from `topics` below. Nodes sharing a topic are linked in the graph.
//
// SAMPLE: the entries below are real, well-known papers used as placeholders until your
// /mnt/evo2/slam-research corpus is exported. Replace or extend freely.

export const topics = [
  { id: 'slam', label: 'Visual SLAM' },
  { id: 'fields', label: 'Neural fields' },
  { id: 'vo', label: 'Odometry & pose' },
  { id: 'depth', label: 'Depth & 3D vision' },
  { id: 'edge', label: 'Edge AI' },
  { id: 'video', label: 'Video & codecs' },
  { id: 'net', label: 'Networks & M2M' },
] as const;

export type TopicId = (typeof topics)[number]['id'];

export type Work = {
  title: string;
  authors?: string;
  venue: string; // arXiv, Nature, CVPR, NeurIPS, book publisher...
  year: number;
  url?: string;
  status: 'read' | 'toread' | 'mine';
  type: 'paper' | 'book';
  topics: TopicId[];
  note?: string; // your one-line takeaway (personal opinion)
  slides?: string; // optional link to presentation slides
};

export const isSample = true;

export const library: Work[] = [
  { title: 'ORB-SLAM3: An Accurate Open-Source Library for Visual, Visual-Inertial and Multi-Map SLAM', authors: 'Campos et al.', venue: 'IEEE T-RO', year: 2021, url: 'https://arxiv.org/abs/2007.11898', status: 'read', type: 'paper', topics: ['slam', 'vo'] },
  { title: 'DROID-SLAM: Deep Visual SLAM for Monocular, Stereo, and RGB-D Cameras', authors: 'Teed & Deng', venue: 'NeurIPS', year: 2021, url: 'https://arxiv.org/abs/2108.10869', status: 'read', type: 'paper', topics: ['slam', 'vo'] },
  { title: '3D Gaussian Splatting for Real-Time Radiance Field Rendering', authors: 'Kerbl et al.', venue: 'SIGGRAPH', year: 2023, url: 'https://arxiv.org/abs/2308.04079', status: 'read', type: 'paper', topics: ['fields', 'depth'] },
  { title: 'NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis', authors: 'Mildenhall et al.', venue: 'ECCV', year: 2020, url: 'https://arxiv.org/abs/2003.08934', status: 'read', type: 'paper', topics: ['fields'] },
  { title: 'Gaussian Splatting SLAM', authors: 'Matsuki et al.', venue: 'CVPR', year: 2024, url: 'https://arxiv.org/abs/2312.06741', status: 'read', type: 'paper', topics: ['slam', 'fields'] },
  { title: 'SplaTAM: Splat, Track & Map 3D Gaussians for Dense RGB-D SLAM', authors: 'Keetha et al.', venue: 'CVPR', year: 2024, url: 'https://arxiv.org/abs/2312.02126', status: 'toread', type: 'paper', topics: ['slam', 'fields'] },
  { title: 'NICE-SLAM: Neural Implicit Scalable Encoding for SLAM', authors: 'Zhu et al.', venue: 'CVPR', year: 2022, url: 'https://arxiv.org/abs/2112.12130', status: 'read', type: 'paper', topics: ['slam', 'fields'] },
  { title: 'DUSt3R: Geometric 3D Vision Made Easy', authors: 'Wang et al.', venue: 'CVPR', year: 2024, url: 'https://arxiv.org/abs/2312.14132', status: 'read', type: 'paper', topics: ['depth', 'vo'] },
  { title: 'MASt3R-SLAM: Real-Time Dense SLAM with 3D Reconstruction Priors', authors: 'Murai et al.', venue: 'CVPR', year: 2025, url: 'https://arxiv.org/abs/2412.12392', status: 'toread', type: 'paper', topics: ['slam', 'depth'] },
  { title: 'VGGT: Visual Geometry Grounded Transformer', authors: 'Wang et al.', venue: 'CVPR', year: 2025, url: 'https://arxiv.org/abs/2503.11651', status: 'toread', type: 'paper', topics: ['depth', 'vo'] },
  { title: 'Depth Anything V2', authors: 'Yang et al.', venue: 'NeurIPS', year: 2024, url: 'https://arxiv.org/abs/2406.09414', status: 'read', type: 'paper', topics: ['depth'] },
  { title: 'RAFT: Recurrent All-Pairs Field Transforms for Optical Flow', authors: 'Teed & Deng', venue: 'ECCV', year: 2020, url: 'https://arxiv.org/abs/2003.12039', status: 'read', type: 'paper', topics: ['vo', 'video'] },
  { title: 'VINS-Mono: A Robust and Versatile Monocular Visual-Inertial State Estimator', authors: 'Qin, Li & Shen', venue: 'IEEE T-RO', year: 2018, url: 'https://arxiv.org/abs/1708.03852', status: 'read', type: 'paper', topics: ['vo', 'slam'] },
  { title: 'MobileNetV2: Inverted Residuals and Linear Bottlenecks', authors: 'Sandler et al.', venue: 'CVPR', year: 2018, url: 'https://arxiv.org/abs/1801.04381', status: 'read', type: 'paper', topics: ['edge'] },
  { title: 'EfficientViT: Multi-Scale Linear Attention for High-Resolution Dense Prediction', authors: 'Cai et al.', venue: 'ICCV', year: 2023, url: 'https://arxiv.org/abs/2205.14756', status: 'toread', type: 'paper', topics: ['edge', 'depth'] },
  { title: 'Learned Video Compression via Joint Spatial-Temporal Correlation Exploration', authors: 'Liu et al.', venue: 'AAAI', year: 2020, url: 'https://arxiv.org/abs/1912.06348', status: 'toread', type: 'paper', topics: ['video', 'edge'] },
  { title: 'Multiple View Geometry in Computer Vision', authors: 'Hartley & Zisserman', venue: 'Cambridge University Press', year: 2004, status: 'read', type: 'book', topics: ['depth', 'vo'] },
  { title: 'Probabilistic Robotics', authors: 'Thrun, Burgard & Fox', venue: 'MIT Press', year: 2005, status: 'read', type: 'book', topics: ['slam'] },
  { title: 'State Estimation for Robotics', authors: 'Barfoot', venue: 'Cambridge University Press', year: 2017, status: 'toread', type: 'book', topics: ['slam', 'vo'] },
  { title: 'Digital Video and HD: Algorithms and Interfaces', authors: 'Poynton', venue: 'Morgan Kaufmann', year: 2012, status: 'read', type: 'book', topics: ['video'] },
  // ---- My papers ----
  {
    title: 'Message Ferrying: Implementation and Simulation in OPNET',
    authors: 'D. Hendry, Y. Shehadeh, T. Yuen',
    venue: 'ENSC 427 Communication Networks, Simon Fraser University',
    year: 2010,
    url: 'https://www.sfu.ca/~ljilja/ENSC427/Spring10/Projects/team9/finalReport.pdf',
    slides: 'https://www.sfu.ca/~ljilja/ENSC427/Spring10/Projects/team9/Presentation_Slides.pdf',
    status: 'mine',
    type: 'paper',
    topics: ['net'],
    note: 'Store-carry-forward routing for sparse remote sensor networks: mobile "ferries" carry data between disconnected nodes. OPNET model with update success rate and delay results.',
  },
];
