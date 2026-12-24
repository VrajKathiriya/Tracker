import { ProblemDifficulty } from './types';

export const NEETCODE_TOPICS = [
  'Arrays & Hashing',
  'Two Pointers',
  'Sliding Window',
  'Binary Search',
  'Linked List',
  'Stack',
  'Trees',
  'Tries',
  'Backtracking',
  'Heap / Priority Queue',
  'Graphs',
  'Advanced Graphs',
  '1-D Dynamic Programming',
  '2-D Dynamic Programming',
  'Greedy',
  'Intervals',
  'Bit Manipulation',
  'Math & Geometry',
] as const;

export type NeetCodeTopic = (typeof NEETCODE_TOPICS)[number];

export interface NeetCodeProblem {
  id: string;
  rowKey?: string; // Unique per rendered row when a sheet repeats the same problem ID
  number: number; // 1..N canonical sequence within the active sheet
  lcNumber?: number; // LeetCode problem number when available
  title: string;
  topic: string;
  subtopic?: string;
  division?: 1 | 2 | 3; // Optional division bucket for division-wise sheets (e.g. DSA-31)
  difficulty: ProblemDifficulty;
  leetcodeDifficulty?: ProblemDifficulty; // Official LeetCode difficulty when available in division-wise sheets
  slug: string;
  url?: string;
  approachUrl?: string;
  videoUrl?: string;
  rowUuid?: string;
  isPremium?: boolean;
  isLearning?: boolean;
}

type ProblemTuple = [
  lcNumber: number,
  title: string,
  topic: NeetCodeTopic,
  difficulty: ProblemDifficulty,
  slug: string,
  in150: boolean,
  isPremium?: boolean
];

