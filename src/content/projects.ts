/**
 * 项目条目。
 *
 * 内容已核对，原始材料不随仓库发布。
 *
 * 每条 fact 必须是可被验证的事实（赛事结果、部署平台、测试数量），不写形容词。
 */

export type Fact = { label: string; value: string; emphasis?: boolean };
export type DetailSection = {
  heading: string;
  body?: string;
  items?: { label: string; text: string }[];
  link?: { label: string; href: string };
};
export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** 宽图跨满两列 */
  wide?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** 列表页一句话：做了什么 + 怎么做的，不用形容词 */
  summary: string;
  tags: string[];
  /** 右侧事实栏，最多 3 行 */
  facts: Fact[];
  /** 详情页对外全称，可缺省 */
  fullName?: string;
  /**
   * 详情页图示。每张都经过逐张目视核查：
   * 不含真实姓名、手机号、住址级地点、地址栏 URL、二维码，且 PNG 无 tEXt/iTXt/eXIf 元数据。
   * `npm run preflight` 会把同样的规则重新跑一遍。
   */
  images?: Shot[];
  sections: DetailSection[];
};

/**
 * 雇主显示名。经本人决定公开实名。
 * 显示名公开不等于材料公开：工作流原始材料（租户 URL、凭据、真实群名、参建单位、具体项目名）
 * 一律不入仓库，`npm run preflight` 仍在拦。
 */
export const INTERNSHIP_ORG = "金地 · 华南区域";

