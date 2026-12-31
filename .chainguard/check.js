const fs = require("fs");

// 1. Read app.js
const code = fs.readFileSync("app.js", "utf8");

// 2. Check if someone wrote a hardcoded password/key
if (code.includes("SECRET_123")) {
  console.error("FAIL in app.js: Do not hardcode SECRET_123!");
  process.exit(1); // <-- Exit 1 tells GitHub: RED X (FAIL)
}

// 3. Otherwise, everything is fine
console.log("PASS: No secret found.");
process.exit(0); // <-- Exit 0 tells GitHub: GREEN CHECK (PASS)