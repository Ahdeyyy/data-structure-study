import type { Topic } from './types';
import { MultiwayViz } from '#lib/ds/multiway.ts';
import { randInt } from '#lib/ds/core.ts';

const MW = (keys: number[], m = 3) => MultiwayViz.build('mway', m, keys);
const BT = (keys: number[], m = 4) => MultiwayViz.build('btree', m, keys);
const BP = (keys: number[], m = 4) => MultiwayViz.build('bplus', m, keys);
/** build, then silently delete some keys to reach a specific shape */
const BTafter = (keys: number[], gone: number[], m = 4) => {
	const v = BT(keys, m);
	for (const k of gone) v.delete(k);
	v.rec.frames = [];
	return v;
};

const MW_KEYS = [50, 80, 20, 35, 60, 70, 90, 95, 10, 40];
const BT_KEYS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 25, 35, 5];
const BP_KEYS = [10, 20, 30, 40, 50, 60, 70, 80, 25, 35, 45];

export const mway: Topic = {
	id: 'm-way',
	title: 'M-way Search Trees',
	short: 'M-way',
	section: 'Multiway trees',
	glyph: 'm',
	blurb: 'Generalised BST: up to **m children** and **m − 1 sorted keys** per node.',
	slides: [
		{
			title: 'M-way search tree',
			kicker: 'Definition',
			lead: 'An **m-way search tree** of order m generalises a BST: every node has **at most m children** and **j ≤ m − 1 keys** `k₁ < k₂ < … < kⱼ`, with child pointers `c₀ … cⱼ` such that keys in `cᵢ` lie **between** `kᵢ` and `kᵢ₊₁`.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'All keys in `c₀` are **< k₁**; all keys in `cⱼ` are **> kⱼ**.',
						'Each subtree `cᵢ` is itself an m-way search tree.',
						'A BST is exactly a **2-way** search tree.',
						'Higher m ⇒ wider, **shallower** trees ⇒ fewer node visits (disk reads).'
					]
				},
				{
					type: 'callout',
					tone: 'warn',
					title: 'No balance guarantee',
					text: 'A plain m-way tree may be lopsided: height ranges from **⌈log_m(n + 1)⌉** to **⌈n / (m − 1)⌉**. Fixing this gives the **B-tree**.'
				}
			],
			figure: () => MW(MW_KEYS).current('A 3-way search tree: ≤ 2 keys and ≤ 3 children per node.'),
			minW: 480,
			minH: 280
		},
		{
			title: 'Search',
			kicker: 'Operation',
			lead: 'Inside a node, find the first key ≥ the target (linear or **binary search** among ≤ m − 1 keys); equality ends the search, otherwise descend into the pointer between the two neighbouring keys.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Per node', 'O(log m)'],
						['Nodes visited', 'O(h)']
					]
				}
			],
			viz: () => [
				{ label: 'search(70)', anim: MW(MW_KEYS).search(70) },
				{ label: 'search(45) — miss', anim: MW(MW_KEYS).search(45) }
			],
			minW: 480,
			minH: 300
		},
		{
			title: 'Insertion',
			kicker: 'Operation',
			lead: 'Search for the key; the search fails at a NULL pointer. If that node still has room the key joins it, otherwise a **new child node** is created at the NULL pointer.',
			viz: () => [
				{
					label: 'Build: 50, 80, 20, 35, 60…',
					anim: new MultiwayViz('mway', 3).insertAll([50, 80, 20, 35, 60, 70], 'build')
				},
				{
					label: 'Skewed: 10, 20, 30, 40, 50, 60',
					anim: new MultiwayViz('mway', 3).insertAll([10, 20, 30, 40, 50, 60], 'skewed')
				}
			],
			minW: 480,
			minH: 300
		},
		{
			title: 'Complexity & motivation',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{
							op: 'Search',
							best: 'O(log_m n)',
							worst: 'O(n)',
							note: 'per node: O(log m) with binary search'
						},
						{ op: 'Insert', best: 'O(log_m n)', worst: 'O(n)' },
						{ op: 'Delete', best: 'O(log_m n)', worst: 'O(n)' }
					],
					space:
						'**O(n)** keys; each node reserves space for m − 1 keys and m pointers, so partially filled nodes waste space.'
				},
				{
					type: 'cards',
					cols: 2,
					items: [
						{
							tag: 'Why',
							title: 'Disk-friendly nodes',
							text: 'A node sized to one **disk block / page** turns each level into a single I/O. With m = 256, three levels index 16 million keys.'
						},
						{
							tag: 'Problem',
							title: 'Unbalanced growth',
							text: 'Without rebalancing, sorted inserts create a chain. **B-trees** add minimum-occupancy and equal-depth rules.'
						}
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert and search in an m-way search tree of order 3 or 4.',
			play: [3, 4].map((m) => ({
				label: `m = ${m}`,
				make: () => {
					const v = MW([50, 20, 80], m);
					return {
						frame: () => v.current(`Current ${m}-way search tree.`),
						random: () => randInt(1, 99),
						ops: [
							{
								id: 'ins',
								label: 'Insert',
								arg: true,
								primary: true,
								run: (k: number) => v.insert(k)
							},
							{ id: 's', label: 'Search', arg: true, run: (k: number) => v.search(k) }
						]
					};
				}
			}))
		}
	]
};

