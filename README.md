# AI 搜索机制、SEO 与 GEO 深度研究

**AI Search, SEO & Generative Engine Optimization Research**

![Version](https://img.shields.io/badge/Version-v1.1.0-32668a)
![Architecture](https://img.shields.io/badge/Architecture-HTML%20%2B%20CSS%20%2B%20JS-176c68)
![Research](https://img.shields.io/badge/Research-Pilot%20planned-lightgrey)

> 从模型智能、知识传播与网页引用机制，到现代 SEO 行业研究、科学实验与 B2B 企业实践。
>
> 从搜索可见度走向知识可见度，以证据连接理论与实践。

[在线阅读（GitHub Pages）](https://coowinit.github.io/ai-search-geo-research/) · [v1.1.0 正式发布](https://github.com/coowinit/ai-search-geo-research/releases/tag/v1.1.0) · [研究框架](docs/research-framework.md) · [实验协议](docs/experiment-protocol.md) · [参考资料](docs/references.md) · [更新记录](CHANGELOG.md)

## 01 · 项目定位

本项目是一个面向长期研究、学习和企业实践的独立专题知识网站。它不是 GEO 排名技巧合集，也不是 AI 平台内部算法的逆向还原，而是通过可视化机制图、证据登记与控制变量实验，研究生成式 AI 如何获取、筛选和引用信息，并通过行业研究理解现代 SEO 的变化与企业应用。

**18 个研究章节 · 17 幅新增研究与教学图 · 24 项行业证据 · 2 项交互演示 · 持续研究**

### 五个研究方向

| 方向 | 核心价值 |
| --- | --- |
| 机制研究 | 理解模型知识、外部检索及网页引用 |
| 行业研究 | 跟踪 Ahrefs、Semrush、Google 等机构的公开研究 |
| 方法研究 | 建立 SEO 与 GEO 相互补充的内容、技术、品牌及数据体系 |
| 实验研究 | 采用固定问题、重复观测与统一指标验证假设 |
| 企业实践 | 将研究转化为 B2B 页面规划、内容资产、技术优化与业务复盘 |

### 从真实问题出发

| 核心问题 | 阅读入口 |
| --- | --- |
| 相同模型、不同独立账号的能力是否相同？ | [模型与账号](index.html#accounts) |
| 全球独立用户创造的新知识如何传播？ | [知识传播](index.html#knowledge) |
| AI 搜索与传统搜索有什么区别？ | [搜索机制对比](index.html#search) |
| AI 引用的网页究竟来自哪里？ | [网页来源](index.html#sources) |
| 为什么相同问题会产生不同引用？ | [引用差异](index.html#variation) |
| Google、Bing 排名与 AI 引用是什么关系？ | [SEO 与 GEO](index.html#seo-geo) |

## 02 · 快速开始

### 在线阅读

访问 [研究专题网站](https://coowinit.github.io/ai-search-geo-research/)。这是仓库配置的项目主页地址；实际部署版本以 Pages 页面显示为准。

### 本地阅读

从 [v1.1.0 Release](https://github.com/coowinit/ai-search-geo-research/releases/tag/v1.1.0) 下载 Source code (zip)，解压并打开根目录的 `index.html`。历史版本见 [Releases](https://github.com/coowinit/ai-search-geo-research/releases)。

也可以克隆仓库：

```bash
git clone https://github.com/coowinit/ai-search-geo-research.git
cd ai-search-geo-research
```

直接使用浏览器打开 `index.html`，无需安装 Node.js、构建工具或数据库。GitHub 文件预览中的 HTML 链接用于定位源码；实际交互请通过浏览器本地打开或部署后访问。

### 网站部署

GitHub Pages 可使用 `main` 分支根目录发布：Settings → Pages → Deploy from a branch → main / (root)。仓库包含 `.nojekyll`。部署状态以 GitHub Pages 设置与实际访问为准。

## 03 · 核心机制

### 传统搜索与生成式 AI 搜索

```mermaid
flowchart TD
  subgraph T["传统搜索：典型链接列表"]
    T1["关键词或查询"] --> T2["网页索引、检索与排名"]
    T2 --> T3["排序后的网页链接"]
    T3 --> T4["用户阅读、比较与判断"]
  end
  subgraph G["生成式 AI：概念模型"]
    G1["自然语言问题"] --> G2{"是否调用外部检索"}
    G2 -->|否| G8["结合模型知识与上下文回答"]
    G2 -->|是| G3["查询改写或扩展"]
    G3 --> G4["可用搜索服务、索引缓存或合作资料"]
    G4 --> G5["候选结果与可选页面读取"]
    G5 --> G6["证据筛选与答案综合"]
    G6 -.-> G3
    G6 --> G7["答案与可见引用"]
  end
```

传统 SEO 关注搜索可见度、排名和流量；GEO 进一步研究检索、引用、品牌提及与推荐。两者相关，但 Google 或 Bing 排名不是 ChatGPT 引用的确定性规则。

### 相同问题与不同引用

```mermaid
flowchart TD
  P["相同问题"] --> A["独立运行 A"]
  P --> B["独立运行 B"]
  A --> A1["可能的检索与证据筛选"]
  B --> B1["可能的检索与证据筛选"]
  A1 --> A2["引用 A、B、D"]
  B1 --> B2["引用 B、F、H"]
  X["潜在变量：上下文、地区、时间、配置"] -.-> A1
  X -.-> B1
```

图中流程及网站字母仅为示意，不是平台内部完整架构或实测数据。即使候选网页相同，生成及引用展示也可能不同；不能仅凭输出差异推断具体账号因素或检索供应商。完整图解见 [搜索机制](index.html#search) 与 [引用差异](index.html#variation)。

## 04 · 研究目录

路径 A（01–12）：机制、实验与证据基础。路径 B（13–18）：行业研究与企业应用。以下相对链接用于本地 HTML 或定位仓库文件，在线交互请访问项目主页。

| 模块 | 章节 | 主要内容 |
| --- | --- | --- |
| 基础认识 | [01 一分钟读懂 AI 搜索](index.html#overview) | 六项核心认识 |
| | [02 AI 模型、智能与账号差异](index.html#accounts) | 模型知识、记忆、上下文 |
| | [03 全球独立账号与知识传播](index.html#knowledge) | 私人隔离、公开传播、模型训练 |
| 核心机制 | [04 传统搜索与生成式 AI 搜索](index.html#search) | 两种搜索模式的对照 |
| | [05 AI 引用的网页究竟来自哪里？](index.html#sources) | 搜索服务、索引缓存、研究证据 |
| | [06 主流 AI 平台检索机制对比](index.html#platforms) | 产品差异与证据边界 |
| | [07 相同问题为何产生不同引用？](index.html#variation) | 波动、候选集、归因鸿沟 |
| 研究与实践 | [08 传统 SEO 与 GEO 的关系](index.html#seo-geo) | 排名、引用与因果边界 |
| | [09 如何科学地研究 AI 搜索？](index.html#experiments) | 实验设计、指标与交互演示 |
| | [10 企业 SEO + GEO 实践体系](index.html#practice) | 技术基础、真实问题和第三方证据 |
| 知识积累 | [11 尚未解决的问题与未来研究](index.html#questions) | 开放命题与验证方向 |
| | [12 专业术语与参考资料](index.html#references) | 术语、证据与来源 |

### 行业研究扩展（v1.1.0）

| 章节 | 主要内容 |
| --- | --- |
| [13 Ahrefs：从搜索排名到内容与品牌证据](index.html#industry-ahrefs) | CTR、品牌相关性、查询扇出、内容衰退与外链 |
| [14 Semrush：主题级竞争与 AI 可见度](index.html#industry-semrush) | 主题分析、AI 影响流量、制造业研究 |
| [15 Google：官方规范与数据能力](index.html#industry-google) | 官方指导、Search Console API、教学诊断案例 |
| [16 用户行为：零点击、多平台与归因](index.html#industry-behavior) | 搜索行为、品牌发现与客户路径 |
| [17 现代 SEO 方法体系](index.html#industry-method) | 八层架构、内容资产、跨机构证据对照 |
| [18 B2B 实践：研究如何进入运营工作](index.html#industry-action) | 复合地板供应商案例、数据验收与执行闭环 |

[研究底稿与待核验清单](docs/industry-research-2025-2026.md)；本版保留原有 80 次试点协议，新增 17 幅研究与教学图、24 项行业证据登记；完整浏览器回归及打印验收仍待补充。

### v1.1.0 的主要改进

- 新增六章行业研究、17 幅研究与教学图、24 项行业证据登记。
- 增加制造业研究、GSC 模拟诊断及复合建材 B2B 实践案例。
- 优化五组可折叠目录、字体层级、细滚动条和窄屏图表样式。
- 保留原有机制图、两项交互演示、实验协议及数据模板。
- 研究结果、估算指标、教学模拟及待验证假设明确区分。

## 05 · 科学研究与数据规范

首批试点计划采用同账号、同可见配置、全新会话，对 8 条固定复合建材问题各运行 10 次，共 80 次探索性运行。先研究自然波动与采集可行性，再扩展账号、地区及平台。Web 与 API 样本独立分析。

| 指标 | 定义或用途 |
| --- | --- |
| 引用率 | 完整采集的有效回答中至少一次引用目标 URL/域名的比例 |
| 联网子集引用率 | 确认联网且完整采集的有效回答中的目标引用比例 |
| 引用份额 | 目标域名去重 URL-运行对占全部对应单元的比例 |
| 缺失率及上下界 | 区分未采集与零引用；报告缺失带来的可能范围 |
| Jaccard 相似度 | 引用集合交集与并集之比，两空集记 NA |
| SERP 重合度 | 引用与所测 Top K 搜索结果的重合，不证明来源 |
| 品牌与商业指标 | 提及、正向推荐、引荐流量及询盘分别统计 |

开始实验前请阅读 [实验协议](docs/experiment-protocol.md) 和 [数据字典](data/README.md)，固定测试条件、品牌词典与纳入规则。

| 文件 | 用途 |
| --- | --- |
| [prompts.csv](data/prompts.csv) | 首批固定问题 |
| [observation-template.csv](data/observation-template.csv) | 每次运行一行 |
| [citations-template.csv](data/citations-template.csv) | 每个可见来源一行，通过 run_id 关联 |
| [observation-example.csv](data/examples/observation-example.csv) | 虚构运行示例 |
| [citations-example.csv](data/examples/citations-example.csv) | 虚构引用示例 |

**当前状态：试点尚未执行。** 示例数据不得混入真实研究。公开仓库不得提交客户隐私、账号凭据、精确 IP 或未经授权的对话与截图。

## 06 · 证据与研究纪律

| 标记 | 含义 |
| --- | --- |
| F | 官方公开事实，限定产品及适用范围 |
| R | 公开研究发现，限定样本与方法 |
| H | 待验证的研究假设 |
| U | 未公开或无法确认的机制 |
| D | 研究定义与统计口径 |

网页被抓取、索引、检索、读取、引用和品牌被推荐是不同事件。引用不保证事实正确，曝光不等于访问或询盘。项目不承诺任何单一 GEO 方法必然提升引用率。

- [研究命题与机制图](docs/research-framework.md)
- [平台对照及适用边界](docs/platform-comparison.md)
- [专业术语](docs/terminology.md)
- [开放研究问题](docs/open-questions.md)
- [参考资料及核验状态](docs/references.md)
- [多模型综合评审](reviews/consolidated-review.md)
- [RC1 验收记录](reviews/rc1-acceptance.md)
- [行业研究编辑终审](reviews/industry-editorial-review.md)
- [v1.1.0 封板验收记录](reviews/v1.1.0-acceptance.md)

## 07 · 项目结构

```text
ai-search-geo-research/
├── index.html                  # 唯一正式展示页面
├── assets/
│   ├── css/style.css
│   └── js/main.js
├── docs/                       # 研究框架、证据、术语、实验协议
│   ├── industry-research-2025-2026.md
│   └── references.md           # 权威证据登记
├── data/
│   ├── prompts.csv
│   ├── observation-template.csv
│   ├── citations-template.csv
│   ├── README.md
│   └── examples/               # 独立模拟数据
├── reviews/                    # 历史评审与验收记录
│   └── v1.1.0-acceptance.md
├── .nojekyll
├── CHANGELOG.md
└── README.md
```

原生 HTML、CSS、JavaScript；连续阅读、五组可折叠目录、细滚动条、锚点、阅读进度、移动端抽屉、打印样式，以及引用率与 Jaccard 两项交互演示。保持单页展示架构，不重复维护 PPT 版本。

## 08 · 版本与长期路线

| 阶段 | 状态 | 目标 |
| --- | --- | --- |
| v1.0.0 | 已发布 | 研究知识网站、核心机制图、研究协议与模板 |
| [v1.1.0](https://github.com/coowinit/ai-search-geo-research/releases/tag/v1.1.0) | **已正式发布** | 现代 SEO 与 GEO 行业研究扩展 |
| v1.2.0 | 规划 | 80 次探索性运行及引用稳定性基线 |
| v1.3.0 | 规划 | 多账号、多地区、多平台及 SERP 重合研究 |
| v1.4.0 | 规划 | 内容优化的控制变量实验 |
| v2.0.0 | 远期方向 | 外贸复合建材 B2B 行业实践研究 |

版本规划以实际证据及研究进度为准。查看 [Release](https://github.com/coowinit/ai-search-geo-research/releases) 和 [CHANGELOG](CHANGELOG.md)。

## 09 · 发布边界与维护

v1.1.0 已完成编辑终审、静态结构检查及用户本地阅读与目录优化确认；完整浏览器回归、打印、真实 API 与行业试点仍待验证。证据登记以 `docs/references.md` 为唯一权威索引。

本版发布的是研究知识体系、公开行业研究整理与研究方法，不是已经完成的行业实证结论。部分文献全文及外链、Similarweb 原始研究方法仍待核验；详见 [v1.1.0 封板验收记录](reviews/v1.1.0-acceptance.md)。历史 RC1 浏览器及打印测试仅适用于当时版本，不能代替本版回归验收。

欢迎通过 [Issues](https://github.com/coowinit/ai-search-geo-research/issues) 提出有依据的勘误、研究假设及复现实验建议。更新结论时请注明来源、日期、适用产品和证据等级。

仓库当前未包含 LICENSE 文件；公开可见不等于授予任意复制、修改或再分发许可。

---

**机制研究 · 行业洞察 · 数据验证 · 企业实践 · 长期积累**
