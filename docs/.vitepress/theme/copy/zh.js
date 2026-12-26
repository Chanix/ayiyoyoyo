// 首页中文文案。后续英文版放在同目录 en.js，保持相同字段结构，便于本机模型翻译与校对。
export default {
  hero: {
    eyebrow: '本地小应用基座 · Local-first appchip runtime',
    title: '把网页和 AI 小工具，变成能干活的桌面小应用',
    titleLines: ['把网页和 AI 小工具，', '变成能干活的桌面小应用'],
    subtitle:
      'ayiyoyoyo 让网页和 AI 生成的小工具变成真正的桌面应用：能读本地文件、运行 Python、连接 SQLite；能安装、能升级，数据留在自己电脑。',
    primary: {
      label: '下载 ayiyoyoyo',
      href: 'https://github.com/Chanix/ayiyoyoyo-release/releases/latest',
    },
    secondary: {label: '从网址创建', href: '/zh/getting-started'},
    trust: ['MIT 开源', 'Windows / macOS / Linux', '绿色便携', '19 组本地 JSAPI'],
    preview: {
      title: '小应用管理器',
      search: '搜索小应用…',
      add: '＋ 添加',
      footer: '本地数据 · 绿色便携',
      status: 'v26.12.27 · 13 个官方小应用',
      categories: ['全部 13', '固定 2', 'AI 1', '阅读 3', '影音 2', '工具 5'],
      apps: [
        {name: '微信读书', icon: '/home-icons/weread.png'},
        {name: '知乎', icon: '/home-icons/zhihu.png'},
        {name: '小红书', icon: '/home-icons/xiaohongshu.png'},
        {name: 'YouTube', icon: '/home-icons/youtube.png'},
        {name: 'YouTube Music', icon: '/home-icons/youtube-music.png'},
        {name: 'DeepSeek', icon: '/home-icons/deepseek.png'},
        {name: 'Excalidraw', icon: '/home-icons/excalidraw.png'},
        {name: 'flomo', icon: '/home-icons/flomo.png'},
        {name: 'IT Tools', icon: '/home-icons/ittools.png'},
        {name: '在线文档', icon: '/home-icons/doc.png'},
        {name: 'DevKit', icon: '/home-icons/devkit.png'},
        {name: '更新器', icon: '/home-icons/updater.png'},
      ],
    },
  },
  why: {
    eyebrow: '不只是网页壳',
    title: '为什么不是又一个网页壳？',
    subtitle: '网页能做的它都能做；网页做不到的本地活，它也能干。',
    cards: [
      {
        tag: '本地能力',
        title: '不只网页壳',
        body: '前端直接调用 Python、读写本地文件、连接 SQLite，接入 PyPI 和系统能力。网页能做的它都能做，网页做不到的本地活也能干。',
      },
      {
        tag: '生命周期',
        title: '小应用，能装能升级',
        body: '每个小应用都有清单、版本号和更新源；安装、检查更新、回滚、数据保留都走管理器，不用重新打包整个基座。',
      },
      {
        tag: 'AI Ready',
        title: '为 AI 准备的小应用格式',
        body: '同一套 appchip 格式，既给人点，也给 AI 创建和管理。',
        status: 'AI 创建通道 · 开发中',
        statusNote: 'Phase 1.5：CLI、模板、Agent Skill、MCP',
      },
    ],
  },
  paths: {
    eyebrow: '开始使用',
    title: '两条创建路径',
    subtitle: '现在可以从网址创建；AI 创建通道正在开发中。',
    items: [
      {
        tone: 'green',
        status: '现在可用',
        title: '从网址开始',
        steps: ['粘贴网址', '自动识别名称、描述和图标', '创建并打开小应用'],
        action: {label: '看快速开始 →', href: '/zh/getting-started'},
      },
      {
        tone: 'amber',
        status: 'Phase 1.5 · 开发中',
        title: '让 AI 来做',
        prompt: '“做一个本地记账小工具，用 SQLite 保存，能导出 CSV。”',
        flow: ['AI 写小应用', '校验', '打包', '安装', '打开窗口'],
        note: 'CLI、Agent Skill 与 MCP 正在开发中，完成后会在这里接入。',
        action: {label: '了解 AI 创建通道 →', href: '/zh/ai-create'},
      },
    ],
  },
  usecases: {
    eyebrow: '使用场景',
    title: '能拿它做什么',
    subtitle: '从个人效率工具到内部系统入口，把网页和本地能力装进一个小应用。',
    items: [
      {
        title: '本地数据小工具',
        body: '记账、报销、清单、报表导出；SQLite、CSV 和数据文件都留在本机。',
      },
      {
        title: '文件与批处理',
        body: '批量重命名、整理、转换文件，直接调用 Python 处理。',
      },
      {
        title: '个人知识与笔记',
        body: '包装本地 Markdown 页面、笔记工具或常用网站，关掉重开数据还在。',
      },
      {
        title: '内部工具与数据看板',
        body: '把内网系统、本地脚本或数据页面包装成桌面入口，三平台绿色分发。',
      },
      {
        title: '旧设备与旧系统',
        body: 'macOS 12 Intel、deepin 23 实测可运行；旧电脑也能有一个本地小应用入口。',
      },
      {
        title: 'Flash 老内容',
        body: '基于 Ruffle 的小应用正在评估：播放本地 SWF，不捆绑 Adobe Flash，兼容性有限。',
        experimental: true,
      },
    ],
  },
  compare: {
    eyebrow: '选型建议',
    title: '什么时候适合 / 什么时候不适合',
    subtitle: '只想要最小网页壳也不丢人——合适的工具做合适的事。',
    rows: [
      {need: '只需要最小网页壳，追求最小体积', fit: 'Pake / PakePlus'},
      {need: '需要多账号、多空间的 Web 工作台', fit: 'WebCatalog 等'},
      {need: '需要本地文件、Python、SQLite 能力', fit: 'ayiyoyoyo', ours: true},
      {need: '需要小应用安装、更新、回滚', fit: 'ayiyoyoyo', ours: true},
      {need: '想把网页或 AI 工具变成可管理的桌面应用', fit: 'ayiyoyoyo', ours: true},
    ],
    note: '不同工具适合不同需求；下面是快速判断。',
    link: {label: '看完整对比：Pake vs ayiyoyoyo →', href: '/zh/compare'},
  },
  download: {
    eyebrow: '下载与开始',
    title: '下载 ayiyoyoyo',
    subtitle: '绿色压缩包，解压即用；安装包与代码签名将在后续版本提供。',
    platforms: [
      {
        name: 'Windows 10/11 x64',
        format: '便携 zip',
        note: '解压即用；安装包后续提供',
      },
      {
        name: 'macOS 12+ Intel',
        format: 'tar.gz',
        note: '已实测 macOS 12.7；.app / DMG 后续提供',
      },
      {
        name: 'Linux x86_64',
        format: 'tar.gz',
        note: '已实测 deepin 23',
      },
    ],
    primary: {
      label: '下载最新版',
      href: 'https://github.com/Chanix/ayiyoyoyo-release/releases/latest',
    },
    secondary: {label: '查看安装说明', href: '/zh/getting-started'},
    note: '当前为绿色压缩包版本，安装包与代码签名将在后续版本提供。下载页附 SHA256。',
    detail: {label: '查看下载页（平台与校验）→', href: '/zh/download'},
  },
  faq: {
    eyebrow: 'FAQ',
    title: '常见问题',
    items: [
      {
        q: 'ayiyoyoyo 和 Pake / Nativefier 有什么区别？',
        a: 'Pake、Nativefier 主要是把网页编译成桌面壳；ayiyoyoyo 除了包装网页，还能让小应用调用本地文件、Python 和 SQLite，并管理系统安装、更新和回滚。只需要最小网页壳时，Pake / PakePlus 更合适；需要本地能力和长期管理时选 ayiyoyoyo。',
      },
      {
        q: '必须会写代码吗？',
        a: '不一定。DevKit 可以从网址创建小应用，管理器可以安装、更新、编辑属性；要使用本地 Python、文件等高级能力，或让 AI 代写时可以再写代码。',
      },
      {
        q: '小应用的数据保存在哪里？',
        a: '保存在应用目录下的数据目录里，关闭重开仍在；升级小应用时保留数据，迁移或备份只需复制目录。',
      },
      {
        q: '支持哪些系统？',
        a: '目前支持 Windows 10/11 x64、macOS Intel、Linux x86_64；已在 macOS 12.7 Intel 和 deepin 23 实测。ARM64 暂未正式支持。',
      },
      {
        q: 'AI 创建什么时候可以用？',
        a: '正在 Phase 1.5 开发中，计划提供命令行、模板、Agent Skill 和 MCP；完成后会在首页开放入口并附真实演示。',
      },
    ],
  },
  closing: {
    title: '把下一个网页或小工具，变成你桌面上的小应用。',
    primary: {
      label: '下载 ayiyoyoyo',
      href: 'https://github.com/Chanix/ayiyoyoyo-release/releases/latest',
    },
    secondary: {label: '阅读文档', href: '/zh/getting-started'},
    links: [
      {label: 'GitHub', href: 'https://github.com/Chanix/ayiyoyoyo'},
      {label: '下载仓库', href: 'https://github.com/Chanix/ayiyoyoyo-release'},
      {label: '给 AI 的说明书：llms.txt', href: '/llms.txt'},
    ],
  },
}
