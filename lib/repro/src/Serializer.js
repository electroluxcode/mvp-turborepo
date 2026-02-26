import { sizeof } from './utility.js'
import { COMMENT, RULESET, DECLARATION } from './Enum.js'

export function serialize(children) {
  return Array.isArray(children) ? children.map(serialize).join('') : children || ''
}
