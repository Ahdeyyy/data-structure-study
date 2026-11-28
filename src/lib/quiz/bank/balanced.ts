import type { Bank } from '../types.ts';

export const balanced: Bank = {
	avl: [
		{
			q: 'What is the AVL invariant?',
			a: 'For every node, the heights of its two subtrees differ by at most 1',
			w: [
				'Every root-to-leaf path has the same number of nodes',
				'Every node has 0 or 2 children',
				'The tree is complete'
			]
		},
		{
			q: 'How is the balance factor defined in this course?',
			a: 'bf(x) = height(x.left) − height(x.right)',
			w: [
				'bf(x) = size(x.left) − size(x.right)',
				'bf(x) = height(x) − depth(x)',
				'bf(x) = number of red children'
			]
		},
		{
			q: 'Which balance-factor values are allowed in an AVL tree?',
			a: '−1, 0, +1',
			w: ['0 only', '−2 … +2', 'Any value, as long as the root is 0']
		},
		{
			q: 'With bf = height(left) − height(right), a node with bf = +1 is…',
			a: 'Left-heavy',
			w: ['Right-heavy', 'Perfectly balanced', 'Violating the AVL invariant']
		},
		{
			q: 'What is the balance factor of node 10? (NULL height = −1)',
			code: '      10\n     /\n    5\n   /\n  2',
			a: '+2',
			w: ['+1', '−2', '+3'],
			e: 'height(5) = 1, height(NULL) = −1 ⇒ 1 − (−1) = 2. This tree violates the AVL invariant.'
		},
		{
			q: 'Who invented the AVL tree, and when?',
			a: 'Adelson-Velsky and Landis, 1962',
			w: ['Bayer and McCreight, 1970', 'Guibas and Sedgewick, 1978', 'Williams, 1964']
		},
		{
			q: 'The AVL tree holds which historical distinction?',
			a: 'It was the first self-balancing BST ever published',
			w: [
				'It was the first tree stored on disk',
				'It was the first tree to use colour bits',
				'It was the first priority-queue implementation'
			]
		},
		{
			q: 'What is the asymptotic height bound of an AVL tree with n nodes?',
			a: 'h < 1.44 · log₂ n (approximately)',
			w: ['h ≤ 2 log₂(n + 1)', 'h ≤ log₂ n exactly', 'h ≤ √n']
		},
		{
			q: 'What property does a rotation always preserve?',
			a: 'The in-order sequence of keys (so the BST property holds)',
			w: ['The height of every node', 'The level-order sequence', 'The position of the root']
		},
		{
			q: 'What is the cost of a single rotation?',
			a: 'O(1)',
			w: ['O(log n)', 'O(n)', 'O(h)']
		},
		{
			q: 'In a single rotation, which subtree changes parent?',
			a: 'The middle subtree — keys between the two rotating nodes',
			w: ['The leftmost subtree', 'The rightmost subtree', 'Every subtree below the pivot']
		},
		{
			q: 'A node is inserted into the **left subtree of the left child** of the unbalanced node. Which fix applies?',
			a: 'LL case: a single right rotation',
			w: ['A single left rotation', 'Left-right double rotation', 'Recolouring']
		},
		{
			q: 'A node is inserted into the **right subtree of the right child** of the unbalanced node. Which fix applies?',
			a: 'RR case: a single left rotation',
			w: ['A single right rotation', 'Right-left double rotation', 'No fix is ever needed']
		},
		{
			q: 'A node is inserted into the **right subtree of the left child** (LR case). Which fix applies?',
			a: 'Rotate left at the child, then right at the unbalanced node',
			w: [
				'Rotate right at the child, then left at the unbalanced node',
				'A single right rotation at the unbalanced node',
				'A single left rotation at the child'
			]
		},
		{
			q: 'The RL case is fixed by…',
			a: 'A right rotation at the child, then a left rotation at the unbalanced node',
			w: [
				'A left rotation at the child, then a right rotation at the unbalanced node',
				'A single left rotation',
				'Two right rotations'
			]
		},
		{
			q: 'Insert 10, 20, 30 into an empty AVL tree. Which rotation happens and what is the root?',
			a: 'Left rotation at 10; root is 20',
			w: [
				'Right rotation at 30; root is 20',
				'No rotation; root is 10',
				'Double rotation; root is 30'
			]
		},
		{
			q: 'Insert 30, 10, 20 into an empty AVL tree. Which case is it?',
			a: 'LR — double rotation, root becomes 20',
			w: [
				'LL — single right rotation, root 10',
				'RL — double rotation, root 10',
				'RR — single left rotation'
			]
		},
		{
			q: 'Insert 10, 30, 20 into an empty AVL tree. Which case is it?',
			a: 'RL — double rotation, root becomes 20',
			w: [
				'RR — single left rotation, root 30',
				'LR — double rotation, root 30',
				'No rotation needed'
			]
		},
		{
			q: 'Insert 1, 2, 3, 4, 5, 6, 7 into an empty AVL tree. What is the final root?',
			a: '4',
			w: ['1', '2', '3'],
			e: 'Increasing keys trigger repeated left rotations that end in a perfect tree rooted at 4.'
		},
		{
			q: 'After an AVL insertion, how many (single or double) rotations are needed at most?',
			a: 'One',
			w: ['Two', 'O(log n)', 'None — insertions never unbalance AVL trees']
		},
		{
			q: 'Why is one rotation always enough after an AVL insertion?',
			a: 'The rotation restores the subtree to its height before the insert, so ancestors are balanced again',
			w: [
				'Insertions only affect the root',
				'Rotations rebalance the entire tree globally',
				'AVL insertion always happens at the root'
			]
		},
		{
			q: 'After an AVL deletion, how many rotations may be needed?',
			a: 'Up to O(log n) — imbalance can propagate toward the root',
			w: ['At most one', 'At most two', 'None — deletion never unbalances an AVL tree']
		},
		{
			q: 'During AVL deletion, at pivot z with taller child y, when is a **single** rotation enough?',
			a: 'When bf(y) has the same sign as bf(z) or is 0',
			w: [
				'When bf(y) has the opposite sign of bf(z)',
				'Only when y is a leaf',
				'Never — deletion always needs a double rotation'
			]
		},
		{
			q: 'After an insertion, which node does AVL rebalance first?',
			a: 'The first unbalanced ancestor found walking back up from the new node',
			w: ['The root', 'The new leaf itself', 'The deepest leaf in the tree']
		},
		{
			q: 'What is the minimum number of nodes in an AVL tree of height 4?',
			a: '12',
			w: ['15', '9', '16'],
			e: 'N(h) = N(h − 1) + N(h − 2) + 1 with N(0) = 1, N(1) = 2: 1, 2, 4, 7, 12.'
		},
		{
			q: 'What is the maximum possible height of an AVL tree with 7 nodes?',
			a: '3',
			w: ['2', '4', '6'],
			e: 'The sparsest AVL tree of height 3 has N(3) = 7 nodes; height 4 needs 12.'
		},
		{
			q: 'The sparsest AVL trees of each height are called…',
			a: 'Fibonacci trees',
			w: ['Catalan trees', 'Binomial trees', 'Cartesian trees']
		},
		{
			q: 'Where does the constant 1.44 in the AVL height bound come from?',
			a: '1 / log₂ φ, where φ is the golden ratio',
			w: ['√2', 'ln 2 + 1', 'The ratio of red to black nodes']
		},
		{
			q: 'Compared with Red-Black trees, AVL trees are better for…',
			a: 'Read-heavy workloads — they are shallower, so lookups are faster',
			w: [
				'Write-heavy workloads — they rotate less',
				'Disk-based indexes',
				'Workloads with only deletions'
			]
		},
		{
			q: 'How many bits does an AVL node minimally need to store its balance information?',
			a: '2 (for −1, 0, +1)',
			w: ['1', '8', '32 — a full integer height is mandatory']
		},
		{
			q: 'Which statement about AVL and Red-Black trees is true?',
			a: 'Every AVL tree can be coloured as a valid Red-Black tree, but not vice versa',
			w: [
				'Every Red-Black tree is an AVL tree',
				'They are exactly the same set of trees',
				'No AVL tree can be a valid Red-Black tree'
			]
		},
		{
			q: 'What is the worst-case search cost in an AVL tree with n nodes?',
			a: 'O(log n)',
			w: ['O(n)', 'O(1)', 'O(n log n)']
		},
		{
			q: 'Which other balanced structures use rotations?',
			a: 'Splay trees, treaps and Red-Black trees',
			w: ['B-trees and B+ trees', 'Binary heaps', 'Skip lists']
		},
		{
			q: 'Is this tree a valid AVL tree?',
			code: '        20\n       /  \\\n     10    30\n    /  \\     \\\n   5   15    40\n  /\n 2',
			a: 'Yes — every node’s balance factor is in {−1, 0, +1}',
			w: [
				'No — node 20 has balance factor +2',
				'No — node 10 has balance factor +2',
				'No — node 30 has balance factor −2'
			],
			e: 'bf(5) = +1, bf(10) = +1, bf(30) = −1, bf(20) = 2 − 1 = +1.'
		}
	],

	'red-black': [
		{
			q: 'What colour is the root of a red-black tree?',
			a: 'Black',
			w: ['Red', 'Either colour', 'Red if the tree has an even number of nodes']
		},
		{
			q: 'What colour are the NIL leaves in a red-black tree?',
			a: 'Black',
			w: ['Red', 'Uncoloured', 'The same colour as their parent']
		},
		{
			q: 'Which property forbids two consecutive red nodes?',
			a: 'A red node has two black children',
			w: ['The root is black', 'Every NIL is black', 'All paths have equal black-height']
		},
		{
			q: 'What is the **black-height** bh(x) of a node?',
			a: 'The number of black nodes on any path from x (excluding x) down to a NIL leaf',
			w: [
				'The number of black nodes in the whole tree',
				'The height of x counting only red nodes',
				'The depth of x in the tree'
			]
		},
		{
			q: 'Why is a red-black tree approximately balanced?',
			a: 'No path can be more than twice as long as any other',
			w: [
				'All leaves are at the same depth',
				'Heights of sibling subtrees differ by at most 1',
				'Every node has exactly two children'
			]
		},
		{
			q: 'What is the height bound of a red-black tree with n internal nodes?',
			a: 'h ≤ 2 log₂(n + 1)',
			w: ['h ≤ 1.44 log₂ n', 'h ≤ log₂ n', 'h ≤ n / 2']
		},
		{
			q: 'A subtree rooted at x has at least how many internal nodes?',
			a: '2^bh(x)^ − 1',
			w: ['2^h(x)^', 'bh(x)²', 'h(x) + 1']
		},
		{
			q: 'What colour is a newly inserted node given?',
			a: 'Red',
			w: ['Black', 'The colour of its parent', 'The opposite colour of its uncle']
		},
		{
			q: 'Why is a newly inserted node coloured red?',
			a: 'It cannot change any black-height, so only the red-red rule can break',
			w: [
				'Red nodes are cheaper to store',
				'Red nodes never need rotations',
				'The root must be red during insertion'
			]
		},
		{
			q: 'Which property can be violated right after inserting a red node (below the root)?',
			a: 'A red node must have black children (no red-red edge)',
			w: ['Equal black-height on all paths', 'Every NIL is black', 'Every node is red or black']
		},
		{
			q: 'In insertion fix-up, whose colour decides which case applies?',
			a: 'The uncle’s (the parent’s sibling)',
			w: ['The grandparent’s', 'The new node’s', 'The sibling of the new node']
		},
		{
			q: 'Insertion Case 1: the uncle is **red**. What is done?',
			a: 'Recolour parent and uncle black, grandparent red, and continue from the grandparent',
			w: [
				'Rotate at the grandparent',
				'Rotate at the parent',
				'Recolour the new node black and stop'
			]
		},
		{
			q: 'Insertion Case 2: uncle black, and the new node forms a **triangle** (zig-zag). What is done?',
			a: 'Rotate at the parent to make it a straight line, then apply Case 3',
			w: [
				'Recolour the parent and uncle',
				'Rotate at the grandparent and stop',
				'Delete and re-insert the node'
			]
		},
		{
			q: 'Insertion Case 3: uncle black, straight **line**. What is done?',
			a: 'Rotate at the grandparent and swap the colours of parent and grandparent',
			w: [
				'Recolour the parent and uncle black',
				'Rotate at the parent only',
				'Colour the new node black'
			]
		},
		{
			q: 'Case 1 recolouring propagates up to the root and leaves the root red. What happens?',
			a: 'The root is recoloured black, increasing the tree’s black-height by 1',
			w: [
				'A rotation at the root is needed',
				'The tree is rebuilt',
				'The violation is allowed at the root'
			]
		},
		{
			q: 'How many rotations can a red-black **insertion** need at most?',
			a: '2',
			w: ['1', '3', 'O(log n)']
		},
		{
			q: 'How many rotations can a red-black **deletion** need at most?',
			a: '3',
			w: ['1', '2', 'O(log n)']
		},
		{
			q: 'Insert 10, 20, 30 into an empty red-black tree. What is the result?',
			a: '20 black, with 10 and 30 red',
			w: [
				'10 black root, 20 red, 30 red (a chain)',
				'20 red, with 10 and 30 black',
				'All three black'
			]
		},
		{
			q: 'In a valid red-black tree, a node has exactly one non-NIL child. What must be true?',
			a: 'The node is black and its only child is a red leaf',
			w: ['The node is red and its child is black', 'Both are black', 'This can never happen']
		},
		{
			q: 'During deletion, when is no fix-up needed?',
			a: 'When the node physically removed was red',
			w: [
				'When the removed node was black',
				'When the removed node was the root',
				'Never — deletion always needs fix-up'
			]
		},
		{
			q: 'Removing a black node leaves one path a black node short. What does the replacement node carry?',
			a: 'An extra black (“double black”)',
			w: ['A red flag', 'A height counter', 'A tombstone marker']
		},
		{
			q: 'In deletion fix-up, which node is examined to choose the case?',
			a: 'The sibling w of the double-black node',
			w: ['The uncle', 'The grandparent', 'The in-order successor']
		},
		{
			q: 'Deletion: sibling w is black and both of w’s children are black. What is done?',
			a: 'Recolour w red; the double black moves up to the parent',
			w: ['Rotate at the parent and stop', 'Rotate at w', 'Recolour w black']
		},
		{
			q: 'Deletion: sibling w is black and its **far** child is red. What is done?',
			a: 'Rotate at the parent and recolour — the fix-up is done',
			w: [
				'Recolour w red and move up',
				'Rotate at w and continue',
				'Swap w with the double-black node'
			]
		},
		{
			q: 'Deletion: sibling w is **red**. What is done first?',
			a: 'Rotate at the parent and recolour, so the new sibling is black',
			w: ['Recolour w black and stop', 'Delete w', 'Rotate at w’s child']
		},
		{
			q: 'How much extra space per node does a red-black tree need?',
			a: 'One bit (the colour)',
			w: ['One integer height', 'Two pointers', 'A full byte per child']
		},
		{
			q: 'A red-black tree is an encoding of which multiway tree?',
			a: 'The 2-3-4 tree (B-tree of order 4)',
			w: ['The 2-3 tree only', 'The B+ tree', 'The trie']
		},
		{
			q: 'In the 2-3-4 correspondence, a black node together with its red children forms…',
			a: 'One 2-3-4 node',
			w: ['Two separate 2-nodes', 'A leaf of the B+ tree', 'A heap']
		},
		{
			q: 'Who invented the structure behind red-black trees, and under what name?',
			a: 'Rudolf Bayer (1972), as “symmetric binary B-trees”',
			w: [
				'Adelson-Velsky and Landis, as “height-balanced trees”',
				'Knuth, as “coloured trees”',
				'Tarjan, as “splay trees”'
			]
		},
		{
			q: 'Who introduced the red/black naming (1978)?',
			a: 'Guibas and Sedgewick',
			w: ['Bayer and McCreight', 'Cormen and Leiserson', 'Williams and Floyd']
		},
		{
			q: 'What do **left-leaning** red-black trees (Sedgewick, 2008) restrict?',
			a: 'Red links may only lean left, which cuts the number of cases',
			w: [
				'All nodes must be in the left subtree',
				'Only left rotations are allowed during deletion',
				'The root must always be red'
			]
		},
		{
			q: 'Which of these uses a red-black tree?',
			a: 'C++ `std::map` and Java `TreeMap`',
			w: ['Python `heapq`', 'Java `ArrayDeque`', 'SQLite tables']
		},
		{
			q: 'The Linux CFS scheduler uses a red-black tree to order…',
			a: 'Runnable tasks by virtual runtime',
			w: ['Files by name', 'Network packets by size', 'Pages by physical address only']
		},
		{
			q: 'When does Java’s `HashMap` use red-black trees?',
			a: 'When a bucket accumulates many collisions, it is “treeified”',
			w: [
				'For every bucket from the start',
				'Only when the map is empty',
				'Never — it uses AVL trees'
			]
		},
		{
			q: 'Compared with AVL trees, red-black trees are usually preferred for…',
			a: 'Write-heavy workloads, since updates do fewer rotations',
			w: ['Read-only lookups', 'On-disk databases', 'Priority queues']
		},
		{
			q: 'Is a perfect BST in which every node is coloured black a valid red-black tree?',
			a: 'Yes — all properties hold',
			w: [
				'No — there must be at least one red node',
				'No — the leaves must be red',
				'Only if it has an odd number of nodes'
			]
		},
		{
			q: 'What do the shortest and the longest possible root-to-NIL paths of a red-black tree look like?',
			a: 'Shortest: all black nodes. Longest: alternating red and black nodes',
			w: [
				'Shortest: all red nodes. Longest: all black nodes',
				'Both contain only black nodes',
				'Shortest: alternating colours. Longest: all black nodes'
			],
			e: 'Both have the same number of black nodes (P5), and reds cannot be adjacent (P4), so the longest is at most twice the shortest.'
		}
	]
};
