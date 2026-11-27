/**
 * MarkLab AI 客服与选品分流中心 — 统一配置文件
 * 后期维护（接 Tawk.to、升级 Plan B 大模型 AI、微调价格或 FAQ）只需改这一份文件。
 */
window.MARKLAB_CONFIG = {
  store: {
    brand: "MarkLab AI",
    badge: "MILO SHOP 授权代理",
    homeUrl: "https://marklab.malong.site/",
    orderLookupUrl: "https://marklab.malong.site/guest/orders",
    supportEmail: "1929512706@qq.com",
    replyHint: "工作时间快速响应，请附订单号与截图"
  },

  /**
   * 真人实时弹窗客服（Tawk.to 免费版）
   * 完成 tawk.to 注册后，把 embed.tawk.to/<propertyId>/<widgetId> 的两段 ID 填进来并将 enabled 改为 true 即可。
   */
  tawk: {
    enabled: true,
    propertyId: "6b092bd84594703cfcd604c7",
    widgetId: "1k8dt6i8r"
  },

  /**
   * Plan B 大模型 AI 客服插槽（预留，现默认使用 Plan A 零运维本地智能问答）
   * 后期部署到 Cloudflare Pages 并配置环境变量 AI_API_KEY 后，
   * 将 enabled 改为 true、endpoint 设为 "/api/chat" 即可无缝切为大模型回答。
   */
  ai: {
    enabled: false,
    endpoint: "/api/chat",
    timeoutMs: 12000
  },

  /**
   * 选品分流目录（直链 https://marklab.malong.site/products/<slug>）
   * 数据核自 2026-11-27 店铺实时上架价格
   */
  catalog: {
    main: [
      {
        title: "ChatGPT Plus 一个月",
        price: 138,
        slug: "bcea82394a154b38",
        stock: "in_stock",
        tag: "热销主推",
        delivery: "自动发卡",
        note: "官方直充卡密 · 保订阅不保封号 · 适合个人日常主力"
      },
      {
        title: "ChatGPT Go 一个月",
        price: 49,
        slug: "c75ecda06d560245",
        stock: "in_stock",
        tag: "轻量入门",
        delivery: "自动发卡",
        note: "低门槛官方直充 · 轻量问答与日常使用"
      },
      {
        title: "ChatGPT Plus 特惠资格直充 · 一个月",
        price: 88,
        slug: "11749be1894f63b4",
        stock: "in_stock",
        tag: "需官方半价资格",
        delivery: "自动发卡",
        note: "仅限账号页面已弹出官方半价优惠资格者专享（立省 ¥50）· 误购不退不换"
      },
      {
        title: "ChatGPT Codex 额度 · 250 / 500 点",
        price: 89,
        priceText: "¥89 / ¥178",
        slug: "8cca82e8fedae10c-250",
        altSlug: "8cca82e8fedae10c-500",
        altLabel: "500点 ¥178",
        stock: "in_stock",
        tag: "开发者高频",
        delivery: "自动发卡",
        note: "代码开发与科研脚本高频额度卡密 · 付款即发"
      },
      {
        title: "ChatGPT Codex 额度 · 1000 / 2000 / 2500 点",
        price: 338,
        priceText: "¥338 起",
        slug: "8cca82e8fedae10c-1000",
        altSlug: "8cca82e8fedae10c-2500",
        altLabel: "2500点 ¥788",
        stock: "in_stock",
        tag: "大额开发",
        delivery: "自动发卡",
        note: "1000点 ¥338 · 2000点 ¥648 · 2500点 ¥788"
      },
      {
        title: "ChatGPT Pro 100 / 200 / 500",
        price: 698,
        priceText: "¥698 起",
        slug: "08de34964366de1b",
        altSlug: "941b4a480740ca6a",
        altLabel: "Pro 200 ¥1298",
        stock: "in_stock",
        tag: "大额旗舰",
        delivery: "自动发卡",
        note: "Pro 100 ¥698 · Pro 200 ¥1298 · Pro 500 ¥3558（大额建议先咨询）"
      },
      {
        title: "Claude Pro / Max 官方直充",
        price: 248,
        priceText: "¥248 / ¥988+",
        slug: "claude-official-topup",
        altSlug: "claude-max-topup",
        altLabel: "Max ¥988/¥1888",
        stock: "out_of_stock",
        tag: "补货可蹲",
        delivery: "人工直充",
        note: "Pro ¥248 · Max 5x ¥988 · Max 20x ¥1888（当前暂缺货，补货后可直接下单）"
      }
    ],

    tasting: [
      {
        title: "Muse 10亿 Token 成品号",
        price: 19.9,
        priceText: "¥19.9",
        slug: "muse-1b-token-ready",
        stock: "in_stock",
        tag: "活动体验价",
        delivery: "自动发货",
        note: "邮箱 + 专属接码链接 · 商品页标明质保 3 天补号 · 不保长期封号"
      },
      {
        title: "ChatGPT Team 五席位成品号（试用资格）",
        price: 188,
        slug: "chatgpt-team-trial-5seats",
        altSlug: "chatgpt-team-5seats-ready",
        altLabel: "已绑卡版 ¥158",
        stock: "low_stock",
        tag: "不保号 · 余量少",
        delivery: "自动发货",
        note: "五席位尝鲜整号（账密 + 2FA） · 仅看商品页首登说明，不保封号"
      },
      {
        title: "ChatGPT Plus 18个月 成品号 · 双空间",
        price: 498,
        slug: "chatgpt-plus-18m-dual",
        stock: "low_stock",
        tag: "不保号 · 余量少",
        delivery: "自动发货",
        note: "账密 + 2FA 自助登录 · 网页端 Codex 不可用 · 本品不保号，按需自选"
      },
      {
        title: "Gemini Pro 一年 · 学生自助认证教程",
        price: 59,
        slug: "gemini-pro-student-guide",
        stock: "in_stock",
        tag: "教程陪跑 · 不保号",
        delivery: "人工陪跑",
        note: "含一对一操作指引 · 需本人学生身份、美区谷歌号及自备虚拟卡 · 不保号"
      },
      {
        title: "Claude 环境部署服务",
        price: 19.9,
        priceText: "¥19.9",
        slug: "claude-env-deploy",
        stock: "in_stock",
        tag: "远程调试 · 活动价",
        delivery: "人工预约",
        note: "协助调通 Claude 使用环境 · 下单后凭订单号联系客服预约"
      },
      {
        title: "ChatGPT Plus 18个月 成品号（单空间 / 常规）",
        price: 428,
        priceText: "¥428 / ¥558",
        slug: "chatgpt-plus-18m-special",
        altSlug: "chatgpt-plus-18m-ready",
        altLabel: "常规版 ¥558",
        stock: "out_of_stock",
        tag: "不保号 · 补货中",
        delivery: "自动发货",
        note: "整号交付（账密 + 2FA） · 不保封号，补货后按需选购"
      },
      {
        title: "ChatGPT 48Team / 菲区 Plus / Muse 310B",
        price: 29.9,
        priceText: "¥29.9 / ¥99 / ¥628",
        slug: "muse-31b-token-ready",
        altSlug: "chatgpt-48team-ready",
        altLabel: "48Team ¥628",
        stock: "out_of_stock",
        tag: "尝鲜 · 补货中",
        delivery: "自动/人工",
        note: "高性价比体验号 · Muse 310B ¥29.9 · 菲区 Plus ¥99 · 48Team ¥628，不保长期封号"
      }
    ]
  },

  /**
   * Plan A 智能问答知识库（高频问题一键按钮 + 关键词加权匹配）
   */
  quickChips: [
    "付款后卡密在哪看？",
    "没注册怎么查订单？",
    "微信里支付宝打不开？",
    "直充区和不保号区区别？",
    "卡密怎么兑换 / Session怎么取？",
    "半价 Plus 什么账号能买？",
    "大额 Pro 下单要注意什么？",
    "需要售后怎么联系人工？"
  ],

  faq: [
    {
      id: "delivery",
      question: "付款后卡密 / 成品号在哪里查看？",
      keywords: ["卡密", "在哪看", "发货", "自动发货", "没收到", "怎么拿", "付款后", "到账", "提取"],
      answer: [
        "1. 标有「自动发卡 / 自动发货」的商品，付款成功后页面会**立刻弹出卡密或账密**，同时也会同步到订单详情页。",
        "2. 如果不小心关掉了页面，可随时打开 [游客查单入口](https://marklab.malong.site/guest/orders)，输入下单邮箱和查询密码找回。",
        "3. 标有「人工交付 / 陪跑 / 预约」的商品，下单后请把**订单号**发给客服安排处理。"
      ].join("\n")
    },
    {
      id: "guest_order",
      question: "没有注册账号（游客下单）怎么查订单？",
      keywords: ["游客", "没注册", "查单", "查询订单", "订单号", "查询密码", "找不到订单", "邮箱"],
      answer: [
        "游客下单完全可以随时查单：",
        "1. 打开店铺的「游客查单」入口：[https://marklab.malong.site/guest/orders](https://marklab.malong.site/guest/orders)",
        "2. 填写你下单时留的**邮箱** + **查询密码**即可重新查看订单状态和卡密。",
        "3. 如果忘记查询密码，直接把**支付账单里的商户单号 + 下单邮箱**发给人工客服帮你核查。"
      ].join("\n")
    },
    {
      id: "wechat_pay",
      question: "微信里点开店铺，支付宝无法拉起/付款失败怎么办？",
      keywords: ["微信", "支付宝", "打不开", "付不了", "支付失败", "拉不起", "通道费", "手续费", "usdt"],
      answer: [
        "这是微信内置浏览器限制跳转支付宝导致的，2 步即可解决：",
        "1. 点击微信右上角的 **`···`** → 选择 **「在默认浏览器打开」**（Safari / Chrome / 系统浏览器）再下单。",
        "2. 也可以在结算页选择 **USDT（Polygon / Plasma）** 支付。",
        "💡 关于通道费：支付宝由第三方支付通道收取约 **1.6%** 通道费（店铺不额外加收）；USDT 通道为 **0% 通道费**。"
      ].join("\n")
    },
    {
      id: "warranty_diff",
      question: "「主力直充区」和「尝鲜不保号区」有什么区别？质保怎么算？",
      keywords: ["质保", "保号", "封号", "区别", "不保号", "稳定", "翻车", "掉订阅", "保订"],
      answer: [
        "为了让不同预算的同学好选，我们把商品分成两类：",
        "• **主力直充区（Plus / Go / Codex / Pro）**：充到你自己账号里，口径为 **「保订阅不保封号」**——订阅周期内若非封号原因掉订阅，按商品页规则处理；但平台风控封号不在质保范围。",
        "• **尝鲜/性价比专区（18个月号 / Team / 学生教程 / Muse 等）**：主打低价或长周期性价比体验，**明确不保封号**（如 Muse 仅按商品页标注保 3 天补号，部分 Team 仅保首登），建议按需自选、重要数据及时备份。",
        "📌 一切以**具体商品详情页标注**为准，我们绝不做超出详情页的口头承诺。"
      ].join("\n")
    },
    {
      id: "redeem_session",
      question: "ChatGPT 卡密怎么兑换？Session 怎么导出？",
      keywords: ["兑换", "session", "卡密怎么用", "激活", "续费", "未到期", "无痕", "怎么充"],
      answer: [
        "自助卡密兑换非常快（1 分钟搞定），注意 3 个关键点：",
        "1. **确认账号状态**：账号必须当前为 Free（免费版）状态，**未到期的 Plus/Pro 不可直接续费覆盖**。",
        "2. **取新 Session**：用**电脑浏览器无痕模式**登录 ChatGPT 后，在同一浏览器新标签页访问 `https://chatgpt.com/api/auth/session`，全选复制里面的完整 JSON 文本。",
        "3. **去兑换页提交**：按商品详情页给出的自助兑换网址，粘贴卡密 + Session 提交等待自动开通即可。若提示报错，截图发客服处理。"
      ].join("\n")
    },
    {
      id: "half_price",
      question: "ChatGPT Plus 特惠资格直充（¥88）什么账号能买？",
      keywords: ["半价", "特惠", "88", "资格", "优惠", "买错了", "退换"],
      answer: [
        "**ChatGPT Plus 特惠资格直充（店铺原名“半价充值”）**仅限**你的 OpenAI 账号页面本身已经弹出官方半价优惠活动**的账号使用！",
        "• 下单前请先登录 ChatGPT 网页端，点击升级 Plus 确认官方页面显示了半价优惠入口（相比常规 Plus ¥138 可立省 ¥50）。",
        "• 若账号无官方优惠资格而误购，商品页规则为**不退不换**；不确定自己有没有资格，直接选常规 **Plus 一个月（¥138）** 更省心。"
      ].join("\n")
    },
    {
      id: "pro_large",
      question: "ChatGPT Pro 100 / 200 / 500 大额单怎么买？",
      keywords: ["pro", "大额", "100", "200", "500", "698", "1298", "3558", "报备"],
      answer: [
        "Pro 100（¥698）/ Pro 200（¥1298）/ Pro 500（¥3558）均为自动发卡大额商品。",
        "• 为确保兑换顺畅、避开临时风控波动，**建议下单前先点下方「转人工客服」或发邮件告知一下需求**，我们帮你确认当前通道稳定后再拍。",
        "• 下单前同样请确认目标账号当前未处于其他未到期订阅中。"
      ].join("\n")
    },
    {
      id: "muse",
      question: "Muse 10亿 / 310亿 Token 成品号怎么登录和收验证码？",
      keywords: ["muse", "token", "接码", "验证码", "310", "10亿", "19.9", "29.9"],
      answer: [
        "• **Muse 10亿 Token（¥19.9）**：付款自动发放账号邮箱 + 专属接码链接，直接打开链接即可查看登录验证码；按商品页标明**质保 3 天补号**。",
        "• **Muse 310亿 Token（¥29.9，补货中）**：下单后需把邀请码发给客服人工处理到位，同样按详情页标注质保 3 天。"
      ].join("\n")
    },
    {
      id: "tasting_18m",
      question: "18个月成品号、Team、Gemini 学生教程靠谱吗？有什么限制？",
      keywords: ["18个月", "双空间", "team", "48team", "gemini", "学生", "教程", "498", "59", "188"],
      answer: [
        "这几款都属于**「尝鲜/高性价比专区（不保号）」**：",
        "• **Plus 18个月双空间（¥498）**：自动发账密 + 2FA，手机/电脑/App 都能用，但**网页端 Codex 不可用**，且**无质保/不保号**。",
        "• **Gemini Pro 学生认证教程（¥59）**：含 1v1 陪跑操作指引，需**本人学生身份 + 美区 Google 账号 + 自备虚拟卡**，属于教程陪跑服务，不保后续平台风控。",
        "• **Team 五席位（¥188）/ 48Team**：主打多席位尝鲜，不保封号。具体限制请务必先看商品页正文再决定。"
      ].join("\n")
    },
    {
      id: "after_sales",
      question: "遇到卡密失效、没发货、想退款或人工售后怎么办？",
      keywords: ["售后", "退款", "人工", "客服", "报错", "失效", "用不了", "联系", "邮箱", "投诉"],
      answer: [
        "请准备好以下 2 项信息，处理最快（一般无需来回沟通）：",
        "1. **你的订单号**（或下单邮箱）",
        "2. **问题截图**（如兑换页报错提示或付款凭证）",
        "然后点击页面下方 **「联系人工客服」**（支持在线对话或一键复制客服邮箱 `1929512706@qq.com`），我们会第一时间核实并对接上游通道处理。"
      ].join("\n")
    },
    {
      id: "store_identity",
      question: "MarkLab AI 和主店是什么关系？能用主店优惠券吗？",
      keywords: ["授权", "代理", "主店", "milo", "优惠券", "折扣", "便宜", "正品"],
      answer: [
        "• **MarkLab AI** 是 **MILO SHOP 授权代理店**，自动发卡商品与上游同源直发，订单与售后由本店直接跟进对接。",
        "• 代理店铺为独立结算体系，**不支持使用主店优惠券**，也不支持私下返现议价，所有商品均已设为明码整数价。"
      ].join("\n")
    },
    {
      id: "claude_deploy",
      question: "Claude 环境部署服务（¥19.9）和 Claude 直充是什么？",
      keywords: ["claude", "部署", "环境", "远程", "max", "19.9", "248", "988", "1888"],
      answer: [
        "• **Claude 环境部署服务（¥19.9）**：人工远程协助调通 Claude 使用环境，下单后凭订单号联系客服预约时间即可。",
        "• **Claude Pro（¥248）/ Max（5x ¥988 / 20x ¥1888）官方直充**：目前上游暂缺货，补货后会在店铺直接开放下单，可先收藏店铺或发邮件订阅补货通知。"
      ].join("\n")
    }
  ]
};
