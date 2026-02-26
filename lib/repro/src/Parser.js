import { COMMENT } from './Enum.js'
import { from, sizeof } from './utility.js'
import { node, char, prev, next, peek, caret, alloc, dealloc, delimit, whitespace, escaping, identifier, commenter } from './Tokenizer.js'

export function comment() {
  console.log('[repro parser] typeof char =', typeof char)
  return from(char())
}
