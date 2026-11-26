import type { Topic } from './types';
import { StackViz, stackDemo, overflowDemo, bracketCheck } from '#lib/ds/linear.ts';
import { LLViz } from '#lib/ds/ll.ts';
import { randInt } from '#lib/ds/core.ts';

function linkedStack() {
	const v = new LLViz([31, 7, 12], { headLabel: 'top' });
	const a = v.insertHead(40);
	const b = v.deleteHead();
	const steps = [
		'push: allocate `new`, `new.next ← top`, `top ← new`',
		'pop: if `top = NULL` → underflow',
		'pop: `x ← top.data`, `top ← top.next`, free old top'
	];
	a.frames.forEach((f) => (f.line = 0));
	b.frames.forEach((f, i) => (f.line = i === 0 ? 1 : 2));
	return { frames: [...a.frames, ...b.frames], steps, title: 'Linked stack' };
}

export const stack: Topic = {
	id: 'stack',
	title: 'Stack',
	short: 'Stack',
	section: 'Linear structures',
	glyph: '▤',
	blurb: '**LIFO** abstract data type: insert and remove only at the **top**.',
	slides: [
		{
			title: 'Stack',
			kicker: 'Definition',
			lead: 'A **stack** is a linear **abstract data type (ADT)** that follows **LIFO** — *Last In, First Out*. All insertions (**push**) and deletions (**pop**) happen at one end, called the **top**.',
			blocks: [
				{
					type: 'defs',
					title: 'ADT interface',
					items: [
						['`push(x)`', 'Insert `x` on top.'],
						['`pop()`', 'Remove and return the top element.'],
						['`peek()` / `top()`', 'Return the top element without removing it.'],
						['`isEmpty()`', '`true` iff the stack has no elements (`top = −1`).'],
						['`isFull()`', 'Bounded (array) stacks only: `top = capacity − 1`.']
					]
				},
				{
					type: 'callout',
					tone: 'warn',
					title: 'Error conditions',
					text: '**Overflow** — push on a full stack. **Underflow** — pop/peek on an empty stack.'
				}
			],
			figure: () =>
				new StackViz([12, 7, 31], 6).frame({
					caption: 'Array-based stack, capacity 6: the most recent element (31) is on top.'
				}),
			minW: 300,
			minH: 380
		},
		{
			title: 'Push & pop',
			kicker: 'Operation',
			lead: 'In the array implementation the integer index `top` marks the last occupied cell. Push pre-increments it; pop post-decrements it.',
			blocks: [
				{
					type: 'badges',
					items: [
						['push', 'O(1)'],
						['pop', 'O(1)'],
						['peek', 'O(1)']
					]
				}
			],
			viz: stackDemo,
			minW: 300,
			minH: 420
		},
		{
			title: 'Overflow & underflow',
			kicker: 'Edge cases',
			lead: 'A static array has a fixed **capacity**. Every operation must guard its precondition.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'**Overflow** → raise an error, or grow a **dynamic array** (doubling gives **amortised O(1)** push).',
						'**Underflow** → raise an error / return a sentinel. In a program’s call stack, overflow is the familiar *stack overflow* from unbounded recursion.'
					]
				}
			],
			viz: overflowDemo,
			minW: 300,
			minH: 380
		},
		{
			title: 'Linked-list implementation',
			kicker: 'Implementation',
			lead: 'Treat the **head** of a singly linked list as the top: push = insert at head, pop = delete head. Both are O(1) and the stack is **unbounded**.',
			blocks: [
				{
					type: 'table',
					head: ['', 'Array stack', 'Linked stack'],
					rows: [
						['push / pop', 'O(1) (amortised if dynamic)', 'O(1)'],
						['Capacity', 'fixed or resized', 'limited only by memory'],
						['Memory per element', 'element only', 'element + pointer'],
						['Cache locality', 'excellent (contiguous)', 'poor (scattered nodes)']
					]
				}
			],
			viz: linkedStack,
			minW: 560
		},
		{
			title: 'Application: balanced brackets',
			kicker: 'Application',
			lead: 'A stack remembers the **most recent unmatched** opening bracket, which is exactly the one the next closing bracket must match.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(n)'],
						['Space', 'O(n)']
					]
				}
			],
			viz: () => [
				{ label: '{ [ ( ) ] ( ) }', anim: bracketCheck('{[()]()}') },
				{ label: '( [ ) ]', anim: bracketCheck('([)]') },
				{ label: '( ( )', anim: bracketCheck('(()') }
			],
			minW: 560,
			minH: 320
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{
							op: 'push',
							avg: 'O(1)',
							worst: 'O(1)',
							note: 'dynamic array: O(n) on resize, O(1) amortised'
						},
						{ op: 'pop', avg: 'O(1)', worst: 'O(1)' },
						{ op: 'peek / top', avg: 'O(1)', worst: 'O(1)' },
						{ op: 'isEmpty / isFull', avg: 'O(1)', worst: 'O(1)' },
						{ op: 'search (not an ADT operation)', avg: 'O(n)', worst: 'O(n)' }
					],
					space: '**O(n)** for n elements (array: O(capacity)).'
				}
			]
		},
		{
			title: 'Applications & facts',
			kicker: 'In practice',
			blocks: [
				{
					type: 'cards',
					cols: 3,
					items: [
						{
							tag: 'Use',
							title: 'Function call stack',
							text: 'Each call pushes an **activation record** (return address, locals); return pops it. Enables recursion.'
						},
						{
							tag: 'Use',
							title: 'Expression evaluation',
							text: 'Infix → postfix conversion (**shunting-yard**) and postfix evaluation.'
						},
						{
							tag: 'Use',
							title: 'Undo / redo',
							text: 'Editors push each action; undo pops it onto a redo stack.'
						},
						{
							tag: 'Use',
							title: 'Depth-first search',
							text: 'Iterative DFS and backtracking (mazes, N-Queens, Sudoku).'
						},
						{
							tag: 'Use',
							title: 'Parsing',
							text: 'Bracket matching, HTML/XML tag validation, pushdown automata.'
						},
						{
							tag: 'Use',
							title: 'Browser back button',
							text: 'Visited pages are pushed; *Back* pops the most recent.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'A stack is the memory model of a **pushdown automaton**, which recognises exactly the context-free languages.',
						'Any recursive algorithm can be made iterative by simulating the call stack explicitly.',
						'Two stacks can implement a queue with **amortised O(1)** per operation.',
						'The JVM and CPython are **stack-based virtual machines**: bytecode operands are pushed and popped from an operand stack.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Push and pop on an array-backed stack of capacity 6. Try overflowing and underflowing it.',
			play: [
				{
					label: 'Array stack',
					make: () => {
						const s = new StackViz([12, 7], 6);
						return {
							frame: () => s.frame({ caption: 'Current stack.' }),
							random: () => randInt(1, 99),
							minW: 320,
							minH: 400,
							ops: [
								{
									id: 'push',
									label: 'Push',
									arg: true,
									primary: true,
									run: (k: number) => s.push(k)
								},
								{ id: 'pop', label: 'Pop', run: () => s.pop() },
								{ id: 'peek', label: 'Peek', run: () => s.peek() }
							]
						};
					}
				},
				{
					label: 'Linked stack',
					make: () => {
						const v = new LLViz([7, 12], { headLabel: 'top' });
						return {
							frame: () => v.frame({ caption: 'Current linked stack (top = head).' }),
							random: () => randInt(1, 99),
							minW: 560,
							ops: [
								{
									id: 'push',
									label: 'Push',
									arg: true,
									primary: true,
									run: (k: number) => v.insertHead(k)
								},
								{ id: 'pop', label: 'Pop', run: () => v.deleteHead() }
							]
						};
					}
				}
			]
		}
	]
};
