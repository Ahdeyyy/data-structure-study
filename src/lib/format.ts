const esc = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Tiny inline formatter for authored content:
 * **bold**, *italic*, `code`, ==highlight==, ^sup^, _{sub} and line breaks.
 */
export function fmt(s: string): string {
	return esc(s)
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
		.replace(/\*([^*]+)\*/g, '<em>$1</em>')
		.replace(/==([^=]+)==/g, '<mark>$1</mark>')
		.replace(/\^([^^\s]+)\^/g, '<sup>$1</sup>')
		.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
		.replace(/\n/g, '<br>');
}
