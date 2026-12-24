/**
 * 竞赛与培训。
 * 赛事等级只写有证书/官方通知可举证的那一句。
 * 创造营为培训性质，不得表述为实习。
 */

export type Award = {
  year: string;
  name: string;
  result: string;
};

export const awards: Award[] = [
  {
    year: "2026.10",
    name: "「华为杯」第八届中国研究生人工智能创新大赛",
    result: "全国总决赛二等奖",
  },
  {
    year: "2025.12",
    name: "华为杯 第二十二届中国研究生数学建模竞赛",
    result: "国家三等奖",
  },
  {
    year: "2024.07",
    name: "第十七届中国大学生计算机设计大赛",
    result: "国家二等奖 · 江苏省一等奖",
  },
  {
    year: "2024.04",
    name: "第十五届蓝桥杯软件个人赛 Python 组",
    result: "省赛三等奖",
  },
  {
    year: "2026.02",
    name: "腾讯未来产品经理创造营",
    result: "产品方法论实战训练",
  },
];
