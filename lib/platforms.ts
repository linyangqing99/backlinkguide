import { Platform, SortOption, DifficultyLevel } from './types'

export const platforms: Platform[] = [
  {
    name: 'Product Hunt',
    slug: 'product-hunt',
    logo: 'PH',
    url: 'https://www.producthunt.com',
    type: '产品发布平台',
    typeSlug: 'product-launch',
    description: '全球最大的产品发布平台，每日排名机制，社区投票',
    fullDescription: 'Product Hunt 是全球最知名的产品发布平台，每天都有数百个新产品在这里首发。平台采用社区投票机制，优质产品可以获得大量曝光。对于独立开发者来说，这是获取高质量 Dofollow 外链的最佳渠道之一。DA 高达 90，提交完全免费，审核即时通过。',
    da: 90, dr: 85, rating: 5, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '即时',
    featured: true, addedAt: '2026-01-15', order: 1,
    tags: ['产品发布', '社区投票', '高权重', '即时收录'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 producthunt.com，使用 Twitter 或邮箱注册账号。建议使用真实头像和完整的个人资料。', tip: '提前养号 1-2 周，先参与社区互动再发布产品' },
      { step: 2, title: '准备产品资料', description: '准备好产品名称、Tagline（一句话描述）、详细介绍、截图/视频、Logo 等素材。' },
      { step: 3, title: '提交产品', description: '点击右上角 "Submit" 按钮，填写产品信息。选择合适的分类标签，上传高质量截图。' },
      { step: 4, title: '选择发布时间', description: '选择太平洋时间凌晨 12:01 发布，这样有完整的 24 小时获取投票。', tip: '周二到周四发布效果最好，避开周末' },
      { step: 5, title: '推广和互动', description: '发布后积极回复评论，在社交媒体分享链接，邀请朋友支持投票。' },
    ],
    notes: [
      { type: 'tip', content: '提前在 Product Hunt 社区活跃 1-2 周，建立信誉后再发布产品，效果更好' },
      { type: 'warning', content: '不要使用机器人刷票，Product Hunt 有严格的反作弊机制，违规会被永久封禁' },
      { type: 'info', content: '每个产品只能发布一次，重大更新可以作为新版本重新发布' },
    ],
  },
  {
    name: 'Hacker News',
    slug: 'hacker-news',
    logo: 'HN',
    url: 'https://news.ycombinator.com',
    type: '技术社区',
    typeSlug: 'tech-community',
    description: 'Y Combinator 旗下科技创业社区，高质量讨论',
    fullDescription: 'Hacker News 是 Y Combinator 运营的科技新闻和讨论社区，是硅谷创业圈最有影响力的平台之一。在这里分享的内容如果获得足够的 upvote，可以带来巨大的流量和高质量外链。DA 86，完全免费，但需要内容质量过硬才能获得社区认可。',
    da: 86, dr: 82, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '即时',
    featured: true, addedAt: '2026-01-15', order: 2,
    tags: ['技术社区', 'YC', '高流量', '开发者'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 news.ycombinator.com，点击 "login" 创建新账号。' },
      { step: 2, title: '养号阶段', description: '先花 1-2 周时间参与讨论，发表有价值的评论，积累 karma 值。', tip: '至少积累 10+ karma 再发布内容，否则容易被忽略' },
      { step: 3, title: '提交链接', description: '点击 "submit" 按钮，填写标题和 URL。标题要简洁有力，避免标题党。' },
      { step: 4, title: '参与讨论', description: '发布后密切关注评论区，及时回复问题和反馈。真诚的互动能获得更多 upvote。' },
    ],
    notes: [
      { type: 'warning', content: '标题不要使用营销语言，HN 社区对此非常反感，会被快速 flag 下架' },
      { type: 'tip', content: '使用 "Show HN:" 前缀发布自己的项目，这是社区认可的自我推广方式' },
      { type: 'info', content: '最佳发布时间是美国东部时间上午 8-10 点（北京时间晚上 8-10 点）' },
    ],
  },
  {
    name: 'Toolify',
    slug: 'toolify',
    logo: 'TF',
    url: 'https://www.toolify.ai',
    type: 'AI 工具导航',
    typeSlug: 'ai-directory',
    description: '28,000+ AI 工具，459 分类，中文友好',
    fullDescription: 'Toolify 是目前最大的 AI 工具导航站之一，收录了超过 28,000 个 AI 工具，覆盖 459 个分类。平台支持中文，对中国开发者非常友好。提交 AI 相关产品可以获得 Dofollow 外链，DA 75，基础提交免费，付费可获得更好的展示位置。',
    da: 75, dr: 70, rating: 4, dofollow: true, pricing: 'freemium', difficulty: '简单', reviewTime: '1-2 天',
    featured: true, addedAt: '2026-01-20', order: 3,
    tags: ['AI 工具', '中文友好', '大流量', '目录站'],
    tutorial: [
      { step: 1, title: '访问提交页面', description: '打开 toolify.ai，找到 "Submit" 或 "提交工具" 入口。' },
      { step: 2, title: '填写工具信息', description: '填写工具名称、URL、描述、分类等基本信息。描述要突出 AI 特性和核心功能。' },
      { step: 3, title: '上传素材', description: '上传工具 Logo 和截图，高质量的视觉素材能提高审核通过率。', tip: '截图建议使用 1280x720 分辨率，展示核心功能界面' },
      { step: 4, title: '等待审核', description: '提交后等待 1-2 天审核，审核通过后会自动上线。' },
    ],
    notes: [
      { type: 'info', content: '仅接受 AI 相关工具，非 AI 产品会被拒绝' },
      { type: 'tip', content: '付费 Featured 位置可以获得首页展示，性价比较高' },
    ],
  },
  {
    name: 'SaaSHub',
    slug: 'saashub',
    logo: 'SH',
    url: 'https://www.saashub.com',
    type: '行业目录站',
    typeSlug: 'directory',
    description: 'SaaS 产品目录，产品对比功能，用户评价系统',
    fullDescription: 'SaaSHub 是一个专注于 SaaS 产品的目录和对比平台，帮助用户发现和比较各类软件工具。平台提供产品对比、用户评价、替代品推荐等功能。提交产品可以获得 Dofollow 外链，DA 72，审核周期 1-2 天，基础提交完全免费。',
    da: 72, dr: 68, rating: 4, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '1-2 天',
    featured: true, addedAt: '2026-01-18', order: 4,
    tags: ['SaaS', '产品对比', '用户评价', '目录站'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 saashub.com，使用邮箱注册账号。' },
      { step: 2, title: '提交产品', description: '点击 "Add Product" 按钮，填写产品名称、URL、描述、分类等信息。' },
      { step: 3, title: '完善产品页面', description: '添加产品截图、定价信息、功能列表等详细内容。信息越完整，排名越靠前。', tip: '添加与竞品的对比信息，可以获得更多曝光' },
      { step: 4, title: '等待审核', description: '提交后 1-2 天内会收到审核结果，通过后自动上线。' },
    ],
    notes: [
      { type: 'tip', content: '鼓励用户在 SaaSHub 上留下评价，评价数量会影响产品排名' },
      { type: 'info', content: '可以设置产品的替代品关系，这样在竞品页面也能获得曝光' },
    ],
  },
  {
    name: 'Indie Deals',
    slug: 'indie-deals',
    logo: 'ID',
    url: 'https://indiedeals.co',
    type: '创业展示平台',
    typeSlug: 'startup',
    description: '独立开发者社区，产品促销平台，社区氛围友好',
    fullDescription: 'Indie Deals 是一个面向独立开发者的产品展示和促销平台，社区氛围非常友好。开发者可以在这里展示自己的产品、分享优惠信息、获取用户反馈。DA 70，提交免费，审核周期 1-3 天，支持 Dofollow 外链。',
    da: 70, dr: 65, rating: 4, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '1-3 天',
    featured: false, addedAt: '2026-01-22', order: 5,
    tags: ['独立开发者', '促销', '社区', '友好'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 indiedeals.co，使用邮箱注册账号。' },
      { step: 2, title: '提交产品', description: '填写产品名称、URL、描述、定价信息。如果有优惠活动，一定要标注。' },
      { step: 3, title: '等待审核', description: '审核周期 1-3 天，通过后会在首页展示。', tip: '提供独家优惠码可以加快审核速度' },
    ],
    notes: [
      { type: 'tip', content: '提供社区专属优惠码，可以获得更好的展示位置和更多关注' },
      { type: 'info', content: '适合发布限时优惠和终身买断制产品' },
    ],
  },
  {
    name: 'Futurepedia',
    slug: 'futurepedia',
    logo: 'FP',
    url: 'https://www.futurepedia.io',
    type: 'AI 工具导航',
    typeSlug: 'ai-directory',
    description: 'AI 工具目录，每日推荐，社区活跃',
    fullDescription: 'Futurepedia 是一个活跃的 AI 工具目录平台，每天推荐优质 AI 工具，社区互动活跃。平台有完善的分类体系和搜索功能，帮助用户快速找到需要的 AI 工具。DA 78，支持 Dofollow 外链，基础提交免费但有付费加速选项。',
    da: 78, dr: 73, rating: 5, dofollow: true, pricing: 'freemium', difficulty: '中等', reviewTime: '2-3 天',
    featured: false, addedAt: '2026-01-25', order: 6,
    tags: ['AI 工具', '每日推荐', '社区活跃', '目录站'],
    tutorial: [
      { step: 1, title: '访问提交页面', description: '打开 futurepedia.io，找到 "Submit a Tool" 入口。' },
      { step: 2, title: '填写工具信息', description: '填写工具名称、URL、详细描述、定价模式、分类标签等。', tip: '描述中包含具体的使用场景和数据，审核通过率更高' },
      { step: 3, title: '上传截图和 Logo', description: '上传清晰的产品截图和 Logo，展示核心功能。' },
      { step: 4, title: '等待审核', description: '免费提交审核周期 2-3 天，付费可加速到 24 小时内。' },
    ],
    notes: [
      { type: 'info', content: '仅接受 AI 相关工具，需要有明确的 AI 功能' },
      { type: 'tip', content: '被选为 "Tool of the Day" 可以获得大量流量，保持产品页面信息完整' },
      { type: 'warning', content: '重复提交同一工具会被标记，请确保只提交一次' },
    ],
  },
  {
    name: 'Tap4 AI',
    slug: 'tap4-ai',
    logo: 'T4',
    url: 'https://tap4.ai',
    type: 'AI 工具导航',
    typeSlug: 'ai-directory',
    description: '10,000+ AI 工具，230+ 分类，支持付费提交获取 Dofollow 外链',
    fullDescription: 'Tap4 AI 是一个大规模 AI 工具目录平台，收录超过 10,000 个 AI 工具，覆盖 230+ 分类。平台提供搜索、分类浏览、月度 Top 100 报告等功能。提交需付费 $10，48 小时内收录，可获得 6 条 Dofollow 外链，永久收录。支持多语言包括中文。',
    da: 55, dr: 50, rating: 4, dofollow: true, pricing: 'paid', difficulty: '简单', reviewTime: '48 小时',
    featured: false, addedAt: '2026-02-05', order: 7,
    tags: ['AI 工具', '大规模目录', '付费提交', 'Dofollow'],
    tutorial: [
      { step: 1, title: '访问提交页面', description: '打开 tap4.ai，点击导航栏的 "Submit" 按钮进入提交页面。' },
      { step: 2, title: '填写工具信息', description: '填写 AI Tool Name（工具名称）和 Website URL（网站地址），可选填更多详细信息。' },
      { step: 3, title: '完成付费', description: '支付 $10 USD（4000 credits）一次性费用，支持在线支付。', tip: '付费后可获得 6 条高质量 Dofollow 外链，性价比不错' },
      { step: 4, title: '等待收录', description: '付费后 48 小时内完成审核和收录，上线后永久展示。' },
    ],
    notes: [
      { type: 'info', content: '仅接受 AI 相关工具，提交前确保产品有明确的 AI 功能' },
      { type: 'tip', content: '平台每月发布 Top 100 AI 工具报告，流量数据来源 SimilarWeb，被收录后有机会上榜' },
      { type: 'warning', content: '不支持 NSFW 类工具提交' },
    ],
  },
  {
    name: 'MOGE',
    slug: 'moge-ai',
    logo: 'MG',
    url: 'https://moge.ai',
    type: 'AI 工具导航',
    typeSlug: 'ai-directory',
    description: '实时收录全球最新 AI 工具，精选策略，中文原生平台',
    fullDescription: 'MOGE 是一个中文原生的 AI 工具实时收录与导航平台，Slogan 是"既是包罗万象，更是精心挑选"。平台分类体系完善，涵盖图像、写作、语音、视频、商业、编程等 13 个大类和数十个细分子类。支持中英文双语，由独立开发者使用 AI + Cursor 开发。可通过底部"提交产品"入口或联系站长提交工具。',
    da: 25, dr: 20, rating: 3, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '1-3 天',
    featured: false, addedAt: '2026-02-10', order: 8,
    tags: ['AI 工具', '中文原生', '实时收录', '精选'],
    tutorial: [
      { step: 1, title: '访问提交入口', description: '打开 moge.ai，滚动到页面底部找到"提交产品"链接。' },
      { step: 2, title: '填写产品信息', description: '按要求填写工具名称、URL、描述、分类等信息。突出 AI 特性。' },
      { step: 3, title: '等待审核', description: '站长会人工审核提交的工具，审核周期约 1-3 天。', tip: '也可以通过关于页面的微信二维码直接联系站长加速收录' },
    ],
    notes: [
      { type: 'tip', content: '中文友好平台，描述可以直接用中文撰写，对国内开发者非常方便' },
      { type: 'info', content: '平台采用精选策略，不是所有提交都会被收录，确保产品质量' },
    ],
  },
  {
    name: 'BetaList',
    slug: 'betalist',
    logo: 'BL',
    url: 'https://betalist.com',
    type: '创业展示平台',
    typeSlug: 'startup',
    description: '早期创业产品发现平台，专注 Beta 阶段产品展示',
    fullDescription: 'BetaList 是一个专注于早期创业产品的发现平台，帮助创业者在产品 Beta 阶段获取早期用户和反馈。平台有大量科技爱好者和早期采用者，是获取种子用户的好渠道。DA 68，基础提交免费，付费可加速审核。',
    da: 68, dr: 64, rating: 4, dofollow: true, pricing: 'freemium', difficulty: '简单', reviewTime: '3-5 天',
    featured: false, addedAt: '2026-01-28', order: 9,
    tags: ['创业', 'Beta 测试', '早期用户', '产品发现'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 betalist.com，使用邮箱注册账号。' },
      { step: 2, title: '提交产品', description: '点击 "Submit Startup" 按钮，填写产品名称、URL、Tagline、描述等信息。' },
      { step: 3, title: '上传素材', description: '上传产品 Logo 和截图，准备好一段简短的产品介绍视频效果更好。' },
      { step: 4, title: '等待审核', description: '免费提交审核周期 3-5 天，付费 $129 可在 24 小时内上线。', tip: '产品处于 Beta 阶段时提交效果最好，已正式上线的产品可能被拒' },
    ],
    notes: [
      { type: 'tip', content: '产品最好有一个等待列表（Waitlist）页面，BetaList 用户喜欢抢先体验' },
      { type: 'info', content: '适合 MVP 阶段的产品，不要求产品完美' },
    ],
  },
  {
    name: 'AlternativeTo',
    slug: 'alternativeto',
    logo: 'AT',
    url: 'https://alternativeto.net',
    type: '行业目录站',
    typeSlug: 'directory',
    description: '软件替代品推荐平台，用户驱动的软件发现社区',
    fullDescription: 'AlternativeTo 是全球最大的软件替代品推荐平台，帮助用户找到各类软件的替代方案。平台由用户驱动，任何人都可以提交软件并推荐替代品。DA 89，完全免费，是获取高权重外链的优质渠道。',
    da: 89, dr: 84, rating: 5, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '1-2 天',
    featured: false, addedAt: '2026-01-20', order: 10,
    tags: ['软件替代', '高权重', '用户驱动', '免费'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 alternativeto.net，使用邮箱或社交账号注册。' },
      { step: 2, title: '添加应用', description: '点击 "Add Application" 按钮，填写软件名称、URL、描述、分类。' },
      { step: 3, title: '设置替代关系', description: '标注你的产品是哪些知名软件的替代品，这能带来大量曝光。', tip: '选择热门软件作为替代目标，如 Notion、Slack 等，流量更大' },
      { step: 4, title: '完善信息', description: '添加截图、标签、支持平台等详细信息，等待审核通过。' },
    ],
    notes: [
      { type: 'tip', content: '鼓励用户去点赞你的产品作为某个软件的替代品，点赞越多排名越高' },
      { type: 'info', content: 'DA 89 是非常高的权重，这个外链价值很高' },
    ],
  },
  {
    name: 'Dev.to',
    slug: 'devto',
    logo: 'DV',
    url: 'https://dev.to',
    type: '内容平台',
    typeSlug: 'content',
    description: '开发者社区博客平台，支持技术文章发布和讨论',
    fullDescription: 'Dev.to 是一个面向开发者的社区博客平台，任何人都可以在上面发布技术文章。平台社区活跃，文章可以获得大量阅读和讨论。通过在文章中自然地引用你的产品链接，可以获得高质量的 Dofollow 外链。DA 高达 92，完全免费。',
    da: 92, dr: 88, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '即时',
    featured: false, addedAt: '2026-01-16', order: 11,
    tags: ['开发者社区', '博客', '高权重', '技术文章'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 dev.to，使用 GitHub、Twitter 或邮箱注册账号。' },
      { step: 2, title: '完善个人资料', description: '填写个人简介、头像、社交链接，建立专业形象。' },
      { step: 3, title: '撰写技术文章', description: '写一篇与你产品相关的技术文章，如开发经验、技术选型等。在文章中自然引用产品链接。', tip: '文章质量是关键，纯广告文章会被社区踩下去' },
      { step: 4, title: '发布和互动', description: '发布文章后积极回复评论，参与社区讨论，建立影响力。' },
    ],
    notes: [
      { type: 'tip', content: '写 "I built..." 或 "How I created..." 类型的文章最受欢迎' },
      { type: 'warning', content: '不要发纯广告文章，社区会快速识别并降低曝光' },
      { type: 'info', content: 'DA 92 是极高的权重，一篇好文章的外链价值非常大' },
    ],
  },
  {
    name: 'Medium',
    slug: 'medium',
    logo: 'MD',
    url: 'https://medium.com',
    type: '内容平台',
    typeSlug: 'content',
    description: '全球最大的博客平台之一，高权重内容发布渠道',
    fullDescription: 'Medium 是全球最知名的博客和内容发布平台之一，拥有海量读者群体。虽然 Medium 的外链默认是 Nofollow，但平台的高权重（DA 95）和巨大流量仍然使其成为重要的外链渠道。通过发布高质量内容可以获得大量引荐流量。',
    da: 95, dr: 92, rating: 4, dofollow: false, pricing: 'free', difficulty: '简单', reviewTime: '即时',
    featured: false, addedAt: '2026-01-16', order: 12,
    tags: ['博客平台', '超高权重', '大流量', '内容营销'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 medium.com，使用 Google 或邮箱注册账号。' },
      { step: 2, title: '撰写文章', description: '点击 "Write" 按钮开始写作。Medium 的编辑器非常优雅，支持富文本格式。' },
      { step: 3, title: '嵌入产品链接', description: '在文章中自然地引用你的产品，可以是案例分析、使用教程等形式。' },
      { step: 4, title: '发布到 Publication', description: '投稿到相关的 Publication（如 Towards Data Science、Better Programming），可以获得更多曝光。', tip: '加入热门 Publication 发布文章，阅读量可以翻 10 倍以上' },
    ],
    notes: [
      { type: 'warning', content: 'Medium 外链默认是 Nofollow，但高流量和品牌曝光仍然很有价值' },
      { type: 'tip', content: '文章标题使用数字和具体描述，如 "5 Tools That..." 点击率更高' },
    ],
  },
  {
    name: 'GitHub',
    slug: 'github',
    logo: 'GH',
    url: 'https://github.com',
    type: '技术社区',
    typeSlug: 'tech-community',
    description: '全球最大的代码托管平台，开源项目获取高权重外链',
    fullDescription: 'GitHub 是全球最大的代码托管和开源协作平台。通过开源你的项目或创建 Awesome List，可以获得 DA 96 的超高权重外链。README 中的链接、GitHub Pages 等都是获取外链的有效方式。完全免费，即时生效。',
    da: 96, dr: 95, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '即时',
    featured: false, addedAt: '2026-01-15', order: 13,
    tags: ['开源', '代码托管', '超高权重', '开发者'],
    tutorial: [
      { step: 1, title: '创建仓库', description: '在 GitHub 上创建一个与你产品相关的开源仓库，或者创建一个 Awesome List。' },
      { step: 2, title: '完善 README', description: '写一个详细的 README.md，包含产品介绍、使用方法、截图等，自然地包含产品链接。' },
      { step: 3, title: '推广仓库', description: '在社交媒体和技术社区分享你的仓库，获取 Star 和 Fork。', tip: '提交到相关的 Awesome List 可以获得额外的外链和曝光' },
    ],
    notes: [
      { type: 'tip', content: '创建一个有价值的开源工具或 Awesome List，自然吸引 Star 和外链' },
      { type: 'info', content: 'DA 96 是最高级别的权重，GitHub 外链价值极高' },
    ],
  },
  {
    name: 'Reddit',
    slug: 'reddit',
    logo: 'RD',
    url: 'https://www.reddit.com',
    type: '技术社区',
    typeSlug: 'tech-community',
    description: '全球最大的论坛社区，多个子版块适合产品推广',
    fullDescription: 'Reddit 是全球最大的论坛社区，拥有数万个子版块（Subreddit）。r/SideProject、r/startups、r/webdev 等子版块非常适合推广独立开发产品。DA 91，外链为 Nofollow 但流量巨大。需要注意社区规则，避免硬广。',
    da: 91, dr: 89, rating: 4, dofollow: false, pricing: 'free', difficulty: '困难', reviewTime: '即时',
    featured: false, addedAt: '2026-01-17', order: 14,
    tags: ['论坛', '社区', '高流量', '子版块'],
    tutorial: [
      { step: 1, title: '注册并养号', description: '注册 Reddit 账号，先在感兴趣的子版块参与讨论，积累 Karma。', tip: '至少养号 2 周，积累 100+ Karma 再发帖推广' },
      { step: 2, title: '选择合适的子版块', description: '找到与你产品相关的子版块，如 r/SideProject、r/startups、r/InternetIsBeautiful 等。' },
      { step: 3, title: '发布内容', description: '以分享经验或寻求反馈的方式发帖，不要直接打广告。标题要真诚。' },
      { step: 4, title: '积极互动', description: '回复每一条评论，真诚地接受反馈和建议。' },
    ],
    notes: [
      { type: 'warning', content: 'Reddit 对自我推广非常敏感，硬广会被删帖甚至封号' },
      { type: 'tip', content: '用 "I built..." 或 "After X months, here is my..." 的方式分享，社区接受度更高' },
      { type: 'info', content: '虽然是 Nofollow，但 Reddit 的引荐流量非常可观' },
    ],
  },
  {
    name: 'Crunchbase',
    slug: 'crunchbase',
    logo: 'CB',
    url: 'https://www.crunchbase.com',
    type: '创业展示平台',
    typeSlug: 'startup',
    description: '全球创业公司数据库，企业信息和融资数据平台',
    fullDescription: 'Crunchbase 是全球最权威的创业公司数据库，收录了数百万家公司的信息。创建公司页面可以获得 DA 91 的高权重外链。适合有正式公司实体的创业者，页面信息越完整，SEO 价值越高。',
    da: 91, dr: 87, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '3-5 天',
    featured: false, addedAt: '2026-01-19', order: 15,
    tags: ['创业数据库', '高权重', '企业信息', '融资'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 crunchbase.com，使用邮箱注册账号。' },
      { step: 2, title: '创建公司页面', description: '点击 "Add Organization"，填写公司名称、网站、描述、分类等信息。' },
      { step: 3, title: '完善公司资料', description: '添加 Logo、创始人信息、融资历史、员工数量等详细信息。', tip: '信息越完整，页面在搜索结果中的排名越高' },
      { step: 4, title: '等待审核', description: '提交后 3-5 天审核，通过后公司页面上线。' },
    ],
    notes: [
      { type: 'tip', content: '定期更新公司信息（如新产品、融资、里程碑），保持页面活跃' },
      { type: 'info', content: '即使是个人项目，也可以作为公司提交' },
    ],
  },
  {
    name: 'There Is An AI For That',
    slug: 'theresanaiforthat',
    logo: 'TA',
    url: 'https://theresanaiforthat.com',
    type: 'AI 工具导航',
    typeSlug: 'ai-directory',
    description: '知名 AI 工具聚合平台，按用途分类，流量大',
    fullDescription: 'There Is An AI For That (TAAFT) 是最知名的 AI 工具聚合平台之一，帮助用户按用途快速找到合适的 AI 工具。平台流量大，收录的工具会获得持续的曝光。DA 65，支持免费提交，审核周期 2-5 天。',
    da: 65, dr: 60, rating: 4, dofollow: true, pricing: 'freemium', difficulty: '简单', reviewTime: '2-5 天',
    featured: false, addedAt: '2026-01-30', order: 16,
    tags: ['AI 工具', '按用途分类', '高流量', '知名平台'],
    tutorial: [
      { step: 1, title: '访问提交页面', description: '打开 theresanaiforthat.com，找到 "Submit" 入口。' },
      { step: 2, title: '填写工具信息', description: '填写工具名称、URL、描述、用途分类等信息。' },
      { step: 3, title: '选择提交方式', description: '免费提交排队审核，付费可加速到 24 小时内。' },
      { step: 4, title: '等待收录', description: '审核通过后自动上线，会出现在对应分类页面。' },
    ],
    notes: [
      { type: 'tip', content: '描述中明确说明工具解决什么问题，TAAFT 按用途分类，描述越精准越好' },
      { type: 'info', content: '平台有 Newsletter 推送，被推荐的工具可以获得大量流量' },
    ],
  },
  {
    name: 'Indie Hackers',
    slug: 'indie-hackers',
    logo: 'IH',
    url: 'https://www.indiehackers.com',
    type: '创业展示平台',
    typeSlug: 'startup',
    description: '独立开发者社区，分享收入数据和创业经验',
    fullDescription: 'Indie Hackers 是最活跃的独立开发者社区之一，创业者在这里分享收入数据、创业经验和产品故事。创建产品页面可以获得外链，在社区发帖分享经验也能带来流量。DA 72，完全免费，社区氛围友好。',
    da: 72, dr: 68, rating: 4, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '即时',
    featured: false, addedAt: '2026-01-21', order: 17,
    tags: ['独立开发者', '收入分享', '创业社区', '产品展示'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 indiehackers.com，使用邮箱注册账号。' },
      { step: 2, title: '创建产品页面', description: '在个人资料中添加你的产品，填写名称、URL、描述、收入数据等。' },
      { step: 3, title: '发帖分享', description: '在社区发帖分享你的创业故事、收入报告或技术经验。', tip: '分享真实的收入数据和经验教训，社区非常欢迎这类内容' },
    ],
    notes: [
      { type: 'tip', content: '定期更新收入数据，透明度越高越受社区欢迎' },
      { type: 'info', content: '被 Stripe 收购后社区依然活跃，是独立开发者必备平台' },
    ],
  },
  {
    name: 'G2',
    slug: 'g2',
    logo: 'G2',
    url: 'https://www.g2.com',
    type: '行业目录站',
    typeSlug: 'directory',
    description: '全球最大的软件评测平台，企业级软件目录',
    fullDescription: 'G2 是全球最大的软件评测和对比平台，被企业广泛用于软件采购决策。创建产品页面可以获得 DA 92 的超高权重外链。平台以用户评价为核心，评价越多排名越高。适合 B2B SaaS 产品。',
    da: 92, dr: 90, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '3-7 天',
    featured: false, addedAt: '2026-01-19', order: 18,
    tags: ['软件评测', '超高权重', 'B2B', '企业级'],
    tutorial: [
      { step: 1, title: '注册卖家账号', description: '访问 g2.com，注册一个 Seller 账号（免费）。' },
      { step: 2, title: '创建产品页面', description: '填写产品名称、描述、分类、定价、截图等详细信息。' },
      { step: 3, title: '邀请用户评价', description: '邀请你的用户在 G2 上留下评价，评价数量直接影响排名。', tip: '至少获得 10 条评价才能在分类页面获得较好的展示位置' },
      { step: 4, title: '维护产品页面', description: '定期更新产品信息，回复用户评价，保持页面活跃。' },
    ],
    notes: [
      { type: 'tip', content: '在产品中集成 G2 评价邀请，自动化收集用户评价' },
      { type: 'info', content: 'G2 的季度报告（Grid Report）对 B2B 产品的品牌价值很大' },
    ],
  },
  {
    name: 'Hashnode',
    slug: 'hashnode',
    logo: 'HH',
    url: 'https://hashnode.com',
    type: '内容平台',
    typeSlug: 'content',
    description: '开发者博客平台，支持自定义域名，SEO 友好',
    fullDescription: 'Hashnode 是一个面向开发者的博客平台，最大的特点是支持自定义域名并且 SEO 非常友好。文章会被 Hashnode 社区推荐，获得额外曝光。DA 80，完全免费，文章中的链接为 Dofollow。',
    da: 80, dr: 76, rating: 4, dofollow: true, pricing: 'free', difficulty: '简单', reviewTime: '即时',
    featured: false, addedAt: '2026-01-23', order: 19,
    tags: ['开发者博客', '自定义域名', 'SEO 友好', '免费'],
    tutorial: [
      { step: 1, title: '注册账号', description: '访问 hashnode.com，使用 GitHub 或邮箱注册。' },
      { step: 2, title: '创建博客', description: '创建你的博客，可以选择使用 Hashnode 子域名或自定义域名。' },
      { step: 3, title: '撰写文章', description: '写技术文章或产品相关内容，在文章中自然引用产品链接。' },
      { step: 4, title: '参与社区', description: '关注其他开发者，参与讨论，文章会被推荐到 Hashnode 首页。', tip: '使用热门标签如 #webdev #javascript 可以获得更多曝光' },
    ],
    notes: [
      { type: 'tip', content: '支持从 Medium、Dev.to 导入文章，可以一文多发' },
      { type: 'info', content: '自定义域名功能让你的博客看起来更专业，同时享受 Hashnode 的 SEO 优化' },
    ],
  },
  {
    name: 'AppSumo',
    slug: 'appsumo',
    logo: 'AS',
    url: 'https://appsumo.com',
    type: '产品发布平台',
    typeSlug: 'product-launch',
    description: '软件终身买断交易平台，获取用户和高权重外链',
    fullDescription: 'AppSumo 是全球最大的软件终身买断交易平台，拥有超过 100 万的活跃买家。在 AppSumo 上架产品不仅能获得销售收入，还能获得 DA 70 的高权重外链。适合有成熟产品的开发者，平台会帮助推广。',
    da: 70, dr: 66, rating: 4, dofollow: true, pricing: 'freemium', difficulty: '困难', reviewTime: '2-4 周',
    featured: false, addedAt: '2026-01-26', order: 20,
    tags: ['终身买断', '软件交易', '大流量', '销售渠道'],
    tutorial: [
      { step: 1, title: '申请入驻', description: '访问 appsumo.com/partners，填写产品申请表。' },
      { step: 2, title: '准备产品资料', description: '准备详细的产品介绍、截图、视频、定价方案等。' },
      { step: 3, title: '商务谈判', description: 'AppSumo 团队会评估你的产品，通过后进行定价和上架时间的协商。', tip: '产品需要有一定的成熟度和用户基础，MVP 阶段不建议申请' },
      { step: 4, title: '上架推广', description: 'AppSumo 会通过邮件列表和社交媒体帮你推广产品。' },
    ],
    notes: [
      { type: 'warning', content: '终身买断模式需要谨慎定价，避免后续维护成本过高' },
      { type: 'tip', content: '上架期间积极回复用户问题和评价，好评率直接影响销量' },
    ],
  },
  {
    name: 'Capterra',
    slug: 'capterra',
    logo: 'CT',
    url: 'https://www.capterra.com',
    type: '行业目录站',
    typeSlug: 'directory',
    description: '企业软件评测和对比平台，Gartner 旗下',
    fullDescription: 'Capterra 是 Gartner 旗下的企业软件评测和对比平台，是企业采购软件时的重要参考。创建产品页面可以获得 DA 93 的超高权重外链。平台完全免费，但需要有真实的用户评价才能获得好的排名。',
    da: 93, dr: 90, rating: 5, dofollow: true, pricing: 'free', difficulty: '中等', reviewTime: '5-7 天',
    featured: false, addedAt: '2026-01-20', order: 21,
    tags: ['企业软件', 'Gartner', '超高权重', '评测平台'],
    tutorial: [
      { step: 1, title: '注册供应商账号', description: '访问 capterra.com，注册 Vendor 账号。' },
      { step: 2, title: '创建产品列表', description: '填写产品名称、描述、分类、功能列表、定价等信息。' },
      { step: 3, title: '上传素材', description: '上传产品截图、Logo、视频等素材。' },
      { step: 4, title: '收集用户评价', description: '邀请用户在 Capterra 上留下评价，评价是排名的核心因素。', tip: '提供小激励（如延长试用期）鼓励用户留评价' },
    ],
    notes: [
      { type: 'tip', content: 'Capterra 和 G2 可以同时提交，两个平台的用户群体有差异' },
      { type: 'info', content: 'DA 93 是极高的权重，即使只有几条评价也值得提交' },
    ],
  },
]

