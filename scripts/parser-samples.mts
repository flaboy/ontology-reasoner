import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
/** Locate optional parser fixtures using the installed package's exported manifest. */
export function parserSamples(): string {
  const packageName = '@skaterqiang/protege-js';
  return join(dirname(fileURLToPath(import.meta.resolve(packageName + '/package.json'))), 'sample', 'ontologies');
}
