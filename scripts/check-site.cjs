const fs = require("fs");
const path = require("path");

const root = process.cwd();
const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith(".html"));
const referenced = [];
const missing = [];

function isExternal(value) {
  return /^(https?:|mailto:|tel:|#)/.test(value);
}

function checkReference(from, value) {
  if (!value || isExternal(value)) {
    return;
  }

  const cleaned = value.split("#")[0].split("?")[0];
  if (!cleaned) {
    return;
  }

  const routeMap = {
    "/": "index.html",
    "/commercial": "commercial.html",
    "/owners-rep": "owners-rep.html",
    "/residential": "residential.html",
    "/contact": "contact.html",
  };
  const mapped = routeMap[cleaned] || cleaned.replace(/^\.\.\/assets\//, "assets/");
  const target = path.resolve(root, mapped.replace(/^\/+/, ""));
  referenced.push({ from, value: cleaned });

  if (!fs.existsSync(target)) {
    missing.push({ from, value: cleaned });
  }
}

for (const file of htmlFiles) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  for (const match of text.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
    checkReference(file, match[1]);
  }
  for (const match of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    checkReference(file, match[1]);
  }
}

const cssFiles = referenced
  .filter((item) => item.value.endsWith(".css"))
  .map((item) => item.value);

for (const cssFile of cssFiles) {
  const cssPath = path.join(root, cssFile);
  if (!fs.existsSync(cssPath)) {
    continue;
  }

  const text = fs.readFileSync(cssPath, "utf8");
  for (const match of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    const value = match[1];
    if (isExternal(value)) {
      continue;
    }

    const target = path.resolve(path.dirname(cssPath), value);
    referenced.push({ from: cssFile, value });
    if (!fs.existsSync(target)) {
      missing.push({ from: cssFile, value });
    }
  }
}

const contact = fs.readFileSync(path.join(root, "contact.html"), "utf8");
const hasWeb3Forms = contact.includes("https://api.web3forms.com/submit");
const hasPlaceholder = contact.includes("REPLACE_WITH_YOUR_WEB3FORMS_ACCESS_KEY");

console.log(JSON.stringify({
  htmlFiles,
  checkedReferences: referenced.length,
  missing,
  web3FormsEndpoint: hasWeb3Forms,
  web3FormsPlaceholder: hasPlaceholder,
}, null, 2));

if (missing.length || !hasWeb3Forms) {
  process.exit(1);
}
