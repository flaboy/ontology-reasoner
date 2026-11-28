// ---------------------------------------------------------------------------
// structural/ExpressionManager.mts — NNF, complement-NNF and simplification for
// OWL 2 class expressions and data ranges.
//
// A direct port of org.semanticweb.HermiT.structural.ExpressionManager. The
// Java version uses six OWL API visitors; here they are six recursive functions
// dispatched on `exprType(e)`, which also lets them consume protege-js objects
// (same shapes, different classes).
//
//   getNNF(d)            — negation normal form: negations pushed to atoms.
//   getComplementNNF(d)  — NNF of ¬d, computed without building the complement.
//   getSimplified(d)     — algebraic simplification (Thing/Nothing absorption,
//                          HasValue → SomeValuesFrom∘OneOf, ExactCard → Min⊓Max,
//                          MinCard 1 → SomeValuesFrom, MaxCard 0 → AllValuesFrom¬,
//                          double-negation elimination, n-ary flattening).
// ---------------------------------------------------------------------------

import * as E from '../owl/OWLExpressions.mjs';
import type {ClassExpression, DataRange} from '../owl/OWLExpressions.mjs';
import {expressionWithType, hasExpressionType} from './expression-kind.mjs';
export {structuralKey} from '../owl/OWLExpressions.mjs';

const {
  ClassExpressionType: T,
  exprType, isOWLThing, isOWLNothing, isTopDatatype, isBottomDataRange,
  operandOf, operandsOf, cardinalityFiller
} = E;

// ===========================================================================
// NNF
// ===========================================================================

export function getNNF(d: ClassExpression): ClassExpression;
export function getNNF(d: null): null;
export function getNNF(d: undefined): undefined;
export function getNNF(d: ClassExpression | null | undefined): ClassExpression | null | undefined;
export function getNNF(d: ClassExpression | null | undefined): ClassExpression | null | undefined {
  if (d === null || d === undefined) return d;
  switch (exprType(d)) {
    case T.OWL_CLASS:
    case T.DATATYPE:
    case T.OBJECT_ONE_OF:
    case T.DATA_ONE_OF:
    case T.DATA_HAS_VALUE:
      return d;

    case T.OBJECT_INTERSECTION_OF: {
      const expression = expressionWithType(d, T.OBJECT_INTERSECTION_OF);
      return E.objectIntersectionOf(operandsOf(expression).map(getNNF));
    }
    case T.OBJECT_UNION_OF: {
      const expression = expressionWithType(d, T.OBJECT_UNION_OF);
      return E.objectUnionOf(operandsOf(expression).map(getNNF));
    }
    case T.OBJECT_COMPLEMENT_OF: {
      const expression = expressionWithType(d, T.OBJECT_COMPLEMENT_OF);
      return getComplementNNF(operandOf(expression));
    }
    case T.OBJECT_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_SOME_VALUES_FROM);
      return E.objectSomeValuesFrom(expression.property, getNNF(expression.filler));
    }
    case T.OBJECT_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_ALL_VALUES_FROM);
      return E.objectAllValuesFrom(expression.property, getNNF(expression.filler));
    }
    case T.OBJECT_HAS_VALUE: {
      const expression = expressionWithType(d, T.OBJECT_HAS_VALUE);
      return E.objectHasValue(expression.property, expression.value !== undefined ? expression.value : expression.filler);
    }
    case T.OBJECT_HAS_SELF: {
      const expression = expressionWithType(d, T.OBJECT_HAS_SELF);
      return E.objectHasSelf(expression.property);
    }
    case T.OBJECT_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MIN_CARDINALITY);
      return E.objectMinCardinality(expression.cardinality, expression.property, getNNF(cardinalityFiller(expression, false)));
    }
    case T.OBJECT_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MAX_CARDINALITY);
      return E.objectMaxCardinality(expression.cardinality, expression.property, getNNF(cardinalityFiller(expression, false)));
    }
    case T.OBJECT_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_EXACT_CARDINALITY);
      return E.objectExactCardinality(expression.cardinality, expression.property, getNNF(cardinalityFiller(expression, false)));
    }
    case T.DATA_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_SOME_VALUES_FROM);
      return E.dataSomeValuesFrom(expression.property, getDataRangeNNF(expression.filler));
    }
    case T.DATA_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_ALL_VALUES_FROM);
      return E.dataAllValuesFrom(expression.property, getDataRangeNNF(expression.filler));
    }
    case T.DATA_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MIN_CARDINALITY);
      return E.dataMinCardinality(expression.cardinality, expression.property, getDataRangeNNF(cardinalityFiller(expression, true)));
    }
    case T.DATA_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MAX_CARDINALITY);
      return E.dataMaxCardinality(expression.cardinality, expression.property, getDataRangeNNF(cardinalityFiller(expression, true)));
    }
    case T.DATA_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_EXACT_CARDINALITY);
      return E.dataExactCardinality(expression.cardinality, expression.property, getDataRangeNNF(cardinalityFiller(expression, true)));
    }
    default:
      return d;
  }
}

