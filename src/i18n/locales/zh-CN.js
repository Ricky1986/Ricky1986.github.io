import privateCloudShot from '../../assets/thin-glass.webp'
import cexShot from '../../assets/cex.webp'
import cexHyperliquidShot from '../../assets/cex-hyperliquid.webp'
import nftShot from '../../assets/nft.webp'
import fastfoodLeaderboardShot from '../../assets/fastfood-leaderboard.webp'
import neonBreakerShot from '../../assets/neon-breaker.webp'

export default {
  meta: {
    title: 'Ricky C. — 全栈程序员',
    description: 'Ricky C.（张里琦），全栈程序员。后端 Go / PHP，前端 Vue、uni-app x、React，20 年编程经验，现居北京，寻找远程工作。',
    ogTitle: 'Ricky C. — 全栈程序员',
    ogDescription: 'Go / PHP 后端 · Vue / React 前端',
  },
  common: {
    skip: '跳到主要内容',
    brandAria: 'Ricky C.（张里琦）— 回到顶部',
    mainNav: '主导航',
    linksLabel: '友链',
    backToTop: '回到顶部 ↑',
    switchLanguage: 'Switch to English',
  },
  nav: [
    { href: '#work', label: '作品' },
    { href: '#craft', label: '工程能力' },
    { href: '#stack', label: '技术栈' },
    { href: '#contact', label: '联系' },
  ],
  hero: {
    eyebrow: '北京 · 全栈程序员',
    cnName: '张里琦',
    lede: '我是 Ricky C.（张里琦），一名全栈程序员。后端以 <strong>Go 和 PHP</strong> 为主；前端覆盖 <strong>Vue / uni-app x / React</strong> 与多端交付。',
    ctaWork: '查看作品',
    metrics: [
      { num: '2000', unit: '万', label: '单表数据' },
      { num: '0.1', unit: 's', label: '查询耗时' },
    ],
  },
  work: {
    title: '作品',
    desc: '从交易终端到私有云，再到知识付费与交付工具，关注的都是同一件事：数据要准、系统要稳、界面要快。',
    moreTitle: 'More / 其他项目',
    projects: [
      {
        idx: '01',
        title: '可类云',
        badge: '全栈作品 (Go & Vue)',
        role: '私有云网盘 · Web / 桌面 / 移动',
        desc: '对标飞牛 NAS、Nextcloud 的私有云产品，网页端包含仿抖音 PC 版的视频播放界面，APP 端包含云笔记与短视频功能，同一套能力延伸到桌面端与移动端。',
        links: [{ label: '链接', url: 'https://demo.class4ever.com' }],
        image: privateCloudShot,
        imageAlt: '可类云桌面端界面截图',
        stats: ['多端 <b>3</b> 套', '虚拟列表', 'Electron <b>33</b>'],
        tags: ['Go', 'uni-app x', 'Vue 3', 'Electron', 'Docker'],
      },
      {
        idx: '02',
        half: true,
        title: '快乐快餐店',
        badge: '全栈作品 (Node.js & Cocos)',
        role: 'Cocos 模拟经营小游戏',
        links: [{ label: '链接', url: 'http://yum.dev.class4ever.com/' }],
        images: [
          { src: fastfoodLeaderboardShot, alt: '快乐快餐店营业额排行榜截图', href: 'http://yum.dev.class4ever.com/' },
        ],
        stats: ['程序化绘制 <b>零资源</b>', '<b>4</b> 类设备升级', 'Node.js + <b>SQLite</b>'],
        tags: ['Cocos2d-JS', '原生 JavaScript', 'WebAudio', 'Node.js', 'SQLite'],
      },
      {
        idx: '03',
        half: true,
        title: '霓虹弹球',
        badge: '前端作品 (Cocos2d-JS)',
        role: 'Cocos 打砖块小游戏',
        links: [{ label: '链接', url: 'http://dzk.dev.class4ever.com/' }],
        images: [
          { src: neonBreakerShot, alt: '霓虹弹球游戏界面截图', href: 'http://dzk.dev.class4ever.com/' },
        ],
        stats: ['<b>8</b> 种关卡图案', '<b>13</b> 种合成音效', 'WebGL / Canvas <b>降级</b>'],
        tags: ['Cocos2d-JS', '原生 JavaScript', 'WebAudio', 'Canvas / WebGL'],
      },
      {
        idx: '04',
        title: 'ClayCMS 交易所',
        badge: '全栈作品 (Go & Vue)',
        role: '中心化数字资产交易所 · Hyperliquid 合约终端',
        desc: '中心化数字资产交易所，包含 P2P 交易、一键买币、闪兑与安全验证；Hyperliquid 版是基于去中心化永续合约协议构建的合约交易终端，接入行情与交易接口，覆盖账户、钱包、仓位与下单流程。',
        links: [
          { label: '主站链接', url: 'https://x.claycms.com/trade' },
          { label: 'Hyperliquid 版', url: 'https://h.claycms.com' },
        ],
        images: [
          { src: cexShot, alt: 'ClayCMS 交易所主站界面截图', href: 'https://x.claycms.com/trade' },
          { src: cexHyperliquidShot, alt: 'ClayCMS Hyperliquid 合约终端界面截图', href: 'https://h.claycms.com' },
        ],
        stats: [
          '主站 / Hyperliquid <b>双端</b>',
          '首屏 <b>452KB → 146KB gzip</b>',
        ],
        tags: ['Go', 'Nuxt 4', 'Vue 3', 'TypeScript', 'WebSocket', 'decimal.js'],
      },
      {
        idx: '05',
        title: 'ClayCMS NFT',
        badge: '全栈作品 (Go & React)',
        role: 'ERC721 数字藏品交易市场',
        desc: '基于 Ethereum 的 NFT 交易应用，覆盖上传、展示、铸造、上架与购买，负责铸造、吃单等核心功能与钱包交互。',
        links: [{ label: '链接', url: 'https://nft.claycms.com' }],
        image: nftShot,
        imageAlt: 'ClayCMS NFT 交易市场界面截图',
        stats: ['React <b>18</b>', 'ethers <b>v5</b>', '<b>Jest</b> + Testing Library'],
        tags: ['Go', 'React', 'Ethers.js', 'IPFS / Pinata', 'Solidity'],
      },
    ],
    moreProjects: [
      {
        title: '银行内部 OA 系统',
        role: '内部办公平台 · Vue 2',
        desc: '面向银行员工的内部办公平台，包含后台管理、权限控制与各类业务填报。基于 Vue Router 动态生成菜单，实现菜单级、按钮级权限与登录拦截。',
        tags: ['PHP', 'Vue', 'Element UI', 'Vue Router'],
      },
      {
        title: '内网交付隧道系统',
        role: '运维工具 · Bash / Linux',
        desc: '面向客户内网环境的远程交付方案，用三级链路把内网主机暴露给交付人员，脚本化启停与状态查询，并完成私钥认证、ProxyCommand 转发等安全加固。',
        tags: ['Bash', 'Linux', 'SSH', 'autossh'],
      },
      {
        title: '灵通企业信息网',
        role: '知识付费商城 · PHP / MySQL',
        desc: '类似百度文库的知识付费商城。负责站点功能与表结构设计，单表 2000 万+ 数据查询由数秒优化至 0.1 秒内。',
        tags: ['PHP', 'MySQL', 'ElasticSearch', 'Vue'],
      },
    ],
  },
  craft: {
    title: '工程能力',
    desc: '围绕真实业务问题，展示我在后端、前端与交付上的工程实践。',
    cards: [
      {
        num: '01 — Backend',
        title: '高并发服务与数据',
        desc: '用 Go 处理撮合、结算与业务服务，关注并发安全、数据一致性与查询性能。',
        items: [
          'goroutine / channel / context / sync 与 pprof 性能分析',
          'MySQL 索引、事务与 SQL 优化，Redis 分布式锁与缓存一致性',
          'Kafka / RocketMQ 事务消息、幂等与最终一致性',
        ],
      },
      {
        num: '02 — Frontend',
        title: '多端与实时交互',
        desc: '用 Vue / React / uni-app x 覆盖 Web、桌面与移动端，处理实时数据和高频渲染。',
        items: [
          'Nuxt Layer 代码复用，vue-i18n + RTL 多语言',
          'WebSocket 行情与 P2P 聊天，断线重连与请求作废',
          '虚拟列表、懒加载与图表渲染优化',
        ],
      },
      {
        num: '03 — Delivery',
        title: '交付与工程效率',
        desc: '让服务稳定上线、问题可定位，并把重复工作沉淀成脚本和规范。',
        items: [
          'Docker / Kubernetes / CI/CD 容器化部署',
          'Prometheus + Grafana 指标监控与告警',
          'AI 辅助研发：Claude Code / Codex / MCP',
        ],
      },
    ],
  },
  habits: {
    title: '我的工程习惯',
    items: [
      { num: '01', text: '<strong>先测量，再优化。</strong>用 pprof、慢查询日志和首屏指标定位瓶颈。' },
      { num: '02', text: '<strong>状态变化要可控。</strong>处理异步竞态、连接恢复和数据源切换。' },
      { num: '03', text: '<strong>边界条件要明确。</strong>关注精度、权限、幂等和部分失败。' },
      { num: '04', text: '<strong>重复能力沉淀复用。</strong>通过公共组件、脚本和规范改善协作流程。' },
    ],
  },
  stack: {
    title: '技术栈',
    desc: '日常真正在用的东西。后端以 Go 和 PHP 为主，前端覆盖 Vue / React / uni-app x，也把 Docker、监控和 AI 工具放进日常工作流。',
    groups: [
      { title: '语言', items: ['Go', 'PHP', 'JavaScript (ES6+)', 'TypeScript', 'Java / Python'] },
      { title: '后端 & 数据', items: ['Gin', 'Laravel', 'Swoole', 'MySQL', 'Redis Cluster', 'Kafka', 'RocketMQ'] },
      { title: '前端 & 多端', items: ['Vue 2 / 3', 'Nuxt', 'React 18', 'uni-app x', '小程序', 'Element Plus / Ant Design'] },
      { title: '工程化 & 运维', items: ['Docker', 'Kubernetes', 'Nacos', 'Prometheus / Grafana', 'CI/CD', 'Linux'] },
      { title: '实时 & 可视化', items: ['WebSocket', 'lightweight-charts', 'Canvas 2D', 'ECharts', '虚拟列表'] },
      { title: '协作 & AI', items: ['Codex', 'Claude Code', 'TRAE', 'Qoder', 'MCP', 'Code Review'] },
    ],
  },
  contact: {
    title: '聊聊后端、前端，或者远程合作',
    desc: '目前寻找远程工作机会。有合适的岗位，或者只是想交流某个技术问题，都欢迎直接来信。',
    location: '北京',
    send: '发送邮件',
    copy: '复制邮箱',
    copied: '已复制',
    copyFailed: '复制失败',
  },
  links: {
    title: '友情链接',
    desc: '一些同行的站点与博客，关于前端、设计与 Web3 的实践，都值得一看。',
  },
  footer: {
    backToTop: '回到顶部 ↑',
  },
  terminal: {
    aria: '个人简介终端',
    // vue-i18n 把 @ 当链接语法，字面量需写成 {'@'}
    title: 'ricky{\'@\'}beijing — zsh',
    whoami: 'Ricky C. / 张里琦',
    role: '全栈程序员 · 北京',
    focus: 'Go / PHP 后端 · Vue / React 前端',
    commits: [
      'feat: Hyperliquid 合约终端接入',
      'perf: 2000 万单表查询降至 0.1s',
      'feat: 一键买币 Adapter 统一支付步骤',
    ],
  },
}