const DIFFICULTY_ORDER: Record<DifficultyLevel, number> = {
  '简单': 1,
  '中等': 2,
  '困难': 3,
}

export function getPlatformBySlug(slug: string): Platform | undefined {
  return platforms.find((p) => p.slug === slug)
}

export function getFeaturedPlatforms(): Platform[] {
  return platforms.filter((p) => p.featured)
}

export function getAllPlatformSlugs(): string[] {
  return platforms.map((p) => p.slug)
}

// 动态计算筛选器数量
export function getTypeFilterCounts(): Record<string, number> {
  const counts: Record<string, number> = {}
  platforms.forEach((p) => {
    counts[p.typeSlug] = (counts[p.typeSlug] || 0) + 1
  })
  return counts
}

export function getDAFilterCounts(): Record<string, number> {
  let high = 0, medium = 0, low = 0
  platforms.forEach((p) => {
    if (p.da >= 80) high++
    else if (p.da >= 60) medium++
    else low++
  })
  return { high, medium, low }
}

export function getPricingFilterCounts(): Record<string, number> {
  const counts: Record<string, number> = {}
  platforms.forEach((p) => {
    counts[p.pricing] = (counts[p.pricing] || 0) + 1
  })
  return counts
}

interface FilterParams {
  searchQuery?: string
  selectedTypes?: string[]
  selectedDA?: string[]
  selectedPricing?: string[]
  sortBy?: SortOption
}