export function getDataRangeNNF(dr: DataRange): DataRange;
export function getDataRangeNNF(dr: null): null;
export function getDataRangeNNF(dr: undefined): undefined;
export function getDataRangeNNF(dr: DataRange | null | undefined): DataRange | null | undefined;
export function getDataRangeNNF(dr: DataRange | null | undefined): DataRange | null | undefined {
  if (dr === null || dr === undefined) return dr;
  switch (exprType(dr)) {
    case T.DATATYPE:
    case T.DATA_ONE_OF:
    case T.DATATYPE_RESTRICTION:
      return dr;
    case T.DATA_COMPLEMENT_OF: {
      const expression = expressionWithType(dr, T.DATA_COMPLEMENT_OF);
      return getDataRangeComplementNNF(operandOf(expression));
    }
    case T.DATA_INTERSECTION_OF: {
      const expression = expressionWithType(dr, T.DATA_INTERSECTION_OF);
      return E.dataIntersectionOf(operandsOf(expression).map(getDataRangeNNF));
    }
    case T.DATA_UNION_OF: {
      const expression = expressionWithType(dr, T.DATA_UNION_OF);
      return E.dataUnionOf(operandsOf(expression).map(getDataRangeNNF));
    }
    default:
      return dr;
  }
}

// ===========================================================================
// Complement NNF
// ===========================================================================

export function getComplementNNF(d: ClassExpression): ClassExpression;
export function getComplementNNF(d: null): null;
export function getComplementNNF(d: undefined): undefined;
export function getComplementNNF(d: ClassExpression | null | undefined): ClassExpression | null | undefined;
export function getComplementNNF(d: ClassExpression | null | undefined): ClassExpression | null | undefined {
  if (d === null || d === undefined) return d;
  switch (exprType(d)) {
    case T.OWL_CLASS:
      if (isOWLThing(d)) return E.owlNothing();
      if (isOWLNothing(d)) return E.owlThing();
      return E.objectComplementOf(d);

    case T.OBJECT_INTERSECTION_OF: {
      const expression = expressionWithType(d, T.OBJECT_INTERSECTION_OF);
      return E.objectUnionOf(operandsOf(expression).map(getComplementNNF));
    }
    case T.OBJECT_UNION_OF: {
      const expression = expressionWithType(d, T.OBJECT_UNION_OF);
      return E.objectIntersectionOf(operandsOf(expression).map(getComplementNNF));
    }
    case T.OBJECT_COMPLEMENT_OF: {
      const expression = expressionWithType(d, T.OBJECT_COMPLEMENT_OF);
      return getNNF(operandOf(expression));
    }
    case T.OBJECT_ONE_OF:
      return E.objectComplementOf(d);

    case T.OBJECT_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_SOME_VALUES_FROM);
      return E.objectAllValuesFrom(expression.property, getComplementNNF(expression.filler));
    }
    case T.OBJECT_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_ALL_VALUES_FROM);
      return E.objectSomeValuesFrom(expression.property, getComplementNNF(expression.filler));
    }
    case T.OBJECT_HAS_VALUE:
      return E.objectComplementOf(getNNF(d));
    case T.OBJECT_HAS_SELF:
      return E.objectComplementOf(getNNF(d));

    case T.OBJECT_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MIN_CARDINALITY);
      if (expression.cardinality === 0) return E.owlNothing();
      const filler = getNNF(cardinalityFiller(expression, false));
      return E.objectMaxCardinality(expression.cardinality - 1, expression.property, filler);
    }
    case T.OBJECT_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MAX_CARDINALITY);
      return E.objectMinCardinality(expression.cardinality + 1, expression.property, getNNF(cardinalityFiller(expression, false)));
    }
    case T.OBJECT_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_EXACT_CARDINALITY);
      const filler = getNNF(cardinalityFiller(expression, false));
      if (expression.cardinality === 0) return E.objectMinCardinality(1, expression.property, filler);
      return E.objectUnionOf([
        E.objectMaxCardinality(expression.cardinality - 1, expression.property, filler),
        E.objectMinCardinality(expression.cardinality + 1, expression.property, filler)
      ]);
    }

    case T.DATA_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_SOME_VALUES_FROM);
      return E.dataAllValuesFrom(expression.property, getDataRangeComplementNNF(expression.filler));
    }
    case T.DATA_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_ALL_VALUES_FROM);
      return E.dataSomeValuesFrom(expression.property, getDataRangeComplementNNF(expression.filler));
    }
    case T.DATA_HAS_VALUE:
      return E.objectComplementOf(d);

    case T.DATA_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MIN_CARDINALITY);
      if (expression.cardinality === 0) return E.owlNothing();
      const filler = getDataRangeNNF(cardinalityFiller(expression, true));
      return E.dataMaxCardinality(expression.cardinality - 1, expression.property, filler);
    }
    case T.DATA_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MAX_CARDINALITY);
      return E.dataMinCardinality(expression.cardinality + 1, expression.property, getDataRangeNNF(cardinalityFiller(expression, true)));
    }
    case T.DATA_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_EXACT_CARDINALITY);
      const filler = getDataRangeNNF(cardinalityFiller(expression, true));
      if (expression.cardinality === 0) return E.dataMinCardinality(1, expression.property, filler);
      return E.objectUnionOf([
        E.dataMaxCardinality(expression.cardinality - 1, expression.property, filler),
        E.dataMinCardinality(expression.cardinality + 1, expression.property, filler)
      ]);
    }

    default:
      return E.objectComplementOf(getNNF(d));
  }
}

