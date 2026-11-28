import type { Bank } from '../types.ts';

export const linear: Bank = {
	nodes: [
		{
			q: 'What does a **node** in a linked structure contain?',
			a: 'One or more data fields plus one or more reference (pointer) fields',
			w: [
				'Only a data field; links are kept in a separate index table',
				'Only pointer fields; data is stored in a parallel array',
				'A fixed-size array of elements and a length counter'
			],
			e: 'A node is a record holding a payload (data) and references to other nodes.'
		},
		{
			q: 'Why is a node type called **self-referential**?',
			a: 'It contains references to objects of its own type',
			w: [
				'It stores a pointer to its own address',
				'It can only be accessed through itself, never from outside',
				'It frees its own memory when it becomes unreachable'
			],
			e: '`struct Node { int data; struct Node *next; }` — the type refers to itself.'
		},
		{
			q: 'Where are linked-structure nodes typically allocated at run time?',
			a: 'On the heap, with `malloc` / `new`',
			w: [
				'In the CPU registers',
				'In the program’s read-only data segment',
				'Always on the call stack of the function that creates them'
			],
			e: 'Dynamic allocation on the heap lets the structure grow and shrink at run time.'
		},
		{
			q: 'What value does a reference field hold when there is no node to point to?',
			a: '`NULL` (or `null` / `None`)',
			w: ['`0xFFFFFFFF` by convention', 'The address of the node itself', 'An empty string'],
			e: 'NULL marks the absence of a successor, child, etc.'
		},
		{
			q: 'In a linked structure, what defines the **logical order** of the nodes?',
			a: 'The references stored in the nodes',
			w: [
				'Their physical adjacency in memory',
				'The order in which `malloc` returned their addresses',
				'An index stored in every node'
			],
			e: 'Structure is expressed by references, not by physical adjacency.'
		},
		{
			q: 'Which statement about how nodes are laid out in memory is true?',
			a: 'They are non-contiguous; you cannot compute one node’s address from another’s',
			w: [
				'They are always contiguous, so address arithmetic finds the next node',
				'They are always allocated at increasing addresses',
				'They share a single memory block with the head pointer'
			],
			e: 'Each allocation can return an arbitrary heap address.'
		},
		{
			q: 'How is a node in a linked structure reached?',
			a: 'Only by following references from some external pointer such as `head` or `root`',
			w: [
				'Directly by its index, in O(1)',
				'By hashing its data field',
				'By scanning the heap for matching data'
			]
		},
		{
			q: 'In a language with manual memory management, what is a node that is no longer reachable from any pointer?',
			a: 'A memory leak',
			w: ['A dangling pointer', 'A sentinel node', 'A tombstone'],
			e: 'In a garbage-collected runtime the same node simply becomes garbage and is reclaimed.'
		},
		{
			q: 'What is the time complexity of creating, linking or unlinking a single node (given a pointer to it)?',
			a: 'O(1)',
			w: ['O(log n)', 'O(n)', 'It depends on the size of the data field'],
			e: 'All node-level operations are constant time; the cost comes from reaching a node.'
		},
		{
			q: 'What is the cost of reaching the **k-th** node from the entry point of a singly linked chain?',
			a: 'O(k) — follow k references',
			w: ['O(1)', 'O(log k)', 'O(k²)'],
			e: 'There is no random access; each hop dereferences one pointer.'
		},
		{
			q: 'What does `a.next ← a.next.next` do?',
			a: 'Unlinks (bypasses) the successor of `a`',
			w: [
				'Inserts a new node after `a`',
				'Swaps `a` with its successor',
				'Makes `a` point to itself'
			]
		},
		{
			q: 'Which node variant has both a `prev` and a `next` reference?',
			a: 'Doubly linked node',
			w: ['Singly linked node', 'Binary tree node', 'Multiway (B-tree) node']
		},
		{
			q: 'A node with `left` and `right` references is the building block of which family of structures?',
			a: 'Binary trees (BST, AVL, Red-Black, pointer-based heaps)',
			w: ['Doubly linked lists only', 'Hash tables with open addressing', 'Circular queues']
		},
		{
			q: 'Which structures are built from nodes with **up to m child pointers**?',
			a: 'M-way trees, B-trees, B+ trees and tries',
			w: ['Binary heaps', 'Circular array queues', 'Doubly linked lists']
		},
		{
			q: 'On a 64-bit machine, roughly how much memory does a singly linked node holding an `int` take, including alignment padding?',
			a: '16 bytes (4 for the int + 8 for the pointer, padded)',
			w: ['4 bytes', '8 bytes', '12 bytes exactly — no padding is ever added'],
			e: 'Per node: sizeof(data) + r · sizeof(pointer), rounded up for alignment.'
		},
		{
			q: 'What is the **cursor** implementation of nodes?',
			a: 'Parallel arrays (e.g. `data[]` and `next[]`) where links are array indices',
			w: [
				'Nodes allocated with `malloc` and linked by raw pointers',
				'A database cursor that iterates over rows',
				'Nodes that store a pointer to the current iterator'
			],
			e: 'Useful without dynamic memory (embedded systems) and more cache-friendly.'
		},
		{
			q: 'In C++/Rust, how do smart-pointer node implementations usually avoid reference cycles in doubly linked structures?',
			a: 'Owning pointers (`unique_ptr` / `Box`) forward, and `weak_ptr` or raw back-pointers backward',
			w: [
				'Using `shared_ptr` in both directions',
				'Storing all nodes in a global array',
				'Disabling the destructor of each node'
			],
			e: 'Two strong pointers in a cycle would never be freed.'
		},
		{
			q: 'Why do linked structures often lose to arrays in practice even when big-O is equal?',
			a: 'Pointer-chasing has poor cache locality — each hop may be a cache miss',
			w: [
				'Pointers are slower to compare than integers',
				'Linked structures always need more CPU instructions per element',
				'The garbage collector must run after every pointer dereference'
			]
		},
		{
			q: 'What is a **sentinel (dummy) node** used for?',
			a: 'Removing special cases for empty lists and boundary insertions',
			w: [
				'Detecting memory leaks',
				'Storing the length of the list',
				'Marking nodes that are scheduled for deletion'
			]
		},
		{
			q: 'What is an **intrusive** node?',
			a: 'A node whose link fields are embedded inside the data object itself',
			w: [
				'A node that is shared between two different lists without links',
				'A node that has been corrupted by a buffer overflow',
				'A node allocated on the stack instead of the heap'
			],
			e: 'The Linux kernel’s `list_head` is the classic example; it avoids a second allocation.'
		},
		{
			q: 'What does an **XOR linked list** store in each node’s single link field?',
			a: '`prev ⊕ next` — the XOR of the predecessor’s and successor’s addresses',
			w: [
				'`next ⊕ data`',
				'A checksum of the whole list',
				'The XOR of the node’s own address and NULL'
			],
			e: 'It gives a doubly linked list with only one pointer per node.'
		},
		{
			q: 'Where do nodes appear inside memory allocators and OS kernels?',
			a: 'As free-lists linking available memory blocks',
			w: ['As page tables only', 'As CPU instruction caches', 'They never appear there']
		},
		{
			q: 'Graphs stored as adjacency lists and hash tables using separate chaining are both built from what?',
			a: 'Linked nodes',
			w: ['Binary heaps', 'B+ tree leaves', 'Circular array buffers']
		},
		{
			q: 'In a garbage-collected language, when is a node’s memory reclaimed?',
			a: 'Some time after it becomes unreachable from any live reference',
			w: [
				'Immediately when its `next` field is set to null',
				'Only when the program calls `free()` on it',
				'Never; managed languages leak unreachable nodes'
			]
		}
	],

	'linked-list': [
		{
			q: 'How does a singly linked list signal that it is **empty**?',
			a: '`head = NULL`',
			w: ['`head.next = head`', '`head.data = 0`', '`tail = head`']
		},
		{
			q: 'What is the time complexity of accessing the k-th element of a linked list?',
			a: 'O(n) in the worst case — it must follow k references',
			w: ['O(1)', 'O(log n)', 'O(n log n)'],
			e: 'Linked lists offer sequential access only — no random access.'
		},
		{
			q: 'What is the cost of inserting a new node at the **head** of a singly linked list?',
			a: 'O(1)',
			w: ['O(log n)', 'O(n)', 'O(n) unless a tail pointer is kept']
		},
		{
			q: 'Without a `tail` pointer, what is the cost of appending to a singly linked list?',
			a: 'O(n)',
			w: ['O(1)', 'O(log n)', 'O(1) amortised']
		},
		{
			q: 'With a `tail` pointer, what is the cost of appending to a singly linked list?',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(n) amortised']
		},
		{
			q: 'Even with a `tail` pointer, why is deleting the **tail** of a singly linked list O(n)?',
			a: 'The new tail is the predecessor of the old one, which can only be found by traversal',
			w: [
				'The tail must be shifted to the front first',
				'Freeing memory at the end of the list is O(n)',
				'Every node’s index must be renumbered'
			]
		},
		{
			q: 'To insert a node at index k in a singly linked list, which node must you stop at?',
			a: 'The predecessor, at index k − 1',
			w: ['The node at index k', 'The node at index k + 1', 'The tail']
		},
		{
			q: 'When splicing `new` after `prev`, which order of assignments is correct?',
			a: '`new.next ← prev.next`, then `prev.next ← new`',
			w: [
				'`prev.next ← new`, then `new.next ← prev.next`',
				'`new.next ← prev`, then `prev.next ← new`',
				'`prev.next ← new.next`, then `new.next ← prev`'
			],
			e: 'Doing it the other way round overwrites `prev.next` and loses the rest of the list.'
		},
		{
			q: 'What goes wrong if you run `prev.next ← new` **before** `new.next ← prev.next`?',
			a: '`new.next` ends up pointing to `new` itself and the rest of the list is lost',
			w: [
				'Nothing — the order does not matter',
				'The new node is inserted before `prev` instead',
				'The list becomes doubly linked'
			]
		},
		{
			q: 'What extra pointer is kept while searching a singly linked list to delete a node by key?',
			a: 'A trailing `prev` pointer to the node before the current one',
			w: ['A pointer to the tail', 'A pointer to the middle node', 'No extra pointer is needed']
		},
		{
			q: 'What is the cost of deleting a **known** node from a doubly linked list?',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(1) only if it is the head']
		},
		{
			q: 'Which two assignments delete node `x` from the middle of a doubly linked list?',
			a: '`x.prev.next ← x.next` and `x.next.prev ← x.prev`',
			w: [
				'`x.next ← NULL` and `x.prev ← NULL`',
				'`x.prev.prev ← x.next` and `x.next.next ← x.prev`',
				'`x.prev.next ← x` and `x.next.prev ← x`'
			]
		},
		{
			q: 'Inserting a new node between `a` and `b` in a doubly linked list updates how many references?',
			a: 'Four: `new.prev`, `new.next`, `b.prev`, `a.next`',
			w: ['Two', 'Three', 'Six']
		},
		{
			q: 'What is the extra space cost of a doubly linked list compared with a singly linked list?',
			a: 'One extra pointer per node — O(n) extra',
			w: ['O(1) extra', 'O(log n) extra', 'Twice the data size per node']
		},
		{
			q: 'In a circular singly linked list, what does the last node’s `next` point to?',
			a: 'The first node (head)',
			w: ['NULL', 'Itself', 'The second-to-last node']
		},
		{
			q: 'How must a traversal of a circular linked list terminate?',
			a: 'When it returns to the starting node',
			w: [
				'When `next` is NULL',
				'After exactly n − 1 steps, where n is unknown',
				'It cannot terminate'
			]
		},
		{
			q: 'Why do circular-list implementations often keep only a `last` pointer?',
			a: '`last.next` is the head, so both ends are reachable in O(1)',
			w: [
				'The head of a circular list is never needed',
				'It halves the memory per node',
				'It makes the list doubly linked'
			]
		},
		{
			q: 'Which application is the natural fit for a circular linked list?',
			a: 'Round-robin scheduling',
			w: ['Binary search', 'Sorting with heapsort', 'Range queries on sorted data']
		},
		{
			q: 'Insert-at-head plus delete-at-head on a singly linked list implements which ADT?',
			a: 'A stack',
			w: ['A queue', 'A priority queue', 'A deque']
		},
		{
			q: 'Insert-at-tail plus delete-at-head on a singly linked list implements which ADT?',
			a: 'A queue',
			w: ['A stack', 'A priority queue', 'A set']
		},
		{
			q: 'Which combination of structures implements an **LRU cache** with O(1) operations?',
			a: 'A hash map plus a doubly linked list',
			w: ['A singly linked list plus a stack', 'A binary heap plus an array', 'Two queues'],
			e: 'The hash map finds the node; the DLL moves it to the front or evicts from the tail in O(1).'
		},
		{
			q: 'In a hash table with **separate chaining**, what is each bucket?',
			a: 'A linked list of the keys that hash to it',
			w: ['A binary heap', 'A fixed array of size 1', 'A pointer to the next empty bucket']
		},
		{
			q: 'Which algorithm detects a cycle in a linked list in O(n) time and O(1) space?',
			a: 'Floyd’s tortoise-and-hare',
			w: ['Dijkstra’s algorithm', 'Kruskal’s algorithm', 'Binary search']
		},
		{
			q: 'How many pointers are needed to reverse a singly linked list in place?',
			a: 'Three: `prev`, `cur`, `next`',
			w: ['One', 'Two', 'n — one per node']
		},
		{
			q: 'Which sorting algorithm is preferred for linked lists?',
			a: 'Merge sort',
			w: ['Quicksort with random pivots', 'Heapsort', 'Binary insertion sort'],
			e: 'It needs no random access and merges in O(1) extra space, giving O(n log n).'
		},
		{
			q: 'What does a **skip list** add to a sorted linked list?',
			a: 'Express lanes of extra forward pointers, giving expected O(log n) search',
			w: [
				'Backward pointers, making it doubly linked',
				'A hash index over all nodes',
				'A tail pointer for O(1) append'
			]
		},
		{
			q: 'Compared with a dynamic array, which operation is **faster** on a singly linked list?',
			a: 'Insert at the head',
			w: ['Access the k-th element', 'Binary search on sorted data', 'Delete the tail']
		},
		{
			q: 'What is the cost of searching for a key in an unsorted linked list in the worst case?',
			a: 'O(n)',
			w: ['O(1)', 'O(log n)', 'O(n log n)']
		},
		{
			q: 'Why can binary search **not** run in O(log n) on a sorted linked list?',
			a: 'Reaching the middle element takes O(n) because there is no random access',
			w: [
				'Linked lists cannot be sorted',
				'Comparisons between nodes are undefined',
				'Binary search requires a doubly linked list'
			]
		},
		{
			q: 'What is the auxiliary space of a linear traversal with a cursor?',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(n²)']
		},
		{
			q: 'In a doubly linked list, which values do `head.prev` and `tail.next` hold (non-circular)?',
			a: 'Both are NULL',
			w: ['Each points to the other', 'Both point to the head', 'Both point to themselves']
		},
		{
			q: 'Which application uses doubly linked navigation backward and forward?',
			a: 'Undo / browser history',
			w: ['Binary search', 'Huffman coding', 'Radix sort']
		},
		{
			q: 'Why are linked lists a good fit for sparse polynomials?',
			a: 'Only the non-zero terms need to be stored as nodes',
			w: [
				'They allow O(1) access to any coefficient',
				'They keep terms sorted automatically',
				'They use less memory per term than an array'
			]
		},
		{
			q: 'What is the cost of deleting the head of a singly linked list?',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(n) unless there is a tail pointer']
		}
	],

	stack: [
		{
			q: 'Which access discipline does a stack follow?',
			a: 'LIFO — Last In, First Out',
			w: ['FIFO — First In, First Out', 'Highest priority first', 'Random access']
		},
		{
			q: 'Where do all insertions and deletions happen on a stack?',
			a: 'At one end, called the top',
			w: ['At both ends', 'Insert at the rear, delete at the front', 'Anywhere, by index']
		},
		{
			q: 'What does `peek()` (or `top()`) do?',
			a: 'Returns the top element without removing it',
			w: [
				'Removes and returns the top element',
				'Returns the bottom element',
				'Returns the number of elements'
			]
		},
		{
			q: 'What is **stack overflow**?',
			a: 'Pushing onto a full stack',
			w: ['Popping from an empty stack', 'Peeking at an empty stack', 'Pushing a NULL value']
		},
		{
			q: 'What is **stack underflow**?',
			a: 'Popping (or peeking) from an empty stack',
			w: ['Pushing onto a full stack', 'Pushing a negative number', 'Reading below the top index']
		},
		{
			q: 'In an array stack with 0-based `top`, what value of `top` means the stack is empty?',
			a: '−1',
			w: ['0', 'capacity', 'capacity − 1']
		},
		{
			q: 'In an array stack of capacity N, when is it full?',
			a: '`top = N − 1`',
			w: ['`top = N`', '`top = 0`', '`top = −1`']
		},
		{
			q: 'How does push update `top` in an array stack?',
			a: 'Pre-increment: `top ← top + 1`, then `A[top] ← x`',
			w: [
				'Post-increment: `A[top] ← x`, then `top ← top + 1`, starting at −1',
				'Decrement `top`, then store',
				'Shift every element right, then store at index 0'
			]
		},
		{
			q: 'Which end of a singly linked list is used as the top of a linked stack?',
			a: 'The head',
			w: ['The tail', 'The middle', 'Either — both are O(1) for pop']
		},
		{
			q: 'What is the worst-case cost of `push` on a dynamic-array stack that doubles when full?',
			a: 'O(n) on a resize, but amortised O(1)',
			w: ['Always O(1)', 'O(log n)', 'O(n) for every push']
		},
		{
			q: 'Which is an advantage of a linked stack over an array stack?',
			a: 'It is unbounded — limited only by available memory',
			w: ['Better cache locality', 'Less memory per element', 'O(1) access to any element']
		},
		{
			q: 'Which is an advantage of an array stack over a linked stack?',
			a: 'Excellent cache locality and no pointer per element',
			w: ['No capacity limit ever', 'O(1) deletion from the bottom', 'It never needs resizing']
		},
		{
			q: 'What is the time complexity of checking balanced brackets in a string of length n with a stack?',
			a: 'O(n)',
			w: ['O(n²)', 'O(log n)', 'O(n log n)']
		},
		{
			q: 'When checking brackets, what does the stack remember?',
			a: 'The most recent unmatched opening bracket on top',
			w: [
				'The count of each bracket type only',
				'The first opening bracket in the string',
				'Closing brackets waiting for an opener'
			]
		},
		{
			q: 'The bracket checker reads `)` while the stack is empty. What does it conclude?',
			a: 'The string is unbalanced',
			w: [
				'It pushes `)` and continues',
				'It ignores the character',
				'The string is balanced if it ends here'
			]
		},
		{
			q: 'The bracket checker reaches the end of the input and the stack is not empty. What does it conclude?',
			a: 'Unbalanced — some opening bracket was never closed',
			w: ['Balanced', 'It must rescan from the start', 'Balanced if the stack holds only `(`']
		},
		{
			q: 'What does a function call push onto the call stack?',
			a: 'An activation record (return address, parameters, locals)',
			w: ['The function’s source code', 'Only the return value', 'A copy of the heap']
		},
		{
			q: 'What usually causes the familiar *stack overflow* error?',
			a: 'Unbounded (or very deep) recursion',
			w: [
				'Allocating too many heap objects',
				'An infinite `while` loop with no calls',
				'Dividing by zero'
			]
		},
		{
			q: 'Which algorithm converts infix expressions to postfix using a stack?',
			a: 'Shunting-yard',
			w: ['Floyd’s algorithm', 'Kadane’s algorithm', 'Huffman coding']
		},
		{
			q: 'Evaluate the postfix expression with a stack:',
			code: '3 4 + 2 *',
			a: '14',
			w: ['11', '10', '24'],
			e: 'Push 3, 4 → `+` gives 7 → push 2 → `*` gives 14.'
		},
		{
			q: 'Evaluate the postfix expression:',
			code: '5 1 2 + 4 * + 3 −',
			a: '14',
			w: ['10', '12', '18'],
			e: '1 2 + = 3; 3 4 * = 12; 5 + 12 = 17; 17 − 3 = 14.'
		},
		{
			q: 'Push 1, 2, 3; pop; push 4; pop; pop. What remains on the stack?',
			a: '1',
			w: ['2', '3', 'The stack is empty']
		},
		{
			q: 'Push A, B, C, D in that order and then pop everything. In what order do they come out?',
			a: 'D, C, B, A',
			w: ['A, B, C, D', 'D, A, B, C', 'B, A, D, C']
		},
		{
			q: 'Which graph traversal is naturally implemented iteratively with a stack?',
			a: 'Depth-first search',
			w: ['Breadth-first search', 'Dijkstra’s algorithm', 'Level-order traversal']
		},
		{
			q: 'How is undo/redo commonly implemented?',
			a: 'Two stacks: undo pops an action and pushes it onto the redo stack',
			w: [
				'A single queue of actions',
				'A priority queue keyed by timestamp',
				'A circular buffer read from the front'
			]
		},
		{
			q: 'Which automaton uses a stack as its memory and recognises the context-free languages?',
			a: 'A pushdown automaton',
			w: ['A finite automaton', 'A Turing machine with two tapes', 'A cellular automaton']
		},
		{
			q: 'How can any recursive algorithm be made iterative?',
			a: 'By simulating the call stack with an explicit stack',
			w: ['By replacing it with a queue', 'It cannot be done in general', 'By memoising every call']
		},
		{
			q: 'Two stacks can implement a queue with what amortised cost per operation?',
			a: 'O(1)',
			w: ['O(log n)', 'O(n)', 'O(√n)']
		},
		{
			q: 'Which virtual machines are stack-based (operands pushed/popped from an operand stack)?',
			a: 'The JVM and CPython',
			w: ['x86 hardware', 'The Lua 5 VM and Dalvik', 'GPUs']
		},
		{
			q: 'Searching a stack for an arbitrary element costs…',
			a: 'O(n) — and it is not part of the stack ADT',
			w: ['O(1)', 'O(log n)', 'O(1) with peek']
		},
		{
			q: 'Which of these is **not** a standard stack ADT operation?',
			a: '`insertAt(i, x)`',
			w: ['`push(x)`', '`pop()`', '`isEmpty()`']
		},
		{
			q: 'The browser **Back** button is a classic example of which structure?',
			a: 'A stack of visited pages',
			w: ['A queue of visited pages', 'A min-heap of timestamps', 'A B-tree of URLs']
		},
		{
			q: 'A stack of capacity 3 receives: push 1, push 2, push 3, push 4. What happens on the last push?',
			a: 'Overflow — the stack is full',
			w: ['4 replaces 1 at the bottom', '4 replaces 3 at the top', 'Underflow']
		}
	],

	queue: [
		{
			q: 'Which access discipline does a queue follow?',
			a: 'FIFO — First In, First Out',
			w: ['LIFO — Last In, First Out', 'Highest priority first', 'Most recently used first']
		},
		{
			q: 'At which ends do `enqueue` and `dequeue` operate?',
			a: 'Enqueue at the rear, dequeue at the front',
			w: ['Both at the front', 'Enqueue at the front, dequeue at the rear', 'Both at the rear']
		},
		{
			q: 'What is **false overflow** in a linear array queue?',
			a: '`rear` reaches N − 1 and the queue reports full although cells before `front` are free',
			w: [
				'The queue overflows because `front` passed `rear`',
				'Enqueueing a value larger than the capacity',
				'Dequeuing from an empty queue'
			]
		},
		{
			q: 'How does a circular queue advance its indices?',
			a: '`i ← (i + 1) mod N`',
			w: ['`i ← i + 1` and reset only when the queue is empty', '`i ← i × 2 mod N`', '`i ← N − i`']
		},
		{
			q: 'Without a count, which condition is ambiguous in a circular queue that uses all N slots?',
			a: '`front = (rear + 1) mod N` holds for both full and empty',
			w: [
				'`front = rear` means both full and empty',
				'`rear = N − 1` means both full and empty',
				'There is no ambiguity'
			],
			e: 'Implementations keep a counter or leave one slot permanently unused.'
		},
		{
			q: 'A circular queue that leaves one slot empty (no counter) is full when…',
			a: '`(rear + 1) mod N = front`',
			w: ['`rear = front`', '`rear = N − 1`', '`front = 0`']
		},
		{
			q: 'A circular queue with a `count` field is full when…',
			a: '`count = N`',
			w: ['`count = N − 1`', '`rear = N − 1`', '`front = rear`']
		},
		{
			q: 'In a circular queue of capacity 8, `rear = 7`. After one enqueue, what is `rear`?',
			a: '0',
			w: ['8', '7', '1']
		},
		{
			q: 'In a circular queue with capacity N = 10, `front = 7` and `rear = 2`. How many elements does it hold (formula `(rear − front + 1 + N) mod N`)?',
			a: '6',
			w: ['5', '4', '7'],
			e: '(2 − 7 + 1 + 10) mod 10 = 6: indices 7, 8, 9, 0, 1, 2.'
		},
		{
			q: 'In a linked queue, which end of the singly linked list is the **rear**?',
			a: 'The tail — insertion happens there',
			w: ['The head', 'Either; it makes no difference', 'The middle']
		},
		{
			q: 'Why is the rear of a linked queue placed at the tail rather than the head?',
			a: 'Deleting the tail of a singly linked list is O(n), so the tail must be the insertion end',
			w: ['Inserting at the head is O(n)', 'It uses less memory', 'The head pointer is not stored']
		},
		{
			q: 'What is the cost of enqueue and dequeue on a linked queue with head and tail pointers?',
			a: 'O(1) each',
			w: ['O(1) enqueue, O(n) dequeue', 'O(n) enqueue, O(1) dequeue', 'O(log n) each']
		},
		{
			q: 'What is the cost of dequeue on a linear array queue that **shifts** all elements left?',
			a: 'O(n)',
			w: ['O(1)', 'O(log n)', 'O(1) amortised']
		},
		{
			q: 'Which queue variant allows insertion and deletion at **both** ends?',
			a: 'Deque (double-ended queue)',
			w: ['Circular queue', 'Priority queue', 'Input-restricted queue']
		},
		{
			q: 'An **input-restricted** deque allows…',
			a: 'Insertion at only one end, deletion at both',
			w: [
				'Deletion at only one end, insertion at both',
				'No insertions after initialisation',
				'Insertion only when the deque is empty'
			]
		},
		{
			q: 'A deque generalises which two ADTs?',
			a: 'Stack and queue',
			w: ['Heap and BST', 'Set and map', 'Graph and tree']
		},
		{
			q: 'Which queue variant serves the **highest-priority** element instead of the oldest?',
			a: 'Priority queue',
			w: ['Circular queue', 'Deque', 'Blocking queue']
		},
		{
			q: 'In a **blocking** queue, what happens when a consumer dequeues from an empty queue?',
			a: 'It waits until an element is available',
			w: [
				'It throws underflow immediately',
				'It returns a random element',
				'It deadlocks the producer'
			]
		},
		{
			q: 'Which graph traversal uses a queue?',
			a: 'Breadth-first search',
			w: ['Depth-first search', 'In-order traversal', 'Post-order traversal']
		},
		{
			q: 'Enqueue 1, 2, 3; dequeue; enqueue 4; dequeue. What is at the front?',
			a: '3',
			w: ['1', '2', '4']
		},
		{
			q: 'Enqueue A, B, C, D, then dequeue everything. What order do they leave in?',
			a: 'A, B, C, D',
			w: ['D, C, B, A', 'A, D, B, C', 'B, A, D, C']
		},
		{
			q: 'Round-robin CPU scheduling cycles through processes using…',
			a: 'A circular queue',
			w: ['A stack', 'A BST', 'A max-heap of PIDs']
		},
		{
			q: 'Keyboard, network and audio buffers between a producer and a consumer are typically…',
			a: 'Ring buffers (circular queues)',
			w: ['Stacks', 'Red-black trees', 'Hash tables']
		},
		{
			q: 'How does a queue built from two stacks (`in`, `out`) dequeue?',
			a: 'Pop from `out`; if `out` is empty, first pour everything from `in` into `out`',
			w: [
				'Pop from `in` directly',
				'Pop from `out`; if empty, pop from `in`',
				'Pour `out` into `in` before every dequeue'
			],
			e: 'Each element moves at most twice, so the cost is amortised O(1).'
		},
		{
			q: 'With a power-of-two capacity N, how can a ring buffer replace `i mod N`?',
			a: '`i & (N − 1)`',
			w: ['`i | N`', '`i >> N`', '`i ^ N`']
		},
		{
			q: 'Little’s law L = λW relates…',
			a: 'Average queue length, arrival rate and average waiting time',
			w: [
				'Queue capacity, front index and rear index',
				'Load factor, number of buckets and keys',
				'Height, nodes and branching factor'
			]
		},
		{
			q: 'Python’s `collections.deque` and Java’s `ArrayDeque` are implemented as…',
			a: 'Circular-array or block-linked deques',
			w: ['Binary heaps', 'Red-black trees', 'Singly linked lists with no tail']
		},
		{
			q: 'What is the space cost of a circular array queue of capacity N?',
			a: 'O(N), fixed',
			w: ['O(n) where n is the current size', 'O(1)', 'O(N²)']
		},
		{
			q: 'Which service-level systems are message queues used for?',
			a: 'Asynchronous communication between services (e.g. Kafka, RabbitMQ)',
			w: ['Ordering keys for range queries', 'Storing call frames', 'Balancing search trees']
		},
		{
			q: 'Level-order traversal of a binary tree uses which structure?',
			a: 'A FIFO queue',
			w: ['A stack', 'A min-heap', 'A deque used as a stack']
		}
	]
};