export const btree: Topic = {
	id: 'b-tree',
	title: 'B-Trees',
	short: 'B-tree',
	section: 'Multiway trees',
	glyph: 'B',
	blurb: '**Balanced** m-way tree: nodes at least half full, **all leaves on one level**.',
	slides: [
		{
			title: 'B-tree',
			kicker: 'Definition',
			lead: 'A **B-tree of order m** (Bayer & McCreight, 1970) is a **balanced m-way search tree** that keeps every node at least half full and every leaf at the same depth.',
			blocks: [
				{
					type: 'defs',
					title: 'Properties (order m)',
					items: [
						['Max', 'every node has ≤ **m** children (≤ m − 1 keys).'],
						['Min', 'every non-root internal node has ≥ **⌈m/2⌉** children (≥ ⌈m/2⌉ − 1 keys).'],
						['Root', 'has ≥ 2 children unless it is a leaf.'],
						['Keys', 'a node with k children holds exactly k − 1 sorted keys.'],
						['Depth', 'all **leaves are on the same level**.']
					]
				},
				{
					type: 'callout',
					tone: 'info',
					title: 'Two conventions',
					text: 'Textbooks use **order m** (max children, Knuth) or **minimum degree t** (CLRS: t − 1 … 2t − 1 keys). This app uses order m.'
				}
			],
			figure: () =>
				BT(BT_KEYS).current(
					'B-tree of order 4: 1–3 keys per node, 2–4 children per internal node.'
				),
			minW: 520,
			minH: 280
		},
		{
			title: 'Search',
			kicker: 'Operation',
			lead: 'Identical to m-way search; the balance guarantee bounds the number of nodes visited by the **height**, which is logarithmic with a large base.',
			blocks: [
				{
					type: 'formula',
					items: [
						['Height bound', 'h ≤ log_⌈m/2⌉((n + 1) / 2)'],
						['Disk I/Os', 'O(log_m n)'],
						['CPU', 'O(log n) total']
					]
				}
			],
			viz: () => [
				{ label: 'search(35)', anim: BT(BT_KEYS).search(35) },
				{ label: 'search(65) — miss', anim: BT(BT_KEYS).search(65) }
			],
			minW: 520,
			minH: 300
		},
		{
			title: 'Insertion & splitting',
			kicker: 'Operation',
			lead: 'Keys are always inserted into a **leaf**. A node that overflows to m keys **splits**: the median moves up to the parent, which may split in turn. The tree grows **at the root**, so all leaves stay level.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(log n)'],
						['Splits', '≤ h']
					]
				}
			],
			viz: () => [
				{
					label: 'insert 10…40 (root split)',
					anim: new MultiwayViz('btree', 4).insertAll([10, 20, 30, 40], 'root split')
				},
				{
					label: '… 50…90 (cascading)',
					anim: BT([10, 20, 30, 40]).insertAll([50, 60, 70, 80, 90], 'cascade')
				},
				{
					label: 'Order 3 (2-3 tree)',
					anim: new MultiwayViz('btree', 3).insertAll([10, 20, 30, 40, 50, 60, 70], '2-3')
				}
			],
			minW: 520,
			minH: 300
		},
		{
			title: 'Deletion: borrow & merge',
			kicker: 'Operation',
			lead: 'Delete from a leaf (internal keys are first swapped with their **predecessor**). If the leaf drops below ⌈m/2⌉ − 1 keys it **borrows** through the parent from a rich sibling, or **merges** with a sibling, possibly cascading to the root.',
			viz: () => [
				{ label: 'Leaf, no underflow', anim: BT(BT_KEYS).delete(25) },
				{ label: 'Borrow from sibling', anim: BT(BT_KEYS).delete(50) },
				{ label: 'Merge', anim: BTafter([10, 20, 30, 40, 50, 60, 70], [30]).delete(10) },
				{ label: 'Merge → height shrinks', anim: BTafter([10, 20, 30, 40], [10]).delete(20) },
				{ label: 'Internal key', anim: BT(BT_KEYS).delete(40) }
			],
			minW: 520,
			minH: 300
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{
							op: 'Search',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'O(log_m n) node / disk accesses'
						},
						{
							op: 'Insert',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'O(m) work per split, ≤ h splits'
						},
						{ op: 'Delete', avg: 'O(log n)', worst: 'O(log n)' },
						{ op: 'In-order traversal', avg: 'Θ(n)', worst: 'Θ(n)' }
					],
					space:
						'**O(n)**. Nodes are ≥ 50 % full, so storage utilisation is at least ½ (≈ 69 % on average under random inserts).'
				},
				{
					type: 'callout',
					tone: 'key',
					title: 'The real metric: I/O',
					text: 'With 4 KB pages and m ≈ 200, a B-tree of height 3 addresses ~8 million keys — any key in **≤ 3 disk reads** (the root usually stays cached).'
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
							title: 'Database indexes',
							text: 'The default index structure of relational DBMSs (mostly the B+ variant).'
						},
						{
							tag: 'Use',
							title: 'File systems',
							text: 'NTFS, HFS+, APFS, Btrfs, ext4 (htree) and XFS use B-tree family structures for directories and extents.'
						},
						{
							tag: 'Use',
							title: 'Key-value stores',
							text: 'Ordered on-disk maps such as LMDB and BoltDB.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'Bayer and McCreight never explained the **“B”** — Boeing, balanced, broad, bushy and Bayer have all been suggested.',
						'A **2-3 tree** is a B-tree of order 3; a **2-3-4 tree** (order 4) is isomorphic to a red-black tree.',
						'**Proactive** (top-down) insertion splits every full node on the way down, so no second upward pass is needed.',
						'**B\\*-trees** redistribute keys to siblings before splitting, keeping nodes ≥ ⅔ full.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert, delete and search in a B-tree. Choose the order m.',
			play: [3, 4, 5].map((m) => ({
				label: `Order ${m}`,
				make: () => {
					const v = BT([20, 40, 60, 10, 30, 50, 70], m);
					return {
						frame: () => v.current(`Current B-tree of order ${m}.`),
						random: () => randInt(1, 99),
						ops: [
							{
								id: 'ins',
								label: 'Insert',
								arg: true,
								primary: true,
								run: (k: number) => v.insert(k)
							},
							{ id: 'del', label: 'Delete', arg: true, run: (k: number) => v.delete(k) },
							{ id: 's', label: 'Search', arg: true, run: (k: number) => v.search(k) }
						]
					};
				}
			}))
		}
	]
};