export function getDataRangeComplementNNF(dr: DataRange): DataRange;
export function getDataRangeComplementNNF(dr: null): null;
export function getDataRangeComplementNNF(dr: undefined): undefined;
export function getDataRangeComplementNNF(dr: DataRange | null | undefined): DataRange | null | undefined;
export function getDataRangeComplementNNF(dr: DataRange | null | undefined): DataRange | null | undefined {
  if (dr === null || dr === undefined) return dr;
  switch (exprType(dr)) {
    case T.DATATYPE:
    case T.DATA_ONE_OF:
    case T.DATATYPE_RESTRICTION:
      return E.dataComplementOf(dr);
    case T.DATA_COMPLEMENT_OF: {
      const expression = expressionWithType(dr, T.DATA_COMPLEMENT_OF);
      return getDataRangeNNF(operandOf(expression));
    }
    case T.DATA_INTERSECTION_OF: {
      const expression = expressionWithType(dr, T.DATA_INTERSECTION_OF);
      return E.dataUnionOf(operandsOf(expression).map(getDataRangeComplementNNF));
    }
    case T.DATA_UNION_OF: {
      const expression = expressionWithType(dr, T.DATA_UNION_OF);
      return E.dataIntersectionOf(operandsOf(expression).map(getDataRangeComplementNNF));
    }
    default:
      return E.dataComplementOf(dr);
  }
}

// ===========================================================================
// Simplification
// ===========================================================================

