const fs = require("fs");
const path = require("path");

const line = "Airnya sama, harganya yang berubah: di warung Rp5.000, di bandara botol yang sama Rp45.000 \u2014 pengkhianatan.";

if (!line || line.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (!line.endsWith("pengkhianatan.")) {
  throw new Error("entry must end with the verdict word");
}
const encoded = Buffer.from(line, "utf8");
if (encoded.toString("utf8") !== line) {
  throw new Error("entry must be valid UTF-8");
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, encoded);
fs.chmodSync(outFile, 0o644);

const readBack = fs.readFileSync(outFile, "utf8");
if (readBack !== line) {
  throw new Error("output content does not match entry");
}
const mode = fs.statSync(outFile).mode & 0o777;
if (mode !== 0o644) {
  throw new Error("output permission must be 0644, got " + mode.toString(8));
}
console.log("wrote " + outFile + " (" + line.length + " chars)");
