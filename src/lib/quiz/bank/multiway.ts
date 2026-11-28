import type { Bank } from '../types.ts';

export const multiway: Bank = {
	'm-way': [
		{
			q: 'In an m-way search tree of order m, what is the most a node can hold?',
			a: 'm children and m − 1 keys',
			w: ['m children and m keys', 'm − 1 children and m keys', '2m children and 2m − 1 keys']
		},
		{
			q: 'A node holds sorted keys k₁ < … < kⱼ and child pointers c₀ … cⱼ. Where are the keys of cᵢ (0 < i < j)?',
			a: 'Strictly between kᵢ and kᵢ₊₁',
			w: ['Less than k₁', 'Greater than kⱼ', 'Equal to kᵢ']
		},
		{
			q: 'All keys in the subtree c₀ are…',
			a: 'Less than k₁',
			w: ['Greater than kⱼ', 'Between k₁ and k₂', 'Equal to k₁']
		},
		{
			q: 'A binary search tree is exactly an m-way search tree with m = …',
			a: '2',
			w: ['1', '3', '4']
		},
		{
			q: 'Why are higher-order (large m) search trees attractive?',
			a: 'They are wider and shallower, so fewer node visits (disk reads) are needed',
			w: [
				'They need fewer keys per node',
				'They never need rebalancing',
				'They make in-order traversal O(log n)'
			]
		},
		{
			q: 'Does a plain m-way search tree guarantee balance?',
			a: 'No — its shape depends on insertion order and can be lopsided',
			w: [
				'Yes — all leaves are at the same depth',
				'Yes — every node is at least half full',
				'Only when m is a power of two'
			]
		},
		{
			q: 'What is the maximum height of an m-way search tree with n keys?',
			a: '⌈n / (m − 1)⌉ (a chain of full nodes)',
			w: ['⌈log_m(n + 1)⌉', 'n', 'log₂ n']
		},
		{
			q: 'What is the minimum height of an m-way search tree with n keys (counting levels)?',
			a: '⌈log_m(n + 1)⌉',
			w: ['⌈n / (m − 1)⌉', 'log₂ n', 'm']
		},
		{
			q: 'How is the correct child found inside a node during search?',
			a: 'Find the first key ≥ the target (linear or binary search) and descend just before it',
			w: [
				'Always descend into the middle child',
				'Hash the key to choose a child',
				'Compare only with the first key'
			]
		},
		{
			q: 'With binary search inside nodes, what is the per-node search cost?',
			a: 'O(log m)',
			w: ['O(m)', 'O(1)', 'O(log n)']
		},
		{
			q: 'How does insertion into a plain m-way search tree work?',
			a: 'Search until it fails; if that node has room the key joins it, otherwise a new child node is created',
			w: [
				'The node is split and the median moves up',
				'The key always becomes the new root',
				'Keys are redistributed to siblings'
			]
		},
		{
			q: 'What is the worst-case insertion cost in a plain m-way search tree?',
			a: 'O(n)',
			w: ['O(log_m n)', 'O(1)', 'O(m log n)']
		},
		{
			q: 'Why do m-way trees waste space when nodes are partially filled?',
			a: 'Every node reserves room for m − 1 keys and m pointers',
			w: [
				'Every key is stored twice',
				'Leaves are linked twice',
				'They need a parent pointer per key'
			]
		},
		{
			q: 'Why are m-way tree nodes often sized to one disk block or page?',
			a: 'Each level then costs a single I/O',
			w: [
				'Disks cannot store smaller objects',
				'It makes the tree binary',
				'It keeps the node count constant'
			]
		},
		{
			q: 'With m = 256, roughly how many keys can three levels of a full m-way tree index?',
			a: '16 million',
			w: ['65 thousand', '768', '4 billion'],
			e: '256³ ≈ 16.7 million.'
		},
		{
			q: 'What is the maximum number of keys in an m-way search tree of height h (root at height 0)?',
			a: 'm^h+1^ − 1',
			w: ['m^h^', '(m − 1) · h', 'm^h+1^']
		},
		{
			q: 'In a 3-way search tree, a node with keys [20, 40] receives a search for 30. Where does the search go?',
			a: 'Into the middle child c₁',
			w: ['Into the left child c₀', 'Into the right child c₂', 'The search fails at this node']
		},
		{
			q: 'Inserting sorted keys into a plain m-way search tree produces…',
			a: 'A chain-like tree of height ≈ n / (m − 1)',
			w: ['A perfectly balanced tree', 'A tree of height log_m n', 'An error']
		},
		{
			q: 'What does the B-tree add to the m-way search tree?',
			a: 'Minimum-occupancy and equal-leaf-depth rules that keep it balanced',
			w: ['Colour bits on every node', 'Parent pointers on every key', 'A linked list of all nodes']
		},
		{
			q: 'Each subtree cᵢ of an m-way search tree is…',
			a: 'Itself an m-way search tree',
			w: ['A binary search tree', 'A sorted linked list', 'A heap']
		}
	],

	'b-tree': [
		{
			q: 'In a B-tree of order m (this course’s convention), what is the maximum number of keys per node?',
			a: 'm − 1',
			w: ['m', '2m − 1', '⌈m/2⌉']
		},
		{
			q: 'In a B-tree of order m, how many children must a non-root internal node have at least?',
			a: '⌈m/2⌉',
			w: ['2', 'm − 1', '⌊m/2⌋ − 1']
		},
		{
			q: 'In a B-tree of order 5, what is the minimum number of keys in a non-root node?',
			a: '2',
			w: ['1', '3', '4']
		},
		{
			q: 'In a B-tree of order 5, what is the maximum number of keys in a node?',
			a: '4',
			w: ['5', '3', '9']
		},
		{
			q: 'How many keys and children can a B-tree node of order 4 have?',
			a: '1–3 keys, 2–4 children (internal)',
			w: ['2–4 keys, 3–5 children', '1–4 keys, 2–5 children', 'Exactly 3 keys, 4 children']
		},
		{
			q: 'How many children must the root of a B-tree have?',
			a: 'At least 2, unless it is a leaf',
			w: ['At least ⌈m/2⌉', 'Exactly m', 'At least m − 1']
		},
		{
			q: 'A B-tree node with k children holds how many keys?',
			a: 'k − 1',
			w: ['k', 'k + 1', '2k − 1']
		},
		{
			q: 'Which structural rule makes a B-tree balanced?',
			a: 'All leaves are on the same level',
			w: [
				'Sibling subtree heights differ by at most 1',
				'No two adjacent nodes are full',
				'The root always has m children'
			]
		},
		{
			q: 'Who introduced the B-tree, and when?',
			a: 'Bayer and McCreight, 1970',
			w: ['Adelson-Velsky and Landis, 1962', 'Knuth, 1968', 'Guibas and Sedgewick, 1978']
		},
		{
			q: 'In CLRS, a B-tree with **minimum degree t** has how many keys per non-root node?',
			a: 't − 1 to 2t − 1',
			w: ['t to 2t', '⌈t/2⌉ to t', '1 to t']
		},
		{
			q: 'A B-tree of order 3 is better known as…',
			a: 'A 2-3 tree',
			w: ['A 2-3-4 tree', 'A binary search tree', 'A B+ tree']
		},
		{
			q: 'A B-tree of order 4 (a 2-3-4 tree) is isomorphic to which binary tree?',
			a: 'A red-black tree',
			w: ['An AVL tree', 'A binary heap', 'A splay tree']
		},
		{
			q: 'Where are new keys always inserted in a B-tree?',
			a: 'Into a leaf',
			w: [
				'Into the root',
				'Into the node with the fewest keys',
				'Into a new node at the next level'
			]
		},
		{
			q: 'What happens when a B-tree node overflows to m keys?',
			a: 'It splits; the median key moves up into the parent',
			w: [
				'The largest key is discarded',
				'A new child is attached below it',
				'The whole tree is rebuilt'
			]
		},
		{
			q: 'Where does a B-tree grow in height?',
			a: 'At the root — when the root splits',
			w: ['At the leaves', 'At the leftmost leaf only', 'It never grows; it widens']
		},
		{
			q: 'Insert 1, 2, 3 into an empty B-tree of order 3. What is the result?',
			a: 'Root [2] with children [1] and [3]',
			w: ['A single node [1, 2, 3]', 'Root [1] with child [2, 3]', 'Root [3] with child [1, 2]']
		},
		{
			q: 'Insert 1, 2, 3, 4, 5 into an empty B-tree of order 5. What is the root after the last insert?',
			a: '[3]',
			w: ['[1, 2, 3, 4, 5]', '[2]', '[4]'],
			e: 'The leaf overflows to 5 keys and splits around its median, 3.'
		},
		{
			q: 'How many splits can a single B-tree insertion cause at most?',
			a: 'h — one per level, possibly up to the root',
			w: ['1', '2', 'm']
		},
		{
			q: 'What is the work done per split in a B-tree of order m?',
			a: 'O(m)',
			w: ['O(1)', 'O(n)', 'O(log n)']
		},
		{
			q: 'What is **proactive** (top-down) B-tree insertion?',
			a: 'Split every full node on the way down, so no second upward pass is needed',
			w: [
				'Insert at the root and push keys down',
				'Pre-allocate all nodes before inserting',
				'Sort all keys before building the tree'
			]
		},
		{
			q: 'To delete a key from an internal B-tree node, it is first…',
			a: 'Swapped with its in-order predecessor (or successor) in a leaf',
			w: ['Replaced with NULL', 'Moved up into the root', 'Deleted along with its subtree']
		},
		{
			q: 'A B-tree leaf drops below the minimum number of keys and an adjacent sibling has spare keys. What happens?',
			a: 'Borrow: a key moves from the sibling up to the parent and the parent’s separator moves down',
			w: ['Merge the leaf with the sibling', 'Split the leaf', 'Delete the parent']
		},
		{
			q: 'A B-tree leaf underflows and no adjacent sibling can spare a key. What happens?',
			a: 'Merge with a sibling, pulling the separator down from the parent (may cascade)',
			w: ['Borrow from a non-adjacent sibling', 'Split the parent', 'Leave the leaf underfull']
		},
		{
			q: 'How does a B-tree shrink in height?',
			a: 'When a merge empties the root, its only child becomes the new root',
			w: ['By removing a leaf level', 'By rotating the root', 'It never shrinks']
		},
		{
			q: 'Which bound holds for the height h of a B-tree of order m with n keys?',
			a: 'h ≤ log_⌈m/2⌉((n + 1) / 2)',
			w: ['h ≤ log_m n exactly', 'h ≤ n / m', 'h ≤ 2 log₂(n + 1)']
		},
		{
			q: 'What is the real cost metric for B-trees on disk?',
			a: 'The number of node (page) I/Os: O(log_m n)',
			w: [
				'The number of key comparisons only',
				'The number of rotations',
				'The number of pointer dereferences in RAM'
			]
		},
		{
			q: 'With 4 KB pages and m ≈ 200, about how many disk reads does a B-tree of height 3 need to find any of ~8 million keys?',
			a: 'At most 3 (the root is usually cached)',
			w: ['About 23', 'About 200', 'About 8']
		},
		{
			q: 'What is the minimum storage utilisation of a B-tree?',
			a: 'At least ½ — nodes are at least half full',
			w: ['At least ⅔', 'At least ¼', '100 %']
		},
		{
			q: 'What is the average storage utilisation of a B-tree under random inserts?',
			a: '≈ 69 % (ln 2)',
			w: ['≈ 50 %', '≈ 90 %', '≈ 33 %']
		},
		{
			q: 'What does a B*-tree do differently?',
			a: 'Redistributes keys to siblings before splitting, keeping nodes ≥ ⅔ full',
			w: [
				'Stores all data in the leaves',
				'Links all leaves into a list',
				'Allows leaves at different depths'
			]
		},
		{
			q: 'What is the total CPU cost of a B-tree search with binary search in each node?',
			a: 'O(log n)',
			w: ['O(m log n)', 'O(n)', 'O(log m)']
		},
		{
			q: 'Which file systems use B-tree-family structures for directories and extents?',
			a: 'NTFS, HFS+, APFS, Btrfs, XFS',
			w: ['FAT12 and FAT16', 'Only tmpfs', 'None — file systems use hash tables only']
		},
		{
			q: 'What does the “B” in B-tree stand for?',
			a: 'Bayer and McCreight never said — balanced, broad, bushy, Boeing and Bayer have all been suggested',
			w: ['Binary', 'Block', 'Bounded']
		},
		{
			q: 'Which ordered on-disk key-value stores use B-trees?',
			a: 'LMDB and BoltDB',
			w: ['Redis and Memcached', 'Kafka and RabbitMQ', 'Bloom filters']
		}
	],

	'b-plus-tree': [
		{
			q: 'Where does a B+ tree store all keys and record pointers?',
			a: 'In the leaves',
			w: ['In every node', 'Only in internal nodes', 'In the root only']
		},
		{
			q: 'What do internal nodes of a B+ tree contain?',
			a: 'Only separator (routing) keys',
			w: ['Full records', 'Leaf links', 'Nothing — they are empty']
		},
		{
			q: 'How are B+ tree leaves connected?',
			a: 'Linked into a sorted sequential list (`next` pointers)',
			w: [
				'They are not connected',
				'Each leaf points back to the root',
				'In a circular doubly linked ring through the root'
			]
		},
		{
			q: 'What are the **index set** and **sequence set** of a B+ tree?',
			a: 'Internal nodes (routing) and the linked leaves (all keys), respectively',
			w: [
				'The leaves and the root, respectively',
				'Two separate trees that store the same keys',
				'The keys and the record pointers, respectively'
			]
		},
		{
			q: 'How many nodes does every B+ tree search visit?',
			a: 'Exactly h + 1 — every search ends at a leaf',
			w: ['Between 1 and h + 1', 'Exactly 1', 'O(n)']
		},
		{
			q: 'Why do B+ trees have a higher fan-out than B-trees?',
			a: 'Internal nodes carry no data, so more keys fit in a page',
			w: ['They allow nodes to overflow', 'They use smaller pointers', 'Their leaves are linked']
		},
		{
			q: 'When a B+ tree **leaf** splits, what happens to the first key of the right half?',
			a: 'It is **copied** up into the parent and also stays in the leaf',
			w: [
				'It is moved up and removed from the leaf',
				'It is discarded',
				'It stays in the leaf and nothing goes up'
			]
		},
		{
			q: 'When a B+ tree **internal** node splits, what happens to its median key?',
			a: 'It is **pushed** up and leaves the node, as in a B-tree',
			w: ['It is copied up and stays in the node', 'It is moved down to a leaf', 'It is discarded']
		},
		{
			q: 'Why is a range query fast in a B+ tree?',
			a: 'Find the first leaf for the lower bound, then walk the leaf chain — no further descents',
			w: [
				'Every internal node stores a sorted copy of its subtree',
				'The root holds all keys',
				'It uses a hash index for ranges'
			]
		},
		{
			q: 'What is the cost of a range query returning k results in a B+ tree?',
			a: 'O(log n + k)',
			w: ['O(k log n)', 'O(n)', 'O(log n)']
		},
		{
			q: 'What is the cost of a full ordered scan of a B+ tree?',
			a: 'Θ(n) — just walk the leaf list',
			w: ['Θ(n log n)', 'Θ(log n)', 'Θ(n²)']
		},
		{
			q: 'Does the index of a B+ tree contain duplicate keys?',
			a: 'Yes — separators are copies of keys that also appear in leaves',
			w: ['No, never', 'Only at the root', 'Only when the tree has one level']
		},
		{
			q: 'From where are keys always removed in a B+ tree?',
			a: 'From a leaf',
			w: [
				'From the root',
				'From the internal node holding the separator',
				'From both a leaf and every separator copy'
			]
		},
		{
			q: 'When two B+ tree leaves merge, what happens to their separator in the parent?',
			a: 'It is deleted from the parent (not pulled down), since the keys still exist in the leaves',
			w: [
				'It is pulled down into the merged leaf',
				'It is copied to the root',
				'It is kept and duplicated'
			]
		},
		{
			q: 'A deleted key may remain as a separator in an internal node. Is this a problem?',
			a: 'No — a stale separator still routes searches correctly',
			w: [
				'Yes — searches for it will incorrectly succeed',
				'Yes — the tree must be rebuilt',
				'Yes — it breaks the leaf chain'
			]
		},
		{
			q: 'When a B+ tree leaf borrows a key from an adjacent leaf, what must be updated?',
			a: 'The separator key in the parent',
			w: ['The root only', 'Every leaf pointer', 'Nothing']
		},
		{
			q: 'Which statement compares deletion in B-trees and B+ trees correctly?',
			a: 'B+ tree deletion is simpler because it always happens at a leaf',
			w: [
				'B-tree deletion is simpler because keys exist once',
				'They are identical',
				'B+ trees do not support deletion'
			]
		},
		{
			q: 'Which structure is the default index of most relational databases?',
			a: 'The B+ tree',
			w: ['The AVL tree', 'The binary heap', 'The skip list']
		},
		{
			q: 'In a **clustered** index, what do the B+ tree leaves hold?',
			a: 'The table rows themselves',
			w: ['Primary keys of another index', 'Only page numbers', 'Hash values of the rows']
		},
		{
			q: 'In a **secondary** index, what do the leaves hold?',
			a: 'Primary keys or row ids that point to the rows',
			w: ['The full rows', 'Nothing — secondary indexes have no leaves', 'Only separator keys']
		},
		{
			q: 'MySQL InnoDB uses B+ trees for…',
			a: 'Clustered indexes (table rows live in the leaves)',
			w: ['Only temporary tables', 'Write-ahead logs', 'Query caching']
		},
		{
			q: 'How does SQLite use B-tree variants?',
			a: 'Tables are B+ trees keyed by rowid; indexes are B-trees',
			w: [
				'Tables are hash tables; indexes are B+ trees',
				'Everything is a red-black tree',
				'Tables are heaps; indexes are tries'
			]
		},
		{
			q: 'What is **bulk loading** a B+ tree?',
			a: 'Sorting the keys and building the tree bottom-up — much faster than n inserts',
			w: [
				'Inserting keys in random order',
				'Loading the whole tree into RAM',
				'Inserting all keys into the root first'
			]
		},
		{
			q: 'What does the **B-link tree** (Lehman–Yao) add?',
			a: 'Right-sibling links at every level for highly concurrent access',
			w: ['Parent pointers in leaves', 'Colour bits', 'A second copy of the root']
		},
		{
			q: 'A B+ tree index on columns (a, b) can also answer queries on…',
			a: '`a` alone — the leftmost-prefix rule',
			w: ['`b` alone', 'Neither column alone', 'Any column in the table']
		},
		{
			q: 'When descending a B+ tree, which child is chosen for a search key equal to a separator?',
			a: 'The child to the right of that separator',
			w: [
				'The child to the left',
				'Either; it does not matter',
				'The search stops at the internal node'
			]
		},
		{
			q: 'Which is an advantage of a B-tree over a B+ tree?',
			a: 'A search can stop early at an internal node that holds the key',
			w: ['Faster range scans', 'Higher fan-out', 'Simpler deletion']
		},
		{
			q: 'Approximately how much extra space do B+ tree separators add?',
			a: 'About 1/fan-out of the leaf level — small',
			w: ['Double the leaf level', 'Exactly n extra keys', 'None at all']
		},
		{
			q: 'Which file systems use B+ trees for directory indexes or metadata?',
			a: 'NTFS, XFS, JFS and ReiserFS',
			w: ['FAT32 only', 'ext2 only', 'None']
		}
	]
};
