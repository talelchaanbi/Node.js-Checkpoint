const generator = require("generate-password");

// Allow the user to override the default length with `node password-generator.js 16`.
const lengthArg = Number(process.argv[2]);
const length = Number.isFinite(lengthArg) && lengthArg > 0 ? lengthArg : 12;

// Generate a strong password mixing all character classes in strict mode.
const password = generator.generate({
  length,
  numbers: true,
  uppercase: true,
  lowercase: true,
  symbols: true,
  strict: true
});

console.log(`Generated password (${length} chars): ${password}`);
