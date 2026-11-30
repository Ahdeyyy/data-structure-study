import type { Bank } from '../types.ts';

/**
 * Questions from the CSC224 continuous-assessment tests that are not already in
 * `pastpapers.ts` (repeats are listed there, with these tests added to `src`).
 * - 2024 CA: CSC224 Continuous Assessment, 2023/2024 session
 * - 2021 CA: CSC224 test, 2021
 * Each attempt shuffles the questions, so there are no question numbers.
 * Where the answer marked in the screenshots was wrong, the explanation says so.
 */

const A = '2024 CA';
const B = '2021 CA';
const AB = `${A} · ${B}`;

const AVL_SEQ = 'Build an AVL tree by inserting 0, −3, 3, 4, 7, 1, −1, −10, then remove 1.';
const AVL_TREE =
	'The final tree is 3 at the root, with left subtree 0 (−3 (−10), −1) and right subtree 4 (–, 7).';

export const caTests: Bank = {
	queue: [
		{
			q: 'Which of the following is an application of the queue data structure?',
			a: 'All of the other options',
			w: [
				'When a resource is shared among multiple consumers',
				'When data is transferred asynchronously between two processes (not necessarily received at the rate it was sent)',
				'Load balancing'
			],
			e: 'Every option is a first-come, first-served buffer, which is exactly what a queue provides.',
			src: A
		},
		{
			q: 'Queues serve a major role in…',
			a: 'Simulation of limited resource allocation',
			w: [
				'Simulation of recursion',
				'Simulation of an arbitrary linked list',
				'All of the mentioned'
			],
			e: 'Jobs wait in line for a scarce resource (CPU, printer, server). Recursion is simulated with a **stack**.',
			src: A
		}
	],

	trees: [
		{
			q: 'The number of edges from the root to the deepest leaf is called the ___ of the tree.',
			a: 'Height',
			w: ['Length', 'Depth', 'Width'],
			e: 'Depth is measured for one node (root → that node); height of the tree is the longest root-to-leaf path.',
			src: A
		}
	],

	'binary-tree': [
		{
			q: 'What is a threaded binary tree traversal?',
			a: 'A binary tree traversal without using stacks or queues',
			w: [
				'A binary tree traversal using stacks',
				'A binary tree traversal using queues',
				'A binary tree traversal using stacks and queues'
			],
			e: 'Threads replace NULL child pointers with links to the in-order successor, so the walk needs no auxiliary stack.',
			src: A
		},
		{
			q: 'In a full binary (search) tree every internal node has exactly two children. If there are 100 leaf nodes, how many internal nodes are there?',
			a: '99',
			w: ['25', '49', '101'],
			e: 'In a full binary tree, leaves = internal nodes + 1, so internal = 100 − 1.',
			src: A
		},
		{
			q: 'In a full binary tree with I internal nodes, the total number of nodes N is…',
			a: '2I + 1',
			w: ['2I', 'I + 1', 'I − 1'],
			e: 'There are I + 1 leaves, so N = I + (I + 1) = 2I + 1.',
			src: A
		},
		{
			q: 'What is a complete binary tree?',
			a: 'A binary tree that is completely filled, except possibly the last level, which is filled from left to right',
			w: [
				'A binary tree that is completely filled, except possibly the bottom level, which is filled from right to left',
				'A binary tree in which each node has exactly zero or two children',
				'A tree in which all nodes have degree 2'
			],
			e: '“Zero or two children” describes a **full** binary tree. The marked answer in the screenshot (“right to left”) is wrong.',
			src: A
		},
		{
			q: 'What are the disadvantages of the linked-list representation of binary trees compared with arrays?',
			a: 'Random access is not possible, and extra memory is needed with every element',
			w: [
				'Only that extra memory for a pointer is needed with every element',
				'Only that random access is not possible',
				'Difficulty in deletion'
			],
			e: 'Both drawbacks apply, so the option that names both is the best answer. Deletion is actually easier with links.',
			src: A
		}
	],

	bst: [
		{
			q: 'What is special about the in-order traversal of a binary search tree?',
			a: 'It visits the keys in increasing order',
			w: [
				'It visits the keys in a zigzag order',
				'It visits the keys in a random order',
				'It visits the keys in non-increasing order'
			],
			src: B
		},
		{
			q: 'Which of the following is **false** about a binary search tree (with distinct keys)?',
			a: 'None of these — every other statement is true',
			w: [
				'The right child is always greater than its parent',
				'The left and right sub-trees should also be binary search trees',
				'An in-order sequence gives the elements in ascending order'
			],
			e: 'All of the listed properties hold for a BST, so the false option is “none of the above”.',
			src: B
		}
	],

	avl: [
		{
			q: `${AVL_SEQ} How many levels does the resulting tree have?`,
			a: '4',
			w: ['3', '2', '1'],
			e: `${AVL_TREE} The longest path 3 → 0 → −3 → −10 spans 4 levels (height 3).`,
			src: AB
		},
		{
			q: `${AVL_SEQ} How many leaves does the resulting tree have?`,
			a: '3',
			w: ['2', '4', '1'],
			e: `${AVL_TREE} The leaves are −10, −1 and 7. The marked answer in the screenshot (4) is wrong.`,
			src: B
		}
	],

	'red-black': [
		{
			q: 'If a node in a Red-Black tree is red, what colour are its children?',
			a: 'Black',
			w: ['Red', 'Both red and black', 'It depends on the colour of the parent'],
			e: 'No red node may have a red child.',
			src: A
		},
		{
			q: 'What colour must the leaves (NIL nodes) be in a Red-Black tree?',
			a: 'Black',
			w: ['Red', 'Both red and black', 'It depends on the colour of the root'],
			src: A
		},
		{
			q: 'Which operations can a Red-Black tree perform in O(log n) time?',
			a: 'Insertion, deletion, finding predecessor and successor',
			w: ['Only insertion', 'Only finding predecessor and successor', 'Sorting'],
			e: 'Every one of these walks a root-to-leaf path, and the height is O(log n).',
			src: A
		},
		{
			q: 'When do you choose a Red-Black tree, an AVL tree and a B-tree, respectively?',
			a: 'Many inserts, many searches, and when managing many more items (on disk)',
			w: [
				'Many searches, when managing more items, and many inserts',
				'Sorting, sorting and retrieval',
				'Retrieval, sorting and retrieval'
			],
			e: 'RB trees rebalance cheaply, AVL trees are more tightly balanced for lookups, and B-trees suit large, disk-based data.',
			src: A
		},
		{
			q: 'To insert a red node into a Red-Black tree without needing a fix-up, its parent must be…',
			a: 'Black',
			w: ['Red', 'Either red or black', 'Blue'],
			e: 'A red parent would give two reds in a row, which forces recolouring or rotations.',
			src: A
		},
		{
			q: 'Why prefer Red-Black trees over AVL trees?',
			a: 'Red-Black trees are more efficient for updates',
			w: [
				'Because Red-Black trees are more rigidly balanced',
				'AVL trees fail at scale',
				'AVL trees store a balance factor in every node, which costs space'
			],
			e: 'RB trees need fewer rotations per insert or delete. AVL trees are the **more** rigidly balanced ones. Some answer keys pick the balance-factor option, but an RB tree also stores extra bits (the colour) in each node.',
			src: AB
		}
	],

	'b-tree': [
		{
			q: 'Which of the following is the most widely used external-memory data structure?',
			a: 'B-tree',
			w: ['AVL tree', 'Red-black tree', 'Both AVL tree and Red-black tree'],
			e: 'Wide nodes match disk blocks, so each level costs one disk read.',
			src: B
		},
		{
			q: 'What are the worst-case time complexities of insertion and deletion in a B-tree and an AVL tree?',
			a: 'Both are O(log n)',
			w: ['AVL O(log n), B-tree O(n)', 'AVL O(n), B-tree O(log n)', 'Both are O(n)'],
			e: 'The test asked this as true/false (“B-tree and AVL tree have the same worst-case time complexity for insertion and deletion”): true.',
			src: B
		}
	],

	'b-plus-tree': [
		{
			q: 'Which data structure is preferred in database-system implementation?',
			a: 'B+ tree',
			w: ['AVL tree', 'B-tree', 'Splay tree'],
			e: 'All records sit in linked leaves, so B+ trees handle both point lookups and range scans well.',
			src: A
		},
		{
			q: 'A tree structure in which data pointers are stored only at the leaf nodes is a…',
			a: 'B+ tree',
			w: ['B-tree', 'M-way tree', 'Binary search tree'],
			src: B
		},
		{
			q: 'Which of the following is **false** about B+ trees?',
			a: 'A B+ tree grows downwards',
			w: [
				'In a B+ tree, the sibling pointers allow sequential searching',
				'A B+ tree is balanced',
				'A B+ tree is shallower than the corresponding B-tree'
			],
			e: 'Like a B-tree, a B+ tree grows **upwards**: a split at the root makes a new root.',
			src: B
		}
	]
};
