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
- I05 R [Ahrefs：llms.txt](https://ahrefs.com/blog/llmstxt-study/)：13.7 万域名日志研究；已存在的 llms.txt 文件中，97% 在一个月内无请求；不等于证明文件永远无效。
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

## 第二阶段复核增补 · 2026-12-15

- I01 方法复核：各 15 万关键词，比较 2023/2025 年 12 月桌面 GSC CTR；反事实估算不是随机因果试验。
- I03 方法复核：Spearman 秩相关，DR > 40、代理品牌词月量 ≥800，排除约 26% 零提及品牌后的分析；限制外推。
- I05 口径更正：97% 为已存在文件在一个月内无请求，不是所有域名。
- I07 方法复核：关键词、clickstream、AI 数据为三套独立样本。
- I11 官方公告复核：无 rows 的语义、平台资源 ID、可用搜索类型及历史边界；尚无项目实测。
- I17 R [查询扇出研究](https://ahrefs.com/blog/query-fan-out-chatgpt/)：2026-10-12，6660 万响应与 1500 万扩展查询；14.4% 指含扇出查询，作者已更正原先联网率表述。
- I18 R [内容衰退](https://ahrefs.com/blog/content-decay/)：实践指导，非更新收益保证。
- I19 R [外链与排名](https://ahrefs.com/blog/links-matter-less-but-still-matter/)：百万 SERP 观察研究，相关性不证明因果。
- I20 R [跨平台品牌相关性](https://ahrefs.com/blog/ai-brand-visibility-correlations/)：不同平台的相关性有差异，不宜混用。
- I21 R [技术 AEO](https://ahrefs.com/aeo/technical-aeo)：实践指导，不证明任何爬虫或结构化数据配置必然获引。

I14 仍为媒体二手来源；其余未完成全文方法复核的项目维持待核验状态。

## 第四阶段复核增补 · 2026-12-15

- I22 R [AI Overview 引用与 Top 10](https://ahrefs.com/blog/ai-overview-citations-top-10/)：2026 年更新研究，约 38% 引用来自原查询前十名；解析方法发生变化，不与早期研究直接构成严格时间序列，不反推检索机制。
- I23 R [AI 引荐访问的页面类型](https://ahrefs.com/blog/ai-search-traffic-by-page-type-ahrefs/)：Ahrefs 自站约 80% 的 AI 引荐访问进入首页、产品页与免费工具；不外推其他行业。
- I24 R [搜索需求生命周期](https://ahrefs.com/blog/search-demand-lifecycle/)：研究及方法指导，结合趋势与业务价值选题。
- I07 复核：458 词样本中按搜索量加权的摘要覆盖由 2026 年 1 月 38% 增至 7 月 57%。
- I19 复核：外链数量相关系数 0.248，因查询类型而变化，不是排名权重。
- I10/I11 复核官方公告：Google 自身生成式搜索数据；当前仓库仍未执行授权 API 测试。

维护规则：本文件是研究证据的权威登记位置。新增或修订条目时记录原文链接、发布日期或更新时间、观测周期、样本及分母、方法、适用边界、核验状态；正文图表引用 ID，底稿链接此处，不再复制整份登记。旧条目未在本轮逐项重审全文；I14 保持二手来源状态。

## 定稿候选复核 · 2026-12-15

- I01 原文发布于 2026-02-04；重新核对组别 CTR 及反事实计算，保留非随机研究限制。
- I07 原文发布于 2026-09-08；补充 0.48% AI 来源会话、近 80% 直接与自然搜索会话，以及两个前 15 榜单仅两个共有域名。分别保留分母，不推导因果。
- I11 再次打开 Google 官方公告；本项目未进行真实授权调用。
- 来源独立性背景：[Semrush 收购公告](https://www.semrush.com/news/339501-search-engine-land-to-expand-educational-offerings-after-being-acquired-by-semrush/)；[2025 年报](https://www.sec.gov/Archives/edgar/data/1831840/000162828026013259/semr-20251231.htm)。Search Engine Land 与 Datos 存在机构关联；不能机械重复计算证据独立性。此为来源背景，不另计 I01–I24。
- GSC 诊断和 B2B 案例是项目教学示例，非真实观测。未逐条复核全部外链或全文方法。