export function filterAndSortPlatforms({
  searchQuery = '',
  selectedTypes = [],
  selectedDA = [],
  selectedPricing = [],
  sortBy = 'recommended',
}: FilterParams): Platform[] {
  let result = [...platforms]

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim()
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q)))
    )
  }

  if (selectedTypes.length > 0) {
    result = result.filter((p) => selectedTypes.includes(p.typeSlug))
  }

  if (selectedDA.length > 0) {
    result = result.filter((p) => {
      if (selectedDA.includes('high') && p.da >= 80) return true
      if (selectedDA.includes('medium') && p.da >= 60 && p.da < 80) return true
      if (selectedDA.includes('low') && p.da < 60) return true
      return false
    })
  }

  if (selectedPricing.length > 0) {
    result = result.filter((p) => selectedPricing.includes(p.pricing))
  }

  switch (sortBy) {
    case 'da-high':
      result.sort((a, b) => b.da - a.da)
      break
    case 'da-low':
      result.sort((a, b) => a.da - b.da)
      break
    case 'difficulty-easy':
      result.sort((a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty])
      break
    case 'newest':
      result.sort((a, b) => (b.addedAt ?? '').localeCompare(a.addedAt ?? ''))
      break
    case 'recommended':
    default:
      result.sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
      break
  }

  return result
}
