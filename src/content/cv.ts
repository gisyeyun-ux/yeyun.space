/**
 * CV 型事实：自我介绍、教育经历、实习经历。
 * 与 projects.ts 分开存，因为首页要按「介绍 — 教育 — 实习 — 作品 — 获奖 — 联系」的顺序排。
 * 等级、时间、职责只写可举证的那一句；雇主显示名统一走 INTERNSHIP_ORG。
 */
import { INTERNSHIP_ORG } from "./projects";

export type Entry = {
  org: string;
  period: string;
  role: string;
  lines: string[];
  /** 机构标志，取自其官方网站；渲染时统一垫一块白牌，避免反白版本在米白底上缺失 */
  mark?: string;
  /** 可选：指向详情页 */
  href?: string;
};

export const education: Entry[] = [
  {
    org: "南京师范大学",
    period: "2025.09 — 2028.06",
    role: "硕士 · 地图学与地理信息系统",
    lines: [
      "NNU-Hydroln 课题组，隶属于气候系统预测与变化应对全国重点实验室",
      "地理信息与计算机的交叉学科",
      "推免保研（本科专业前 10%）",
    ],
    mark: "/logos/nnu.png",
  },
  {
    org: "南京师范大学",
    period: "2021.09 — 2025.06",
    role: "本科 · 地理信息科学",
    lines: [
      "2021 年以江苏高考物理类全省位次约 7000 名考入地理科学学院",
      "地理信息科学为国家特色专业，软科中国大学专业排名全国第 3",
      "地理学为国家双一流建设学科，也是南京师范大学唯一入选的学科",
      "GIS 基础、Python 与数据结构",
    ],
    mark: "/logos/nnu.png",
  },
];

export const experience: Entry[] = [
  {
    org: INTERNSHIP_ORG,
    period: "2026.03 — 2026.06",
    role: "AI产品实习生·企业提效",
    lines: [
      "参与工程日报 AI 工作流（9 个 LLM 节点）的运营与调试，定位跨 Sheet 数据串线与远期日期污染两类误报来源，提出数据隔离与按需加载方案。",
      "围绕企业 AI 办公场景输出多轮迭代调研报告与体验测评，后续用于企业内部 AI 工具培训。",
    ],
    href: "/work/enterprise-ai-internship/",
    mark: "/logos/gemdale.svg",
  },
];
