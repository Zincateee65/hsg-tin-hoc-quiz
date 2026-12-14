/* Normalize inline code/math in the question bank without touching code blocks or SVG. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATA_DIR = path.join(__dirname, '..', 'data');
const files = fs.readdirSync(DATA_DIR).filter((name) => name.endsWith('.js')).sort();
const context = { window: {} };
vm.createContext(context);
for (const file of files) {
  vm.runInContext(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'), context, { filename: file });
}

const genericCode = new Set([
  'HTML', 'CSS', 'SQL', 'RAM', 'CPU', 'ROM', 'SSD', 'HDD', 'USB', 'URL',
  'HTTP', 'HTTPS', 'Wi-Fi', 'Internet', 'Cloud', 'CSDL', 'OTP'
]);
const fixedCode = new Set([
  'if', 'else', 'elif', 'for', 'while', 'def', 'return', 'int', 'float', 'bool',
  'string', 'cout', 'cin', 'print', 'input', 'True', 'False', 'None', 'break',
  'continue', 'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'XOR', 'PRIMARY',
  'FOREIGN', 'KEY', 'UNIQUE', 'NULL', 'INT', 'VARCHAR', 'DATE', 'INSERT',
  'UPDATE', 'DELETE', 'CREATE', 'TABLE', 'ORDER', 'GROUP', 'BY', 'HAVING',
  'BETWEEN', 'VALUES', 'color', 'background-color', 'background', 'font-size',
  'font-family', 'font-weight', 'font-style', 'text-align', 'text-decoration',
  'line-height', 'margin', 'padding', 'border', 'border-collapse', 'display',
  'width', 'height', 'list-style-type'
]);
const staticCode = new Set([
  'range', 'pow', 'abs', 'round', 'len', 'append', 'split', 'join', 'type',
  'href', 'src', 'alt', 'type', 'class', 'id', 'style', 'start', 'rows', 'cols',
  'font-family', 'font-size', 'font-weight', 'font-style', '16px', '18px',
  '#ff0000', '.menu', '#banner'
]);

const arrays = Object.entries(context.window).filter(([, value]) => Array.isArray(value));
const technicalFromData = new Set();
for (const [, questions] of arrays) {
  for (const question of questions) {
    for (const value of [question.question, question.explanation, ...(question.options || [])]) {
      for (const match of String(value || '').matchAll(/`([^`\n]*)`/g)) {
        const token = match[1].trim();
        if (!genericCode.has(token) && (/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(token) || /^<[^>]+>$/.test(token))) {
          technicalFromData.add(token);
        }
      }
    }
  }
}
const codeWords = [...new Set([...fixedCode, ...staticCode, ...technicalFromData])]
  .filter((word) => !genericCode.has(word))
  .sort((a, b) => b.length - a.length);

function protect(text, removeGeneric = false) {
  const saved = [];
  const protectedText = String(text).replace(/`[^`\n]*`|\$[^$\n]+\$/g, (token) => {
    if (removeGeneric && token.startsWith('`') && genericCode.has(token.slice(1, -1).trim())) {
      return token.slice(1, -1);
    }
    const id = `\u0000FMT${saved.length}\u0000`;
    saved.push(token);
    return id;
  });
  return { protectedText, saved };
}

function restore(text, saved) {
  return String(text).replace(/\u0000FMT(\d+)\u0000/g, (_, index) => saved[Number(index)]);
}

function normalizeMath(text) {
  return text
    .replace(/(?<![\w$])((?:\d+|[A-Za-z])\s*\^\s*(?:\([^()]+\)|\{[^{}]+\}|-?[A-Za-z0-9]+))(?![\w$])/g, (_, expr) => `$${expr.replace(/\s*\^\s*/, '^')}$`)
    .replace(/(?<![\w$])([01]{2,})\s*_\s*(2)(?![\w$])/g, (_, number, base) => `$${number}_{${base}}$`)
    .replace(/(?<![\w$])(\d{2,})\s*_\s*(10)(?![\w$])/g, (_, number, base) => `$${number}_{${base}}$`)
    .replace(/(?<![\w$])([01]{2,})\s*\(\s*(2)\s*\)(?![\w$])/g, (_, number, base) => `$${number}_{${base}}$`)
    .replace(/(?<![\w$])(\d{2,})\s*\(\s*(10)\s*\)(?![\w$])/g, (_, number, base) => `$${number}_{${base}}$`)
    .replace(/(?<![\w$])((?:\d+|[A-Za-z])\s*(?:<=|>=|!=|<|>)\s*(?:\d+|[A-Za-z])(?:\s*(?:<=|>=|<|>)\s*(?:\d+|[A-Za-z]))?)(?![\w$])/g, (_, expr) => `$${expr.replace(/<=/g, '\\le ').replace(/>=/g, '\\ge ').replace(/!=/g, '\\ne ')}$`);
}

function normalizeValue(value) {
  if (typeof value !== 'string' || !value) return value;
  // Repair an earlier over-eager radix pass: a base-2 numeral cannot contain
  // digits 2-9 (ordinary values such as 2 and 5 must remain ordinary text).
  value = value.replace(/\$(\d*[2-9]\d*)_\{2\}\$/g, '$1');
  // Start from raw code contents so repeated runs can merge fragmented spans
  // such as `p` = 1 into the canonical `p = 1` expression.
  value = value.replace(/``+/g, '`').replace(/<[^>\n]*>/g, (tag) => tag.replace(/`/g, ''));
  // A previous pass could mistake the “<p>” in an HTML tag for a comparison.
  // Recover that literal tag before the next math pass.
  value = value.replace(/\$([^$\n<]*)\s*<\s*\/?([A-Za-z][A-Za-z0-9-]*)\s*\$(?=>)/g, '$1<$2');
  value = value.replace(/`([^`\n]*)`/g, '$1');
  // Generic technology names are prose, not source-code identifiers. Existing
  // code/math spans are masked before any automatic additions are attempted.
  let { protectedText, saved } = protect(value, true);
  // Mask complete HTML tags first, including their attributes, so a quote or
  // attribute name is never split into a nested inline-code span.
  protectedText = protectedText.replace(/<\/?[A-Za-z][^<>\n]*>/g, (tag) => `\`${tag}\``);
  ({ protectedText, saved } = maskNewCode(protectedText, saved));
  const multiWordCode = /(?<![\p{L}\p{N}_])(PRIMARY\s+KEY|FOREIGN\s+KEY|NOT\s+NULL|ORDER\s+BY|GROUP\s+BY|INNER\s+JOIN|LEFT\s+JOIN|RIGHT\s+JOIN|INSERT\s+INTO|DELETE\s+FROM|CREATE\s+TABLE|ALTER\s+TABLE|DROP\s+TABLE)(?![\p{L}\p{N}_])/gu;
  protectedText = protectedText.replace(multiWordCode, (expression) => `\`${expression}\``);
  ({ protectedText, saved } = maskNewCode(protectedText, saved));
  protectedText = protectedText.replace(/(?<![\p{L}\p{N}_])(?:\.[A-Za-z][A-Za-z0-9_-]*|#[A-Za-z][A-Za-z0-9_-]*)(?![\p{L}\p{N}_])/gu, (selector) => `\`${selector}\``);
  ({ protectedText, saved } = maskNewCode(protectedText, saved));
  // Preserve common source expressions as one code span. This runs before
  // identifier wrapping so `x % 2 == 0` does not become fragmented markup.
  const codeExpression = /(?<![\p{L}\p{N}_])([A-Za-z_][A-Za-z0-9_]*\s*(?:==|!=|<=|>=|%=|\+=|-=|\*=|\/=|\/\/=|=)\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\d+(?:\.\d+)?|'[^'\n]*'|"[^"\n]*")(?:\s*(?:\+|-|\*|\/|%|\/\/)\s*(?:[A-Za-z_][A-Za-z0-9_]*|-?\d+(?:\.\d+)?))*)(?![\p{L}\p{N}_])/gu;
  protectedText = protectedText.replace(codeExpression, (expression) => `\`${expression}\``);
  protectedText = protectedText.replace(/(?<![\p{L}\p{N}_])([A-Za-z_][A-Za-z0-9_]*\s*%\s*\d+\s*(?:==|!=|=)\s*\d+)(?![\p{L}\p{N}_])/gu, (expression) => `\`${expression}\``);
  protectedText = protectedText.replace(/(?<![\p{L}\p{N}_])([A-Za-z_][A-Za-z0-9_]*\([^()\n]{0,80}\))(?![\p{L}\p{N}_])/gu, (expression) => `\`${expression}\``);
  ({ protectedText, saved } = maskNewCode(protectedText, saved));
  protectedText = normalizeMath(protectedText);
  ({ protectedText: protectedText, saved: saved } = maskNewMath(protectedText, saved));

  // Technical words that are commonly left bare. HTML tags were masked above.
  if (codeWords.length) {
    const wordPattern = new RegExp(`(?<![\\p{L}\\p{N}_])(${codeWords.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}_])`, 'gu');
    protectedText = protectedText.replace(wordPattern, (word) => `\`${word}\``);
  }

  // Restore the intended arithmetic wording in the one legacy explanation
  // that an earlier radix heuristic had split around “5(2)”.
  protectedText = protectedText.replace(
    /1 đến 5\+ 4 \+ 6 \+ 8 \+ 10 = 30\)/g,
    '1 đến 5, nên tổng là 1*2 + 2*2 + 3*2 + 4*2 + 5*2 = 30)'
  );

  return restore(protectedText, saved);
}

