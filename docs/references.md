# 证据登记（2026-12-15 核查关键页面及摘要）

- S01 [ChatGPT Search](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)：查询、位置、记忆、第三方服务；不证明具体权重。
- S02 [OpenAI Crawlers](https://developers.openai.com/api/docs/bots)：爬虫用途；不等同索引覆盖。
- S03 [Offline web search](https://help.openai.com/en/articles/20001203-offline-web-search-for-chatgpt-workspaces)：特定工作区索引缓存能力；非所有消费端配置。
- S04 [Enterprise/Edu search](https://help.openai.com/en/articles/10093903-chatgpt-search-for-enterprise-and-edu)：Bing场景；非唯一来源证明。
- S05 [Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)：个性化查询。
- S06 [Google attribution](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality)；[优化指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)：仅Google Search生成式功能。
- S07 [GEO KDD 2024](https://arxiv.org/abs/2311.09735)：指标与研究结果；完整实验设置待精读，不承诺现实增益。
- S08 [Understanding ChatGPT Citations](https://arxiv.org/abs/2610.15382v2)：2026-12-12更新，摘要标注WSDM 2027接收；观测研究，限定模型与外部代理。
- S09 [Ask Again](https://arxiv.org/abs/2611.30819)：2026-11-23预印本，答案列表稳定性，不将首项变化等同URL引用变化。
- S10 [Attribution crisis](https://www.cambridge.org/core/journals/data-and-policy/article/attribution-crisis-in-llm-search-results-estimating-ecosystem-exploitation/170DD0B88E5F5AEA8F69F2E9AF1328E3)：2025年3–4月LMArena数据，归因鸿沟；不外推当前平台。
- S11 [Data controls](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt)；[训练政策](https://openai.com/policies/how-your-data-is-used-to-improve-model-performance/)：不同产品及设置，注意反馈例外。
- S12 [Gemini grounding](https://ai.google.dev/gemini-api/docs/grounding)：API能力，不证明消费端完全一致。
- S13 [DeepSeek API](https://api-docs.deepseek.com/api/deepseek-api/)：自研搜索引擎支持Search/Fetch。

待核验：Grok工具具体官方文档；评审所提其余arXiv、Zenodo、行业报告、llms.txt量化研究、GPU非确定性、Google-Extended控制范围、最新GSC报告适用性。未核实数字不进入教材事实正文。当前未完成全文文献审计。

## v0.4 维护说明

本轮以既有研究文档为内容依据，未重新联网审计上述来源；日期为此前登记日期，不代表本轮核验。正式发布前需逐条核验 URL、版本、产品适用范围和原文支持度，尤其区分预印本与同行评审出版物。

## RC1 核验增补
2026-12-15 再次打开 S08 arXiv v2 摘要，确认两种外部参照合并仅找回约四分之一引用 URL；仅适用该研究配置。其余来源沿用历史登记，未重新逐条核验，不视为本轮全文审计。

## 行业研究证据登记

2026-12-15：核查下列网页的关键摘要或相关正文；未完成逐篇全文及方法复核。I14 为二手报道。F 表示官方产品事实，R 表示公开研究或研究指导。

- I01 R [Ahrefs：AI 摘要点击率](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/)：30 万关键词；2025 年 12 月数据；第一自然位 CTR 相对降幅 58%，不能视为全站流量降幅。
- I02 R [Ahrefs：曝光与点击脱钩](https://ahrefs.com/blog/the-great-decoupling/)：早期研究估计 CTR 相对降幅 34.5%；诊断框架，不证明单站下降原因。
- I03 R [Ahrefs：品牌可见度](https://ahrefs.com/blog/ai-overview-brand-correlation/)：7.5 万品牌；网页品牌提及与 AI Overview 品牌可见度相关系数 0.664；不证明因果。
- I04 R [Ahrefs：AI 流量与注册](https://ahrefs.com/blog/ai-search-traffic-conversions-ahrefs/)：Ahrefs 自站案例，访问者占比 0.5%，注册占比 12.1%；不外推制造业。
- I05 R [Ahrefs：llms.txt](https://ahrefs.com/blog/llmstxt-study/)：13.7 万域名日志研究；标题所述 97% 针对 llms.txt 文件；不等于证明文件永远无效。
- I06 R [Ahrefs：信息增量](https://ahrefs.com/blog/information-gain/)：内容实践指导；不是已证明的独立排名因子。
- I07 R [Semrush：制造业搜索](https://www.semrush.com/blog/manufacturing-seo-ai-search/)：2026 年 1–7 月美国样本，458 个关键词；AI 摘要覆盖按搜索量加权，三个数据集分别分析。
- I08 F [Semrush：主题分析](https://www.semrush.com/blog/measure-seo-ai-visibility-by-topic/)：2026-11-23 产品介绍；同一主题聚合关键词与提示词，覆盖取决于工具数据库。
- I09 F [Semrush：AI 影响流量](https://www.semrush.com/blog/ai-influenced-traffic-metric/)：2026-11-18 产品介绍；模型估算，适用于横向比较，不是实际访问或因果归因。
- I10 F [Google：生成式 AI 报告](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)：2026-12-01 官方更新；AI 点击、曝光、CTR、主题份额和关联资源报告，限定 Google。
- I11 F [Google：Search Console API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)：2026-12-09；scope=generativeAi；历史最早 2026-05-18；无具体查询及平均排名。
- I12 F [Google：AI 搜索内容指南](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)：2026-12-01；强调独特经验、多模态及真实渠道参与；不是排名保证。
- I13 R [SparkToro / Datos：多平台搜索](https://sparktoro.com/blog/new-research-search-happens-everywhere-an-analysis-of-41-websites-with-significant-search-activity/)：41 站点桌面搜索样本，传统搜索约八成；不能视作全球全设备市场份额。
- I14 R [Search Engine Land：Similarweb 报道](https://searchengineland.com/us-searches-end-without-click-2026-report-504258)：2026-12-14 二手报道；美国搜索约 65% 未外链点击；AI 影响访问中 63.2% 归于搜索、7.7% 直接归于 AI；原始方法待核。
- I15 F [Google：文档更新](https://developers.google.com/search/updates)：官方更新记录；FAQ 富媒体结果停止展示不等于 FAQ 内容失去价值。
- I16 R [Ahrefs：AI Overview 优化研究](https://ahrefs.com/blog/how-to-rank-in-ai-overviews/)：分析及实践建议；不能推出某个操作必然获得引用。
