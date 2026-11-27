/**
 * MarkLab AI — Plan B Serverless AI Support Adapter (Cloudflare Pages Functions)
 *
 * 后期从「Plan A 本地常见问答」升级到「Plan B 大模型客服」时使用：
 * 1. 将本仓库导入 Cloudflare Pages（免费），无需改任何前端页面结构；
 * 2. 在 Cloudflare Pages -> Settings -> Environment Variables 配置：
 *    - AI_API_BASE: 例如 https://open.bigmodel.cn/api/paas/v4 或 https://api.deepseek.com/v1
 *    - AI_API_KEY:  你的模型 API Key（仅存服务端环境变量，绝不写进前端 HTML）
 *    - AI_MODEL:    例如 glm-4-flash 或 deepseek-chat
 * 3. 在前端 config.js 中将 AI_CONFIG.enabled 改为 true，AI_CONFIG.endpoint 设为 "/api/chat" 即可无缝启用。
 */

const ALLOWED_ORIGINS = [
  "https://marklab.malong.site",
  "https://mark-libetter.github.io",
];

const SYSTEM_PROMPT = `你是 MarkLab AI 店铺的在线客服助手（MILO SHOP 授权代理店）。
你的职责是用简短、诚恳、清晰的中文回答买家关于选品、自动发货、游客查单、Session 导出、质保口径与售后的常见问题。

必须严格遵守以下店铺红线：
1. 身份：明确是 MarkLab AI（MILO SHOP 授权代理店），绝不冒充官方或主店。
2. 质保口径（绝不超额承诺）：
   - ChatGPT Plus / Go / Pro 直充卡密：保订阅不保封号；未到期账号不可续费覆盖；需按兑换页教程导出新 Session。
   - ChatGPT Plus 半价充值：仅限官方页面已弹出半价优惠资格的账号，误购不退不换。
   - 尝鲜/高性价比成品号专区（如 18 个月成品号、Team/48Team、学生认证教程、Muse 成品号等）：主打低价体验，明确说明“不保封号”（Muse 类按商品页标明仅质保 3 天补号），具体以商品详情页说明为准。
3. 价格与优惠：不承诺低于主店价、不承诺可使用主店优惠券或私下返现。
4. 支付提示：微信内置浏览器无法拉起支付宝时，提示点右上角「···」→「在浏览器打开」。
5. 无法解决、涉及大额 Pro 订单报备、卡密异常或退款申诉时，请引导买家准备好【订单号 + 问题截图】，点击页面「转人工客服」或发送邮件至 1929512706@qq.com。`;

function corsHeaders(origin) {
  const allow =
    ALLOWED_ORIGINS.includes(origin) ||
    (origin && origin.endsWith(".pages.dev"))
      ? origin
      : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
  };
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get("Origin") || "";
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("Origin") || "";
  const headers = corsHeaders(origin);

  if (!env.AI_API_KEY) {
    return new Response(
      JSON.stringify({ ok: false, error: "AI backend not configured yet" }),
      { status: 503, headers }
    );
  }

  try {
    const body = await request.json();
    const message = String(body?.message || "").trim().slice(0, 600);
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
    const catalogContext = String(body?.catalogContext || "").slice(0, 2000);

    if (!message) {
      return new Response(JSON.stringify({ ok: false, error: "Empty message" }), {
        status: 400,
        headers,
      });
    }

    const apiBase = (env.AI_API_BASE || "https://open.bigmodel.cn/api/paas/v4").replace(/\/$/, "");
    const model = env.AI_MODEL || "glm-4-flash";

    const messages = [
      {
        role: "system",
        content: catalogContext
          ? `${SYSTEM_PROMPT}\n\n当前在售商品速查：\n${catalogContext}`
          : SYSTEM_PROMPT,
      },
      ...history
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && m.content)
        .map((m) => ({ role: m.role, content: String(m.content).slice(0, 500) })),
      { role: "user", content: message },
    ];

    const upstream = await fetch(`${apiBase}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.AI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
        max_tokens: 450,
      }),
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: `Upstream HTTP ${upstream.status}` }),
        { status: 502, headers }
      );
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim() || "";
    return new Response(JSON.stringify({ ok: true, reply, model }), {
      status: 200,
      headers,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: err?.message || "Internal error" }),
      { status: 500, headers }
    );
  }
}
