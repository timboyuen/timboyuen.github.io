// Business tab: experience, education, projects, skills.
// Newest first. Lines marked TODO need your real details.

export type Role = {
  title: string;
  company: string;
  url?: string;
  dates: string;
  location: string;
  summary?: string;
  points: string[];
  tags?: string[];
  /** Clips/photos shown under the role: ids from src/data/media.ts */
  media?: string[];
};

export const experience: Role[] = [
  {
    title: 'Hackathon Judge (HW/SW)',
    company: 'AIOServices Ltd.',
    dates: 'Oct 2026 – Present',
    location: 'Burnaby, BC · On-site',
    points: ['Hardware/software judge at StormHacks 2026, the largest hackathon in Canada, held at SFU Burnaby.'],
    tags: ['Judging', 'Decision-making'],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Quectel',
    url: 'https://www.quectel.com/',
    dates: 'Sep 2024 – Present',
    location: 'Vancouver, BC · On-site',
    summary: 'Smart modules on the Qualcomm stack: multimedia, camera, Edge AI, XR and robotics. Contract, full-time.',
    points: [
      'Driving XR engineering and robotics SLAM/control solutions, evaluating OpenCV 5, ROS 2, Monado XR and custom architectures.',
      'Leading camera tuning, ISP optimization and HDR development (Chromatix 6.x/7.x, Qualcomm SHDR v3.x).',
      'Lead the end-to-end Smart Module multimedia and Edge AI stack: Qualcomm CAMX/CHI-CDK, GPU, Hexagon DSP/HVX/HMX, SNPE/QNN/QAIRT, ARM NEON, FastCV, display, audio and LPI sensor integration.',
      'Pioneered North America’s first live demo of Llama 3.2 1B/3B inference on the Qualcomm QCS8550 NPU using Genie, reaching 26 tokens/sec of on-device generative AI.',
      'Architected and independently built QuectelSmartTest, an AI-enabled multimedia validation and demo platform, approved by executives for global distribution, multilingual localization and commercial licensing.',
      'Independently developed a dual-HVX demosaicking algorithm on QCS8250 for 8×8-pixel Bayer processing of OmniVision OX05B1S sensors, without vendor support.',
      'Brought up the IMX577 camera driver on the CHI-CDK/CAMX pipeline for QCS6490 and QCS8550.',
      'Integrated edge AI models: YOLO family (v3–v11, YOLO26), MobileNetV2-SSD, MobileDet-SSD, Swin-T, BlazeFace, FaceMesh, DirectMHP, Whisper, KWS20, Gemma 2/3 and Llama 3.2.',
      'Met all North American customer Edge AI requirements; deliver department-level and FAE training, and invited to train teams in other countries.',
    ],
    tags: ['Qualcomm QCS6490/8250/8550', 'Hexagon HVX/HMX', 'QNN/SNPE', 'CAMX/CHI-CDK', 'ISP/HDR', 'Edge AI', 'XR/SLAM'],
  },
  {
    title: 'Firmware Engineer',
    company: 'Quectel',
    url: 'https://www.quectel.com/',
    dates: 'Jan 2023 – Aug 2024',
    location: 'Vancouver, BC',
    points: [
      'Ported a Linux kernel upgrade from 3.18 to 4.19 for UART, TF card, vibrator and ADC modules.',
      'Built a Yocto-enabled image for a 5G module across AP and modem, delivering libQMI messages for vital statistics.',
      'Wrote Android apps to demonstrate IoT capability and verify module BSP and drivers, and to benchmark quantized MobileNetV2-SSD inference on DSP/GPU with the SNPE runtime.',
      'Implemented dying-gasp handling on the modem.',
    ],
    tags: ['Embedded Linux', 'Yocto', '5G modules', 'QMI', 'Android', 'SNPE'],
  },
  {
    title: 'Lead Software Engineer',
    company: 'Blueprint Reality Inc. × Tilt Five',
    url: 'https://mixcast.me/',
    dates: 'Jan 2022 – Dec 2022',
    location: 'San Francisco Bay Area · Remote',
    summary: 'MixCast Studio SDK + Tilt Five AR board integration (team of 2). Contract, full-time.',
    points: [
      'Extended the MixCast Unity C# library with a third-party DLL and OpenCV for real-time (2K, 30 fps+) pose estimation of a prototype AR game board using homography, perspective transforms, camera intrinsics/extrinsics and corrective loops.',
      'Wrote test harnesses measuring error and timing per method, catching third-party and in-house bugs and steering development direction.',
    ],
    tags: ['C#', 'Unity', 'OpenCV', 'Computer Vision'],
    media: ['tiltfive/battle-map-studio-finger-tracking', 'tiltfive/sporttotal-soccer', 'tiltfive/tilt-five-3d-terrain'],
  },
  {
    title: 'Computer Vision Engineer & Product Designer',
    company: 'TG Corps (personal company)',
    dates: 'Aug 2021 – 2022',
    location: 'Vancouver, BC',
    points: ['Independent computer vision and product design work.'],
  },
  {
    title: 'Software Engineer',
    company: 'Blueprint Reality Inc. (MixCast)',
    url: 'https://mixcast.me/',
    dates: 'Jun 2017 – Nov 2022',
    location: 'Greater Vancouver · On-site',
    summary: 'MixCast Studio SDK (Unity asset bundle) and MixCast Capture.',
    points: [
      'Built an SSE-enabled, GPU-pipelined, multi-threaded LGPL-compliant C/C++ shared library on FFmpeg, exposing audio/video streams (DirectShow devices, capture cards, stereo and Bluetooth mics) to Unity and Unreal with auto switch-over and delay compensation.',
      'Raised throughput from a 5 fps prototype to 70 fps, then 450 fps with GPU + SSE; handled four live feeds while recording four files.',
      'Improved external-window game capture from 20 fps to 76 fps and extended the Unity C# UI.',
      'Worked with the CTO on product technology strategy.',
    ],
    tags: ['C/C++', 'FFmpeg', 'SSE', 'GPU', 'Unity', 'Unreal'],
    media: ['mixcast/mixcast-highlights'],
  },
  {
    title: 'Junior Software Development Engineer',
    company: 'International Royalties Corporation (IRC)',
    dates: 'May 2014 – Feb 2016',
    location: 'Yaletown, Vancouver',
    points: [
      'Integrated a library converting audio/video sources to raw formats for analysis.',
      'Analysed Google’s VP9 codec for weaknesses and improvements affecting PSNR video quality.',
      'Built a Qt GUI with frame preview and region-of-interest highlighting.',
    ],
    tags: ['C++', 'VP9', 'Video codecs', 'Qt'],
  },
  {
    title: 'I&V Professional (Co-op)',
    company: 'Ericsson',
    url: 'https://www.ericsson.com/',
    dates: 'Sep 2010 – Dec 2011',
    location: 'Burnaby, BC',
    points: [
      'Four co-op terms writing Perl automation for regression testing of prototype line cards on Ericsson SmartEdge routers.',
    ],
    tags: ['Perl', 'Networking', 'Test automation'],
  },
  {
    title: 'Technical Sales Associate',
    company: 'Anitec Computers',
    dates: 'Sep 2007 – Dec 2008',
    location: 'Vancouver, BC',
    points: [],
  },
  {
    title: 'Computer Repair Tech',
    company: 'Computers for Schools',
    dates: 'Oct 2004 – Nov 2004',
    location: 'Vancouver, BC',
    points: [],
  },
  {
    title: 'Instructor Assistant',
    company: 'CDI College',
    dates: 'Oct 2003 – Nov 2003',
    location: 'Vancouver, BC',
    points: [],
  },
];

