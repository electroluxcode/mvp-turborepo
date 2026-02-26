/** 模拟 stylis Parser.js - from(char())，char 来自 Tokenizer.js */
import { from } from './utility.js'
import { char } from './tokenizer.js'

export function comment() {
  return from(char())
}
