const fs = require("fs");
const path = require("path");
const postcss = require("postcss");

const ROOT = "C:/Users/Lenovo/Documents/Default Project";
const PARTS = path.join(ROOT, "mounes-site/tmp/rendered/pages-parts");
const OUT = path.join(ROOT, "mounes-next/app/styles");
fs.mkdirSync(OUT, { recursive: true });

function scopeFile(src, outFile, scope) {
  const css = fs.readFileSync(path.join(PARTS, src), "utf8");
  const root = postcss.parse(css);
  const keyframes = [];
  const unscoped = [];

  root.walkAtRules((at) => {
    if (at.name.toLowerCase().endsWith("keyframes")) keyframes.push(at.params);
  });

  root.walkRules((rule) => {
    const parent = rule.parent;
    if (parent && parent.type === "atrule" && /keyframes$/.test(parent.name.toLowerCase())) return;

    rule.selectors = rule.selectors.map((sel) => {
      const s = sel.trim();
      if (!s) return s;
      if (s.startsWith(":root")) return s.replace(":root", scope);
      if (s.startsWith("html") || s.startsWith("body")) {
        unscoped.push(s);
        return s;
      }
      if (s === scope || s.startsWith(scope + " ") || s.startsWith(scope + ".") || s.startsWith(scope + ":")) {
        return s;
      }
      if (!s.startsWith(".")) unscoped.push(s);
      return scope + " " + s;
    });
  });

  fs.writeFileSync(path.join(OUT, outFile), root.toString(), "utf8");
  console.log("wrote", outFile, "keyframes:", [...new Set(keyframes)], "unscoped:", [...new Set(unscoped)]);
}

scopeFile("cart-style-0.css", "cart.css", ".m-cart-page");

// menu css: only need to check, no scoping (already scoped)
const menuCss = fs.readFileSync(path.join(PARTS, "menu-style-0.css"), "utf8");
const menuRoot = postcss.parse(menuCss);
const menuKeyframes = [];
const menuOutside = [];
menuRoot.walkAtRules((at) => {
  if (at.name.toLowerCase().endsWith("keyframes")) menuKeyframes.push(at.params);
});
menuRoot.walkRules((rule) => {
  const parent = rule.parent;
  if (parent && parent.type === "atrule" && /keyframes$/.test(parent.name.toLowerCase())) return;
  for (const sel of rule.selectors) {
    const s = sel.trim();
    if (!s.startsWith(".m-menu") && !s.startsWith(":root") && !s.startsWith(".m-menu-page")) {
      menuOutside.push(s);
    }
  }
});
console.log("menu keyframes:", [...new Set(menuKeyframes)]);
console.log("menu selectors outside .m-menu:", [...new Set(menuOutside)]);
fs.writeFileSync(path.join(OUT, "menu.css"), menuCss, "utf8");
console.log("wrote menu.css");