export function getSimplified(d: ClassExpression): ClassExpression;
export function getSimplified(d: null): null;
export function getSimplified(d: undefined): undefined;
export function getSimplified(d: ClassExpression | null | undefined): ClassExpression | null | undefined;
export function getSimplified(d: ClassExpression | null | undefined): ClassExpression | null | undefined {
  if (d === null || d === undefined) return d;
  switch (exprType(d)) {
    case T.OWL_CLASS:
    case T.OBJECT_ONE_OF:
      return d;

    case T.OBJECT_INTERSECTION_OF: {
      const expression = expressionWithType(d, T.OBJECT_INTERSECTION_OF);
      const conjuncts: ClassExpression[] = [];
      for (const op of operandsOf(expression)) {
        const s = getSimplified(op);
        if (isOWLThing(s)) continue;
        if (isOWLNothing(s)) return E.owlNothing();
        if (hasExpressionType(s, T.OBJECT_INTERSECTION_OF)) conjuncts.push(...operandsOf(s));
        else conjuncts.push(s);
      }
      return E.objectIntersectionOf(conjuncts);
    }
    case T.OBJECT_UNION_OF: {
      const expression = expressionWithType(d, T.OBJECT_UNION_OF);
      const disjuncts: ClassExpression[] = [];
      for (const op of operandsOf(expression)) {
        const s = getSimplified(op);
        if (isOWLThing(s)) return E.owlThing();
        if (isOWLNothing(s)) continue;
        if (hasExpressionType(s, T.OBJECT_UNION_OF)) disjuncts.push(...operandsOf(s));
        else disjuncts.push(s);
      }
      return E.objectUnionOf(disjuncts);
    }
    case T.OBJECT_COMPLEMENT_OF: {
      const expression = expressionWithType(d, T.OBJECT_COMPLEMENT_OF);
      const s = getSimplified(operandOf(expression));
      if (isOWLThing(s)) return E.owlNothing();
      if (isOWLNothing(s)) return E.owlThing();
      if (hasExpressionType(s, T.OBJECT_COMPLEMENT_OF)) return operandOf(s);
      return E.objectComplementOf(s);
    }

    case T.OBJECT_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_SOME_VALUES_FROM);
      const filler = getSimplified(expression.filler);
      return isOWLNothing(filler) ? E.owlNothing() : E.objectSomeValuesFrom(expression.property, filler);
    }
    case T.OBJECT_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.OBJECT_ALL_VALUES_FROM);
      const filler = getSimplified(expression.filler);
      return isOWLThing(filler) ? E.owlThing() : E.objectAllValuesFrom(expression.property, filler);
    }
    case T.OBJECT_HAS_VALUE: {
      const expression = expressionWithType(d, T.OBJECT_HAS_VALUE);
      return E.objectSomeValuesFrom(expression.property, E.objectOneOf([expression.value !== undefined ? expression.value : expression.filler]));
    }
    case T.OBJECT_HAS_SELF: {
      const expression = expressionWithType(d, T.OBJECT_HAS_SELF);
      return E.objectHasSelf(expression.property);
    }
    case T.OBJECT_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MIN_CARDINALITY);
      const filler = getSimplified(cardinalityFiller(expression, false));
      if (expression.cardinality <= 0) return E.owlThing();
      if (isOWLNothing(filler)) return E.owlNothing();
      if (expression.cardinality === 1) return E.objectSomeValuesFrom(expression.property, filler);
      return E.objectMinCardinality(expression.cardinality, expression.property, filler);
    }
    case T.OBJECT_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_MAX_CARDINALITY);
      const filler = getSimplified(cardinalityFiller(expression, false));
      if (isOWLNothing(filler)) return E.owlThing();
      if (expression.cardinality <= 0) return E.objectAllValuesFrom(expression.property, E.objectComplementOf(filler));
      return E.objectMaxCardinality(expression.cardinality, expression.property, filler);
    }
    case T.OBJECT_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.OBJECT_EXACT_CARDINALITY);
      const filler = getSimplified(cardinalityFiller(expression, false));
      if (expression.cardinality < 0) return E.owlNothing();
      if (expression.cardinality === 0) return E.objectAllValuesFrom(expression.property, E.objectComplementOf(filler));
      if (isOWLNothing(filler)) return E.owlNothing();
      return E.objectIntersectionOf([
        E.objectMinCardinality(expression.cardinality, expression.property, filler),
        E.objectMaxCardinality(expression.cardinality, expression.property, filler)
      ]);
    }

    case T.DATA_SOME_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_SOME_VALUES_FROM);
      const filler = getDataRangeSimplified(expression.filler);
      return isBottomDataRange(filler) ? E.owlNothing() : E.dataSomeValuesFrom(expression.property, filler);
    }
    case T.DATA_ALL_VALUES_FROM: {
      const expression = expressionWithType(d, T.DATA_ALL_VALUES_FROM);
      const filler = getDataRangeSimplified(expression.filler);
      return isTopDatatype(filler) ? E.owlThing() : E.dataAllValuesFrom(expression.property, filler);
    }
    case T.DATA_HAS_VALUE: {
      const expression = expressionWithType(d, T.DATA_HAS_VALUE);
      return E.dataSomeValuesFrom(expression.property, E.dataOneOf([E.literal(expression.value !== undefined ? expression.value : expression.filler)]));
    }
    case T.DATA_MIN_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MIN_CARDINALITY);
      const filler = getDataRangeSimplified(cardinalityFiller(expression, true));
      if (expression.cardinality <= 0) return E.owlThing();
      if (isBottomDataRange(filler)) return E.owlNothing();
      if (expression.cardinality === 1) return E.dataSomeValuesFrom(expression.property, filler);
      return E.dataMinCardinality(expression.cardinality, expression.property, filler);
    }
    case T.DATA_MAX_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_MAX_CARDINALITY);
      const filler = getDataRangeSimplified(cardinalityFiller(expression, true));
      if (isBottomDataRange(filler)) return E.owlThing();
      if (expression.cardinality <= 0) return E.dataAllValuesFrom(expression.property, E.dataComplementOf(filler));
      return E.dataMaxCardinality(expression.cardinality, expression.property, filler);
    }
    case T.DATA_EXACT_CARDINALITY: {
      const expression = expressionWithType(d, T.DATA_EXACT_CARDINALITY);
      const filler = getDataRangeSimplified(cardinalityFiller(expression, true));
      if (expression.cardinality < 0) return E.owlNothing();
      if (expression.cardinality === 0) return E.dataAllValuesFrom(expression.property, E.dataComplementOf(filler));
      if (isBottomDataRange(filler)) return E.owlNothing();
      return E.objectIntersectionOf([
        E.dataMinCardinality(expression.cardinality, expression.property, filler),
        E.dataMaxCardinality(expression.cardinality, expression.property, filler)
      ]);
    }

    default:
      return d;
  }
}

