# MarkLab AI — 客服与选品分流中心

配套店铺：[MarkLab AI](https://marklab.malong.site/)（MILO SHOP 授权代理店）

## 架构说明（Plan A 零运维现用 + Plan B 无缝升 AI）

- `index.html`：黑金香槟风格单页应用（与店铺视觉一致，移动端/微信友好），含：
  1. **选品分流入口**：「主力直充推荐」与「高性价比尝鲜（不保号专区）」分区卡片，直达店铺对应商品页；
  2. **智能问答助手（Plan A）**：高频问题一键问答 + 本地关键词/同义词意图匹配，先挡掉 90% 常见售前售后咨询；
  3. **真人客服转接**：内置 **Tawk.to** 实时对话插件入口 + 匿名客服邮箱一键复制。
- `config.js`：**后期维护唯一需要改的配置文件**（Tawk.to ID、AI 开关与后端接口、商品数据与 FAQ 条目）。
- `functions/api/chat.js`：预留好的 Cloudflare Pages Functions 大模型客服接口（Plan B）。

## 如何接入 Tawk.to 真人实时聊天（只需填 2 个 ID）

1. 登录 [tawk.to 后台](https://dashboard.tawk.to/) → `Administration` → `Channels` → `Chat Widget`。
2. 在嵌入脚本 `https://embed.tawk.to/<PROPERTY_ID>/<WIDGET_ID>` 中复制两段 ID。
3. 打开 `config.js`，填入 `TAWK_CONFIG.propertyId` 与 `TAWK_CONFIG.widgetId`，推送即可生效。

## 如何升级到 Plan B（接入真正大模型 AI 客服）

1. 在 Cloudflare Pages 导入本仓库（免费托管，支持 Serverless Functions）。
2. 在 Cloudflare Pages 环境变量中添加：
   - `AI_API_BASE`（如 `https://open.bigmodel.cn/api/paas/v4`）
   - `AI_API_KEY`（你的模型 Key，仅存服务端，前端不可见）
   - `AI_MODEL`（如 `glm-4-flash`）
3. 在 `config.js` 中把 `AI_CONFIG.enabled` 改为 `true`，`AI_CONFIG.endpoint` 设为 `"/api/chat"`，自动从本地问答升级为大模型对话，失败时自动兜底回退到 Plan A 本地知识库。