export const projects: Project[] = [
  {
    slug: "yinfa-road",
    title: "Silver Path",
    subtitle: "银发路 · AI 适老出行守护",
    summary:
      "把老人自述的步行耐受与出行需求，转成路线评价约束，结合地图、高程与街景多模态分析，对候选步行路线做差异化推荐。",
    tags: [
      "产品主导",
      "双端结构",
      "适老化 UI",
      "方言语音",
      "路线评分",
      "4 类用户画像",
      "自动化测试",
      "云端部署",
    ],
    facts: [
      { label: "2026", value: "" },
      {
        label: "第八届全国总决赛二等奖",
        value: "",
        emphasis: true,
      },
      { label: "Cloudflare Pages + Railway", value: "130+ 自动化测试" },
    ],
    fullName: "银发路——基于地理空间推理与多模态大模型的适老出行守护智能体",
    images: [
      {
        src: "/work/yinfa-road/route-scoring.png",
        alt: "个性化路径评估界面：同一起终点下的三条候选路线卡片，各带评分与理由",
        caption: "候选路线评分 · 同一起终点的差异化排序",
        width: 1269,
        height: 886,
      },
      {
        src: "/work/yinfa-road/elder-advice.png",
        alt: "老人端个性化建议界面：大字文本、方言语音包与途中休息点提示",
        caption: "老人端建议 · 大字、方言语音、途中休息点",
        width: 1269,
        height: 1121,
      },
      {
        src: "/work/yinfa-road/evidence-panel.png",
        alt: "建议依据面板：四条可展开的引用来源，含 WHO、自然资源部、ACR 与国务院办公厅文件",
        caption: "「为什么这样建议」· 每条提示对应可核对的公开来源",
        width: 1705,
        height: 854,
        wide: true,
      },
      {
        src: "/work/yinfa-road/family-feed.png",
        alt: "家人端守护消息列表：老人出行状态更新与家人发送的行程条目",
        caption: "家人端消息 · 老人状态更新与家人发送的行程",
        width: 1269,
        height: 575,
        wide: true,
      },
      {
        src: "/work/yinfa-road/architecture.png",
        alt: "系统分层示意图：应用层、模型服务层、计算层与数据层，以及一次路线请求的处理步骤",
        caption: "系统分层与一次路线请求的处理链路",
        width: 1536,
        height: 1024,
        wide: true,
      },
    ],
    sections: [
      {
        heading: "问题",
        body: "我国 60 岁以上人口已超 3 亿，独立出行是老年人保持生活自主、参与社会生活的重要基础。但以距离和耗时为主要考虑的通用导航，难以回应不同身体状况老人的个性化出行需求；子女也缺少参与路线规划的入口。",
      },
      {
        heading: "方案",
        body: "面向仍具备独立出行能力的老年人，将个人自述的步行耐受与出行需求转化为路线评价约束，结合地图、数字高程模型、沿途设施与街景多模态分析，根据不同健康画像和出行场景对候选步行路线进行智能推荐。系统同时提供大字界面、语音交互、方言播报和老人—家人双端协同，支持路线确认、行程状态同步与异常状态守护；当地图信息不足时，通过街景图片辅助识别道路环境与风险。",
      },
      {
        heading: "我负责的部分",
        items: [
          { label: "路线评分", text: "共同设计适老路线评分引擎，按 4 类健康画像调整沿途设施、台阶等因素的权重，分别排序并解释扣分原因。" },
          { label: "坡度分析", text: "与团队用 SRTM 30 米高程数据预先计算 421 × 201 的城市高程网格，运行时无需调用高程 API。参照《无障碍设计规范》GB 50763—2012 设定陡坡阈值。" },
          { label: "街景识别", text: "参与设计视觉大模型的街景识别流程，要求模型同时给出风险等级、置信度和定位证据，并用规则校验识别结果，减少误判。" },
          { label: "云端部署", text: "独立部署前端（Cloudflare Pages）和后端（Railway 上的 FastAPI、PostgreSQL/PostGIS），配置同源 API 路由并管理密钥。" },
          { label: "容错与测试", text: "设计三级降级策略，模型调用失败时依次回退到地图规则、文本模板和缓存。建立覆盖核心流程的 130 多项自动化测试。" },
        ],
      },
      {
        heading: "结果",
        body: "2026 年 10 月获「华为杯」第八届中国研究生人工智能创新大赛全国总决赛二等奖。",
      },
      {
        heading: "项目源码",
        body: "同样的起点和终点，为什么不同老人会得到不同的路线推荐？银发路会根据个人步行能力，对沿途坡度、台阶和休息设施赋予不同权重。以下为团队的 GitHub 仓库，访问可能需要授权。",
        link: {
          label: "在 GitHub 查看银发路项目 ↗",
          href: "https://github.com/jiasoul33/AI-Innovation-Competition",
        },
      },
    ],
  },
  // 刻意不放任何图示：原始工作流截图必然带雇主租户界面、真实群名或参建单位。
  {
    slug: "enterprise-ai-internship",
    title: "企业 AI 提效实践",
    subtitle: INTERNSHIP_ORG,
    summary:
      "围绕企业 AI 办公场景做产品调研与体验测评，并参与多群聊 AI 日报工作流的运营、调试与误报归因。",
    tags: ["产品调研", "体验测评", "工作流调试", "误报归因", "内容制作"],
    facts: [
      { label: "2026.03.11 — 2026.06.11", value: "" },
      { label: "线上实习 · 企业服务团队", value: "", emphasis: true },
      { label: "调研报告用于内部工具培训", value: "" },
    ],
    sections: [
      {
        heading: "做了什么",
        body: "围绕企业 AI 办公场景整理 12 条资料与 10 项体验主题，按「场景 — 能力机制 — 竞品差异 — 适用边界」的框架输出多轮迭代调研报告，后续用于企业内部 AI 工具培训。参与工程日报 AI 工作流（9 个 LLM 节点）的运营与调试。",
      },
      {
        heading: "定位到的两类误报",
        body: "日报在比对多份计划数据时出现两类系统性误报：一是跨 Sheet 数据串线，模型把远期、非本专业的节点泛化成了当期结论；二是远期日期污染当期判断，导致「某项工作至今无进展」这类不成立的告警频繁触发。我的判断是问题出在喂给模型的数据切片，而不是模型本身，因此提出按数据隔离与按需加载的方向处理，而非反复调整提示词。",
      },
      {
        heading: "其他产出",
        body: "完成 Canva 月度培训海报系列，共 13 个唯一版本、三条版本迭代链；参与 AI 品牌视频脚本、分镜与画面提示词策划，负责品牌信息精简与视觉统一。",
      },
    ],
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);

