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

export const pastPapers: Bank = {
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
	]
};
