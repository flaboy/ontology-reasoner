import {existsSync} from 'node:fs';
import {readFile, readdir} from 'node:fs/promises';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import ts from 'typescript';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const sourceDirectories = ['src', 'test', 'scripts', 'bin', 'examples', 'types'];
interface Violation {file: string; line: number; rule: string}
const violations: Violation[] = [];
let implementationFiles = 0;
let legacyJavaScriptFiles = 0;
async function scan(directory: string): Promise<void> {
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) { await scan(absolute); continue; }
    const file = relative(root, absolute).replaceAll('\\', '/');
    if (/\.(?:[cm]?js|jsx)$/.test(file)) {
      legacyJavaScriptFiles++;
      violations.push({file, line: 1, rule: 'handwritten-javascript'});
      continue;
    }
    if (!/\.[cm]?ts$/.test(file)) continue;
    if (/\.d\.[cm]?ts$/.test(file)) {
      violations.push({file, line: 1, rule: 'handwritten-declaration'});
      continue;
    }
    implementationFiles++;
    const content = await readFile(absolute, 'utf8');
    const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true);
    const report = (node: ts.Node, rule: string): void => {
      violations.push({file, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1, rule});
    };
    function unwrap(node: ts.Expression): ts.Expression {
      return ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node;
    }
    function visit(node: ts.Node): void {
      if (node.kind === ts.SyntaxKind.AnyKeyword) report(node, 'explicit-any');
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) &&
          ['require', 'createRequire'].includes(node.expression.text)) report(node, 'untyped-commonjs-boundary');
      if (ts.isAsExpression(node) && ts.isAsExpression(unwrap(node.expression))) report(node, 'double-type-assertion');
      ts.forEachChild(node, visit);
    }
    visit(source);
    // Scan comments through the lexer so fixtures containing these strings are not mistaken for directives.
    const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, ts.LanguageVariant.Standard, content);
    for (let token = scanner.scan(); token !== ts.SyntaxKind.EndOfFileToken; token = scanner.scan()) {
      if (token !== ts.SyntaxKind.SingleLineCommentTrivia && token !== ts.SyntaxKind.MultiLineCommentTrivia) continue;
      const comment = scanner.getTokenText();
      const line = source.getLineAndCharacterOfPosition(scanner.getTokenPos()).line + 1;
      if (/@ts-(ignore|nocheck)\b/.test(comment)) violations.push({file, line, rule: 'disabled-type-check'});
      if (/@ts-expect-error\b/.test(comment) &&
          !(file === 'test/native/types.fixture.mts' && comment.includes('negative type oracle'))) {
        violations.push({file, line, rule: 'unapproved-type-suppression'});
      }
    }
  }
}
for (const directory of sourceDirectories) if(existsSync(join(root, directory)))await scan(join(root, directory));
const inventoryOnly = process.argv.includes('--inventory');
console.log(JSON.stringify({scope: '@flaboy/ontology-reasoner', compliant: violations.length === 0,
  inventoryOnly, implementationFiles, legacyJavaScriptFiles, violations}, null, 2));
if (!inventoryOnly && violations.length > 0) process.exitCode = 1;
