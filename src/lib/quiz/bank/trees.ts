import type { Bank } from '../types.ts';

export const trees: Bank = {
	trees: [
		{
			q: 'In a rooted tree, how many parents does every non-root node have?',
			a: 'Exactly one',
			w: ['At least one', 'At most two', 'Zero or more']
		},
		{
			q: 'How many edges does a tree with n nodes have?',
			a: 'n − 1',
			w: ['n', 'n + 1', '2n − 1']
		},
		{
			q: 'Graph-theoretically, a tree is…',
			a: 'A connected, acyclic, undirected graph',
			w: [
				'A directed graph with exactly one cycle',
				'Any connected graph',
				'A complete graph on n vertices'
			]
		},
		{
			q: 'What happens if you add one edge between two existing nodes of a tree?',
			a: 'Exactly one cycle is created',
			w: ['The graph becomes disconnected', 'It is still a tree', 'Two cycles are created']
		},
		{
			q: 'What happens if you remove any edge from a tree?',
			a: 'It becomes disconnected (a forest of two trees)',
			w: ['A cycle appears', 'It is still a connected tree', 'Nothing — trees have redundant edges']
		},
		{
			q: 'What is a **leaf**?',
			a: 'A node with no children',
			w: ['The root node', 'A node with exactly one child', 'Any node at the deepest level only']
		},
		{
			q: 'What is the **degree** of a node in a rooted tree?',
			a: 'The number of its children',
			w: [
				'Its distance from the root',
				'The number of its descendants',
				'The height of its subtree'
			]
		},
		{
			q: 'What is the **degree of a tree**?',
			a: 'The maximum degree over all its nodes',
			w: ['The number of nodes', 'The number of leaves', 'The height plus one']
		},
		{
			q: 'What is the **depth** of a node?',
			a: 'The number of edges on the path from the root to it',
			w: [
				'The number of edges on the longest path from it down to a leaf',
				'The number of children it has',
				'The number of nodes in its subtree'
			]
		},
		{
			q: 'What is the **height** of a node?',
			a: 'The number of edges on the longest downward path from it to a leaf',
			w: [
				'The number of edges from the root to it',
				'The number of its siblings',
				'The number of nodes at its level'
			]
		},
		{
			q: 'Using this course’s convention, what is the height of a single-node tree and of an empty tree?',
			a: '0 and −1',
			w: ['1 and 0', '0 and 0', '1 and −1']
		},
		{
			q: 'Nodes that share the same parent are called…',
			a: 'Siblings',
			w: ['Cousins', 'Ancestors', 'Descendants']
		},
		{
			q: 'What is an **internal** node?',
			a: 'A node with at least one child',
			w: ['Any node except the root', 'A node with exactly two children', 'A leaf at depth ≥ 1']
		},
		{
			q: 'What is a **forest**?',
			a: 'A disjoint collection of trees',
			w: [
				'A tree with more than one root',
				'A tree whose leaves are all at the same depth',
				'A graph with cycles'
			]
		},
		{
			q: 'Removing the root of a tree produces…',
			a: 'A forest of its subtrees',
			w: ['A single tree with a new root', 'A graph with a cycle', 'A linked list']
		},
		{
			q: 'What is the sum of the degrees (number of children) of all nodes in a tree with n nodes?',
			a: 'n − 1',
			w: ['n', '2(n − 1)', 'n + 1'],
			e: 'Each edge is counted once, at its parent.'
		},
		{
			q: 'What is the maximum number of nodes in a tree of degree d and height h?',
			a: '(d^h+1^ − 1) / (d − 1)',
			w: ['d^h^', 'd · h', '(d^h^ − 1) / (d − 1)'],
			e: '1 + d + d² + … + d^h^ — a geometric series.'
		},
		{
			q: 'A balanced tree with branching factor b holding n keys has how many levels?',
			a: 'O(log_b n)',
			w: ['O(n / b)', 'O(b log n)', 'O(√n)']
		},
		{
			q: 'In the **left-child right-sibling** representation, which two references does each node have?',
			a: '`firstChild` and `nextSibling`',
			w: [
				'`left` and `right` (two children)',
				'`parent` and `firstChild`',
				'`prev` and `next` sibling'
			]
		},
		{
			q: 'What is the main benefit of the left-child right-sibling representation?',
			a: 'Any tree becomes a binary tree with uniform node size',
			w: [
				'O(1) access to the k-th child',
				'O(1) access to the parent',
				'It needs no pointers at all'
			]
		},
		{
			q: 'In LCRS, what is the cost of finding the k-th child of a node?',
			a: 'O(k)',
			w: ['O(1)', 'O(log k)', 'O(n)']
		},
		{
			q: 'In a **parent array** representation, what does `parent[i]` store for the root?',
			a: '−1',
			w: ['0', 'i', 'n']
		},
		{
			q: 'Which algorithm uses the parent-array representation of trees?',
			a: 'Union-find (disjoint sets)',
			w: ['Heapsort', 'Dijkstra’s algorithm', 'Merge sort']
		},
		{
			q: 'What is the weakness of the parent-array representation?',
			a: 'Finding the children of a node costs O(n)',
			w: ['Finding the parent costs O(n)', 'It uses O(n²) space', 'It cannot represent a root']
		},
		{
			q: 'How many distinct labelled (unrooted) trees are there on n vertices (Cayley’s formula)?',
			a: 'nⁿ⁻²',
			w: ['n!', '2ⁿ', 'The Catalan number Cₙ']
		},
		{
			q: 'Which traversal order is only natural for **binary** trees, not general trees?',
			a: 'In-order',
			w: ['Pre-order', 'Post-order', 'Level-order']
		},
		{
			q: 'In a file system tree, what are directories and files?',
			a: 'Directories are internal nodes, files are leaves',
			w: [
				'Files are internal nodes, directories are leaves',
				'Both are always leaves',
				'Directories are edges'
			]
		},
		{
			q: 'Compilers represent program structure using…',
			a: 'Parse trees and abstract syntax trees (ASTs)',
			w: ['Circular queues', 'Hash tables only', 'Priority queues']
		},
		{
			q: 'Which networking protocol builds a loop-free spanning tree over switches?',
			a: 'STP (Spanning Tree Protocol)',
			w: ['TCP', 'DNS', 'ARP']
		},
		{
			q: 'In an **ordered** tree…',
			a: 'The children of every node have a defined left-to-right order',
			w: [
				'Keys are in sorted order along every path',
				'All leaves are at the same depth',
				'Every node has the same number of children'
			]
		},
		{
			q: 'The **ancestors** of a node are…',
			a: 'The nodes on the path from it up to the root (excluding itself)',
			w: [
				'All nodes in its subtree',
				'Its siblings and their parents',
				'All nodes at a smaller depth'
			]
		},
		{
			q: 'A tree has 10 nodes. How many of them are non-root nodes with a parent edge?',
			a: '9',
			w: ['10', '8', 'It depends on the shape']
		}
	],

	'binary-tree': [
		{
			q: 'What is the maximum number of nodes at level l of a binary tree (root at level 0)?',
			a: '2^l^',
			w: ['2^l+1^ − 1', 'l + 1', '2l']
		},
		{
			q: 'What is the maximum number of nodes in a binary tree of height h?',
			a: '2^h+1^ − 1',
			w: ['2^h^', '2^h^ − 1', 'h + 1']
		},
		{
			q: 'What is the maximum height of a binary tree with n nodes?',
			a: 'n − 1 (a degenerate chain)',
			w: ['⌊log₂ n⌋', 'n', 'n / 2']
		},
		{
			q: 'What is the minimum height of a binary tree with n nodes?',
			a: '⌈log₂(n + 1)⌉ − 1',
			w: ['log₂ n exactly', 'n − 1', '⌈n / 2⌉']
		},
		{
			q: 'In any binary tree, how is the number of leaves n₀ related to the number of two-child nodes n₂?',
			a: 'n₀ = n₂ + 1',
			w: ['n₀ = n₂', 'n₀ = 2n₂', 'n₀ = n₂ − 1']
		},
		{
			q: 'A binary tree has 12 nodes with two children. How many leaves does it have?',
			a: '13',
			w: ['12', '24', '11']
		},
		{
			q: 'How many NULL child pointers does a binary tree with n nodes have?',
			a: 'n + 1',
			w: ['n', 'n − 1', '2n']
		},
		{
			q: 'Which traversal order is Node, Left, Right?',
			a: 'Pre-order',
			w: ['In-order', 'Post-order', 'Level-order']
		},
		{
			q: 'Which traversal order is Left, Node, Right?',
			a: 'In-order',
			w: ['Pre-order', 'Post-order', 'Level-order']
		},
		{
			q: 'Which traversal order is Left, Right, Node?',
			a: 'Post-order',
			w: ['Pre-order', 'In-order', 'Reverse level-order']
		},
		{
			q: 'Which traversal is used to safely free (delete) every node of a tree?',
			a: 'Post-order — children are freed before their parent',
			w: ['Pre-order', 'In-order', 'Level-order']
		},
		{
			q: 'Which traversal of an expression tree yields **prefix (Polish)** notation?',
			a: 'Pre-order',
			w: ['In-order', 'Post-order', 'Level-order']
		},
		{
			q: 'Which traversal of an expression tree yields **postfix (RPN)** notation?',
			a: 'Post-order',
			w: ['Pre-order', 'In-order', 'Level-order']
		},
		{
			q: 'For the tree below, what is the **pre-order** sequence?',
			code: '      A\n     / \\\n    B   C\n   / \\   \\\n  D   E   F',
			a: 'A B D E C F',
			w: ['D B E A C F', 'D E B F C A', 'A B C D E F']
		},
		{
			q: 'For the tree below, what is the **in-order** sequence?',
			code: '      A\n     / \\\n    B   C\n   / \\   \\\n  D   E   F',
			a: 'D B E A C F',
			w: ['A B D E C F', 'D E B F C A', 'D B E C F A']
		},
		{
			q: 'For the tree below, what is the **post-order** sequence?',
			code: '      A\n     / \\\n    B   C\n   / \\   \\\n  D   E   F',
			a: 'D E B F C A',
			w: ['D B E A C F', 'A B D E C F', 'E D B F C A']
		},
		{
			q: 'For the tree below, what is the **level-order** sequence?',
			code: '      A\n     / \\\n    B   C\n   / \\   \\\n  D   E   F',
			a: 'A B C D E F',
			w: ['A B D E C F', 'D E F B C A', 'A C B F E D']
		},
		{
			q: 'What is the time complexity of any full traversal of a binary tree with n nodes?',
			a: 'Θ(n)',
			w: ['Θ(log n)', 'Θ(n log n)', 'Θ(h)']
		},
		{
			q: 'What is the extra space of a recursive depth-first traversal?',
			a: 'O(h) for the call stack',
			w: ['O(1)', 'O(n) always', 'O(w), where w is the maximum width']
		},
		{
			q: 'What is the extra space of a level-order traversal?',
			a: 'O(w), where w is the maximum width of the tree',
			w: ['O(h)', 'O(1)', 'O(log n) always']
		},
		{
			q: 'If the queue in level-order traversal is replaced by a stack (pushing the right child before the left), what order is produced?',
			a: 'Pre-order',
			w: ['In-order', 'Post-order', 'Reverse level-order']
		},
		{
			q: 'Which traversal achieves in-order with **O(1)** extra space by temporarily threading the tree?',
			a: 'Morris traversal',
			w: ['Euler tour', 'Floyd traversal', 'Iterative deepening']
		},
		{
			q: 'In the 0-based array representation of a binary tree, where are the children of index i?',
			a: '`2i + 1` and `2i + 2`',
			w: ['`2i` and `2i + 1`', '`i + 1` and `i + 2`', '`i / 2` and `i / 2 + 1`']
		},
		{
			q: 'In the 0-based array representation, where is the parent of index i?',
			a: '`⌊(i − 1) / 2⌋`',
			w: ['`⌊i / 2⌋`', '`2i + 1`', '`i − 1`']
		},
		{
			q: 'Which binary trees are best suited to the implicit array representation?',
			a: 'Complete trees, such as heaps',
			w: [
				'Degenerate (skewed) trees',
				'Sparse random trees',
				'Trees with frequent arbitrary insertions'
			]
		},
		{
			q: 'Why is the array representation a poor fit for a right-skewed tree of height h?',
			a: 'It needs up to 2^h+1^ − 1 slots for only h + 1 nodes',
			w: [
				'Children cannot be found by index arithmetic',
				'The root cannot be stored at index 0',
				'Parents are not computable'
			]
		},
		{
			q: 'What is a **full** (strictly / proper) binary tree?',
			a: 'Every node has 0 or 2 children',
			w: [
				'Every level is completely filled',
				'All levels full except possibly the last, filled left to right',
				'Every node has exactly 2 children, including leaves'
			]
		},
		{
			q: 'What is a **complete** binary tree?',
			a: 'All levels are full except possibly the last, which is filled from the left',
			w: [
				'Every node has 0 or 2 children',
				'All leaves are at the same depth and every internal node has 2 children',
				'The heights of the two subtrees of every node differ by at most 1'
			]
		},
		{
			q: 'What is a **perfect** binary tree?',
			a: 'All internal nodes have 2 children and all leaves are at the same depth',
			w: [
				'Every node has 0 or 2 children',
				'All levels except the last are full',
				'Every node has exactly one child'
			]
		},
		{
			q: 'How many nodes does a perfect binary tree of height 3 have?',
			a: '15',
			w: ['8', '7', '16']
		},
		{
			q: 'What is a **degenerate** (pathological) binary tree?',
			a: 'Every internal node has exactly one child — effectively a linked list',
			w: [
				'A tree with no nodes',
				'A tree whose leaves are all at different depths',
				'A perfect tree missing its root'
			]
		},
		{
			q: 'How many structurally different binary trees have 3 nodes?',
			a: '5',
			w: ['3', '6', '4'],
			e: 'The Catalan number C₃ = 5 (sequence 1, 1, 2, 5, 14, 42…).'
		},
		{
			q: 'Which pair of traversal sequences does **not** uniquely determine a binary tree (with distinct keys)?',
			a: 'Pre-order + post-order',
			w: ['In-order + pre-order', 'In-order + post-order', 'In-order + level-order']
		},
		{
			q: 'What does a **threaded** binary tree do with its NULL pointers?',
			a: 'Points them to in-order predecessors / successors',
			w: [
				'Points them all back to the root',
				'Removes them to save space',
				'Uses them to store the subtree height'
			]
		},
		{
			q: 'What is the worst-case cost of searching for a key in an unordered binary tree?',
			a: 'O(n)',
			w: ['O(log n)', 'O(h)', 'O(1)']
		},
		{
			q: 'In a Huffman code tree, what do the left and right edges usually represent?',
			a: '0 and 1',
			w: ['Smaller and larger frequency', 'Vowels and consonants', 'Parent and child']
		},
		{
			q: 'In an expression tree, where are operators and operands?',
			a: 'Operators at internal nodes, operands at leaves',
			w: [
				'Operands at internal nodes, operators at leaves',
				'Both at leaves',
				'Operators only at the root'
			]
		},
		{
			q: 'Which traversal **evaluates** an expression tree?',
			a: 'Post-order — children are evaluated before the operator',
			w: ['Pre-order', 'In-order', 'Level-order']
		},
		{
			q: 'Decision and game trees are searched with which technique in two-player games?',
			a: 'Minimax with α-β pruning',
			w: ['Binary search', 'Dijkstra’s algorithm', 'Breadth-first search with a heap']
		},
		{
			q: 'What is the cost of computing the height of a binary tree with n nodes?',
			a: 'Θ(n)',
			w: ['Θ(log n)', 'Θ(1)', 'Θ(n log n)']
		}
	],

	bst: [
		{
			q: 'What is the **BST property** for a node x?',
			a: 'All keys in x.left are less than x.key and all keys in x.right are greater',
			w: [
				'x.key is greater than both of its children (only the direct children)',
				'x.key is smaller than all its descendants',
				'Left and right subtrees have equal height'
			]
		},
		{
			q: 'Why is checking only `left.key < x.key < right.key` at each node **not** enough to verify a BST?',
			a: 'The property must hold for whole subtrees, not just direct children',
			w: [
				'Because duplicates are always allowed',
				'Because the root has no parent',
				'It is enough — that is the definition'
			]
		},
		{
			q: 'Which traversal of a BST visits keys in ascending sorted order?',
			a: 'In-order',
			w: ['Pre-order', 'Post-order', 'Level-order']
		},
		{
			q: 'What is the cost of search, insert and delete in a BST of height h?',
			a: 'O(h)',
			w: ['O(1)', 'O(n log n)', 'O(log h)']
		},
		{
			q: 'What is the worst-case search cost in a BST with n nodes?',
			a: 'O(n)',
			w: ['O(log n)', 'O(1)', 'O(n log n)']
		},
		{
			q: 'Which input order makes a plain BST degenerate into a chain?',
			a: 'Sorted (or reverse-sorted) keys',
			w: ['Random keys', 'Keys inserted median-first', 'Keys in level-order of a perfect tree']
		},
		{
			q: 'How many comparisons does a BST search make at most, in a tree of height h?',
			a: 'h + 1',
			w: ['h', '2h', 'log₂ h']
		},
		{
			q: 'Where does BST insertion attach the new key?',
			a: 'As a new leaf, at the NULL pointer where an unsuccessful search ends',
			w: [
				'At the root, pushing the old root down',
				'At the leftmost free position on the last level',
				'As a sibling of the node with the closest key'
			]
		},
		{
			q: 'Where is the **minimum** key in a BST?',
			a: 'The leftmost node — follow left pointers until NULL',
			w: ['The root', 'The leftmost leaf on the deepest level', 'The rightmost node']
		},
		{
			q: 'Where is the **maximum** key in a BST?',
			a: 'The rightmost node — follow right pointers until NULL',
			w: ['The root', 'The deepest leaf', 'The leftmost node']
		},
		{
			q: 'How do you delete a BST node with **no children**?',
			a: 'Simply unlink it from its parent',
			w: [
				'Replace it with its in-order successor',
				'Rotate it to the root first',
				'Rebuild the subtree'
			]
		},
		{
			q: 'How do you delete a BST node with **one child**?',
			a: 'Link its parent directly to its only child (bypass it)',
			w: [
				'Swap it with the root',
				'Replace it with its in-order predecessor',
				'Delete the whole subtree'
			]
		},
		{
			q: 'How do you delete a BST node with **two children**?',
			a: 'Replace its key with its in-order successor (or predecessor), then delete that node',
			w: [
				'Replace it with its left child and re-insert the right subtree',
				'Delete both children first',
				'Swap it with the root and delete the root'
			]
		},
		{
			q: 'Where is the in-order **successor** of a node with a right child?',
			a: 'The minimum (leftmost node) of its right subtree',
			w: ['Its right child, always', 'The maximum of its left subtree', 'Its parent']
		},
		{
			q: 'Why does the in-order successor of a two-child node have at most one child?',
			a: 'It is the leftmost node of a subtree, so it has no left child',
			w: [
				'Successors are always leaves',
				'It is always the right child of its parent',
				'BSTs never have nodes with two children at that depth'
			]
		},
		{
			q: 'Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST. What is the root’s left child?',
			a: '30',
			w: ['20', '40', '70']
		},
		{
			q: 'Insert 50, 30, 70, 20, 40, 60, 80 into an empty BST, then delete 50 using the in-order successor. What is the new root?',
			a: '60',
			w: ['40', '70', '30']
		},
		{
			q: 'Insert 10, 20, 30, 40, 50 into an empty BST. What is its height?',
			a: '4',
			w: ['2', '3', '5']
		},
		{
			q: 'Which sequence **cannot** be the sequence of keys compared while searching a BST for 50?',
			a: '40, 60, 45, 70, 50',
			w: ['10, 90, 20, 80, 50', '100, 30, 70, 40, 50', '60, 20, 55, 40, 50'],
			e: 'After 60 we go left (all < 60); 45 sends us right (> 45); then 70 > 60 is impossible.'
		},
		{
			q: 'What is the auxiliary space of iterative BST search?',
			a: 'O(1)',
			w: ['O(h)', 'O(n)', 'O(log n) always']
		},
		{
			q: 'What is the auxiliary space of recursive BST search?',
			a: 'O(h) call-stack space',
			w: ['O(1)', 'O(n) always', 'O(log n) always']
		},
		{
			q: 'For keys inserted in random order, what is the expected height of a BST?',
			a: '≈ 2.99 · log₂ n — so O(log n)',
			w: ['Exactly log₂ n', '≈ √n', '≈ n / 2']
		},
		{
			q: 'Building a BST from n keys requires how many comparisons in the worst case (lower bound)?',
			a: 'Ω(n log n) — otherwise in-order traversal would sort faster than possible',
			w: ['Ω(n)', 'Ω(log n)', 'Ω(n²)']
		},
		{
			q: 'How many structurally distinct BSTs can hold the keys {1, 2, 3, 4}?',
			a: '14',
			w: ['24', '16', '10'],
			e: 'The Catalan number C₄ = 14.'
		},
		{
			q: 'Reporting all keys in a range [a, b] in a BST costs…',
			a: 'O(h + k) for k results',
			w: ['O(n) always', 'O(k log n) always', 'O(h · k)']
		},
		{
			q: 'Which trees are built on top of the BST?',
			a: 'AVL, Red-Black, Splay and Treap trees',
			w: ['Binary heaps and Fibonacci heaps', 'B-trees and B+ trees', 'Tries and suffix arrays']
		},
		{
			q: 'Repeated random Hibbard deletions (successor replacement) tend to make a BST’s height drift to about…',
			a: '√n',
			w: ['log₂ n', 'n / 2', 'Constant']
		},
		{
			q: 'Which standard library containers are BSTs balanced as Red-Black trees?',
			a: 'Java `TreeMap` and C++ `std::map`',
			w: [
				'Java `HashMap` and C++ `std::unordered_map`',
				'Python `dict` and `set`',
				'C++ `std::vector`'
			]
		},
		{
			q: 'What does an optional `parent` pointer in each BST node buy you?',
			a: 'O(1) upward moves — e.g. iterative successor without a stack',
			w: ['O(1) search', 'Automatic balancing', 'Half the memory per node']
		},
		{
			q: 'What is the best-case cost of searching a BST?',
			a: 'O(1) — the key is at the root',
			w: ['O(log n)', 'O(n)', 'O(h)']
		},
		{
			q: 'Which operation does a BST support efficiently that a hash table does not?',
			a: 'Ordered iteration, floor/ceiling and range queries',
			w: ['Average O(1) lookup', 'Constant-time insertion', 'Storing duplicate values']
		},
		{
			q: 'How do self-balancing BSTs keep h = O(log n)?',
			a: 'They restructure with rotations after updates',
			w: [
				'They rebuild the entire tree after every insert',
				'They store keys in sorted arrays',
				'They forbid sorted input'
			]
		}
	]
};