function maskNewMath(text, saved) {
  const masked = String(text).replace(/\$[^$\n]+\$/g, (token) => {
    const id = `\u0000FMT${saved.length}\u0000`;
    saved.push(token);
    return id;
  });
  return { protectedText: masked, saved };
}

function maskNewCode(text, saved) {
  const masked = String(text).replace(/`[^`\n]*`/g, (token) => {
    const id = `\u0000FMT${saved.length}\u0000`;
    saved.push(token);
    return id;
  });
  return { protectedText: masked, saved };
}

let removedCode = 0;
let addedCode = 0;
let addedMath = 0;
function transform(value) {
  const before = String(value || '');
  const after = normalizeValue(before);
  const beforeCode = [...before.matchAll(/`[^`\n]*`/g)].length;
  const afterCode = [...after.matchAll(/`[^`\n]*`/g)].length;
  removedCode += [...before.matchAll(/`([^`\n]*)`/g)].filter((m) => genericCode.has(m[1].trim())).length;
  addedCode += Math.max(0, afterCode - beforeCode);
  addedMath += Math.max(0, [...after.matchAll(/\$[^$\n]+\$/g)].length - [...before.matchAll(/\$[^$\n]+\$/g)].length);
  return after;
}

function identifiersFromCode(question) {
  const source = [question.code, ...(question.options || []).filter((option) => option.includes('\n'))].join('\n');
  const ignored = new Set([...fixedCode, ...staticCode, 'and', 'or', 'not', 'in', 'is', 'from', 'as']);
  return [...new Set((source.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) || []).filter((token) =>
    !ignored.has(token) && (token.length === 1 || token.includes('_') || /[a-z][A-Z]/.test(token))
  ))].sort((a, b) => b.length - a.length);
}

