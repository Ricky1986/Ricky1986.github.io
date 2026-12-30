import privateCloudShot from '../../assets/thin-glass.webp'
import cexShot from '../../assets/cex.webp'
import cexHyperliquidShot from '../../assets/cex-hyperliquid.webp'
import nftShot from '../../assets/nft.webp'
import fastfoodLeaderboardShot from '../../assets/fastfood-leaderboard.webp'
import neonBreakerShot from '../../assets/neon-breaker.webp'

export default {
  meta: {
    title: 'Ricky C. — Full-stack Engineer',
    description: 'Ricky C. (Zhang Liqi), a full-stack engineer working in Go and PHP on the backend and Vue, uni-app x and React on the frontend. 20 years of programming experience, based in Beijing and open to remote work.',
    ogTitle: 'Ricky C. — Full-stack Engineer',
    ogDescription: 'Go / PHP backend · Vue / React frontend',
  },
  common: {
    skip: 'Skip to main content',
    brandAria: 'Ricky C. — back to top',
    mainNav: 'Main navigation',
    linksLabel: 'Links',
    backToTop: 'Back to top ↑',
    switchLanguage: '切换到中文',
  },
  nav: [
    { href: '#work', label: 'Work' },
    { href: '#craft', label: 'Engineering' },
    { href: '#stack', label: 'Stack' },
    { href: '#contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'Beijing · Full-stack Engineer',
    cnName: 'Zhang Liqi',
    lede: 'I\'m Ricky C. (Zhang Liqi), a full-stack engineer. On the backend I work mainly in <strong>Go and PHP</strong>; on the frontend I cover <strong>Vue / uni-app x / React</strong> and multi-platform delivery.',
    ctaWork: 'View work',
    metrics: [
      { num: '20M', unit: 'rows', label: 'Largest table' },
      { num: '0.1', unit: 's', label: 'Query time' },
    ],
  },
  work: {
    title: 'Selected Work',
    desc: 'From trading terminals to private cloud, knowledge marketplaces and delivery tooling — it always comes down to the same thing: accurate data, stable systems, fast interfaces.',
    moreTitle: 'More / Other projects',
    projects: [
      {
        idx: '01',
        title: 'Kelei Cloud',
        badge: 'Full-stack (Go & Vue)',
        role: 'Private cloud drive · Web / desktop / mobile',
        desc: 'A private cloud product benchmarked against fnOS and Nextcloud: a TikTok-style desktop video player on the web, cloud notes and short videos on mobile, with the same capabilities extended to desktop and mobile.',
        links: [{ label: 'Link', url: 'https://demo.class4ever.com' }],
        image: privateCloudShot,
        imageAlt: 'Kelei Cloud desktop interface',
        stats: ['<b>3</b> platforms', 'Virtual lists', 'Electron <b>33</b>'],
        tags: ['Go', 'uni-app x', 'Vue 3', 'Electron', 'Docker'],
      },
      {
        idx: '02',
        half: true,
        title: 'Happy Fast Food',
        badge: 'Full-stack (Node.js & Cocos)',
        role: 'Cocos restaurant tycoon mini-game',
        links: [{ label: 'Link', url: 'http://yum.dev.class4ever.com/' }],
        images: [
          { src: fastfoodLeaderboardShot, alt: 'Happy Fast Food revenue leaderboard', href: 'http://yum.dev.class4ever.com/' },
        ],
        stats: ['Procedural art, <b>no assets</b>', '<b>4</b> equipment upgrades', 'Node.js + <b>SQLite</b>'],
        tags: ['Cocos2d-JS', 'JavaScript', 'WebAudio', 'Node.js', 'SQLite'],
      },
      {
        idx: '03',
        half: true,
        title: 'Neon Breaker',
        badge: 'Frontend (Cocos2d-JS)',
        role: 'Cocos brick-breaker mini-game',
        links: [{ label: 'Link', url: 'http://dzk.dev.class4ever.com/' }],
        images: [
          { src: neonBreakerShot, alt: 'Neon Breaker gameplay', href: 'http://dzk.dev.class4ever.com/' },
        ],
        stats: ['<b>8</b> level patterns', '<b>13</b> synthesized sounds', 'WebGL / Canvas <b>fallback</b>'],
        tags: ['Cocos2d-JS', 'JavaScript', 'WebAudio', 'Canvas / WebGL'],
      },
      {
        idx: '04',
        title: 'ClayCMS Exchange',
        badge: 'Full-stack (Go & Vue)',
        role: 'Centralized crypto exchange · Hyperliquid perpetuals terminal',
        desc: 'A centralized digital asset exchange with P2P trading, one-click buy, instant swap and security verification. The Hyperliquid edition is a perpetuals trading terminal built on the decentralized Hyperliquid protocol, covering accounts, wallets, positions and order flow.',
        links: [
          { label: 'Main site link', url: 'https://x.claycms.com/trade' },
          { label: 'Hyperliquid', url: 'https://h.claycms.com' },
        ],
        images: [
          { src: cexShot, alt: 'ClayCMS Exchange main site interface', href: 'https://x.claycms.com/trade' },
          { src: cexHyperliquidShot, alt: 'ClayCMS Hyperliquid perpetuals terminal interface', href: 'https://h.claycms.com' },
        ],
        stats: [
          'Main site / Hyperliquid <b>two apps</b>',
          'First load <b>452KB → 146KB gzip</b>',
        ],
        tags: ['Go', 'Nuxt 4', 'Vue 3', 'TypeScript', 'WebSocket', 'decimal.js'],
      },
      {
        idx: '05',
        title: 'ClayCMS NFT',
        badge: 'Full-stack (Go & React)',
        role: 'ERC721 digital collectibles marketplace',
        desc: 'An Ethereum-based NFT app covering upload, display, minting, listing and buying, with ownership of minting, order-taking and wallet interactions.',
        links: [{ label: 'Link', url: 'https://nft.claycms.com' }],
        image: nftShot,
        imageAlt: 'ClayCMS NFT marketplace interface',
        stats: ['React <b>18</b>', 'ethers <b>v5</b>', '<b>Jest</b> + Testing Library'],
        tags: ['Go', 'React', 'Ethers.js', 'IPFS / Pinata', 'Solidity'],
      },
    ],
    moreProjects: [
      {
        title: 'Bank Internal OA System',
        role: 'Internal office platform · Vue 2',
        desc: 'An internal office platform for bank staff covering admin, permissions and business form submission. Vue Router generates menus dynamically, with menu- and button-level permissions and login guards.',
        tags: ['PHP', 'Vue', 'Element UI', 'Vue Router'],
      },
      {
        title: 'Intranet Delivery Tunnel',
        role: 'Ops tooling · Bash / Linux',
        desc: 'A remote delivery solution for customer intranets. A three-tier tunnel exposes internal hosts to delivery engineers, with scripted start/stop and status checks, plus key-based auth and ProxyCommand hardening.',
        tags: ['Bash', 'Linux', 'SSH', 'autossh'],
      },
      {
        title: 'Lingtong Enterprise Info Portal',
        role: 'Paid knowledge marketplace · PHP / MySQL',
        desc: 'A Baidu Wenku-style paid knowledge marketplace. Owned site features and schema design; optimized queries over a 20M-row table from seconds to under 0.1s.',
        tags: ['PHP', 'MySQL', 'ElasticSearch', 'Vue'],
      },
    ],
  },
  craft: {
    title: 'Engineering',
    desc: 'Engineering practice around real business problems — backend, frontend and delivery.',
    cards: [
      {
        num: '01 — Backend',
        title: 'High-concurrency services & data',
        desc: 'Go services for matching, settlement and business logic, with attention to concurrency safety, data consistency and query performance.',
        items: [
          'goroutine / channel / context / sync, plus pprof profiling',
          'MySQL indexing, transactions and SQL tuning; Redis distributed locks and cache consistency',
          'Kafka / RocketMQ transactional messages, idempotency and eventual consistency',
        ],
      },
      {
        num: '02 — Frontend',
        title: 'Multi-platform & real-time UI',
        desc: 'Vue / React / uni-app x across web, desktop and mobile, handling real-time data and high-frequency rendering.',
        items: [
          'Nuxt Layers for reuse, vue-i18n + RTL localization',
          'WebSocket market feeds and P2P chat with reconnect and request invalidation',
          'Virtual lists, lazy loading and chart rendering optimization',
        ],
      },
      {
        num: '03 — Delivery',
        title: 'Delivery & engineering efficiency',
        desc: 'Getting services deployed reliably, problems diagnosable, and repeated work turned into scripts and conventions.',
        items: [
          'Docker / Kubernetes / CI/CD containerized delivery',
          'Prometheus + Grafana metrics, monitoring and alerting',
          'AI-assisted development: Claude Code / Codex / MCP',
        ],
      },
    ],
  },
  habits: {
    title: 'How I work',
    items: [
      { num: '01', text: '<strong>Measure before optimizing.</strong> Use pprof, slow-query logs and first-load metrics to find the bottleneck.' },
      { num: '02', text: '<strong>Keep state changes controlled.</strong> Handle async races, reconnects and data-source switches.' },
      { num: '03', text: '<strong>Make edge cases explicit.</strong> Precision, permissions, idempotency and partial failure.' },
      { num: '04', text: '<strong>Turn repetition into reuse.</strong> Shared components, scripts and conventions that improve how the team works.' },
    ],
  },
  stack: {
    title: 'Stack',
    desc: 'What I actually use day to day. Go and PHP on the backend, Vue / React / uni-app x on the frontend, with Docker, monitoring and AI tooling in the daily workflow.',
    groups: [
      { title: 'Languages', items: ['Go', 'PHP', 'JavaScript (ES6+)', 'TypeScript', 'Java / Python'] },
      { title: 'Backend & data', items: ['Gin', 'Laravel', 'Swoole', 'MySQL', 'Redis Cluster', 'Kafka', 'RocketMQ'] },
      { title: 'Frontend & multi-platform', items: ['Vue 2 / 3', 'Nuxt', 'React 18', 'uni-app x', 'Mini programs', 'Element Plus / Ant Design'] },
      { title: 'Tooling & ops', items: ['Docker', 'Kubernetes', 'Nacos', 'Prometheus / Grafana', 'CI/CD', 'Linux'] },
      { title: 'Real-time & visualization', items: ['WebSocket', 'lightweight-charts', 'Canvas 2D', 'ECharts', 'Virtual lists'] },
      { title: 'Collaboration & AI', items: ['Codex', 'Claude Code', 'TRAE', 'Qoder', 'MCP', 'Code Review'] },
    ],
  },
  contact: {
    title: 'Let\'s talk backend, frontend or remote work',
    desc: 'I\'m looking for remote opportunities. If you have a role in mind, or just want to talk through a technical problem, email me directly.',
    location: 'Beijing',
    send: 'Send email',
    copy: 'Copy email',
    copied: 'Copied',
    copyFailed: 'Copy failed',
  },
  links: {
    title: 'Elsewhere',
    desc: 'Sites and blogs from people I follow — frontend, design and Web3 practice worth reading.',
  },
  footer: {
    backToTop: 'Back to top ↑',
  },
  terminal: {
    aria: 'Personal profile terminal',
    // vue-i18n 把 @ 当链接语法，字面量需写成 {'@'}
    title: 'ricky{\'@\'}beijing — zsh',
    whoami: 'Ricky C. / Zhang Liqi',
    role: 'Full-stack Engineer · Beijing',
    focus: 'Go / PHP backend · Vue / React frontend',
    commits: [
      'feat: Hyperliquid perpetuals terminal',
      'perf: 20M-row query down to 0.1s',
      'feat: one-click buy adapter for payments',
    ],
  },
}
