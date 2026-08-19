/**
 * Projects Showcase Dataset
 */
const PORTFOLIO_PROJECTS = [
  {
    id: 'p-1',
    title: 'AuraCloud - AI Observability Platform',
    category: 'ai',
    categoryLabel: 'AI & Full-Stack',
    summary: 'Autonomous cloud telemetry pipeline and AI anomaly detector that monitors microservices in real-time.',
    fullDescription: 'AuraCloud leverages large language models and time-series clustering to digest distributed OpenTelemetry streams, detecting infrastructure anomalies 40% faster than traditional statistical thresholds. Includes real-time metrics dashboards, customizable alerts, and interactive topological service maps.',
    tags: ['Next.js', 'Python', 'FastAPI', 'TimescaleDB', 'Docker', 'OpenTelemetry'],
    metrics: { latency: '<12ms', users: '45k+ Devs', accuracy: '99.4%' },
    bannerGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)',
    icon: '⚡',
    githubUrl: 'https://github.com/example/auracloud',
    liveUrl: 'https://auracloud.example.com',
    featured: true
  },
  {
    id: 'p-2',
    title: 'NexusPay - Web3 Multi-Chain Gateway',
    category: 'fullstack',
    categoryLabel: 'FinTech / Full-Stack',
    summary: 'Non-custodial cross-chain payment orchestrator facilitating fiat-to-token swaps with zero slippage.',
    fullDescription: 'Architected an automated market maker bridging Ethereum, Polygon, and Arbitrum. Provides developers with single-line embeddable checkout widgets, biometric wallet authentication via WebAuthn, and gas fee optimization engines.',
    tags: ['TypeScript', 'Node.js', 'Solidity', 'Ethers.js', 'PostgreSQL', 'Redis'],
    metrics: { volume: '$12M+ TVL', txSpeed: '1.2s', audits: 'CertiK 100/100' },
    bannerGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)',
    icon: '💳',
    githubUrl: 'https://github.com/example/nexuspay',
    liveUrl: 'https://nexuspay.example.com',
    featured: true
  },
  {
    id: 'p-3',
    title: 'SynapseDB - Distributed Vector Engine',
    category: 'cloud',
    categoryLabel: 'Cloud & Database',
    summary: 'High-throughput in-memory vector database built for low-latency similarity search in LLM embeddings.',
    fullDescription: 'An ultra-fast vector index engine utilizing HNSW graph algorithms with quantized memory storage. Capable of performing 1M cosine similarity calculations per millisecond with minimal memory footprint and automatic Raft-consensus replication.',
    tags: ['Go / Golang', 'Rust', 'gRPC', 'Raft Consensus', 'Kubernetes'],
    metrics: { qps: '150k QPS', indexSize: '100M+ Vectors', footprint: '-60% RAM' },
    bannerGradient: 'linear-gradient(135deg, #4c0519 0%, #881337 50%, #e11d48 100%)',
    icon: '🧠',
    githubUrl: 'https://github.com/example/synapsedb',
    liveUrl: 'https://synapsedb.example.com',
    featured: true
  },
  {
    id: 'p-4',
    title: 'HyperStudio - Browser-Based 3D Engine',
    category: 'opensource',
    categoryLabel: 'Web Graphics / Tools',
    summary: 'Collaborative real-time 3D scene builder and shader compiler running entirely in WebGPU.',
    fullDescription: 'A lightweight canvas workspace designed for game designers and 3D web artists. Features visual node-based GLSL shader graphs, PBR materials, multiplayer collaboration via WebRTC CRDTs, and export to GLTF/USDZ.',
    tags: ['JavaScript', 'WebGPU', 'Three.js', 'WebAssembly', 'WebRTC'],
    metrics: { stars: '3.8k GitHub', fps: '120 FPS', bundle: '48kb gzip' },
    bannerGradient: 'linear-gradient(135deg, #3b0764 0%, #581c87 50%, #9333ea 100%)',
    icon: '🎨',
    githubUrl: 'https://github.com/example/hyperstudio',
    liveUrl: 'https://hyperstudio.example.com',
    featured: false
  },
  {
    id: 'p-5',
    title: 'PulsePulse - Health IoT & Biometrics',
    category: 'mobile',
    categoryLabel: 'Mobile & Hardware',
    summary: 'Real-time telemetry companion app synchronizing BLE cardiac sensors with predictive health insights.',
    fullDescription: 'Cross-platform mobile application communicating with low-energy wearable sensors. Processes photoplethysmography (PPG) waveforms directly on-device with TensorFlow Lite to evaluate HRV stress indicators and aerobic zones.',
    tags: ['React Native / Flutter', 'TensorFlow Lite', 'Bluetooth LE', 'GraphQL'],
    metrics: { downloads: '80k+', crashRate: '0.01%', battery: '<1% / hr' },
    bannerGradient: 'linear-gradient(135deg, #1e293b 0%, #0f766e 50%, #14b8a6 100%)',
    icon: '💓',
    githubUrl: 'https://github.com/example/pulsepulse',
    liveUrl: 'https://pulsepulse.example.com',
    featured: false
  },
  {
    id: 'p-6',
    title: 'QuantumFlow - Workflow Automation Agent',
    category: 'ai',
    categoryLabel: 'Autonomous AI Agents',
    summary: 'Multi-agent orchestration runtime executing complex multi-step developer tasks and CI/CD pipelines.',
    fullDescription: 'Hierarchical autonomous agents capable of analyzing GitHub pull requests, identifying test regressions, generating synthetic fuzz tests, and automatically authoring RFC summaries for technical teams.',
    tags: ['Python', 'LangChain', 'TypeScript', 'Docker', 'Temporal.io'],
    metrics: { automatedPRs: '25k+', timeSaved: '70%', testsGenerated: '150k' },
    bannerGradient: 'linear-gradient(135deg, #172554 0%, #1e40af 50%, #3b82f6 100%)',
    icon: '🤖',
    githubUrl: 'https://github.com/example/quantumflow',
    liveUrl: 'https://quantumflow.example.com',
    featured: false
  }
];

window.PORTFOLIO_PROJECTS = PORTFOLIO_PROJECTS;
