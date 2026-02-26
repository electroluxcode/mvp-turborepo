export var abs = Math.abs
export var from = String.fromCharCode
export var assign = Object.assign
export function charat(s, i) { return s.charCodeAt(i) || 0 }
export function strlen(s) { return s.length }
export function substr(s, a, b) { return s.slice(a, b) }
export function trim(s) { return s.trim() }
export function append(v, a) { return a.push(v), v }
export function replace(s, p, r) { return s.replace(p, r) }
export function indexof(s, c) { return s.indexOf(c) }
export function sizeof(a) { return a.length }
