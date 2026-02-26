export var abs = Math.abs
export var from = String.fromCharCode
export var assign = Object.assign
export function charat(v, i) { return v.charCodeAt(i) || 0 }
export function trim(v) { return v.trim() }
export function strlen(v) { return v.length }
export function substr(v, a, b) { return v.slice(a, b) }
export function append(v, a) { return a.push(v), v }
export function replace(v, p, r) { return v.replace(p, r) }
export function indexof(v, s) { return v.indexOf(s) }
export function sizeof(a) { return a.length }
