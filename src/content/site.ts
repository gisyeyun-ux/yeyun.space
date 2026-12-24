/**
 * 站点级事实与身份配置。
 * 联系方式刻意不含手机号与证件照。
 */

export const site = {
  name: "叶韵",
  nameLatin: "YE YUN",

  /** 首屏主张：说主张，不说身份 */
  claim: {
    line1: "对世界",
    line2Prefix: "保持",
    emphasis: "好奇",
    line2Suffix: "",
  },

  meta: [
    { k: "STATUS", v: "研二在读·双2" },
    { k: "FIELD", v: "产品" },
    { k: "INTEREST", v: "AI爱好者" },
    { k: "YEAR", v: "2003" },
  ],

  about: {
    lead: [
      "本硕就读于南京师范大学，",
      { bold: "地理信息与计算机的交叉学科" },
      "。本科以专业前 10% 保研，研究方向是地图学与地理信息系统。",
    ],
    facts: [
      {
        k: "EDUCATION",
        v: "南京师范大学 硕士 2025.09—2028.06\n南京师范大学 本科 2021.09—2025.06",
      },
      { k: "TOOLING", v: "Figma · ProcessOn · Python · Office" },
      { k: "DATA", v: "熟悉 SQL，能完成日常查询与分析" },
      { k: "AI", v: "ChatGPT · Qoder · Codex · Coze · Agent" },
    ],
  },

  /**
   * 邮箱拆段存储，渲染时拼接，降低被明文爬取的概率。
   * 需要公开完整邮箱时，改这一处即可。
   */
  contact: {
    emailUser: "gisyeyun",
    emailDomain: "163.com",
  },

  url: "https://yeyun.pages.dev",
  shareUrl: "https://gisyeyun-ux.github.io/yeyun.space/",
  title: "yeyun.space",
  description:
    "叶韵的个人作品集：对世界保持好奇。产品项目、企业 AI 提效实践与竞赛记录。",
} as const;

export const email = `${site.contact.emailUser}@${site.contact.emailDomain}`;