function normalizeQuestionIdentifiers(value, identifiers) {
  if (typeof value !== 'string' || !value || !identifiers.length) return value;
  let { protectedText, saved } = protect(value);
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_])(${identifiers.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?![\\p{L}\\p{N}_])`, 'gu');
  protectedText = protectedText.replace(pattern, (token) => `\`${token}\``);
  return restore(protectedText, saved);
}

const outputFiles = new Map();
for (const file of files) {
  const match = fs.readFileSync(path.join(DATA_DIR, file), 'utf8').match(/window\.(TOPIC\d+)\s*=/);
  if (match) outputFiles.set(match[1], file);
}

for (const [globalName, questions] of arrays) {
  for (const question of questions) {
    for (const field of ['question', 'explanation']) question[field] = transform(question[field]);
    question.options = (question.options || []).map((option) => option.includes('\n') ? option : transform(option));
    const identifiers = identifiersFromCode(question);
    for (const field of ['question', 'explanation']) question[field] = normalizeQuestionIdentifiers(question[field], identifiers);
    question.options = (question.options || []).map((option) => option.includes('\n') ? option : normalizeQuestionIdentifiers(option, identifiers));
  }
  const file = path.join(DATA_DIR, outputFiles.get(globalName));
  const source = `window.${globalName} = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(file, source, 'utf8');
}

console.log(JSON.stringify({ files: files.length, questions: arrays.reduce((sum, [, qs]) => sum + qs.length, 0), removedCode, addedCode, addedMath }, null, 2));
