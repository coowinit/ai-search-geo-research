# 平台与产品对照

本表沿用 Foundation v0.2 已登记的证据；v0.4 未重新联网核验。F 仅适用于列明的产品，U 表示未知或待核验。详见 [证据登记](references.md)。

| 产品 | 已登记的能力 | 边界与开放问题 | 证据 |
|---|---|---|---|
| ChatGPT Search | 查询改写、第三方搜索 | 供应商比例及完整候选集未知 | S01 |
| ChatGPT 特定工作区 | 离线网页搜索可使用索引与缓存 | 不等同所有个人版请求 | S03 |
| ChatGPT Enterprise/Edu | Bing 相关搜索场景 | 不代表唯一来源 | S04 |
| Google AI Overviews / AI Mode | 核心搜索系统、查询扇出 | 引用权重未知 | S06 |
| Gemini API | Google Search grounding | 不外推独立应用 | S12 |
| Microsoft Copilot | Bing 相关能力待按产品核验 | 版本、调用配置未知 | 待补 |
| Grok | Web/X 搜索能力待官方核验 | 具体索引及权重未知 | 待补 |
| DeepSeek API | 已登记 Search/Fetch 能力 | 不外推消费端；索引覆盖未知 | S13 |

## 网站侧访问控制

OAI-SearchBot 用于搜索发现；GPTBot 用于训练相关抓取；ChatGPT-User 属于用户触发访问。依据 S02 分别管理，允许访问不保证索引或引用。Googlebot、Bingbot 属于各自搜索生态；Google-Extended 的产品适用范围待独立核验。不要通过 UA 字符串单独判断访问者真实性。
