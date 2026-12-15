# 数据模板与字段字典

正式模板仅含表头；examples 为虚构演练，不得纳入真实研究。CSV 使用 UTF-8 BOM。`run_id` 为运行主键，引用表通过该字段关联，`citation_id` 在单次运行内唯一。

| 字段 | 定义 |
|---|---|
| run_id / prompt_id / exact_prompt | 运行编号 / 固定问题编号 / 实际输入原文 |
| utc_time | ISO 8601 UTC 时间 |
| platform / product / visible_model / reasoning_mode | 平台 / 具体产品 / 可见模型标签 / 可见推理配置 |
| account_pseudonym / region / language | 匿名账号编号 / 粗粒度地区 / 语言 |
| memory_status / custom_instruction_status / session_type | 记忆、指令状态与会话类型 |
| search_mode / search_observed / search_evidence | 请求搜索方式 / yes、no、unknown / 可见判定证据 |
| outcome | valid、error、refusal |
| citation_capture | complete、partial、missing；只有 complete 才能判断零引用 |
| query_observed | 真实可见查询；不可见留空，不填写猜测 |
| raw_answer_path / screenshot_path | 匿名化原文及截图相对路径 |
| brand_mentions / recommendations | 根据预注册品牌词典及标注规则记录；复杂标注另附文件 |
| citation_id / placement | 引用编号 / inline、panel 或 other |
| raw_url / normalized_url / domain | 原始网址 / 规范化网址 / 预先统一的域名粒度 |
| claim / support_label | 对应主张 / supported、partial、unsupported、inaccessible、unknown |
| notes | 异常及说明 |

未知不等于 0。禁止存账号密码、精确 IP、客户隐私。示例有效回答 2 次，完整采集 2 次，目标 site-a.example 整体引用率 1/2，确认联网有效子集引用率 1/1；第三条为错误运行。详见实验协议。

RC1：引用率只用 outcome=valid 且 citation_capture=complete 的记录；确认联网子集还要求 search_observed=yes。partial/missing 单列，报告缺失率；若缺失状态未知，全部有效回答比例范围为 [k/N,(k+m)/N]。详见实验协议。
