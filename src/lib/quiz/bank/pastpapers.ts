import type { Bank } from '../types.ts';

/**
 * Objective questions from past UNILAG CSC224 papers:
 * - 2018: September 2018 exam (2017/18 session)
 * - 2020: 2019/20 session exam (questions 23–100; the first page was not available)
 * - 2021: September 2021 exam (2020/21 session)
 *
 * - 2024 CA / 2021 CA: continuous-assessment tests (questions are shuffled per
 *   attempt, so no question numbers); their new questions live in `catests.ts`
 *
 * Questions that appear on more than one paper are listed once, with every source.
 * Each question keeps the correct answer plus three of the printed distractors.
 * Where the printed options had no correct answer ("none of the above"), the
 * correct value is given as the answer and the explanation says so.
 * Left out: 2020 Q27 (options belong to a different question), Q76 (needs a
 * missing figure) and Q88 (duplicate of Q39 with no correct option).
 */

const SERIAL = `serialNo:  10  20  30  40  50  60  70  80  90  10
index:      0   1   2   3   4   5   6   7   8   9`;

export const pastPapers: Bank = {
	/* ---------------- course topics ---------------- */

	'linked-list': [
		{
			q: 'Each node in a linked list must contain at least…',
			a: 'Two fields',
			w: ['One field', 'Three fields', 'Four fields'],
			e: 'A data field and a link (pointer) field.',
			src: '2018 Q33'
		},
		{
			q: 'In a linked list each node contains a minimum of two fields. One field is the data field; the second field is a…',
			a: 'Pointer to node',
			w: ['Pointer to character', 'Pointer to integer', 'Pointer to head'],
			src: '2018 Q35'
		},
		{
			q: 'Each node in a singly linked list has ___ fields.',
			a: '2',
			w: ['3', '1', '4'],
			src: '2018 Q36'
		},
		{
			q: 'In doubly linked lists, traversal can be performed…',
			a: 'In both directions',
			w: [
				'Only in the forward direction',
				'Only in the reverse direction',
				'Traversal cannot be performed'
			],
			src: '2018 Q37'
		},
		{
			q: 'A circular linked list is one in which the last node points to the first node. One problem with this type of list is:',
			a: 'It is difficult to traverse the list, as the pointer of the last node is no longer NULL',
			w: [
				'It wastes memory, since the head already points to the first node so the last node need not',
				'It is not possible to add a node at the end of the list',
				'None of these'
			],
			e: 'A traversal can no longer stop at NULL; it must stop when it gets back to the start node.',
			src: '2018 Q38 · 2020 Q56 · 2024 CA · 2021 CA'
		},
		{
			q: 'Which operation is performed more efficiently by a doubly linked list than by a singly linked list?',
			a: 'Deleting a node whose location is given',
			w: [
				'Searching an unsorted list for a given item',
				'Inserting a node after the node with a given location',
				'Traversing the list to process each node'
			],
			e: 'With a `prev` pointer the predecessor is available in O(1); a singly linked list must walk from the head to find it.',
			src: '2018 Q39 · 2021 Q9 · 2021 CA'
		},
		{
			q: 'How many pointers are contained as data members in the nodes of a circular, doubly linked list of integers with five nodes?',
			a: '10',
			w: ['5', '8', '15'],
			e: 'Every node has `next` and `prev`: 5 × 2 = 10 (the list is circular, so none are wasted on NULL).',
			src: '2018 Q48'
		},
		{
			q: 'What is the time complexity to count the number of elements in a linked list?',
			a: 'O(n)',
			w: ['O(n²)', 'O(log n)', 'O(1)'],
			e: 'You must walk every node (unless a size counter is maintained).',
			src: '2018 Q50 · 2021 Q4'
		},
		{
			q: 'A ___ begins with a pointer to the first node, each node contains a pointer to the next node, and the pointer in the last node points back to the first node.',
			a: 'Circular, singly-linked list',
			w: ['Circular, doubly-linked list', 'Singly-linked list', 'Doubly-linked list'],
			src: '2018 Q55'
		},
		{
			q: 'Which of the following applications makes use of a circular linked list?',
			a: 'Allocating the CPU to resources (round-robin scheduling)',
			w: [
				'Undo operation in a text editor',
				'Recursive function calls',
				'Implementing hash tables'
			],
			e: 'Round-robin cycles through processes forever, which is exactly a walk around a circular list.',
			src: '2021 Q5'
		},
		{
			q: 'Which of these is **not** an application of a linked list?',
			a: 'Random access of elements',
			w: [
				'To implement file systems',
				'For separate chaining in hash tables',
				'To implement non-binary trees'
			],
			e: 'Reaching the k-th node of a linked list is O(k); random access is what arrays are for.',
			src: '2021 Q10'
		},
		{
			q: 'What does the following function do for a given linked list with first node as `head`?',
			code: `void fun1(struct node* head)
{
    if (head == NULL)
        return;
    fun1(head->next);
    printf("%d  ", head->data);
}`,
			a: 'Prints all nodes of the linked list in reverse order',
			w: [
				'Prints all nodes of the linked list',
				'Prints alternate nodes of the linked list',
				'Prints alternate nodes in reverse order'
			],
			e: 'It recurses to the end first and prints while unwinding, so the last node is printed first.',
			src: '2021 Q13'
		},
		{
			q: 'What differentiates a circular linked list from a normal linked list?',
			a: 'You cannot have the `next` pointer point to NULL in a circular linked list',
			w: [
				'It is faster to traverse the circular linked list',
				'You may or may not have the `next` pointer point to NULL in a circular linked list',
				'The head node is known in a circular linked list'
			],
			src: '2021 Q16'
		},
		{
			q: 'What is the time complexity of searching for an element in a circular linked list?',
			a: 'O(n)',
			w: ['O(n log n)', 'O(1)', 'O(n²)'],
			src: '2021 Q17'
		},
		{
			q: 'Which of the following is an application of linked lists?',
			a: 'All of the other options',
			w: [
				'To implement file systems',
				'For separate chaining in hash tables',
				'To implement non-binary trees'
			],
			src: '2021 Q18'
		},
		{
			q: 'What kind of linked list is best to answer a question like “What is the item at position n?”',
			a: 'Array implementation of a linked list',
			w: ['Singly linked list', 'Doubly linked list', 'Circular linked list'],
			e: 'Only an array-backed list gives O(1) access by position.',
			src: '2020 Q23 · 2024 CA'
		},
		{
			q: 'In the worst case, the number of comparisons needed to search a singly linked list of length n for a given element is…',
			a: 'n',
			w: ['log₂ n', 'n/2', 'n²'],
			src: '2020 Q31 · 2021 CA'
		},
		{
			q: 'A linear collection of data elements given by means of pointers is called a…',
			a: 'Linked list',
			w: ['Queue', 'Stack', 'Graph'],
			src: '2020 Q32'
		},
		{
			q: 'Which of the following is **false** about a circular linked list?',
			a: 'The time complexity of inserting a new node at the head of the list is O(1)',
			w: [
				'Every node has a successor',
				'The time complexity of deleting the last node is O(n)',
				'We can traverse the whole circular linked list by starting from any point'
			],
			e: 'With only a head pointer, inserting at the head also means updating the last node’s `next`, and finding the last node is O(n).',
			src: '2020 Q36'
		},
		{
			q: 'A variant of the linked list in which none of the nodes contains a NULL pointer is…',
			a: 'Circular linked list',
			w: ['Singly linked list', 'Doubly linked list', 'None of these'],
			src: '2020 Q38'
		},
		{
			q: 'The operation of processing each element in the list is known as…',
			a: 'Traversal',
			w: ['Sorting', 'Merging', 'Inserting'],
			src: '2020 Q43'
		},
		{
			q: 'The time required to delete a node x from a doubly linked list having n nodes is…',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(n log n)'],
			e: 'Given a pointer to x, its neighbours are `x->prev` and `x->next`: relink them in constant time.',
			src: '2020 Q48'
		},
		{
			q: 'A situation where the user tries to delete a node from an empty linked list is termed…',
			a: 'Underflow',
			w: ['Overflow', 'Dangling pointer', 'Memory leak'],
			src: '2020 Q49'
		},
		{
			q: 'Which of the following is **false** about a doubly linked list?',
			a: 'None of these — the other three statements are all true',
			w: [
				'We can navigate in both directions',
				'It requires more space than a singly linked list',
				'Insertion and deletion of a node take a bit longer than in a singly linked list'
			],
			e: 'Every listed statement is true: two pointers per node cost space and need extra relinking on each insert/delete.',
			src: '2020 Q58 · 2021 CA'
		},
		{
			q: 'Which of the following statements about the linked list data structure is TRUE?',
			a: 'Linked list pointers do not provide an efficient way to search for an item',
			w: [
				'Linked list pointers always maintain the list in ascending order',
				'The linked list provides an efficient way to find the k-th element',
				'All of these'
			],
			e: 'Search is a linear walk; the pointers say nothing about order and give no random access.',
			src: '2020 Q83'
		},
		{
			q: 'Which of the following is true about a linked list when compared with an array?',
			a: 'All of the other options',
			w: [
				'Arrays have better cache locality, which can make them better for performance',
				'It is easy to insert and delete elements in a linked list',
				'The size of an array must be decided in advance; a linked list can change size at any time'
			],
			e: 'Also true: random access is not allowed in a typical linked list.',
			src: '2020 Q97 · 2021 CA'
		}
	],

	trees: [
		{
			q: 'The following are advantages of trees **except**:',
			a: 'Undo/Redo operations in a notepad',
			w: ['Hierarchical structure', 'Router algorithms', 'Faster search'],
			e: 'Undo/redo is the classic application of a **stack**.',
			src: '2018 Q49 · 2020 Q64 · 2021 CA'
		},
		{
			q: 'Which of the following statements is **false**?',
			a: 'A tree contains a cycle',
			w: [
				'A tree with n nodes contains n − 1 edges',
				'Every tree is a bipartite graph',
				'A tree is a connected graph'
			],
			e: 'A tree is a connected, **acyclic** graph.',
			src: '2018 Q58 · 2021 CA'
		},
		{
			q: 'The ___ of a node is the length of the path from the root to the node.',
			a: 'Depth',
			w: ['Height', 'Length', 'Degree'],
			src: '2018 Q47 · 2024 CA · 2021 CA'
		}
	],

	'binary-tree': [
		{
			q: 'The following trees are always a binary tree **except**:',
			a: 'B-tree',
			w: ['Heap', 'AVL tree', 'Threaded binary tree'],
			e: 'A B-tree node can have many children.',
			src: '2018 Q45'
		},
		{
			q: 'A threaded binary tree is a binary tree in which every node that does not have a right child has a thread to its…',
			a: 'In-order successor',
			w: ['Pre-order successor', 'In-order predecessor', 'Post-order successor'],
			src: '2018 Q52 · 2021 CA'
		},
		{
			q: 'Visiting the root node after visiting the left and right sub-trees is called…',
			a: 'Post-order traversal',
			w: ['In-order traversal', 'Pre-order traversal', 'Depth-first traversal'],
			src: '2018 Q53'
		},
		{
			q: 'In ___ traversal, the contents of the left subtree are printed first, followed by the right subtree and finally the root node.',
			a: 'Post-order',
			w: ['In-order', 'Pre-order', 'Depth-first'],
			src: '2018 Q57'
		},
		{
			q: 'The in-order traversal of a tree is `E A C K F H D B G`. Which of these could the pre-order traversal be?',
			a: '`F A E K C D H G B`',
			w: ['`F A E K C D B H G`', '`E A F K H D C B G`', '`F E A K D C H B G`'],
			e: 'Root F splits the in-order into {E A C K} | {H D B G}. Only this option’s left part (A E K C) and right part (D H G B) are valid pre-orders of those halves: e.g. the right subtree is rooted at D with H on its left, so H must come right after D.',
			src: '2021 Q2'
		},
		{
			q: 'Which of the following statements about binary trees is **not** true?',
			a: 'Every binary tree has at least one node',
			w: [
				'Every non-empty tree has exactly one root node',
				'Every node has at most two children',
				'Every non-root node has exactly one parent'
			],
			e: 'The empty binary tree has no nodes at all.',
			src: '2021 Q14'
		},
		{
			q: 'What does the following piece of code do?',
			code: `public void func(Tree root) {
    func(root.left());
    func(root.right());
    System.out.println(root.data());
}`,
			a: 'Post-order traversal',
			w: ['Pre-order traversal', 'In-order traversal', 'Level-order traversal'],
			e: 'Left, right, then the node itself.',
			src: '2020 Q100'
		}
	],

	bst: [
		{
			q: 'The following items are inserted into a binary search tree: 3, 6, 5, 2, 4, 7, 1. Which node is the deepest?',
			a: '4',
			w: ['1', '7', '2'],
			e: '3 → 6 → 5 → 4 gives 4 depth 3; 1 is only at depth 2 (3 → 2 → 1).',
			src: '2018 Q34'
		},
		{
			q: 'How many distinct binary search trees can be formed which contain the integers 1, 2, 3?',
			a: '5',
			w: ['6', '4', '3'],
			e: 'The Catalan number C₃ = 5: two trees each with root 1 or 3, and one with root 2.',
			src: '2018 Q40 · 2020 Q87'
		},
		{
			q: 'What is the feature of a pre-order traversal of a binary search tree?',
			a: 'None of these — only an in-order traversal gives sorted output',
			w: [
				'It traverses in increasing order',
				'It traverses in decreasing order',
				'It traverses in a zigzag order'
			],
			e: 'Pre-order visits root, left, right; for a BST that is not sorted in general.',
			src: '2018 Q42'
		},
		{
			q: 'Create a binary search tree by inserting consecutively: 40, 5, 52, −5, 10, 48, 81, −7, −2, 27, 50, 14. The number of nodes in the left sub-tree and right sub-tree of the root, respectively, is',
			a: '(7, 4)',
			w: ['(4, 7)', '(8, 3)', '(6, 5)'],
			e: 'Left of 40: 5, −5, 10, −7, −2, 27, 14. Right of 40: 52, 48, 81, 50.',
			src: '2018 Q59'
		},
		{
			q: 'What are the worst-case and average-case complexities of a binary search tree (search)?',
			a: 'O(n), O(log n)',
			w: ['O(n), O(n)', 'O(log n), O(n)', 'O(log n), O(log n)'],
			e: 'A degenerate (list-like) tree costs O(n); a randomly built tree has O(log n) expected height.',
			src: '2021 Q1'
		},
		{
			q: 'The following numbers are inserted into an empty binary search tree in the given order: 10, 1, 3, 5, 15, 12, 16. What is the height of the tree?',
			a: '3',
			w: ['2', '4', '6'],
			e: 'The longest path is 10 → 1 → 3 → 5, which has 3 edges.',
			src: '2021 Q6'
		},
		{
			q: 'The pre-order traversal of a binary search tree is 30, 20, 10, 15, 25, 23, 39, 35, 42. Which is the post-order traversal of the same tree?',
			a: '15, 10, 23, 25, 20, 35, 42, 39, 30',
			w: [
				'10, 20, 15, 23, 25, 35, 42, 39, 30',
				'15, 10, 25, 23, 20, 42, 35, 39, 30',
				'15, 20, 10, 23, 25, 42, 35, 39, 30'
			],
			e: 'Tree: 30 has left 20 (left 10 → right 15; right 25 → left 23) and right 39 (35, 42).',
			src: '2021 Q11'
		},
		{
			q: 'In a ___ tree, the element just inserted is always at a leaf.',
			a: 'Binary search',
			w: ['AVL', 'Binary heap', 'B-'],
			e: 'A plain BST never moves nodes. AVL rotations, heap sift-up and B-tree splits can all move the new key off the leaf level.',
			src: '2020 Q71 · 2021 CA'
		},
		{
			q: 'How do you search for a key in a binary search tree?',
			a: '`if (root == null || root.key == key) return root; if (root.key < key) return search(root.right, key); else return search(root.left, key);`',
			w: [
				'`if (root == null || root.key == key) return root; if (root.key < key) return search(root.left, key); else return search(root.right, key);`',
				'`if (root == null) return root; if (root.key < key) return search(root.right, key); else return search(root.left, key);`',
				'`if (root == null) return root; if (root.key < key) return search(root.right.right, key); else return search(root.left.left, key);`'
			],
			e: 'Stop on null or a match; go right when the key is larger than the node’s key, otherwise go left.',
			src: '2020 Q84'
		},
		{
			q: 'A binary search tree is generated by inserting in order: 50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24. The number of nodes in the left sub-tree and right sub-tree of the root, respectively, is',
			a: '(7, 4)',
			w: ['(6, 5)', '(4, 7)', '(8, 3)'],
			e: 'Left of 50: 15, 5, 20, 3, 8, 37, 24. Right of 50: 62, 58, 91, 60.',
			src: '2020 Q85 · 2021 CA'
		}
	],

	avl: [
		{
			q: 'The ___ of a node is the height of its right subtree minus the height of its left subtree.',
			a: 'Balance factor',
			w: ['Depth', 'Degree', 'Height'],
			src: '2018 Q44'
		},
		{
			q: 'Which of the following is a self-adjusting (self-balancing) binary search tree?',
			a: 'AVL tree',
			w: ['Binary tree', 'Plain binary search tree', 'B-tree'],
			e: 'A Red-Black tree also qualifies. A B-tree is self-balancing but is not a binary search tree.',
			src: '2018 Q46'
		},
		{
			q: 'What is the maximum possible difference in depth between the leaves of an AVL tree with n nodes?',
			a: 'O(log n)',
			w: ['n', '0 or 1', 'At most 1'],
			e: 'AVL only bounds the height difference of sibling subtrees, and that slack can build up at every level, so leaves can differ by Θ(log n).',
			src: '2021 Q12'
		},
		{
			q: 'Build an AVL tree by inserting 0, −3, 3, 4, 7, 1, −1, −10, then remove 1. How many nodes are in the left subtree of node 3?',
			a: '4',
			w: ['2', '1', '5'],
			e: 'Final tree: 3 at the root, left subtree 0 (−3 (−10), −1), right subtree 4 (–, 7). The left subtree has 0, −3, −10, −1.',
			src: '2020 Q25 · 2024 CA · 2021 CA'
		},
		{
			q: 'Build an AVL tree by inserting 1, −2, 4, 5, 8, 2, 0, −9, then remove 2. In the resulting tree, what is the sibling of node 5?',
			a: '−2',
			w: ['1', '4', '−9'],
			e: 'Before the removal the tree is 4 (1 (−2 (−9, 0), 2), 5 (–, 8)). Removing 2 unbalances 1, and a right rotation makes −2 the left child of 4, next to 5.',
			src: '2020 Q45'
		},
		{
			q: 'Build an AVL tree by inserting 0, −3, 3, 4, 7, 1, −1, −10, then remove 1. What are the height and depth of node −10? (root at depth 0, a leaf has height 0)',
			a: '(0, 3)',
			w: ['(1, 3)', '(0, 2)', '(3, 1)'],
			e: 'Path 3 → 0 → −3 → −10 gives depth 3, and −10 is a leaf, so its height is 0. The printed options did not include (0, 3), so the paper’s answer was “none of the above”.',
			src: '2020 Q72 · 2021 CA'
		},
		{
			q: 'Build an AVL tree by inserting 0, −3, 3, 4, 7, 1, −1, −10, then remove 1. What is the root of the resulting tree?',
			a: '3',
			w: ['0', '1', '4'],
			e: 'Inserting 1 causes a right-left rotation at 0 that lifts 3 to the root, and later steps don’t move it.',
			src: '2020 Q75 · 2021 CA'
		}
	],

	'red-black': [
		{
			q: 'In a Red-Black tree, why do we impose restrictions such as “the root is black, every leaf is black, children of red nodes are black, all leaves have the same black height”?',
			a: 'To get logarithmic time complexity',
			w: [
				'To get constant time complexity',
				'To get linear time complexity',
				'To get exponential time complexity'
			],
			e: 'The rules keep the longest path at most twice the shortest, so the height is O(log n).',
			src: '2020 Q37 · 2021 CA'
		},
		{
			q: 'How can you save memory when storing colour information in a Red-Black tree?',
			a: 'Use the least significant bit of one of the node’s pointers for the colour',
			w: [
				'Use another array holding the colour of each node',
				'Use negative and positive numbering',
				'Store the colour information in the node structure'
			],
			e: 'Nodes are word-aligned, so the low bit of a pointer is always 0 and can hold the colour for free.',
			src: '2020 Q51 · 2024 CA · 2021 CA'
		},
		{
			q: 'When would it be better to use a Red-Black tree instead of an AVL tree?',
			a: 'When there are more insertions or deletions',
			w: [
				'When more searching is needed',
				'When the tree must be balanced',
				'When O(log n) time complexity is needed'
			],
			e: 'Red-Black trees rebalance with fewer rotations; AVL trees are more tightly balanced and search slightly faster.',
			src: '2020 Q53 · 2020 Q63 · 2024 CA · 2021 CA'
		}
	],

	heap: [
		{
			q: 'In which tree does a parent node have a key value greater than or equal to the key values of both its children?',
			a: 'Max-heap',
			w: ['Binary search tree', 'Threaded binary tree', 'Complete binary tree'],
			src: '2018 Q51'
		},
		{
			q: 'A complete binary tree where the value of each node is at least as large as the values of its children is known as a…',
			a: 'Heap',
			w: ['Binary search tree', 'AVL tree', 'Threaded binary tree'],
			src: '2018 Q54'
		},
		{
			q: 'In a max-heap, the value of each node is…',
			a: 'Less than or equal to the value of its parent',
			w: [
				'Greater than or equal to the value of its parent',
				'Greater than the value of its parent',
				'Less than the value of its parent'
			],
			src: '2018 Q56'
		},
		{
			q: 'Which of the following arrays represents a binary min-heap?',
			a: '8 10 12 25 14 17',
			w: ['12 10 8 25 14 17', '25 17 14 12 10 8', '14 17 25 10 12 8'],
			e: '8 ≤ 10, 12; 10 ≤ 25, 14; 12 ≤ 17. Every other array has a parent bigger than a child.',
			src: '2020 Q26'
		},
		{
			q: 'This tree is a min-heap. We delete the root (value 1) and move the leaf 100 into its place. During the sift-down, what is the value at the root after the second iteration?',
			code: `            1
          /   \\
         2     3
        / \\   / \\
      17  19 36   7
     /  \\
    25  100`,
			a: '2',
			w: ['17', '100', '19'],
			e: '100 swaps with its smaller child 2, and then keeps sinking (17, then 25). From the first swap on, 2 is the root and stays there.',
			src: '2020 Q47'
		},
		{
			q: 'What is the complexity of adding an element to a heap of height h with n elements?',
			a: 'O(log n), which is the same as O(h)',
			w: ['O(n)', 'O(n log n)', 'O(h²)'],
			e: 'Sift-up climbs at most the height of the tree, and a heap’s height is ⌊log₂ n⌋.',
			src: '2020 Q59'
		},
		{
			q: 'Insert 5, 7, 9, 1, 3, 10, 8, 4 one at a time into an empty min-heap. Which array results?',
			a: '1, 3, 8, 4, 5, 10, 9, 7',
			w: ['1, 3, 4, 5, 7, 8, 9, 10', '1, 4, 3, 9, 8, 5, 7, 10', '1, 3, 7, 4, 8, 5, 9, 10'],
			e: 'Doing the sift-ups: 1 rises to the root, 3 settles under it, 8 replaces 9, and 4 swaps with 7. None of the printed options matches. A sorted array is a valid min-heap, but it is not what insertion produces.',
			src: '2020 Q69 · 2024 CA'
		},
		{
			q: 'What is the worst-case complexity of deleting an arbitrary node from a heap (given its position)?',
			a: 'O(log n)',
			w: ['O(n)', 'O(n log n)', 'O(n²)'],
			e: 'Replace it with the last element, then sift up or down. Finding a value without its position would cost O(n).',
			src: '2020 Q77'
		}
	],

	'priority-queue': [
		{
			q: 'A heap can be used as a…',
			a: 'Priority queue',
			w: ['Stack', 'Decreasing-order array', 'Normal array'],
			src: '2020 Q82 · 2024 CA'
		}
	],

	'm-way': [
		{
			q: 'In an M-way tree…',
			a: 'Each node has at most M children and at most M − 1 keys',
			w: [
				'Each node has at most M − 1 children and at most M keys',
				'Each non-leaf node has at least M/2 children and at least M − 1 keys',
				'All nodes (except the root) must have at least M/2 keys and at most M − 1 keys'
			],
			src: '2018 Q43'
		}
	],

	'b-tree': [
		{
			q: 'What is the smallest number of keys that will force a B-tree of order 3 to have a height of 3 (three levels)?',
			a: '7',
			w: ['5', '12', '21'],
			e: 'A minimum order-3 B-tree (2-3 tree) with three levels has one key in every node: 1 + 2 + 4 = 7.',
			src: '2018 Q31 · 2020 Q61 · 2021 CA'
		},
		{
			q: 'Which of the following is **not** true about a B-tree of order n?',
			a: 'All the key values within a node must be in descending order',
			w: [
				'All leaf nodes must be at the same level',
				'All non-leaf nodes (except the root) must have at least ⌈n/2⌉ children',
				'All nodes (except the root) must have at least ⌈n/2⌉ − 1 keys and at most n − 1 keys'
			],
			e: 'Keys within a node are kept in **ascending** order.',
			src: '2018 Q60'
		},
		{
			q: 'B-trees are generally…',
			a: 'Very wide and shallow',
			w: ['Very deep and narrow', 'Very deep and very wide', 'Cannot say'],
			e: 'A high fan-out keeps the height (and so the number of disk reads) small.',
			src: '2021 Q3'
		},
		{
			q: 'Five node-splitting operations occurred when an entry was inserted into a B-tree. How many nodes are written?',
			a: '11',
			w: ['14', '7', '5'],
			e: 's splits write 2s + 1 nodes: both halves of each split, plus the parent of the last split. 2 × 5 + 1 = 11.',
			src: '2020 Q62'
		},
		{
			q: 'A B-tree of order 4 and height 3 (three levels) will have a maximum of ___ keys.',
			a: '63',
			w: ['255', '127', '188'],
			e: 'Every node is full: 3 keys and 4 children. 1 + 4 + 16 = 21 nodes × 3 keys = 63 = 4³ − 1.',
			src: '2020 Q79 · 2024 CA · 2021 CA'
		},
		{
			q: 'A B-tree of order n is an order-n multiway tree in which each non-root node contains…',
			a: 'At least ⌈n/2⌉ − 1 keys',
			w: ['At most (n − 1)/2 keys', 'Exactly (n − 1)/2 keys', 'At least n/2 + 1 keys'],
			e: 'Non-root nodes are at least half full: ⌈n/2⌉ children, so ⌈n/2⌉ − 1 keys. The paper’s answer was “none of the above”.',
			src: '2020 Q81 · 2024 CA · 2021 CA'
		},
		{
			q: 'Which of the following is true?',
			a: 'The larger the order of the B-tree, the less frequently a split occurs',
			w: [
				'The larger the order of the B-tree, the more frequently a split occurs',
				'The smaller the order of the B-tree, the less frequently a split occurs',
				'The order of a B-tree has no effect on how often splits occur'
			],
			e: 'Bigger nodes take longer to fill, so they split less often.',
			src: '2020 Q98 · 2021 CA'
		}
	],

	'b-plus-tree': [
		{
			q: 'In B+ trees, a non-leaf node of order n can hold up to ___ pointers.',
			a: 'n',
			w: ['1', '2', '3'],
			src: '2018 Q32'
		},
		{
			q: 'Consider a B+ tree of order 5. What is the minimum number of keys in any non-root node?',
			a: '2',
			w: ['3', '4', '1'],
			e: '⌈5/2⌉ − 1 = 2.',
			src: '2018 Q41 · 2020 Q86 · 2021 Q19 · 2024 CA · 2021 CA'
		},
		{
			q: 'What is the maximum number of keys that a B+ tree of order 3 and height 3 can have?',
			a: '26',
			w: ['3', '80', '27'],
			e: 'At most nʰ − 1 = 3³ − 1 = 26.',
			src: '2021 Q20'
		},
		{
			q: 'A B+ tree can contain a maximum of 7 pointers in a node. What is the minimum number of keys in leaves?',
			a: '3',
			w: ['6', '4', '7'],
			e: '7 pointers means order 7. A leaf holds at least ⌈(7 − 1)/2⌉ = 3 keys.',
			src: '2020 Q35 · 2020 Q46 · 2021 CA'
		},
		{
			q: 'Which of the following is **false**?',
			a: 'A B+ tree has greater depth than the corresponding B-tree',
			w: [
				'Compared to a B-tree, a B+ tree has larger fan-out',
				'Deletion in a B-tree is more complicated than in a B+ tree',
				'Both B-trees and B+ trees have the same search and insertion efficiencies'
			],
			e: 'Internal B+ nodes store only keys, so they fit more per node, which means larger fan-out and equal or **smaller** depth.',
			src: '2020 Q44 · 2021 CA'
		},
		{
			q: 'The efficiency of finding the next record in a B+ tree is…',
			a: 'O(1)',
			w: ['O(n)', 'O(log n)', 'O(n log n)'],
			e: 'Leaves are linked, so the next record is one pointer hop away.',
			src: '2020 Q55 · 2021 CA'
		},
		{
			q: 'Which of the following is true?',
			a: 'A B+ tree allows rapid random access as well as rapid sequential access',
			w: [
				'A B+ tree allows only rapid random access',
				'A B+ tree allows only rapid sequential access',
				'A B+ tree allows rapid random access and slower sequential access'
			],
			src: '2020 Q99 · 2021 CA'
		}
	],

	/* ---------------- exam topics outside the slides ---------------- */

	arrays: [
		{
			q: 'The name of the operator used to access a data item stored in a pointer variable is…',
			a: 'Indirection operator (`*`)',
			w: ['Address operator (`&`)', 'Data operator', 'Dot operator (`.`)'],
			e: 'Dereferencing `*p` follows the pointer to the value.',
			src: '2018 Q1'
		},
		{
			q: 'The name of the operator used to obtain the address of a variable is…',
			a: 'Address operator (`&`)',
			w: ['Data operator', 'Indirection operator (`*`)', 'Dot operator (`.`)'],
			src: '2018 Q2'
		},
		{
			q: 'What is the value of the data item `serialNo[10]`?',
			code: SERIAL,
			a: 'Undefined — index 10 is out of bounds (valid indices are 0–9)',
			w: ['10', '70', '90'],
			e: 'The array has 10 elements, so its indices run from 0 to 9. The paper’s answer was “none of the above”.',
			src: '2018 Q3 · 2020 Q90'
		},
		{
			q: 'What is the value of the 6th element of `serialNo`?',
			code: SERIAL,
			a: '60',
			w: ['50', '70', '10'],
			e: 'The 6th element is at index 5.',
			src: '2018 Q4 · 2020 Q91'
		},
		{
			q: 'Evaluate `serial[0] = (serial[2+3] + serial[7]) / serial[1]`.',
			code: SERIAL,
			a: '7',
			w: ['10', '50', '6'],
			e: '(serial[5] + serial[7]) / serial[1] = (60 + 80) / 20 = 7.',
			src: '2018 Q5 · 2020 Q92'
		},
		{
			q: 'Which of the following is true about pointers?',
			a: 'All of the other options',
			w: [
				'A pointer is a variable that represents the location of a data item',
				'Pointers can be used to pass information back and forth between a function and its reference point',
				'Pointers are closely associated with arrays and provide an alternate way to access array elements'
			],
			src: '2018 Q6'
		},
		{
			q: 'An array can be defined as a finite collection of…',
			a: 'Elements of the same data type',
			w: ['Mixed data types', 'An unordered list of elements', 'Non-contiguous data'],
			src: '2018 Q16'
		},
		{
			q: 'The index of an element in an array is also known as the ___ of the element.',
			a: 'Subscript',
			w: ['Value', 'Mark', 'Pointer'],
			e: 'The paper prints “superscript”, but the term is **subscript**, as in `A[i]`.',
			src: '2018 Q17'
		},
		{
			q: 'The address of the memory location where the first element of an array is stored is known as the ___ address.',
			a: 'Base',
			w: ['Index', 'Reference', 'Element'],
			e: 'Address of A[i] = base + i × element size. The paper’s answer was “none of the above”.',
			src: '2018 Q18'
		},
		{
			q: 'A 100-element array starts at memory address `0xA23` and each element occupies 8 bytes. Using address = base + index × size, what address does index 100 give?',
			a: '`0xD43`',
			w: ['`0xDB5`', '`0xBAA`', '`0xDB4`'],
			e: '100 × 8 = 800 = 0x320, and 0xA23 + 0x320 = 0xD43. Index 100 is actually one past the end of a 100-element array (the last valid index is 99), and none of the printed options is right.',
			src: '2018 Q19'
		},
		{
			q: 'Which of the following is **not** a disadvantage of using an array?',
			a: 'Accessing elements at specified positions',
			w: [
				'Fixed size',
				'Memory can be wasted if fewer elements are inserted than were allocated',
				'Insertion based on position'
			],
			e: 'Indexed access is O(1), which is the main strength of an array.',
			src: '2021 Q7'
		},
		{
			q: 'What is the running time of the following code fragment?',
			code: `for (int i = 0; i < 10; i++)
    for (int j = 0; j < N; j++)
        for (int k = N - 2; k < N + 2; k++)
            cout << i << " " << j << endl;`,
			a: 'O(N)',
			w: ['O(N log N)', 'O(N²)', 'O(N³)'],
			e: '10 × N × 4 iterations: the outer and inner loops are constant, so the total is O(N).',
			src: '2021 Q15'
		},
		{
			q: 'Assuming `int` is 4 bytes, what is the size of `int arr[15];`?',
			a: '60 bytes',
			w: ['15 bytes', '19 bytes', '11 bytes'],
			src: '2020 Q33'
		},
		{
			q: 'Elements in an array are accessed…',
			a: 'Randomly',
			w: ['Exponentially', 'Sequentially', 'Logarithmically'],
			e: 'Any element can be reached directly by its index (random access).',
			src: '2020 Q34'
		},
		{
			q: 'What is the base data type of a pointer variable, by which the memory would be allocated to it?',
			a: 'unsigned int',
			w: ['int', 'float', 'Depends on the type of the variable it points to'],
			e: 'A pointer holds an address, which is a non-negative integer, whatever type it points to.',
			src: '2020 Q41'
		},
		{
			q: 'An array index starts with…',
			a: '0',
			w: ['−1', '1', 'n'],
			src: '2020 Q54'
		},
		{
			q: 'What is an array in the C language?',
			a: 'All of the other options',
			w: [
				'A group of elements of the same data type',
				'An array contains more than one element',
				'Array elements are stored in memory in contiguous locations'
			],
			src: '2020 Q74'
		}
	],

	strings: [
		{
			q: 'String concatenation means…',
			a: 'Joining two strings end to end to form one string',
			w: [
				'Extracting a substring out of a string',
				'Partitioning a string into two strings',
				'Comparing two strings to find the larger one'
			],
			e: 'The paper’s answer was “none of the above”.',
			src: '2021 Q21'
		},
		{
			q: 'In strings, the structure `Wk = SUBSTRING(T, K, LENGTH(P))` is used for…',
			a: 'Pattern matching',
			w: ['Sorting', 'Linear search', 'Binary search'],
			e: 'It takes the window of T starting at K that has the same length as pattern P, so the window can be compared with P.',
			src: '2021 Q22'
		},
		{
			q: 'All the characters in a string are stored in…',
			a: 'Contiguous memory locations',
			w: [
				'Discrete memory locations',
				'Pointer to pointer',
				'Both contiguous and discrete locations'
			],
			src: '2020 Q24'
		},
		{
			q: 'The type of string storage in which each line of print is viewed as a record, where all records have the same length, is called…',
			a: 'Fixed-length storage',
			w: ['Variable-length storage', 'Linked structure', 'Data-length storage'],
			src: '2020 Q28'
		},
		{
			q: '___ is a type of string storage in which a `$$` sign is used to signal the end of the string.',
			a: 'Variable-length storage',
			w: ['Fixed-length storage', 'Linked structure', 'Data-length storage'],
			e: 'Variable-length strings mark their end with a sentinel (such as `$$`) or store an explicit length.',
			src: '2020 Q52'
		},
		{
			q: 'The type of string storage that uses linked lists to store strings is…',
			a: 'Linked structure',
			w: ['Fixed-length storage', 'Variable-length storage', 'Data-length storage'],
			src: '2020 Q50'
		},
		{
			q: 'Consider the code below. What value of `len` is printed?',
			code: `int len = strlen("Alok Pandey");
printf("%d", len);`,
			a: '11',
			w: ['10', '12', 'Depends on the compiler'],
			e: '“Alok” (4) + space (1) + “Pandey” (6) = 11. `strlen` does not count the terminating `\\0`.',
			src: '2020 Q42'
		},
		{
			q: 'Which method of class String is used to extract a single character from a String object?',
			a: '`charAt()`',
			w: ['`CHARAT()`', '`charat()`', '`ChatAt()`'],
			src: '2020 Q80 · 2024 CA · 2021 CA'
		}
	],

	'number-systems': [
		{
			q: 'Convert 110.0110₂ to radix 10.',
			a: '6.375',
			w: ['6.365', '6.385', '6.285'],
			e: '110₂ = 6; .0110₂ = 0.25 + 0.125 = 0.375.',
			src: '2018 Q7 · 2020 Q93'
		},
		{
			q: 'You get a message that the operating system cannot access the instruction at memory address `0xA8FFB1C5`. What is this address in binary?',
			a: '`10101000111111111011000111000101`',
			w: [
				'`10101000111011111011000111000101`',
				'`10101000111111111011000111001010`',
				'`10101010111111111011000111000010`'
			],
			e: 'One nibble per hex digit: A=1010 8=1000 F=1111 F=1111 B=1011 1=0001 C=1100 5=0101.',
			src: '2018 Q25'
		},
		{
			q: 'What is the memory address `0xA8FFB1C5` in octal?',
			a: '25077730705',
			w: ['25077732702', '25073730702', '25277730702'],
			e: 'Regroup the 32 bits in threes from the right: (0)10 101 000 111 111 111 011 000 111 000 101 → 2 5 0 7 7 7 3 0 7 0 5.',
			src: '2018 Q26'
		},
		{
			q: 'What is the 1’s complement of `0000 1111 0010 1101`?',
			a: '`1111 0000 1101 0010`',
			w: ['`1111 0000 0010 1101`', '`1111 1100 1010 1100`', '`1111 0010 1101 0110`'],
			e: 'Flip every bit.',
			src: '2020 Q30 · 2024 CA · 2021 CA'
		},
		{
			q: 'Which octal number is equivalent to the binary number 110101?',
			a: '65',
			w: ['12', '56', '49'],
			e: 'Group in threes: 110 101 → 6 5.',
			src: '2020 Q39 · 2024 CA · 2021 CA'
		},
		{
			q: 'What is the 2’s complement representation of −100₁₀ in an 8-bit computer?',
			a: '`10011100`',
			w: ['`10011011`', '`01100100`', '`11100100`'],
			e: '+100 = 01100100 → invert → 10011011 → add 1 → 10011100.',
			src: '2020 Q40 · 2024 CA · 2021 CA'
		},
		{
			q: 'Using signed two’s complement notation, what is the decimal value of `00010001`?',
			a: '+17',
			w: ['−47', '+37', '−149'],
			e: 'The sign bit is 0, so it is just 16 + 1.',
			src: '2020 Q65 · 2021 CA'
		},
		{
			q: 'What is the 8-bit two’s complement representation of −18?',
			a: '`11101110`',
			w: ['`00010010`', '`11101101`', '`11100000`'],
			e: '18 = 00010010 → invert → 11101101 → add 1 → 11101110.',
			src: '2020 Q66 · 2021 CA'
		},
		{
			q: 'What is the decimal equivalent of the 8-bit two’s complement number `10010111`?',
			a: '−105',
			w: ['−104', '105', '−103'],
			e: 'Unsigned 10010111 = 151, and 151 − 256 = −105. (Check: invert to 01101000, add 1 to get 01101001 = 105.) None of the printed options was correct.',
			src: '2020 Q67'
		},
		{
			q: 'How is −6 represented in (8-bit) one’s complement?',
			a: '`11111001`',
			w: ['`10000110`', '`00000110`', '`11111110`'],
			e: '+6 = 00000110; invert every bit.',
			src: '2020 Q78'
		},
		{
			q: 'Convert the decimal number 17 to hexadecimal.',
			a: '11',
			w: ['B', '1B', '13'],
			e: '17 = 1 × 16 + 1.',
			src: '2020 Q94'
		},
		{
			q: 'The binary equivalent of 12.625 is…',
			a: '1100.101',
			w: ['1110.100', '1010.110', '1100.110'],
			e: '12 = 1100; 0.625 = 0.5 + 0.125 = .101.',
			src: '2020 Q95'
		},
		{
			q: 'Convert the binary number 101011 to octal.',
			a: '53',
			w: ['45', '40', '50'],
			e: '101 011 → 5 3.',
			src: '2020 Q96'
		}
	],

	'floating-point': [
		{
			q: 'In the IEEE 754 format (base b, precision p), the integer significand must be in the range…',
			a: '0 through bᵖ − 1',
			w: ['1 through bᵖ − 1', '1 through (b − 1)ᵖ − 1', '0 through (b − 1)ᵖ − 1'],
			src: '2018 Q10'
		},
		{
			q: 'Given b = 10 and p = 4, what is the range of the significand?',
			a: '0 through 9999',
			w: ['1 through 9999', '1 through 59048', '0 through 59048'],
			e: 'bᵖ − 1 = 10⁴ − 1 = 9999.',
			src: '2018 Q11'
		},
		{
			q: 'In IEEE 754 floating-point format, the precision of a single-precision number is determined by its…',
			a: 'Significand (mantissa)',
			w: ['Exponent', 'Sign bit', 'Exponent bias'],
			e: 'The significand’s bits fix how many significant digits can be held; the exponent fixes the range.',
			src: '2018 Q20'
		},
		{
			q: 'Which of the following matches the internal layout of the IEEE 754 standard?',
			a: 'Sign – exponent – significand',
			w: [
				'Sign – significand – exponent',
				'Exponent – significand – sign',
				'Significand – exponent – sign'
			],
			src: '2018 Q21'
		},
		{
			q: 'The number of bits in the half-precision IEEE 754 format is…',
			a: '16',
			w: ['32', '64', '8'],
			e: '1 sign + 5 exponent + 10 fraction bits.',
			src: '2018 Q22 · 2021 Q8'
		},
		{
			q: 'The value of the exponent bias in single precision is…',
			a: '127',
			w: ['128', '125', '15'],
			e: '2⁸⁻¹ − 1 = 127. (15 is the half-precision bias.) The paper’s answer was “none of the above”.',
			src: '2018 Q23'
		},
		{
			q: 'In the IEEE 754 format, the number of bits that represent the significand, including the sign bit, in double precision is:',
			a: '53',
			w: ['64', '55', '63'],
			e: 'A double has 52 stored fraction bits; adding the sign bit gives 53. (Equivalently, 52 + the implicit leading 1 gives 53 bits of precision.)',
			src: '2018 Q24'
		},
		{
			q: 'The maximum number that can be represented in double precision is determined by…',
			a: '2¹⁰²³',
			w: ['2¹⁰²²', '2¹⁰²⁴', '2¹⁰²⁵'],
			e: 'The largest exponent is 1023, so the maximum is (2 − 2⁻⁵²) × 2¹⁰²³ ≈ 1.8 × 10³⁰⁸ (just below 2¹⁰²⁴).',
			src: '2018 Q27 · 2020 Q68'
		},
		{
			q: 'The 32-bit representation of a decimal number is called…',
			a: 'Single precision',
			w: ['Double precision', 'Extended format', 'Half precision'],
			src: '2020 Q29'
		},
		{
			q: 'What does the leftmost bit represent, according to the IEEE standards?',
			a: 'The sign of the number',
			w: ['The position of the number', 'The weight of the number', 'The degree of the number'],
			src: '2020 Q60 · 2021 CA'
		},
		{
			q: 'In IEEE 32-bit representation, the mantissa (fraction) occupies ___ bits.',
			a: '23',
			w: ['24', '25', '32'],
			e: '1 sign + 8 exponent + 23 fraction = 32.',
			src: '2020 Q70'
		},
		{
			q: 'What are the mantissa and exponent, respectively, required to represent 5 in binary floating-point representation?',
			a: '0.101000, 011',
			w: ['011, 0.110000', '0.110000, 011', '011, 0.101000'],
			e: '5 = 101₂ = 0.101 × 2³, so the mantissa is 0.101000 and the exponent is 3 = 011.',
			src: '2020 Q73 · 2021 CA'
		},
		{
			q: 'A 14-bit floating-point model uses 1 sign bit, 5 bits for the exponent (no bias) and 8 bits for the significand. Express 32₁₀ = 0.1 × 2⁶ in this model.',
			a: '`0 00110 10000000`',
			w: ['`1 00110 10000000`', '`0 00100 11000000`', '`0 10000 11000000`'],
			e: 'The sign is positive (0), the exponent is 6 = 00110, and the significand is .1 → 10000000.',
			src: '2020 Q89 · 2021 CA'
		}
	],

	encoding: [
		{
			q: 'Which of the following is true about character encoding?',
			a: 'All of the other options',
			w: [
				'The resulting code space of a character may be regarded as electrical pulses',
				'A character encoding is used in computation, data storage and transmission of textual data',
				'One of the generally used character encodings is UTF-16'
			],
			src: '2018 Q8'
		},
		{
			q: 'A list of characters recognized by the computer hardware and software is known as a…',
			a: 'Character set',
			w: ['Decoding scheme', 'Character recognizer', 'Coding system'],
			src: '2018 Q9'
		},
		{
			q: 'Using an ASCII encoding scheme without parity, what is the bitstring representation of `FAT` in memory?',
			a: '`100011010000011010100`',
			w: ['`100011010000011010110`', '`100011010010011010110`', '`101011010000011010110`'],
			e: 'F = 70 = 1000110, A = 65 = 1000001, T = 84 = 1010100 (7 bits each). The closest printed option ends in 1010110, which is “V”, so the paper’s answer was “none of the above”.',
			src: '2018 Q12'
		},
		{
			q: 'Which is true about EBCDIC sorting and code points?',
			a: 'All of the other options',
			w: [
				'Sorting in EBCDIC puts lowercase letters before uppercase letters',
				'Sorting in EBCDIC puts letters before numbers',
				'All the code points in EBCDIC were different from ASCII'
			],
			e: 'EBCDIC orders lowercase < uppercase < digits, the opposite of ASCII.',
			src: '2018 Q13 · 2020 Q57'
		},
		{
			q: 'Which is true about Unicode?',
			a: 'All of the other options',
			w: [
				'Unicode is an industry standard for consistent encoding, representation and handling of text in most of the world’s writing systems',
				'The standard is maintained by the Unicode Consortium',
				'The Unicode character repertoire is synchronized with ISO/IEC 10646, and both are code-for-code identical'
			],
			src: '2018 Q14'
		},
		{
			q: 'Which is true about EBCDIC?',
			a: 'It is an 8-bit character encoding used mainly on IBM systems',
			w: [
				'It is a 16-bit character encoding used mainly on IBM systems',
				'It is a 32-bit character encoding used mainly on IBM systems',
				'It is both an 8-bit and a 16-bit encoding used mainly on IBM systems'
			],
			src: '2018 Q15'
		},
		{
			q: 'How many bits are used in the ASCII encoding scheme?',
			a: '7',
			w: ['8', '16', '32'],
			e: 'Standard ASCII defines 128 characters (7 bits); the 8th bit was often used for parity.',
			src: '2018 Q28'
		},
		{
			q: 'How many bits are used in EBCDIC?',
			a: '8',
			w: ['9', '16', '32'],
			e: 'The paper’s answer was “none of the above”.',
			src: '2018 Q29'
		},
		{
			q: 'With even parity, what parity bit is generated for the bitstring `1110101`?',
			a: '1',
			w: ['0', '10', '11'],
			e: 'There are five 1s; one more makes the count even.',
			src: '2018 Q30'
		}
	]
};