export const education = [
  {
    school: 'Simon Fraser University',
    degree: 'Bachelor of Applied Science, Electronics Engineering',
    dates: '2012',
    location: 'Burnaby, BC',
  },
];

export const projects = [
  {
    title: 'Live Bicycle Monitor with Data Logging',
    team: 'Solo',
    text: 'GPS bike computer: sensor libraries and a Kalman filter for sensor fusion in C, custom circuitry, bike mount, LCD touch UI and data logging.',
    tags: ['C', 'Embedded', 'Kalman filter'],
  },
  {
    title: 'Message Ferrying Algorithm in OPNET',
    link: 'https://www.sfu.ca/~ljilja/ENSC427/Spring10/Projects/team9/finalReport.pdf',
    team: 'Team of 3',
    text: 'Top project of the class, invited to an OPNET conference. Wrote storage and MAC models in C and the protocol FSMs.',
    tags: ['C', 'Networking', 'Simulation'],
  },
  {
    title: 'NTSC Video Display Circuitry',
    team: 'Team of 2',
    text: 'Hardware NTSC decoder for an oscilloscope display: sweep generator, sync separator, clamper, noise filter, Schmitt trigger and level shifting.',
    tags: ['Analog', 'Video', 'Hardware'],
  },
  {
    title: 'Video Codec',
    team: 'Solo',
    text: 'Encoder and decoder in MATLAB/C using MPEG-2 techniques.',
    tags: ['MATLAB', 'C', 'MPEG-2'],
  },
  {
    title: 'Wireless Ultrasonic Water-flow Monitor',
    team: 'Team of 5 · PM & hardware lead',
    text: 'Designed the piezoelectric transducer transmitter and receiver circuits.',
    tags: ['Hardware', 'Wireless', 'Project management'],
  },
];

