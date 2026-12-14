/* Audit inline formatting in every question, option and explanation. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dataDir = path.join(__dirname, '..', 'data');
const context = { window: {} };
vm.createContext(context);
for (const file of fs.readdirSync(dataDir).filter((name) => name.endsWith('.js'))) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, file), 'utf8'), context, { filename: file });
}

const questions = Object.values(context.window).flatMap((value) => Array.isArray(value) ? value : []);
const report = {
  questions: questions.length,
  inlineFields: 0,
  codeSpans: 0,
  mathSpans: 0,
  oddDollarFields: 0,
  nestedFields: 0,
  VietnameseInsideCode: 0,
  rawPowerOutsideMath: 0,
  rawRadixOutsideMath: 0,
  bareHtmlOutsideCode: 0
};

for (const question of questions) {
  const fields = [question.question, question.explanation, ...(question.options || []).filter((value) => !value.includes('\n'))];
  for (const value of fields) {
    const text = String(value || '');
    report.inlineFields += 1;
    report.codeSpans += [...text.matchAll(/`[^`\n]*`/g)].length;
    report.mathSpans += [...text.matchAll(/\$[^$\n]+\$/g)].length;
    if ((text.match(/\$/g) || []).length % 2) report.oddDollarFields += 1;
    if ([...text.matchAll(/`([^`\n]*)`/g)].some((match) => match[1].includes('$')) ||
        [...text.matchAll(/\$([^$\n]+)\$/g)].some((match) => match[1].includes('`'))) report.nestedFields += 1;
    if ([...text.matchAll(/`([^`\n]*)`/g)].some((match) => !match[1].startsWith('<') && /[À-ỹ]/.test(match[1]))) report.VietnameseInsideCode += 1;
    const outside = text.replace(/`[^`\n]*`|\$[^$\n]+\$/g, '');
    if (/(?<![\w$])\w+\^\w+/.test(outside)) report.rawPowerOutsideMath += 1;
    if (/(?<![\w$])(?:[01]{2,}|\d+)_(?:2|10)(?![\w$])/.test(outside)) report.rawRadixOutsideMath += 1;
    if (/<\/?[A-Za-z][^>]*>/.test(outside)) report.bareHtmlOutsideCode += 1;
  }
}

console.log(JSON.stringify(report, null, 2));