export function getDataRangeSimplified(dr: DataRange): DataRange;
export function getDataRangeSimplified(dr: null): null;
export function getDataRangeSimplified(dr: undefined): undefined;
export function getDataRangeSimplified(dr: DataRange | null | undefined): DataRange | null | undefined;
export function getDataRangeSimplified(dr: DataRange | null | undefined): DataRange | null | undefined {
  if (dr === null || dr === undefined) return dr;
  switch (exprType(dr)) {
    case T.DATATYPE:
    case T.DATA_ONE_OF:
    case T.DATATYPE_RESTRICTION:
      return dr;
    case T.DATA_COMPLEMENT_OF: {
      const expression = expressionWithType(dr, T.DATA_COMPLEMENT_OF);
      const s = getDataRangeSimplified(operandOf(expression));
      if (hasExpressionType(s, T.DATA_COMPLEMENT_OF)) return operandOf(s);
      return E.dataComplementOf(s);
    }
    case T.DATA_INTERSECTION_OF: {
      const expression = expressionWithType(dr, T.DATA_INTERSECTION_OF);
      const conjuncts: DataRange[] = [];
      for (const op of operandsOf(expression)) {
        const s = getDataRangeSimplified(op);
        if (isTopDatatype(s)) continue;
        if (hasExpressionType(s, T.DATA_INTERSECTION_OF)) conjuncts.push(...operandsOf(s));
        else conjuncts.push(s);
      }
      return E.dataIntersectionOf(conjuncts);
    }
    case T.DATA_UNION_OF: {
      const expression = expressionWithType(dr, T.DATA_UNION_OF);
      const disjuncts: DataRange[] = [];
      for (const op of operandsOf(expression)) {
        const s = getDataRangeSimplified(op);
        if (isTopDatatype(s)) return E.topDatatype();
        if (hasExpressionType(s, T.DATA_UNION_OF)) disjuncts.push(...operandsOf(s));
        else disjuncts.push(s);
      }
      return E.dataUnionOf(disjuncts);
    }
    default:
      return dr;
  }
}

// ===========================================================================
// Convenience: the two composites HermiT uses everywhere.
// ===========================================================================

/** NNF of the simplified form — HermiT's `positive(description)`. */
export function positive(d: ClassExpression): ClassExpression { return getNNF(getSimplified(d)); }
/** Complement-NNF of the simplified form — HermiT's `negative(description)`. */
export function negative(d: ClassExpression): ClassExpression { return getComplementNNF(getSimplified(d)); }

/** True when `d` is a data range (not a class expression). */
export function isDataRange(d: ClassExpression | DataRange): d is DataRange {
  const t = exprType(d);
  return t === T.DATATYPE || t === T.DATA_ONE_OF || t === T.DATATYPE_RESTRICTION
    || t === T.DATA_COMPLEMENT_OF || t === T.DATA_INTERSECTION_OF || t === T.DATA_UNION_OF;
}
