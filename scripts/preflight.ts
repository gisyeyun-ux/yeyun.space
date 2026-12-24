/**
 * 出站前的两道闸门：内容禁串 + 版式纪律。
 *
 * 禁串清单以 hex 存储而非明文：这份脚本会随仓库公开，把雇主租户标识、
 * 真实手机号、供应商凭据字段名以明文写进源码，本身就是一次泄露。
 *
 * 用法：npm run preflight
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();

// Personal and employer-specific exclusions stay outside Git.
const SECRET_PATTERNS: [string, string][] = JSON.parse(
  readFileSync(join(ROOT, "preflight.local"), "utf8"),
);
if (!SECRET_PATTERNS.length) throw new Error("Missing private checks");

/** 未经举证不得出现在公开站点上的表述 */
const CLAIM_PATTERNS: [string, string][] = [
  ["e5ae9ee697b6e5ae88e68aa4", "实时守护（无该能力举证）"],
  ["e79fa5e8af86e59bbee8b0b1", "知识图谱（未实现）"],
  ["e699bae883bde4bd93e887aae4b8bbe586b3e7ad96", "智能体自主决策（夸大）"],
  ["353420e4b8aae68ea5e58fa3", "后端 54 接口归个人（归属不实）"],
  ["3534e4b8aae68ea5e58fa3", "后端 54 接口归个人（归属不实）"],
  ["e4bf9de5ba95e4ba8ce7ad89e5a596", "保底二等奖（无官方记录）"],
  ["31323220e4b8aae6b58be8af95", "测试数 122（口径已更新为 130+）"],
  ["313232e4b8aae6b58be8af95", "测试数 122（口径已更新为 130+）"],
];

const TEXT_EXT = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".mjs",
  ".css",
  ".html",
  ".json",
  ".txt",
  ".md",
  ".svg",
  ".xml",
]);

const SCAN_DIRS = ["src", "public", "out"];

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (TEXT_EXT.has(name.slice(name.lastIndexOf(".")))) out.push(p);
  }
  return out;
}

const files = SCAN_DIRS.filter((d) => existsSync(join(ROOT, d))).flatMap((d) =>
  walk(join(ROOT, d)),
);

const decode = (hex: string) => Buffer.from(hex, "hex").toString("utf8");

const findings: string[] = [];

for (const file of files) {
  const rel = relative(ROOT, file).split(sep).join("/");
  const text = readFileSync(file, "utf8");
  const lower = text.toLowerCase();

  for (const [hex, label] of [...SECRET_PATTERNS, ...CLAIM_PATTERNS]) {
    const needle = decode(hex).toLowerCase();
    if (needle && lower.includes(needle)) {
      findings.push(`禁串  ${rel}  ←  ${label}`);
    }
  }
}

/* ---------- 图示纪律：截图必须先剥元数据，且不得内嵌禁串 ---------- */

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);
/** PNG 里可能带作者/账号/GPS 的辅助块，截图入站前必须剥净 */
const PNG_META_CHUNKS = new Set(["tEXt", "iTXt", "zTXt", "eXIf"]);
/** 单图软上限，超过只提示不拦截 */
const SOFT_BYTES = 1024 * 1024;

function imageFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) imageFiles(p, out);
    else if (IMAGE_EXT.has(name.slice(name.lastIndexOf(".")))) out.push(p);
  }
  return out;
}