// Canonical NeetCode 250 dataset in exact live neetcode.io order; NeetCode 150 is derived from in150.
const RAW_NEETCODE_250: ProblemTuple[] = [
  // 1. Arrays & Hashing (22)
  [1929, 'Concatenation of Array', 'Arrays & Hashing', 'Easy', 'concatenation-of-array', false],
  [217, 'Contains Duplicate', 'Arrays & Hashing', 'Easy', 'contains-duplicate', true],
  [242, 'Valid Anagram', 'Arrays & Hashing', 'Easy', 'valid-anagram', true],
  [1, 'Two Sum', 'Arrays & Hashing', 'Easy', 'two-sum', true],
  [14, 'Longest Common Prefix', 'Arrays & Hashing', 'Easy', 'longest-common-prefix', false],
  [49, 'Group Anagrams', 'Arrays & Hashing', 'Medium', 'group-anagrams', true],
  [27, 'Remove Element', 'Arrays & Hashing', 'Easy', 'remove-element', false],
  [169, 'Majority Element', 'Arrays & Hashing', 'Easy', 'majority-element', false],
  [705, 'Design HashSet', 'Arrays & Hashing', 'Easy', 'design-hashset', false],
  [706, 'Design HashMap', 'Arrays & Hashing', 'Easy', 'design-hashmap', false],
  [912, 'Sort an Array', 'Arrays & Hashing', 'Medium', 'sort-an-array', false],
  [75, 'Sort Colors', 'Arrays & Hashing', 'Medium', 'sort-colors', false],
  [347, 'Top K Frequent Elements', 'Arrays & Hashing', 'Medium', 'top-k-frequent-elements', true],
  [271, 'Encode and Decode Strings', 'Arrays & Hashing', 'Medium', 'encode-and-decode-strings', true, true],
  [304, 'Range Sum Query 2D Immutable', 'Arrays & Hashing', 'Medium', 'range-sum-query-2d-immutable', false],
  [238, 'Product of Array Except Self', 'Arrays & Hashing', 'Medium', 'product-of-array-except-self', true],
  [36, 'Valid Sudoku', 'Arrays & Hashing', 'Medium', 'valid-sudoku', true],
  [128, 'Longest Consecutive Sequence', 'Arrays & Hashing', 'Medium', 'longest-consecutive-sequence', true],
  [122, 'Best Time to Buy And Sell Stock II', 'Arrays & Hashing', 'Medium', 'best-time-to-buy-and-sell-stock-ii', false],
  [229, 'Majority Element II', 'Arrays & Hashing', 'Medium', 'majority-element-ii', false],
  [560, 'Subarray Sum Equals K', 'Arrays & Hashing', 'Medium', 'subarray-sum-equals-k', false],
  [41, 'First Missing Positive', 'Arrays & Hashing', 'Hard', 'first-missing-positive', false],

  // 2. Two Pointers (13)
  [344, 'Reverse String', 'Two Pointers', 'Easy', 'reverse-string', false],
  [125, 'Valid Palindrome', 'Two Pointers', 'Easy', 'valid-palindrome', true],
  [680, 'Valid Palindrome II', 'Two Pointers', 'Easy', 'valid-palindrome-ii', false],
  [1768, 'Merge Strings Alternately', 'Two Pointers', 'Easy', 'merge-strings-alternately', false],
  [88, 'Merge Sorted Array', 'Two Pointers', 'Easy', 'merge-sorted-array', false],
  [26, 'Remove Duplicates From Sorted Array', 'Two Pointers', 'Easy', 'remove-duplicates-from-sorted-array', false],
  [167, 'Two Sum II - Input Array Is Sorted', 'Two Pointers', 'Medium', 'two-sum-ii-input-array-is-sorted', true],
  [15, '3Sum', 'Two Pointers', 'Medium', '3sum', true],
  [18, '4Sum', 'Two Pointers', 'Medium', '4sum', false],
  [189, 'Rotate Array', 'Two Pointers', 'Medium', 'rotate-array', false],
  [11, 'Container With Most Water', 'Two Pointers', 'Medium', 'container-with-most-water', true],
  [881, 'Boats to Save People', 'Two Pointers', 'Medium', 'boats-to-save-people', false],
  [42, 'Trapping Rain Water', 'Two Pointers', 'Hard', 'trapping-rain-water', true],

  // 3. Sliding Window (9)
  [219, 'Contains Duplicate II', 'Sliding Window', 'Easy', 'contains-duplicate-ii', false],
  [121, 'Best Time to Buy and Sell Stock', 'Sliding Window', 'Easy', 'best-time-to-buy-and-sell-stock', true],
  [3, 'Longest Substring Without Repeating Characters', 'Sliding Window', 'Medium', 'longest-substring-without-repeating-characters', true],
  [424, 'Longest Repeating Character Replacement', 'Sliding Window', 'Medium', 'longest-repeating-character-replacement', true],
  [567, 'Permutation in String', 'Sliding Window', 'Medium', 'permutation-in-string', true],
  [209, 'Minimum Size Subarray Sum', 'Sliding Window', 'Medium', 'minimum-size-subarray-sum', false],
  [658, 'Find K Closest Elements', 'Sliding Window', 'Medium', 'find-k-closest-elements', false],
  [76, 'Minimum Window Substring', 'Sliding Window', 'Hard', 'minimum-window-substring', true],
  [239, 'Sliding Window Maximum', 'Sliding Window', 'Hard', 'sliding-window-maximum', true],

  // 4. Binary Search (14)
  [704, 'Binary Search', 'Binary Search', 'Easy', 'binary-search', true],
  [35, 'Search Insert Position', 'Binary Search', 'Easy', 'search-insert-position', false],
  [374, 'Guess Number Higher Or Lower', 'Binary Search', 'Easy', 'guess-number-higher-or-lower', false],
  [69, 'Sqrt(x)', 'Binary Search', 'Easy', 'sqrtx', false],
  [74, 'Search a 2D Matrix', 'Binary Search', 'Medium', 'search-a-2d-matrix', true],
  [875, 'Koko Eating Bananas', 'Binary Search', 'Medium', 'koko-eating-bananas', true],
  [1011, 'Capacity to Ship Packages Within D Days', 'Binary Search', 'Medium', 'capacity-to-ship-packages-within-d-days', false],
  [153, 'Find Minimum in Rotated Sorted Array', 'Binary Search', 'Medium', 'find-minimum-in-rotated-sorted-array', true],
  [33, 'Search in Rotated Sorted Array', 'Binary Search', 'Medium', 'search-in-rotated-sorted-array', true],
  [81, 'Search In Rotated Sorted Array II', 'Binary Search', 'Medium', 'search-in-rotated-sorted-array-ii', false],
  [981, 'Time Based Key-Value Store', 'Binary Search', 'Medium', 'time-based-key-value-store', true],
  [410, 'Split Array Largest Sum', 'Binary Search', 'Hard', 'split-array-largest-sum', false],
  [4, 'Median of Two Sorted Arrays', 'Binary Search', 'Hard', 'median-of-two-sorted-arrays', true],
  [1095, 'Find in Mountain Array', 'Binary Search', 'Hard', 'find-in-mountain-array', false],

  // 5. Linked List (14)
  [206, 'Reverse Linked List', 'Linked List', 'Easy', 'reverse-linked-list', true],
  [21, 'Merge Two Sorted Lists', 'Linked List', 'Easy', 'merge-two-sorted-lists', true],
  [141, 'Linked List Cycle', 'Linked List', 'Easy', 'linked-list-cycle', true],
  [143, 'Reorder List', 'Linked List', 'Medium', 'reorder-list', true],
  [19, 'Remove Nth Node From End of List', 'Linked List', 'Medium', 'remove-nth-node-from-end-of-list', true],
  [138, 'Copy List with Random Pointer', 'Linked List', 'Medium', 'copy-list-with-random-pointer', true],
  [2, 'Add Two Numbers', 'Linked List', 'Medium', 'add-two-numbers', true],
  [287, 'Find the Duplicate Number', 'Linked List', 'Medium', 'find-the-duplicate-number', true],
  [92, 'Reverse Linked List II', 'Linked List', 'Medium', 'reverse-linked-list-ii', false],
  [622, 'Design Circular Queue', 'Linked List', 'Medium', 'design-circular-queue', false],
  [146, 'LRU Cache', 'Linked List', 'Medium', 'lru-cache', true],
  [460, 'LFU Cache', 'Linked List', 'Hard', 'lfu-cache', false],
  [23, 'Merge K Sorted Lists', 'Linked List', 'Hard', 'merge-k-sorted-lists', true],
  [25, 'Reverse Nodes in k-Group', 'Linked List', 'Hard', 'reverse-nodes-in-k-group', true],

  // 6. Stack (14)
  [682, 'Baseball Game', 'Stack', 'Easy', 'baseball-game', false],
  [20, 'Valid Parentheses', 'Stack', 'Easy', 'valid-parentheses', true],
  [225, 'Implement Stack Using Queues', 'Stack', 'Easy', 'implement-stack-using-queues', false],
  [232, 'Implement Queue using Stacks', 'Stack', 'Easy', 'implement-queue-using-stacks', false],
  [155, 'Min Stack', 'Stack', 'Medium', 'min-stack', true],
  [150, 'Evaluate Reverse Polish Notation', 'Stack', 'Medium', 'evaluate-reverse-polish-notation', true],
  [735, 'Asteroid Collision', 'Stack', 'Medium', 'asteroid-collision', false],
  [739, 'Daily Temperatures', 'Stack', 'Medium', 'daily-temperatures', true],
  [901, 'Online Stock Span', 'Stack', 'Medium', 'online-stock-span', false],
  [853, 'Car Fleet', 'Stack', 'Medium', 'car-fleet', true],
  [71, 'Simplify Path', 'Stack', 'Medium', 'simplify-path', false],
  [394, 'Decode String', 'Stack', 'Medium', 'decode-string', false],
  [895, 'Maximum Frequency Stack', 'Stack', 'Hard', 'maximum-frequency-stack', false],
  [84, 'Largest Rectangle in Histogram', 'Stack', 'Hard', 'largest-rectangle-in-histogram', true],

  // 7. Trees (23)
  [94, 'Binary Tree Inorder Traversal', 'Trees', 'Easy', 'binary-tree-inorder-traversal', false],
  [144, 'Binary Tree Preorder Traversal', 'Trees', 'Easy', 'binary-tree-preorder-traversal', false],
  [145, 'Binary Tree Postorder Traversal', 'Trees', 'Easy', 'binary-tree-postorder-traversal', false],
  [226, 'Invert Binary Tree', 'Trees', 'Easy', 'invert-binary-tree', true],
  [104, 'Maximum Depth of Binary Tree', 'Trees', 'Easy', 'maximum-depth-of-binary-tree', true],
  [543, 'Diameter of Binary Tree', 'Trees', 'Easy', 'diameter-of-binary-tree', true],
  [110, 'Balanced Binary Tree', 'Trees', 'Easy', 'balanced-binary-tree', true],
  [100, 'Same Tree', 'Trees', 'Easy', 'same-tree', true],
  [572, 'Subtree of Another Tree', 'Trees', 'Easy', 'subtree-of-another-tree', true],
  [235, 'Lowest Common Ancestor of a Binary Search Tree', 'Trees', 'Medium', 'lowest-common-ancestor-of-a-binary-search-tree', true],
  [701, 'Insert into a Binary Search Tree', 'Trees', 'Medium', 'insert-into-a-binary-search-tree', false],
  [450, 'Delete Node in a BST', 'Trees', 'Medium', 'delete-node-in-a-bst', false],
  [102, 'Binary Tree Level Order Traversal', 'Trees', 'Medium', 'binary-tree-level-order-traversal', true],
  [199, 'Binary Tree Right Side View', 'Trees', 'Medium', 'binary-tree-right-side-view', true],
  [427, 'Construct Quad Tree', 'Trees', 'Medium', 'construct-quad-tree', false],
  [1448, 'Count Good Nodes in Binary Tree', 'Trees', 'Medium', 'count-good-nodes-in-binary-tree', true],
  [98, 'Validate Binary Search Tree', 'Trees', 'Medium', 'validate-binary-search-tree', true],
  [230, 'Kth Smallest Element in a BST', 'Trees', 'Medium', 'kth-smallest-element-in-a-bst', true],
  [105, 'Construct Binary Tree from Preorder and Inorder Traversal', 'Trees', 'Medium', 'construct-binary-tree-from-preorder-and-inorder-traversal', true],
  [337, 'House Robber III', 'Trees', 'Medium', 'house-robber-iii', false],
  [1325, 'Delete Leaves With a Given Value', 'Trees', 'Medium', 'delete-leaves-with-a-given-value', false],
  [124, 'Binary Tree Maximum Path Sum', 'Trees', 'Hard', 'binary-tree-maximum-path-sum', true],
  [297, 'Serialize and Deserialize Binary Tree', 'Trees', 'Hard', 'serialize-and-deserialize-binary-tree', true],

  // 8. Tries (4)
  [208, 'Implement Trie (Prefix Tree)', 'Tries', 'Medium', 'implement-trie-prefix-tree', true],
  [211, 'Design Add and Search Words Data Structure', 'Tries', 'Medium', 'design-add-and-search-words-data-structure', true],
  [2707, 'Extra Characters in a String', 'Tries', 'Medium', 'extra-characters-in-a-string', false],
  [212, 'Word Search II', 'Tries', 'Hard', 'word-search-ii', true],

  // 9. Backtracking (17)
  [1863, 'Sum of All Subsets XOR Total', 'Backtracking', 'Easy', 'sum-of-all-subset-xor-totals', false],
  [78, 'Subsets', 'Backtracking', 'Medium', 'subsets', true],
  [39, 'Combination Sum', 'Backtracking', 'Medium', 'combination-sum', true],
  [40, 'Combination Sum II', 'Backtracking', 'Medium', 'combination-sum-ii', true],
  [77, 'Combinations', 'Backtracking', 'Medium', 'combinations', false],
  [46, 'Permutations', 'Backtracking', 'Medium', 'permutations', true],
  [90, 'Subsets II', 'Backtracking', 'Medium', 'subsets-ii', true],
  [47, 'Permutations II', 'Backtracking', 'Medium', 'permutations-ii', false],
  [22, 'Generate Parentheses', 'Backtracking', 'Medium', 'generate-parentheses', true],
  [79, 'Word Search', 'Backtracking', 'Medium', 'word-search', true],
  [131, 'Palindrome Partitioning', 'Backtracking', 'Medium', 'palindrome-partitioning', true],
  [17, 'Letter Combinations of a Phone Number', 'Backtracking', 'Medium', 'letter-combinations-of-a-phone-number', true],
  [473, 'Matchsticks to Square', 'Backtracking', 'Medium', 'matchsticks-to-square', false],
  [698, 'Partition to K Equal Sum Subsets', 'Backtracking', 'Medium', 'partition-to-k-equal-sum-subsets', false],
  [51, 'N-Queens', 'Backtracking', 'Hard', 'n-queens', true],
  [52, 'N Queens II', 'Backtracking', 'Hard', 'n-queens-ii', false],
  [140, 'Word Break II', 'Backtracking', 'Hard', 'word-break-ii', false],

  // 10. Heap / Priority Queue (12)
  [703, 'Kth Largest Element in a Stream', 'Heap / Priority Queue', 'Easy', 'kth-largest-element-in-a-stream', true],
  [1046, 'Last Stone Weight', 'Heap / Priority Queue', 'Easy', 'last-stone-weight', true],
  [973, 'K Closest Points to Origin', 'Heap / Priority Queue', 'Medium', 'k-closest-points-to-origin', true],
  [215, 'Kth Largest Element in an Array', 'Heap / Priority Queue', 'Medium', 'kth-largest-element-in-an-array', true],
  [621, 'Task Scheduler', 'Heap / Priority Queue', 'Medium', 'task-scheduler', true],
  [355, 'Design Twitter', 'Heap / Priority Queue', 'Medium', 'design-twitter', true],
  [1834, 'Single Threaded CPU', 'Heap / Priority Queue', 'Medium', 'single-threaded-cpu', false],
  [767, 'Reorganize String', 'Heap / Priority Queue', 'Medium', 'reorganize-string', false],
  [1405, 'Longest Happy String', 'Heap / Priority Queue', 'Medium', 'longest-happy-string', false],
  [1094, 'Car Pooling', 'Heap / Priority Queue', 'Medium', 'car-pooling', false],
  [295, 'Find Median from Data Stream', 'Heap / Priority Queue', 'Hard', 'find-median-from-data-stream', true],
  [502, 'IPO', 'Heap / Priority Queue', 'Hard', 'ipo', false],

  // 11. Graphs (21)
  [463, 'Island Perimeter', 'Graphs', 'Easy', 'island-perimeter', false],
  [953, 'Verifying An Alien Dictionary', 'Graphs', 'Easy', 'verifying-an-alien-dictionary', false],
  [997, 'Find the Town Judge', 'Graphs', 'Easy', 'find-the-town-judge', false],
  [200, 'Number of Islands', 'Graphs', 'Medium', 'number-of-islands', true],
  [695, 'Max Area of Island', 'Graphs', 'Medium', 'max-area-of-island', true],
  [133, 'Clone Graph', 'Graphs', 'Medium', 'clone-graph', true],
  [286, 'Walls and Gates', 'Graphs', 'Medium', 'walls-and-gates', true, true],
  [994, 'Rotting Oranges', 'Graphs', 'Medium', 'rotting-oranges', true],
  [417, 'Pacific Atlantic Water Flow', 'Graphs', 'Medium', 'pacific-atlantic-water-flow', true],
  [130, 'Surrounded Regions', 'Graphs', 'Medium', 'surrounded-regions', true],
  [752, 'Open The Lock', 'Graphs', 'Medium', 'open-the-lock', false],
  [207, 'Course Schedule', 'Graphs', 'Medium', 'course-schedule', true],
  [210, 'Course Schedule II', 'Graphs', 'Medium', 'course-schedule-ii', true],
  [261, 'Graph Valid Tree', 'Graphs', 'Medium', 'graph-valid-tree', true, true],
  [1462, 'Course Schedule IV', 'Graphs', 'Medium', 'course-schedule-iv', false],
  [323, 'Number of Connected Components in an Undirected Graph', 'Graphs', 'Medium', 'number-of-connected-components-in-an-undirected-graph', true, true],
  [684, 'Redundant Connection', 'Graphs', 'Medium', 'redundant-connection', true],
  [721, 'Accounts Merge', 'Graphs', 'Medium', 'accounts-merge', false],
  [399, 'Evaluate Division', 'Graphs', 'Medium', 'evaluate-division', false],
  [310, 'Minimum Height Trees', 'Graphs', 'Medium', 'minimum-height-trees', false],
  [127, 'Word Ladder', 'Graphs', 'Hard', 'word-ladder', true],

  // 12. Advanced Graphs (10)
  [1631, 'Path with Minimum Effort', 'Advanced Graphs', 'Medium', 'path-with-minimum-effort', false],
  [743, 'Network Delay Time', 'Advanced Graphs', 'Medium', 'network-delay-time', true],
  [332, 'Reconstruct Itinerary', 'Advanced Graphs', 'Hard', 'reconstruct-itinerary', true],
  [1584, 'Min Cost to Connect All Points', 'Advanced Graphs', 'Medium', 'min-cost-to-connect-all-points', true],
  [778, 'Swim in Rising Water', 'Advanced Graphs', 'Hard', 'swim-in-rising-water', true],
  [269, 'Alien Dictionary', 'Advanced Graphs', 'Hard', 'alien-dictionary', true, true],
  [787, 'Cheapest Flights Within K Stops', 'Advanced Graphs', 'Medium', 'cheapest-flights-within-k-stops', true],
  [1489, 'Find Critical and Pseudo Critical Edges in Minimum Spanning Tree', 'Advanced Graphs', 'Hard', 'find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree', false],
  [2392, 'Build a Matrix With Conditions', 'Advanced Graphs', 'Hard', 'build-a-matrix-with-conditions', false],
  [2709, 'Greatest Common Divisor Traversal', 'Advanced Graphs', 'Hard', 'greatest-common-divisor-traversal', false],

  // 13. 1-D Dynamic Programming (17)
  [70, 'Climbing Stairs', '1-D Dynamic Programming', 'Easy', 'climbing-stairs', true],
  [746, 'Min Cost Climbing Stairs', '1-D Dynamic Programming', 'Easy', 'min-cost-climbing-stairs', true],
  [1137, 'N-th Tribonacci Number', '1-D Dynamic Programming', 'Easy', 'n-th-tribonacci-number', false],
  [198, 'House Robber', '1-D Dynamic Programming', 'Medium', 'house-robber', true],
  [213, 'House Robber II', '1-D Dynamic Programming', 'Medium', 'house-robber-ii', true],
  [5, 'Longest Palindromic Substring', '1-D Dynamic Programming', 'Medium', 'longest-palindromic-substring', true],
  [647, 'Palindromic Substrings', '1-D Dynamic Programming', 'Medium', 'palindromic-substrings', true],
  [91, 'Decode Ways', '1-D Dynamic Programming', 'Medium', 'decode-ways', true],
  [322, 'Coin Change', '1-D Dynamic Programming', 'Medium', 'coin-change', true],
  [152, 'Maximum Product Subarray', '1-D Dynamic Programming', 'Medium', 'maximum-product-subarray', true],
  [139, 'Word Break', '1-D Dynamic Programming', 'Medium', 'word-break', true],
  [300, 'Longest Increasing Subsequence', '1-D Dynamic Programming', 'Medium', 'longest-increasing-subsequence', true],
  [416, 'Partition Equal Subset Sum', '1-D Dynamic Programming', 'Medium', 'partition-equal-subset-sum', true],
  [377, 'Combination Sum IV', '1-D Dynamic Programming', 'Medium', 'combination-sum-iv', false],
  [279, 'Perfect Squares', '1-D Dynamic Programming', 'Medium', 'perfect-squares', false],
  [343, 'Integer Break', '1-D Dynamic Programming', 'Medium', 'integer-break', false],
  [1406, 'Stone Game III', '1-D Dynamic Programming', 'Hard', 'stone-game-iii', false],

  // 14. 2-D Dynamic Programming (16)
  [62, 'Unique Paths', '2-D Dynamic Programming', 'Medium', 'unique-paths', true],
  [63, 'Unique Paths II', '2-D Dynamic Programming', 'Medium', 'unique-paths-ii', false],
  [64, 'Minimum Path Sum', '2-D Dynamic Programming', 'Medium', 'minimum-path-sum', false],
  [1143, 'Longest Common Subsequence', '2-D Dynamic Programming', 'Medium', 'longest-common-subsequence', true],
  [1049, 'Last Stone Weight II', '2-D Dynamic Programming', 'Medium', 'last-stone-weight-ii', false],
  [309, 'Best Time to Buy and Sell Stock with Cooldown', '2-D Dynamic Programming', 'Medium', 'best-time-to-buy-and-sell-stock-with-cooldown', true],
  [518, 'Coin Change II', '2-D Dynamic Programming', 'Medium', 'coin-change-ii', true],
  [494, 'Target Sum', '2-D Dynamic Programming', 'Medium', 'target-sum', true],
  [97, 'Interleaving String', '2-D Dynamic Programming', 'Medium', 'interleaving-string', true],
  [877, 'Stone Game', '2-D Dynamic Programming', 'Medium', 'stone-game', false],
  [1140, 'Stone Game II', '2-D Dynamic Programming', 'Medium', 'stone-game-ii', false],
  [329, 'Longest Increasing Path in a Matrix', '2-D Dynamic Programming', 'Hard', 'longest-increasing-path-in-a-matrix', true],
  [115, 'Distinct Subsequences', '2-D Dynamic Programming', 'Hard', 'distinct-subsequences', true],
  [72, 'Edit Distance', '2-D Dynamic Programming', 'Medium', 'edit-distance', true],
  [312, 'Burst Balloons', '2-D Dynamic Programming', 'Hard', 'burst-balloons', true],
  [10, 'Regular Expression Matching', '2-D Dynamic Programming', 'Hard', 'regular-expression-matching', true],

  // 15. Greedy (14)
  [860, 'Lemonade Change', 'Greedy', 'Easy', 'lemonade-change', false],
  [53, 'Maximum Subarray', 'Greedy', 'Medium', 'maximum-subarray', true],
  [918, 'Maximum Sum Circular Subarray', 'Greedy', 'Medium', 'maximum-sum-circular-subarray', false],
  [978, 'Longest Turbulent Subarray', 'Greedy', 'Medium', 'longest-turbulent-subarray', false],
  [55, 'Jump Game', 'Greedy', 'Medium', 'jump-game', true],
  [45, 'Jump Game II', 'Greedy', 'Medium', 'jump-game-ii', true],
  [1871, 'Jump Game VII', 'Greedy', 'Medium', 'jump-game-vii', false],
  [134, 'Gas Station', 'Greedy', 'Medium', 'gas-station', true],
  [846, 'Hand of Straights', 'Greedy', 'Medium', 'hand-of-straights', true],
  [649, 'Dota2 Senate', 'Greedy', 'Medium', 'dota2-senate', false],
  [1899, 'Merge Triplets to Form Target Triplet', 'Greedy', 'Medium', 'merge-triplets-to-form-target-triplet', true],
  [763, 'Partition Labels', 'Greedy', 'Medium', 'partition-labels', true],
  [678, 'Valid Parenthesis String', 'Greedy', 'Medium', 'valid-parenthesis-string', true],
  [135, 'Candy', 'Greedy', 'Hard', 'candy', false],

  // 16. Intervals (7)
  [57, 'Insert Interval', 'Intervals', 'Medium', 'insert-interval', true],
  [56, 'Merge Intervals', 'Intervals', 'Medium', 'merge-intervals', true],
  [435, 'Non-overlapping Intervals', 'Intervals', 'Medium', 'non-overlapping-intervals', true],
  [252, 'Meeting Rooms', 'Intervals', 'Easy', 'meeting-rooms', true, true],
  [253, 'Meeting Rooms II', 'Intervals', 'Medium', 'meeting-rooms-ii', true, true],
  [2402, 'Meeting Rooms III', 'Intervals', 'Hard', 'meeting-rooms-iii', false],
  [1851, 'Minimum Interval to Include Each Query', 'Intervals', 'Hard', 'minimum-interval-to-include-each-query', true],

  // 17. Bit Manipulation (10)
  [136, 'Single Number', 'Bit Manipulation', 'Easy', 'single-number', true],
  [191, 'Number of 1 Bits', 'Bit Manipulation', 'Easy', 'number-of-1-bits', true],
  [338, 'Counting Bits', 'Bit Manipulation', 'Easy', 'counting-bits', true],
  [67, 'Add Binary', 'Bit Manipulation', 'Easy', 'add-binary', false],
  [190, 'Reverse Bits', 'Bit Manipulation', 'Easy', 'reverse-bits', true],
  [268, 'Missing Number', 'Bit Manipulation', 'Easy', 'missing-number', true],
  [371, 'Sum of Two Integers', 'Bit Manipulation', 'Medium', 'sum-of-two-integers', true],
  [7, 'Reverse Integer', 'Bit Manipulation', 'Medium', 'reverse-integer', true],
  [201, 'Bitwise AND of Numbers Range', 'Bit Manipulation', 'Medium', 'bitwise-and-of-numbers-range', false],
  [3133, 'Minimum Array End', 'Bit Manipulation', 'Medium', 'minimum-array-end', false],

  // 18. Math & Geometry (13)
  [168, 'Excel Sheet Column Title', 'Math & Geometry', 'Easy', 'excel-sheet-column-title', false],
  [1071, 'Greatest Common Divisor of Strings', 'Math & Geometry', 'Easy', 'greatest-common-divisor-of-strings', false],
  [2807, 'Insert Greatest Common Divisors in Linked List', 'Math & Geometry', 'Medium', 'insert-greatest-common-divisors-in-linked-list', false],
  [867, 'Transpose Matrix', 'Math & Geometry', 'Easy', 'transpose-matrix', false],
  [48, 'Rotate Image', 'Math & Geometry', 'Medium', 'rotate-image', true],
  [54, 'Spiral Matrix', 'Math & Geometry', 'Medium', 'spiral-matrix', true],
  [73, 'Set Matrix Zeroes', 'Math & Geometry', 'Medium', 'set-matrix-zeroes', true],
  [202, 'Happy Number', 'Math & Geometry', 'Easy', 'happy-number', true],
  [66, 'Plus One', 'Math & Geometry', 'Easy', 'plus-one', true],
  [13, 'Roman to Integer', 'Math & Geometry', 'Easy', 'roman-to-integer', false],
  [50, 'Pow(x, n)', 'Math & Geometry', 'Medium', 'powx-n', true],
  [43, 'Multiply Strings', 'Math & Geometry', 'Medium', 'multiply-strings', true],
  [2013, 'Detect Squares', 'Math & Geometry', 'Medium', 'detect-squares', true],
];

function toProblem(
  [lcNumber, title, topic, difficulty, slug, , isPremium]: ProblemTuple,
  idx: number
): NeetCodeProblem {
  return {
    id: slug,
    number: idx + 1,
    lcNumber,
    title,
    topic,
    difficulty,
    slug,
    ...(isPremium ? { isPremium: true } : {}),
  };
}

export const NEETCODE_250_PROBLEMS: NeetCodeProblem[] = RAW_NEETCODE_250.map(toProblem);

export const NEETCODE_150_PROBLEMS: NeetCodeProblem[] = RAW_NEETCODE_250.filter(
  ([, , , , , in150]) => in150
).map(toProblem);

/** Return the canonical LeetCode problem URL for a NeetCode entry. */
export function getLeetCodeUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}

/** Deterministic UUID keyed by LeetCode number so Supabase row IDs remain order-independent. */
export function getNeetCodeRowId(lcNumber: number): string {
  return `00000150-0000-4000-8000-${String(lcNumber).padStart(12, '0')}`;
}