export const bplus: Topic = {
	id: 'b-plus-tree',
	title: 'B+ Trees',
	short: 'B+',
	section: 'Multiway trees',
	glyph: 'B+',
	blurb:
		'B-tree variant with all data in **linked leaves**; internal nodes hold only routing keys.',
	slides: [
		{
			title: 'B+ tree',
			kicker: 'Definition',
			lead: 'A **B+ tree** is a B-tree variant in which **all keys (and record pointers) are stored in the leaves**, internal nodes contain only **separator keys** for routing, and the leaves are **linked** into a sorted sequential list.',
			blocks: [
				{
					type: 'bullets',
					items: [
						'**Index set** (internal nodes) — copies of keys that direct the search.',
						'**Sequence set** (leaves) — every key, in order, plus a `next` leaf pointer.',
						'Every search ends at a **leaf**, so all lookups cost the same: exactly h + 1 node visits.',
						'Internal nodes carry no data ⇒ higher **fan-out** ⇒ shallower tree.'
					]
				}
			],
			figure: () =>
				BP(BP_KEYS).current('B+ tree of order 4. Arrows along the bottom are the leaf links.'),
			minW: 560,
			minH: 280
		},
		{
			title: 'Search',
			kicker: 'Operation',
			lead: 'Descend from the root, choosing the child to the right of every separator ≤ key, until a leaf is reached; then look for the key in the leaf.',
			viz: () => [
				{ label: 'search(45)', anim: BP(BP_KEYS).search(45) },
				{ label: 'search(30) — equals a separator', anim: BP(BP_KEYS).search(30) },
				{ label: 'search(55) — miss', anim: BP(BP_KEYS).search(55) }
			],
			minW: 560,
			minH: 300
		},
		{
			title: 'Insertion: copy-up vs push-up',
			kicker: 'Operation',
			lead: 'A full **leaf** splits and **copies** its right half’s first key into the parent (the key stays in the leaf). A full **internal** node splits and **pushes** its median up (the key leaves the node), exactly as in a B-tree.',
			viz: () => [
				{
					label: 'Leaf split (copy-up)',
					anim: new MultiwayViz('bplus', 4).insertAll([10, 20, 30, 40], 'leaf split')
				},
				{
					label: 'Internal split (push-up)',
					anim: BP([10, 20, 30, 40, 50, 60, 70, 80, 90]).insertAll([100], 'internal split')
				}
			],
			minW: 560,
			minH: 300
		},
		{
			title: 'Range query',
			kicker: 'Operation',
			lead: 'The killer feature: find the first leaf for the lower bound, then **walk the leaf chain** — no further tree descents.',
			blocks: [
				{
					type: 'badges',
					items: [
						['Time', 'O(log n + k)'],
						['k', 'number of results']
					]
				}
			],
			viz: () => BP(BP_KEYS).range(25, 60),
			minW: 560,
			minH: 300
		},
		{
			title: 'Deletion',
			kicker: 'Operation',
			lead: 'Keys are always removed from a **leaf**. On underflow a leaf first tries to **borrow** from an adjacent leaf (updating the separator), otherwise it **merges** and the separator is **deleted** from the parent — which may cascade like a B-tree.',
			blocks: [
				{
					type: 'callout',
					tone: 'info',
					title: 'Different from a B-tree',
					text: 'Leaf merges **discard** the separator instead of pulling it down (the key still exists in a leaf), and a deleted key may survive as a stale separator — routing stays correct.'
				},
				{ type: 'badges', items: [['Time', 'O(log n)']] }
			],
			viz: () => [
				{ label: 'Simple (stale separator)', anim: BP(BP_KEYS).delete(30) },
				{ label: 'Borrow from left', anim: BP([90, 35, 40, 120, 50], 5).delete(90) },
				{
					label: 'Borrow from right',
					anim: BP([25, 20, 95, 120, 90, 35, 85, 125, 70, 80], 5).delete(90)
				},
				{ label: 'Merge leaves', anim: BP([100, 20, 10, 150, 140, 65, 105], 5).delete(150) },
				{
					label: 'Merge → height shrinks',
					anim: BP([40, 125, 120, 75, 55, 105, 100, 95, 90, 60, 50, 30, 20], 5).delete(125)
				}
			],
			minW: 560,
			minH: 300
		},
		{
			title: 'B-tree vs B+ tree',
			kicker: 'Comparison',
			blocks: [
				{
					type: 'table',
					head: ['', 'B-tree', 'B+ tree'],
					rows: [
						['Where keys / data live', 'every node', 'leaves only (internal = separators)'],
						['Duplicate keys in index', 'no', 'yes — separators are copies'],
						[
							'Search cost',
							'may stop early at an internal node',
							'always reaches a leaf (uniform)'
						],
						[
							'Range / sequential scan',
							'in-order traversal of the tree',
							'follow leaf links — very fast'
						],
						['Fan-out', 'lower (nodes hold data)', 'higher (internal nodes are keys only)'],
						['Deletion', 'complex (internal keys)', 'simpler — always from a leaf'],
						['Typical use', 'general on-disk maps', 'database & file-system indexes']
					]
				}
			]
		},
		{
			title: 'Complexity',
			kicker: 'Analysis',
			blocks: [
				{
					type: 'complexity',
					rows: [
						{
							op: 'Search',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'exactly h + 1 node accesses'
						},
						{ op: 'Insert', avg: 'O(log n)', worst: 'O(log n)' },
						{
							op: 'Delete',
							avg: 'O(log n)',
							worst: 'O(log n)',
							note: 'borrow / merge at leaves; separators may stay stale'
						},
						{ op: 'Range query (k results)', avg: 'O(log n + k)', worst: 'O(log n + k)' },
						{ op: 'Full ordered scan', avg: 'Θ(n)', worst: 'Θ(n)', note: 'just the leaf list' }
					],
					space: '**O(n)**; separators add a small index overhead (~1/fan-out of the leaf level).'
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
							title: 'Relational databases',
							text: 'MySQL **InnoDB** clustered indexes, PostgreSQL B-tree indexes (Lehman–Yao B-link), SQL Server, Oracle.'
						},
						{
							tag: 'Use',
							title: 'SQLite',
							text: 'Tables are B+ trees keyed by rowid (data in leaves); indexes are B-trees.'
						},
						{
							tag: 'Use',
							title: 'File systems',
							text: 'NTFS directory indexes, XFS, JFS and ReiserFS metadata.'
						}
					]
				},
				{
					type: 'facts',
					items: [
						'In a **clustered** index the leaves hold the table rows themselves; a **secondary** index’s leaves hold primary keys or row ids.',
						'**Bulk loading** sorts the keys and builds the tree bottom-up, far faster than n separate inserts.',
						'The **B-link tree** adds right-sibling links at every level to allow highly concurrent access.',
						'A B+ tree index on (a, b) also answers queries on `a` alone — the **leftmost-prefix** rule for composite indexes.'
					]
				}
			]
		},
		{
			title: 'Playground',
			kicker: 'Try it',
			lead: 'Insert, delete, search, and run a range query (enter the lower bound; the upper bound is lower + 30).',
			play: [4, 5].map((m) => ({
				label: `Order ${m}`,
				make: () => {
					const v = BP([10, 20, 30, 40, 50], m);
					return {
						frame: () => v.current(`Current B+ tree of order ${m}.`),
						random: () => randInt(1, 99),
						ops: [
							{
								id: 'ins',
								label: 'Insert',
								arg: true,
								primary: true,
								run: (k: number) => v.insert(k)
							},
							{ id: 'del', label: 'Delete', arg: true, run: (k: number) => v.delete(k) },
							{ id: 's', label: 'Search', arg: true, run: (k: number) => v.search(k) },
							{
								id: 'r',
								label: 'Range [k, k+30]',
								arg: true,
								run: (k: number) => v.range(k, k + 30)
							}
						]
					};
				}
			}))
		}
	]
};