const heavy: string[] = [];
let scannedImages = 0;
for (const dir of ["public", "out"]) {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) continue;
  for (const file of imageFiles(abs)) {
    const rel = relative(ROOT, file).split(sep).join("/");
    scannedImages++;
    if (file.endsWith(".png")) {
      const b = readFileSync(file);
      let o = 8;
      while (o + 8 <= b.length) {
        const len = b.readUInt32BE(o);
        const type = b.slice(o + 4, o + 8).toString("ascii");
        if (PNG_META_CHUNKS.has(type)) {
          findings.push(`图示  ${rel}  ←  含 ${type} 元数据块，发布前必须剥离`);
        }
        if (type === "IEND" || !len) break;
        o += 12 + len;
      }
    }
    const buf = readFileSync(file);
    // JPEG 的元数据藏在 APP1 段（FFE1），里面通常是 EXIF：机身、镜头、GPS、原始文件名。
    // 真实照片入站前必须重编码剥净，所以这条和 PNG 的辅助块检查同等重要。
    if (/\.(jpe?g)$/i.test(rel)) {
      for (let i = 0; i + 1 < buf.length; i++) {
        if (buf[i] === 0xff && buf[i + 1] === 0xe1) {
          findings.push(`图示  ${rel}  ←  含 JPEG APP1/EXIF 段，发布前必须重编码剥离`);
          break;
        }
      }
    }
    for (const [hex, label] of SECRET_PATTERNS) {
      const needle = decode(hex);
      if (!/^[\x20-\x7e]+$/.test(needle)) continue;
      if (
        buf.includes(Buffer.from(needle, "utf8")) ||
        buf.includes(Buffer.from(needle.toLowerCase(), "utf8"))
      ) {
        findings.push(`禁串  ${rel}  ←  ${label}（内嵌于图片字节）`);
      }
    }
    if (buf.length > SOFT_BYTES) {
      heavy.push(`${rel} ${(buf.length / 1024 / 1024).toFixed(2)} MB`);
    }
  }
}

/* ---------- 版式纪律：《设计规范.md》v2.0 的可执行部分 ---------- */

/** v2.0 放行圆角、阴影与 backdrop-filter（吸顶导航需要），仍然禁止的只有这三种 */
const FORBIDDEN_DECOR = ["linear-gradient", "radial-gradient", "text-shadow"];
/** 单一强调色 + 泥褐次级色 + 暖中性色，其余色值一律视为违规 */
const ALLOWED_HEX = new Set([
  "#f6f3ec",
  "#fcfaf5",
  "#23261f",
  "#6d7066",
  "#e0dbcd",
  "#55705b",
  "#e6ebe2",
  "#8b7a63",
  "#000000", // Next 自带 reset 的透明黑（#0006 之类），不是本站选的色
  "#ffffff",
]);

const cssFiles = files.filter((f) => f.endsWith(".css"));
for (const file of cssFiles) {
  const rel = relative(ROOT, file).split(sep).join("/");
  // 注释里的词是写给维护者看的约束，不是样式本身
  const text = readFileSync(file, "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );

  for (const bad of FORBIDDEN_DECOR) {
    if (text.includes(bad)) findings.push(`装饰  ${rel}  ←  ${bad}`);
  }

  for (const m of text.matchAll(/font-weight\s*:\s*([0-9a-z]+)/g)) {
    if (!["400", "500", "700"].includes(m[1])) {
      findings.push(`字重  ${rel}  ←  font-weight: ${m[1]}（只允许 400/500/700）`);
    }
  }

  for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    const v = m[0].toLowerCase();
    // 压缩器会把 rgba() 写成带 alpha 的 hex；透明度不算换色，只比 RGB。
    // #rgb / #rgba 需先展开成 #rrggbb。
    let rgb: string;
    if (v.length === 9) rgb = v.slice(0, 7);
    else if (v.length === 7) rgb = v;
    else if (v.length === 4 || v.length === 5) {
      const d = v.slice(1);
      rgb = `#${d[0]}${d[0]}${d[1]}${d[1]}${d[2]}${d[2]}`;
    } else continue;
    if (!ALLOWED_HEX.has(rgb)) {
      findings.push(`色值  ${rel}  ←  ${m[0]}（不在允许色板内）`);
    }
  }
}

/* ---------- 报告 ---------- */

console.log(
  `扫描 ${files.length} 个文本文件（${SCAN_DIRS.join(", ")}），${scannedImages} 张图片`,
);
if (heavy.length) {
  console.log("提示：以下图片超过 1 MB，建议压缩后发布");
  for (const h of heavy) console.log("  · " + h);
}
if (findings.length) {
  for (const f of findings) console.error(f);
  console.error(`\n未通过：${findings.length} 项`);
  process.exit(1);
}
console.log("通过：无禁串、图示无元数据、无装饰性样式、色板与字重符合规范");

