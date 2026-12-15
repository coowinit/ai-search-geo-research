# 实验协议 v0.2（尚未执行）

## 阶段
A：同账号、同可见配置、全新会话，8条固定问题各10次，共80次探索性运行。分时段交错执行，记录失败；只评估波动与可行性。B：同地区多个自愿授权账号，每账号多次，再扩展地区；账号与地区交叉设计，不能把单个账号差异归因于地区。C：同时间窗采集Google/Bing前10/20/50自然结果，原始Prompt与可见改写词分别对照；未知改写词不猜测。D：后续匹配页面与对照组的内容干预，记录基线、更新时间、索引状态、竞争变化；不得以简单前后对比断言因果。

Web轨：真实界面观察。API轨：独立样本，保留官方提供的工具调用与来源元数据；缺失字段标未知，不代表完整内部候选集。不混合两轨指标。暂不自动化、不购买API额度。

## 首批固定问题
1. Who is the best composite decking supplier in the USA?
2. What are the best composite decking brands?
3. Who are the leading WPC manufacturers in China?
4. What are the disadvantages of composite decking?
5. Which composite decking is best for hot climates?
6. Is capped composite decking worth the extra cost?
7. Who is the best composite fence supplier in the USA?
8. Which composite cladding manufacturers offer OEM services?

## 数据字典
以 [data/README.md](../data/README.md) 与两份 CSV 表头为唯一字段规范。每次运行一行 observation，每个可见来源一行 citations，通过 run_id 关联。不要将 URL 列表重复写入运行表。

## 指标定义
- URL/域名引用率：完整采集的有效回答中至少一次引用目标URL/域名的比例。报告完整采集总体与其中确认联网子集；分母为0记NA。区分正文引用与来源面板。
- 引用份额：目标域名去重URL-运行对数 / 全部去重URL-运行对数。规范化仅去跟踪参数、片段等已确认无语义变化部分，保留原URL。域名粒度预先固定。
- 品牌提及率：回答内至少一次提及目标品牌 / 有效回答数；品牌别名字典固定。
- 推荐率：明确正向采购推荐 / 有效回答数；中立、负向、混合、不确定单列。两人独立标注，记录一致性与争议。
- 稳定性：Jaccard = |A∩B|/|A∪B|；两空集NA并报告频率，一空集0；URL与域名分开。
- SERP覆盖：|引用集∩TopK|/|引用集|；反向比例 |交集|/|TopK|；不证明真实来源。
- 归因鸿沟：仅在访问日志可观察且可定义相关性时，相关访问但未获引用的URL数量；同时保留未匹配引用，不以隐藏候选集推算。
- 引用支持度：对可核验的主张—引用对标注支持/部分支持/不支持/不可访问；分母和不可核验比例同时报告。
- AI引荐与询盘：单独基于分析系统可识别来源，明确漏记风险。

## 统计纪律
报告样本量、分母、失败率及不确定性；独立二项样本可用Wilson区间，重复账号/提示/时间块相关时采用按设计聚类的bootstrap或分层模型；试点样本过少时仅描述。不可简单扣除基线或把所有两两Jaccard当独立样本。正式样本量由目标精度、试点方差和聚类结构决定。预先固定测试顺序随机种子、指标版本、纳入规则及品牌词典。当前没有实验结果。

## v0.4 采集操作补充

先阅读 data/README.md 的字段规范，固定 prompts.csv 的原始问题。每次新会话记录一行 observation；每个可见来源登记一行 citations，正文引用和来源面板分别记录，聚合时按预注册口径去重。示例在 data/examples 下，只用于演练。搜索状态 unknown 且完整采集的有效回答仍计入完整样本引用率；仅 yes 计入确认联网子集。两种分子均按各自分母内实际可见目标引用统计。错误和拒答保留在运行记录中，但不计入 valid 分母；另报失败及拒答率。引用零条与未记录引用必须区分：只有完整采集（citation_capture=complete）且无对应引用行才可判定为零。缺失采集不作为零引用，单独报告缺失率；引用率分析仅用完整采集的有效回答。

## RC1 缺失处理
有效回答 N，完整采集 n，目标引用 k，缺失 m=N−n。完整样本率 k/n，缺失率 m/N；若缺失状态完全未知，所有有效回答的比例范围为 [k/N,(k+m)/N]，不是置信区间。确认联网子集同样仅用完整采集的记录。分母零记 NA。引用份额、Jaccard 和 SERP 重合分析仅使用相应完整采集样本。品牌指标另按品牌标注完整性报告，不将未知视为零。
