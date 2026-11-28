import type { Bank } from '../types.ts';

export const heaps: Bank = {
	heap: [
		{
			q: 'Which two properties define a binary heap?',
			a: 'Shape (complete binary tree) and heap order (each node dominates its children)',
			w: [
				'BST ordering and height balance',
				'All leaves at the same depth and every node has 0 or 2 children',
				'Sorted array order and a parent pointer per node'
			]
		},
		{
			q: 'How is a binary heap normally stored?',
			a: 'Implicitly, in an array in level order — no pointers',
			w: [
				'As linked nodes with left, right and parent pointers',
				'As a sorted array',
				'As a hash table keyed by priority'
			]
		},
		{
			q: 'In a 0-based heap array, what is `parent(i)`?',
			a: '`⌊(i − 1) / 2⌋`',
			w: ['`⌊i / 2⌋`', '`2i + 1`', '`i − 2`']
		},
		{
			q: 'In a 0-based heap array, what are `left(i)` and `right(i)`?',
			a: '`2i + 1` and `2i + 2`',
			w: ['`2i` and `2i + 1`', '`i + 1` and `i + 2`', '`2i − 1` and `2i`']
		},
		{
			q: 'In a **1-based** heap array, what are parent, left and right of i?',
			a: '`⌊i/2⌋`, `2i`, `2i + 1`',
			w: [
				'`⌊(i − 1)/2⌋`, `2i + 1`, `2i + 2`',
				'`i − 1`, `i + 1`, `i + 2`',
				'`2i`, `i/2`, `i/2 + 1`'
			]
		},
		{
			q: 'In a 0-based heap of n = 10 elements, what is the index of the parent of index 9?',
			a: '4',
			w: ['3', '5', '8']
		},
		{
			q: 'In a 0-based heap array, which indices hold the leaves?',
			a: '`⌊n/2⌋` … `n − 1`',
			w: ['`0` … `⌊n/2⌋`', '`n/4` … `n/2`', 'Only index `n − 1`']
		},
		{
			q: 'What is the height of a binary heap with 100 elements?',
			a: '6',
			w: ['7', '5', '10'],
			e: '⌊log₂ 100⌋ = 6.'
		},
		{
			q: 'Is the array below a valid **max-heap**?',
			code: '[90, 50, 80, 20, 30, 70, 60]',
			a: 'Yes',
			w: ['No — 80 > 50', 'No — 70 is in the wrong subtree', 'No — it is not sorted']
		},
		{
			q: 'Is the array below a valid **max-heap**?',
			code: '[50, 30, 40, 35, 10]',
			a: 'No — 35 is a child of 30',
			w: ['Yes', 'No — 40 is larger than 30', 'No — 10 must be a child of 40']
		},
		{
			q: 'Is the array below a valid **min-heap**?',
			code: '[10, 15, 30, 40, 50, 100, 40]',
			a: 'Yes',
			w: ['No — 40 appears twice', 'No — 100 must come last', 'No — 30 > 15']
		},
		{
			q: 'Why is a heap **not** a binary search tree?',
			a: 'There is no ordering between siblings, only between parent and child',
			w: [
				'It is not a binary tree',
				'It stores keys in the leaves only',
				'It allows only one child per node'
			]
		},
		{
			q: 'What is the cost of searching a heap for an arbitrary key?',
			a: 'O(n)',
			w: ['O(log n)', 'O(1)', 'O(h)']
		},
		{
			q: 'How does Floyd’s build-heap work?',
			a: 'Sift down every internal node, from the last internal node back to the root',
			w: [
				'Insert the elements one by one with sift-up',
				'Sort the array, then reverse it',
				'Sift up every leaf from left to right'
			]
		},
		{
			q: 'What is the time complexity of Floyd’s build-heap?',
			a: 'O(n)',
			w: ['O(n log n)', 'O(log n)', 'O(n²)']
		},
		{
			q: 'Why is build-heap O(n) rather than O(n log n)?',
			a: 'Most nodes are near the bottom and sift only a few levels; Σ h·n/2^h+1^ = O(n)',
			w: [
				'Each sift-down is O(1)',
				'It only processes half of the nodes, each in O(log n)',
				'The array is already sorted'
			]
		},
		{
			q: 'Building a max-heap with Floyd’s algorithm from the array below gives…',
			code: '[1, 2, 3, 4, 5, 6, 7]',
			a: '[7, 5, 6, 4, 2, 1, 3]',
			w: ['[7, 6, 5, 4, 3, 2, 1]', '[7, 5, 6, 1, 2, 3, 4]', '[7, 4, 6, 1, 2, 5, 3]'],
			e: 'Sift down index 2 (3↔7), index 1 (2↔5), then index 0 (1↔7, then 1↔6).'
		},
		{
			q: 'Insert 85 into the max-heap below. What is the resulting array?',
			code: '[90, 50, 80, 20, 30, 70, 60]',
			a: '[90, 85, 80, 50, 30, 70, 60, 20]',
			w: [
				'[90, 50, 80, 20, 30, 70, 60, 85]',
				'[90, 85, 80, 20, 30, 70, 60, 50]',
				'[85, 90, 80, 50, 30, 70, 60, 20]'
			],
			e: '85 goes to index 7, swaps with 20 (index 3), then with 50 (index 1), and stops below 90.'
		},
		{
			q: 'Extract the maximum from the max-heap below. What is the resulting array?',
			code: '[90, 50, 80, 20, 30, 70, 60]',
			a: '[80, 50, 70, 20, 30, 60]',
			w: ['[80, 50, 60, 20, 30, 70]', '[50, 80, 70, 20, 30, 60]', '[80, 70, 60, 50, 30, 20]'],
			e: '60 moves to the root, swaps with 80 (larger child), then with 70.'
		},
		{
			q: 'How does heapsort sort an array in ascending order?',
			a: 'Build a max-heap, then repeatedly swap the root into the end of the array and shrink the heap',
			w: [
				'Build a min-heap and print it in array order',
				'Insert every element into a BST and traverse it',
				'Repeatedly extract from a min-heap into a new array, using O(n) extra space'
			]
		},
		{
			q: 'What are heapsort’s time and extra space?',
			a: 'O(n log n) time, O(1) extra space',
			w: [
				'O(n) time, O(1) space',
				'O(n log n) time, O(n) space',
				'O(n²) worst case, O(log n) space'
			]
		},
		{
			q: 'Is heapsort stable?',
			a: 'No',
			w: ['Yes', 'Only for integer keys', 'Yes, if a min-heap is used instead of a max-heap']
		},
		{
			q: 'Why is quicksort often faster than heapsort in practice despite its worse worst case?',
			a: 'Heapsort has poorer cache behaviour — it jumps around the array',
			w: [
				'Heapsort is O(n²) on average',
				'Heapsort needs O(n) extra memory',
				'Heapsort cannot sort integers'
			]
		},
		{
			q: 'What is the cost of peeking at the root of a heap?',
			a: 'O(1)',
			w: ['O(log n)', 'O(n)', 'O(1) amortised, O(n) worst']
		},
		{
			q: 'What is the **average** cost of inserting a random key into a binary heap?',
			a: 'O(1) — most new keys stay near the bottom',
			w: ['O(log n)', 'O(n)', 'O(log log n)']
		},
		{
			q: 'Keeping the k largest of n items in a min-heap of size k costs…',
			a: 'O(n log k)',
			w: ['O(n log n)', 'O(k log n)', 'O(nk)']
		},
		{
			q: 'How is a running median maintained with heaps?',
			a: 'A max-heap of the lower half and a min-heap of the upper half',
			w: [
				'One max-heap, peeking at the middle index',
				'Two max-heaps of equal size',
				'A min-heap whose root is the median'
			]
		},
		{
			q: 'Merging k sorted lists with a heap costs…',
			a: 'O(n log k) for n total elements',
			w: ['O(n log n)', 'O(nk)', 'O(k log n)']
		},
		{
			q: 'Who introduced the binary heap (together with heapsort)?',
			a: 'J. W. J. Williams, 1964',
			w: ['Robert Floyd, 1962', 'Donald Knuth, 1973', 'Edsger Dijkstra, 1959']
		},
		{
			q: 'What does a **d-ary** heap improve?',
			a: 'Insert / decrease-key become O(log_d n) — useful when they dominate',
			w: ['Extract becomes O(1)', 'Search becomes O(log n)', 'It removes the need for an array']
		},
		{
			q: 'Fibonacci heaps give which amortised costs?',
			a: 'O(1) insert and decrease-key, O(log n) extract-min',
			w: [
				'O(1) for every operation including extract-min',
				'O(log n) insert, O(1) extract-min',
				'O(n) insert, O(1) decrease-key'
			]
		},
		{
			q: 'With a Fibonacci heap, Dijkstra’s algorithm runs in…',
			a: 'O(E + V log V)',
			w: ['O((V + E) log V)', 'O(V²)', 'O(E log E)']
		},
		{
			q: 'Which language library is **not** a binary-heap priority queue?',
			a: 'Java `TreeMap`',
			w: ['C++ `std::priority_queue`', 'Java `PriorityQueue`', 'Python `heapq`']
		},
		{
			q: 'Is a heap a complete binary tree, a full binary tree, or a perfect binary tree?',
			a: 'Complete',
			w: ['Full', 'Perfect', 'Degenerate']
		}
	],

	'max-min-heap': [
		{
			q: 'In a max-heap, what does the root hold?',
			a: 'The maximum',
			w: ['The minimum', 'The median', 'The most recently inserted key']
		},
		{
			q: 'In a min-heap, what is true along any root-to-leaf path?',
			a: 'Keys are non-decreasing',
			w: ['Keys are non-increasing', 'Keys are strictly alternating', 'Nothing in particular']
		},
		{
			q: 'How do a max-heap and a min-heap implementation differ?',
			a: 'Only in the direction of the comparison',
			w: [
				'A min-heap must be stored with pointers',
				'They use different index formulas',
				'A min-heap is not complete'
			]
		},
		{
			q: 'Python’s `heapq` is a min-heap only. How is it commonly used as a max-heap?',
			a: 'Push negated keys',
			w: [
				'Reverse the list after every push',
				'Call `heapq.maxify()`',
				'Use `heapq.nlargest` for every pop'
			]
		},
		{
			q: 'Which heap would you use for Dijkstra’s algorithm and Prim’s MST?',
			a: 'A min-heap',
			w: ['A max-heap', 'A min-max heap', 'Either — they are interchangeable without changes']
		},
		{
			q: 'Where does insertion first place a new key?',
			a: 'At the first free leaf (end of the array), keeping the tree complete',
			w: ['At the root', 'At the leftmost leaf', 'Next to the closest key']
		},
		{
			q: 'During sift-up in a max-heap, when does the new key stop moving?',
			a: 'When it is ≤ its parent, or it reaches the root',
			w: ['When it is ≥ its parent', 'After exactly one swap', 'When it reaches a leaf']
		},
		{
			q: 'What is the worst-case number of swaps during sift-up?',
			a: 'The height of the heap, ⌊log₂ n⌋',
			w: ['n − 1', '1', 'n / 2']
		},
		{
			q: 'After removing the root, which element is moved into its place?',
			a: 'The last element of the array',
			w: ['The larger child of the root', 'The smallest leaf', 'The second element of the array']
		},
		{
			q: 'During sift-down in a **max-heap**, which child is the sinking key swapped with?',
			a: 'The larger child',
			w: ['The smaller child', 'Always the left child', 'A random child']
		},
		{
			q: 'Why must sift-down swap with the **dominant** child?',
			a: 'Otherwise the new parent would not dominate the other child — a new violation',
			w: [
				'It halves the number of swaps',
				'It keeps the tree complete',
				'The heap would become a BST'
			]
		},
		{
			q: 'How many comparisons does sift-down make per level?',
			a: 'At most 2',
			w: ['Exactly 1', 'At most 3', 'log₂ n']
		},
		{
			q: 'What is the worst-case cost of extractMax / extractMin?',
			a: 'O(log n)',
			w: ['O(1)', 'O(n)', 'O(n log n)']
		},
		{
			q: 'In a max-heap, `increaseKey(i, k)` raises A[i] to k. Which repair is needed?',
			a: 'Sift-up',
			w: ['Sift-down', 'Rebuild the heap', 'No repair is needed']
		},
		{
			q: 'In a min-heap, `decreaseKey(i, k)` lowers A[i] to k. Which repair is needed?',
			a: 'Sift-up',
			w: ['Sift-down', 'Swap with the last element', 'No repair is needed']
		},
		{
			q: 'In a max-heap, the key at index i is **decreased**. Which repair is needed?',
			a: 'Sift-down',
			w: ['Sift-up', 'Rebuild the whole heap', 'Nothing']
		},
		{
			q: 'How is an arbitrary element at index i deleted from a heap?',
			a: 'Replace it with the last element, then sift-up or sift-down as needed',
			w: [
				'Set it to NULL and leave the hole',
				'Shift all later elements left by one',
				'Swap it with the root and extract the root, without any further repair'
			]
		},
		{
			q: 'What does the `replace(x)` operation do?',
			a: 'Pops the root and pushes x with a single sift-down',
			w: [
				'Replaces every occurrence of x',
				'Swaps x with the last element',
				'Pushes x, then pops the root, with two sifts'
			]
		},
		{
			q: 'How are two binary heaps of total size n merged?',
			a: 'Concatenate the arrays and build-heap — O(n)',
			w: [
				'Insert each element of the smaller into the larger — always O(1) each',
				'They cannot be merged',
				'Link the two roots — O(1)'
			]
		},
		{
			q: 'Where is the **minimum** of a max-heap?',
			a: 'Somewhere among the ⌈n/2⌉ leaves',
			w: ['At the last array index', 'At index 1', 'At the root’s left child']
		},
		{
			q: 'In a max-heap with distinct keys, where is the **second largest** element?',
			a: 'One of the root’s two children',
			w: [
				'Always the left child of the root',
				'At the last index',
				'Anywhere in the second half of the array'
			]
		},
		{
			q: 'Which of these arrays is always a valid min-heap?',
			a: 'An array sorted in ascending order',
			w: [
				'An array sorted in descending order',
				'Any array with distinct elements',
				'An array whose first element is the largest'
			]
		},
		{
			q: 'What does a **min-max heap** support?',
			a: 'Both extractMin and extractMax in O(log n), with alternating min and max levels',
			w: [
				'O(1) extractMin and extractMax',
				'O(log n) search for any key',
				'Two separate heaps sharing an array but no ordering between levels'
			]
		},
		{
			q: 'How many distinct max-heaps can be built from the keys {1, 2, 3}?',
			a: '2',
			w: ['1', '3', '6'],
			e: '3 must be the root; 1 and 2 can be in either order below it.'
		},
		{
			q: 'Insert 5, 3, 8, 1 into an empty **min-heap**. What is the array?',
			a: '[1, 3, 8, 5]',
			w: ['[1, 3, 5, 8]', '[1, 5, 8, 3]', '[3, 1, 8, 5]'],
			e: '5 → [5]; 3 swaps up → [3, 5]; 8 → [3, 5, 8]; 1 swaps with 5, then with 3 → [1, 3, 8, 5].'
		},
		{
			q: 'Insert 5, 3, 8, 1 into an empty **max-heap**. What is the array?',
			a: '[8, 3, 5, 1]',
			w: ['[8, 5, 3, 1]', '[8, 1, 5, 3]', '[5, 3, 8, 1]'],
			e: '5; 3 → [5, 3]; 8 swaps up → [8, 3, 5]; 1 stays below 3 → [8, 3, 5, 1].'
		},
		{
			q: 'Which heap is used for event schedulers and OS timer queues that pop the earliest deadline?',
			a: 'A min-heap keyed by time',
			w: ['A max-heap keyed by time', 'A max-heap keyed by process id', 'A stack of timers']
		},
		{
			q: 'What is the space cost of a binary heap operation like insert or extract (iterative)?',
			a: 'O(1) auxiliary',
			w: ['O(log n) auxiliary', 'O(n) auxiliary', 'O(n log n) auxiliary']
		}
	],

	'priority-queue': [
		{
			q: 'What is a **priority queue**?',
			a: 'An ADT whose dequeue removes the element with the highest priority, regardless of arrival order',
			w: [
				'A FIFO queue that rejects low-priority elements',
				'A queue with two ends',
				'A sorted array'
			]
		},
		{
			q: 'Is a priority queue a data structure or an ADT?',
			a: 'An ADT (interface); a binary heap is its usual implementation',
			w: [
				'A data structure, identical to a heap',
				'A data structure, identical to a sorted list',
				'Neither — it is an algorithm'
			]
		},
		{
			q: 'A regular FIFO queue is a priority queue whose priority is…',
			a: 'Arrival time (earliest first)',
			w: ['The element’s value', 'Most recent arrival first', 'Random']
		},
		{
			q: 'A stack can be viewed as a priority queue whose priority is…',
			a: 'Most recent arrival first',
			w: ['Earliest arrival first', 'Smallest key first', 'Largest key first']
		},
		{
			q: 'Which operation changes the key of an element already in the priority queue?',
			a: '`changePriority` (increase / decrease key)',
			w: ['`peek`', '`isEmpty`', '`enqueueFront`']
		},
		{
			q: 'Using an **unsorted array**, what are the costs of insert and extract-max?',
			a: 'O(1) insert, O(n) extract',
			w: ['O(n) insert, O(1) extract', 'O(log n) both', 'O(1) both']
		},
		{
			q: 'Using a **sorted array**, what are the costs of insert and extract-max?',
			a: 'O(n) insert, O(1) extract',
			w: ['O(1) insert, O(n) extract', 'O(log n) both', 'O(n) both']
		},
		{
			q: 'Using a **binary heap**, what are the costs of insert, peek and extract?',
			a: 'O(log n), O(1), O(log n)',
			w: ['O(1), O(1), O(1)', 'O(log n), O(log n), O(log n)', 'O(n), O(1), O(n)']
		},
		{
			q: 'Which priority-queue implementation also supports ordered iteration over all elements?',
			a: 'A balanced BST',
			w: ['A binary heap', 'An unsorted array', 'A Fibonacci heap']
		},
		{
			q: 'Why is the binary heap the default priority-queue implementation?',
			a: 'It balances insert and extract at O(log n) each, in a compact array',
			w: [
				'It has O(1) for every operation',
				'It keeps the elements fully sorted',
				'It supports O(log n) search for any element'
			]
		},
		{
			q: 'Which priority queue gives amortised O(1) decrease-key?',
			a: 'Fibonacci heap',
			w: ['Binary heap', 'Sorted linked list', 'Unsorted array']
		},
		{
			q: 'Insert priorities 5, 1, 8, 3 into a max-priority queue, then dequeue twice. What comes out?',
			a: '8, then 5',
			w: ['5, then 1', '1, then 3', '8, then 3']
		},
		{
			q: 'Insert priorities 5, 1, 8, 3 into a min-priority queue, then dequeue twice. What comes out?',
			a: '1, then 3',
			w: ['5, then 1', '8, then 5', '1, then 5']
		},
		{
			q: 'What is the running time of Dijkstra’s algorithm with a binary-heap priority queue?',
			a: 'O((V + E) log V)',
			w: ['O(V + E)', 'O(V²)', 'O(E + V log V)']
		},
		{
			q: 'In Huffman coding, what does the priority queue repeatedly do?',
			a: 'Extract and merge the two lowest-frequency trees',
			w: [
				'Extract the two highest-frequency trees',
				'Sort the symbols alphabetically',
				'Assign codes by insertion order'
			]
		},
		{
			q: 'In discrete-event simulation, events are processed in order of…',
			a: 'Timestamp — a min-priority queue keyed by time',
			w: ['Insertion order', 'Event size', 'Random selection']
		},
		{
			q: 'Why can no comparison-based priority queue make **both** insert and extract o(log n)?',
			a: 'Then n inserts + n extracts would sort in o(n log n), beating the sorting lower bound',
			w: [
				'Because heaps must be complete trees',
				'Because arrays must be resized',
				'It can — Fibonacci heaps do this'
			]
		},
		{
			q: 'How does a **stable** priority queue break ties between equal priorities?',
			a: 'By insertion order, using an attached sequence number',
			w: ['Randomly', 'By the element’s memory address', 'By the larger value']
		},
		{
			q: 'What is **starvation** in a priority queue?',
			a: 'Low-priority items wait forever because higher-priority items keep arriving',
			w: [
				'The queue runs out of memory',
				'The root of the heap is lost',
				'Two items have the same priority'
			]
		},
		{
			q: 'What technique prevents starvation?',
			a: 'Ageing — gradually raising the priority of waiting items',
			w: ['Rebuilding the heap regularly', 'Using a stack instead', 'Dropping low-priority items']
		},
		{
			q: 'What does an **indexed** priority queue add?',
			a: 'A map from element to heap index, so decrease-key finds the element in O(1)',
			w: [
				'An index on every key for O(log n) search',
				'Array indices instead of priorities',
				'A second heap for the minimum'
			]
		},
		{
			q: 'Where does a newly enqueued task go in a heap-based priority queue?',
			a: 'At the next free leaf, then it sifts up past lower-priority tasks',
			w: [
				'At the root, then it sifts down',
				'At the end, with no repair',
				'At the position found by binary search'
			]
		},
		{
			q: 'Serving the most urgent task in a heap-based max-priority queue is…',
			a: 'An extract-max followed by a sift-down',
			w: ['A dequeue from the front of the array', 'A sift-up from the last leaf', 'A linear scan']
		},
		{
			q: 'Routers that transmit high-priority packets first (QoS) rely on…',
			a: 'Priority queues',
			w: ['Stacks', 'B+ trees', 'Circular linked lists']
		},
		{
			q: 'Using a sorted linked list as a priority queue, what is the cost of insert?',
			a: 'O(n) — walk to the insertion point',
			w: ['O(1)', 'O(log n)', 'O(1) amortised']
		},
		{
			q: 'Sorting by inserting n items into a binary-heap priority queue and extracting them all is…',
			a: 'Heapsort-like, O(n log n)',
			w: ['O(n)', 'O(n²)', 'O(log n)']
		}
	]
};
