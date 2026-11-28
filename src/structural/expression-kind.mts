import {exprType} from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange} from '../owl/OWLExpressions.mjs';

type Expression = ClassExpression | DataRange;
/** Correlate a known model union with its visitor tag, including parser tag aliases. */
export function hasExpressionType<Value extends Expression, K extends Value['type']>(value: Value, kind: K, ...alternatives: K[]): value is Value & {readonly type: K} {
  const actual = exprType(value);
  return actual === kind || alternatives.some(candidate => actual === candidate);
}
export function expressionWithType<Value extends Expression, K extends Value['type']>(value: Value, kind: K, ...alternatives: K[]): Value & {readonly type: K} {
  if (hasExpressionType(value, kind, ...alternatives)) return value;
  throw new TypeError('Expression visitor tag mismatch');
}
