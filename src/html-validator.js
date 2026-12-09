
const fs = require('node:fs');

function validateHtml(filePath, readFile = fs.readFileSync) {
  const html = readFile(filePath, 'utf8');

  return {
    hasCharset: /<meta charset="utf-8">/i.test(html),
    hasTitle: /<title>[^<]+<\/title>/i.test(html),
    hasBody: /<body[^>]*>/i.test(html)
  };
}

module.exports = { validateHtml };
