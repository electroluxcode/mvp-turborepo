import {from, trim, charat, strlen, substr, append, assign} from './Utility.js'

export var line = 1
export var column = 1
export var length = 0
export var position = 0
export var character = 0
export var characters = ''

export function node (value, root, parent, type, props, children, length) {
	return {value: value, root: root, parent: parent, type: type, props: props, children: children, line: line, column: column, length: length, return: ''}
}

export function copy (root, props) {
	return assign(node('', null, null, '', null, null, 0), root, {length: -root.length}, props)
}

export function char () {
	return character || 65
}

export function prev () {
	character = position > 0 ? charat(characters, --position) : 0
	if (column--, character === 10) column = 1, line--
	return character
}

export function next () {
	character = position < length ? charat(characters, position++) : 0
	if (column++, character === 10) column = 1, line++
	return character
}

export function peek () {
	return charat(characters, position)
}

export function caret () {
	return position
}

export function slice (begin, end) {
	return substr(characters, begin, end)
}

export function token (type) {
	return type >= 0 && type <= 32 ? 5 : 4
}

export function alloc (value) {
	return line = column = 1, length = strlen(characters = value), position = 0, []
}

export function dealloc (value) {
	return characters = '', value
}

export function delimit (type) {
	return trim(slice(position - 1, position + 1))
}

export function tokenizer (children) {
	while (next()) append(from(character), children)
	return children
}

export function whitespace (type) {
	while (character = peek()) if (character < 33) next(); else break
	return ' '
}

export function escaping (index, count) {
	return slice(index, caret())
}

export function delimiter (type) {
	while (next()) if (character === type) return position
	return position
}

export function commenter (type, index) {
	while (next()) if (type + character === 47 + 10) break
	return '/*' + slice(index, position - 1) + '*' + from(type === 47 ? type : next())
}

export function identifier (index) {
	while (!token(peek())) next()
	return slice(index, position)
}