export const skills = [
  { group: 'Languages', items: ['C', 'C++', 'C#', 'Python', 'Perl', 'MATLAB'] },
  { group: 'Platforms', items: ['Qualcomm QCS6490 / QCS8250 / QCS8550', 'Hexagon DSP (HVX/HMX)', 'ARM NEON', 'Embedded Linux & Yocto', 'Android', '5G / cellular IoT modules'] },
  { group: 'Edge AI', items: ['QNN / SNPE / QAIRT', 'Genie (on-device LLMs)', 'YOLO family', 'MobileNet/MobileDet-SSD', 'Whisper', 'Gemma / Llama'] },
  { group: 'Camera', items: ['CAMX / CHI-CDK', 'Chromatix 6.x/7.x', 'Qualcomm SHDR', 'Sensor bring-up (IMX577, OX05B1S)', 'Demosaicking'] },
  { group: 'Multimedia', items: ['FFmpeg', 'Video codecs (VP9, MPEG-2)', 'Audio/video sync', 'GPU / SSE optimization'] },
  { group: 'Vision & XR', items: ['OpenCV 5', 'FastCV', 'ROS 2', 'Monado XR', 'Pose estimation', 'Unity', 'Unreal'] },
];

export const languages = [
  'English (native)',
  'Cantonese (native)',
  'Mandarin (working)',
  'Japanese (elementary)',
];

// Overview "Features" and "Applications" (what clients / employers get).
export const features = [
  'Qualcomm smart-module stack end to end: CAMX/CHI-CDK camera, Hexagon DSP/HVX/HMX, QNN/SNPE, GPU, display, audio',
  'On-device generative AI: first live Llama 3.2 demo on a QCS8550 NPU in North America (26 tokens/sec)',
  'Camera and imaging: sensor bring-up, ISP tuning, HDR and custom demosaicking on HVX',
  'XR and robotics: SLAM and control with OpenCV 5, ROS 2 and Monado XR',
  'Real-time multi-camera views and video: OpenCV, H.264/H.265 transcoding accelerated on GPU/NPU or SIMD instructions',
]
export const applications = [
  'Smart-module and Edge AI integration on Qualcomm platforms',
  'Camera bring-up, ISP tuning and HDR',
  'Camera, video and audio pipeline performance',
  'Perception and SLAM prototypes on edge hardware',
  'Research reviews and technical due diligence',
];

// Pin configuration (Business page). Keep each label short (≤ 20 chars).
export const pins = {
  left: ['Qualcomm QCS SoCs', 'Hexagon HVX / HMX', 'QNN / SNPE / QAIRT', 'CAMX / CHI-CDK', 'ISP / HDR tuning', 'Yocto / Linux BSP'],
  right: ['C / C++', 'C#', 'Python', 'FFmpeg', 'OpenCV / FastCV', 'ROS 2 / XR'],
};
