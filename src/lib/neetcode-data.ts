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
  number: number; // 1..150 canonical NeetCode sequence
  lcNumber: number; // LeetCode problem number
  title: string;
  topic: NeetCodeTopic;
  difficulty: ProblemDifficulty;
  slug: string;
  isPremium?: boolean;
}

type ProblemTuple = [
  number: number,
  lcNumber: number,
  title: string,
  topic: NeetCodeTopic,
  difficulty: ProblemDifficulty,
  slug: string,
  isPremium?: boolean
];

const RAW_NEETCODE_150: ProblemTuple[] = [
  // 1. Arrays & Hashing (9)
  [1, 217, 'Contains Duplicate', 'Arrays & Hashing', 'Easy', 'contains-duplicate'],
  [2, 242, 'Valid Anagram', 'Arrays & Hashing', 'Easy', 'valid-anagram'],
  [3, 1, 'Two Sum', 'Arrays & Hashing', 'Easy', 'two-sum'],
  [4, 49, 'Group Anagrams', 'Arrays & Hashing', 'Medium', 'group-anagrams'],
  [5, 347, 'Top K Frequent Elements', 'Arrays & Hashing', 'Medium', 'top-k-frequent-elements'],
  [6, 271, 'Encode and Decode Strings', 'Arrays & Hashing', 'Medium', 'encode-and-decode-strings', true],
  [7, 238, 'Product of Array Except Self', 'Arrays & Hashing', 'Medium', 'product-of-array-except-self'],
  [8, 36, 'Valid Sudoku', 'Arrays & Hashing', 'Medium', 'valid-sudoku'],
  [9, 128, 'Longest Consecutive Sequence', 'Arrays & Hashing', 'Medium', 'longest-consecutive-sequence'],

  // 2. Two Pointers (5)
  [10, 125, 'Valid Palindrome', 'Two Pointers', 'Easy', 'valid-palindrome'],
  [11, 167, 'Two Sum II - Input Array Is Sorted', 'Two Pointers', 'Medium', 'two-sum-ii-input-array-is-sorted'],
  [12, 15, '3Sum', 'Two Pointers', 'Medium', '3sum'],
  [13, 11, 'Container With Most Water', 'Two Pointers', 'Medium', 'container-with-most-water'],
  [14, 42, 'Trapping Rain Water', 'Two Pointers', 'Hard', 'trapping-rain-water'],

  // 3. Sliding Window (6)
  [15, 121, 'Best Time to Buy and Sell Stock', 'Sliding Window', 'Easy', 'best-time-to-buy-and-sell-stock'],
  [16, 3, 'Longest Substring Without Repeating Characters', 'Sliding Window', 'Medium', 'longest-substring-without-repeating-characters'],
  [17, 424, 'Longest Repeating Character Replacement', 'Sliding Window', 'Medium', 'longest-repeating-character-replacement'],
  [18, 567, 'Permutation in String', 'Sliding Window', 'Medium', 'permutation-in-string'],
  [19, 76, 'Minimum Window Substring', 'Sliding Window', 'Hard', 'minimum-window-substring'],
  [20, 239, 'Sliding Window Maximum', 'Sliding Window', 'Hard', 'sliding-window-maximum'],

  // 4. Binary Search (7)
  [21, 704, 'Binary Search', 'Binary Search', 'Easy', 'binary-search'],
  [22, 74, 'Search a 2D Matrix', 'Binary Search', 'Medium', 'search-a-2d-matrix'],
  [23, 875, 'Koko Eating Bananas', 'Binary Search', 'Medium', 'koko-eating-bananas'],
  [24, 153, 'Find Minimum in Rotated Sorted Array', 'Binary Search', 'Medium', 'find-minimum-in-rotated-sorted-array'],
  [25, 33, 'Search in Rotated Sorted Array', 'Binary Search', 'Medium', 'search-in-rotated-sorted-array'],
  [26, 981, 'Time Based Key-Value Store', 'Binary Search', 'Medium', 'time-based-key-value-store'],
  [27, 4, 'Median of Two Sorted Arrays', 'Binary Search', 'Hard', 'median-of-two-sorted-arrays'],

  // 5. Linked List (11)
  [28, 206, 'Reverse Linked List', 'Linked List', 'Easy', 'reverse-linked-list'],
  [29, 21, 'Merge Two Sorted Lists', 'Linked List', 'Easy', 'merge-two-sorted-lists'],
  [30, 141, 'Linked List Cycle', 'Linked List', 'Easy', 'linked-list-cycle'],
  [31, 143, 'Reorder List', 'Linked List', 'Medium', 'reorder-list'],
  [32, 19, 'Remove Nth Node From End of List', 'Linked List', 'Medium', 'remove-nth-node-from-end-of-list'],
  [33, 138, 'Copy List with Random Pointer', 'Linked List', 'Medium', 'copy-list-with-random-pointer'],
  [34, 2, 'Add Two Numbers', 'Linked List', 'Medium', 'add-two-numbers'],
  [35, 287, 'Find the Duplicate Number', 'Linked List', 'Medium', 'find-the-duplicate-number'],
  [36, 146, 'LRU Cache', 'Linked List', 'Medium', 'lru-cache'],
  [37, 23, 'Merge K Sorted Lists', 'Linked List', 'Hard', 'merge-k-sorted-lists'],
  [38, 25, 'Reverse Nodes in k-Group', 'Linked List', 'Hard', 'reverse-nodes-in-k-group'],

  // 6. Stack (6)
  [39, 20, 'Valid Parentheses', 'Stack', 'Easy', 'valid-parentheses'],
  [40, 155, 'Min Stack', 'Stack', 'Medium', 'min-stack'],
  [41, 150, 'Evaluate Reverse Polish Notation', 'Stack', 'Medium', 'evaluate-reverse-polish-notation'],
  [42, 739, 'Daily Temperatures', 'Stack', 'Medium', 'daily-temperatures'],
  [43, 853, 'Car Fleet', 'Stack', 'Medium', 'car-fleet'],
  [44, 84, 'Largest Rectangle in Histogram', 'Stack', 'Hard', 'largest-rectangle-in-histogram'],

  // 7. Trees (15)
  [45, 226, 'Invert Binary Tree', 'Trees', 'Easy', 'invert-binary-tree'],
  [46, 104, 'Maximum Depth of Binary Tree', 'Trees', 'Easy', 'maximum-depth-of-binary-tree'],
  [47, 543, 'Diameter of Binary Tree', 'Trees', 'Easy', 'diameter-of-binary-tree'],
  [48, 110, 'Balanced Binary Tree', 'Trees', 'Easy', 'balanced-binary-tree'],
  [49, 100, 'Same Tree', 'Trees', 'Easy', 'same-tree'],
  [50, 572, 'Subtree of Another Tree', 'Trees', 'Easy', 'subtree-of-another-tree'],
  [51, 235, 'Lowest Common Ancestor of a Binary Search Tree', 'Trees', 'Medium', 'lowest-common-ancestor-of-a-binary-search-tree'],
  [52, 102, 'Binary Tree Level Order Traversal', 'Trees', 'Medium', 'binary-tree-level-order-traversal'],
  [53, 199, 'Binary Tree Right Side View', 'Trees', 'Medium', 'binary-tree-right-side-view'],
  [54, 1448, 'Count Good Nodes in Binary Tree', 'Trees', 'Medium', 'count-good-nodes-in-binary-tree'],
  [55, 98, 'Validate Binary Search Tree', 'Trees', 'Medium', 'validate-binary-search-tree'],
  [56, 230, 'Kth Smallest Element in a BST', 'Trees', 'Medium', 'kth-smallest-element-in-a-bst'],
  [57, 105, 'Construct Binary Tree from Preorder and Inorder Traversal', 'Trees', 'Medium', 'construct-binary-tree-from-preorder-and-inorder-traversal'],
  [58, 124, 'Binary Tree Maximum Path Sum', 'Trees', 'Hard', 'binary-tree-maximum-path-sum'],
  [59, 297, 'Serialize and Deserialize Binary Tree', 'Trees', 'Hard', 'serialize-and-deserialize-binary-tree'],

  // 8. Tries (3)
  [60, 208, 'Implement Trie (Prefix Tree)', 'Tries', 'Medium', 'implement-trie-prefix-tree'],
  [61, 211, 'Design Add and Search Words Data Structure', 'Tries', 'Medium', 'design-add-and-search-words-data-structure'],
  [62, 212, 'Word Search II', 'Tries', 'Hard', 'word-search-ii'],

  // 9. Backtracking (10)
  [63, 78, 'Subsets', 'Backtracking', 'Medium', 'subsets'],
  [64, 39, 'Combination Sum', 'Backtracking', 'Medium', 'combination-sum'],
  [65, 40, 'Combination Sum II', 'Backtracking', 'Medium', 'combination-sum-ii'],
  [66, 46, 'Permutations', 'Backtracking', 'Medium', 'permutations'],
  [67, 90, 'Subsets II', 'Backtracking', 'Medium', 'subsets-ii'],
  [68, 22, 'Generate Parentheses', 'Backtracking', 'Medium', 'generate-parentheses'],
  [69, 79, 'Word Search', 'Backtracking', 'Medium', 'word-search'],
  [70, 131, 'Palindrome Partitioning', 'Backtracking', 'Medium', 'palindrome-partitioning'],
  [71, 17, 'Letter Combinations of a Phone Number', 'Backtracking', 'Medium', 'letter-combinations-of-a-phone-number'],
  [72, 51, 'N-Queens', 'Backtracking', 'Hard', 'n-queens'],

  // 10. Heap / Priority Queue (7)
  [73, 703, 'Kth Largest Element in a Stream', 'Heap / Priority Queue', 'Easy', 'kth-largest-element-in-a-stream'],
  [74, 1046, 'Last Stone Weight', 'Heap / Priority Queue', 'Easy', 'last-stone-weight'],
  [75, 973, 'K Closest Points to Origin', 'Heap / Priority Queue', 'Medium', 'k-closest-points-to-origin'],
  [76, 215, 'Kth Largest Element in an Array', 'Heap / Priority Queue', 'Medium', 'kth-largest-element-in-an-array'],
  [77, 621, 'Task Scheduler', 'Heap / Priority Queue', 'Medium', 'task-scheduler'],
  [78, 355, 'Design Twitter', 'Heap / Priority Queue', 'Medium', 'design-twitter'],
  [79, 295, 'Find Median from Data Stream', 'Heap / Priority Queue', 'Hard', 'find-median-from-data-stream'],

  // 11. Graphs (13)
  [80, 200, 'Number of Islands', 'Graphs', 'Medium', 'number-of-islands'],
  [81, 695, 'Max Area of Island', 'Graphs', 'Medium', 'max-area-of-island'],
  [82, 133, 'Clone Graph', 'Graphs', 'Medium', 'clone-graph'],
  [83, 286, 'Walls and Gates', 'Graphs', 'Medium', 'walls-and-gates', true],
  [84, 994, 'Rotting Oranges', 'Graphs', 'Medium', 'rotting-oranges'],
  [85, 417, 'Pacific Atlantic Water Flow', 'Graphs', 'Medium', 'pacific-atlantic-water-flow'],
  [86, 130, 'Surrounded Regions', 'Graphs', 'Medium', 'surrounded-regions'],
  [87, 207, 'Course Schedule', 'Graphs', 'Medium', 'course-schedule'],
  [88, 210, 'Course Schedule II', 'Graphs', 'Medium', 'course-schedule-ii'],
  [89, 261, 'Graph Valid Tree', 'Graphs', 'Medium', 'graph-valid-tree', true],
  [90, 323, 'Number of Connected Components in an Undirected Graph', 'Graphs', 'Medium', 'number-of-connected-components-in-an-undirected-graph', true],
  [91, 684, 'Redundant Connection', 'Graphs', 'Medium', 'redundant-connection'],
  [92, 127, 'Word Ladder', 'Graphs', 'Hard', 'word-ladder'],

  // 12. Advanced Graphs (6)
  [93, 743, 'Network Delay Time', 'Advanced Graphs', 'Medium', 'network-delay-time'],
  [94, 332, 'Reconstruct Itinerary', 'Advanced Graphs', 'Hard', 'reconstruct-itinerary'],
  [95, 1584, 'Min Cost to Connect All Points', 'Advanced Graphs', 'Medium', 'min-cost-to-connect-all-points'],
  [96, 778, 'Swim in Rising Water', 'Advanced Graphs', 'Hard', 'swim-in-rising-water'],
  [97, 269, 'Alien Dictionary', 'Advanced Graphs', 'Hard', 'alien-dictionary', true],
  [98, 787, 'Cheapest Flights Within K Stops', 'Advanced Graphs', 'Medium', 'cheapest-flights-within-k-stops'],

  // 13. 1-D Dynamic Programming (12)
  [99, 70, 'Climbing Stairs', '1-D Dynamic Programming', 'Easy', 'climbing-stairs'],
  [100, 746, 'Min Cost Climbing Stairs', '1-D Dynamic Programming', 'Easy', 'min-cost-climbing-stairs'],
  [101, 198, 'House Robber', '1-D Dynamic Programming', 'Medium', 'house-robber'],
  [102, 213, 'House Robber II', '1-D Dynamic Programming', 'Medium', 'house-robber-ii'],
  [103, 5, 'Longest Palindromic Substring', '1-D Dynamic Programming', 'Medium', 'longest-palindromic-substring'],
  [104, 647, 'Palindromic Substrings', '1-D Dynamic Programming', 'Medium', 'palindromic-substrings'],
  [105, 91, 'Decode Ways', '1-D Dynamic Programming', 'Medium', 'decode-ways'],
  [106, 322, 'Coin Change', '1-D Dynamic Programming', 'Medium', 'coin-change'],
  [107, 152, 'Maximum Product Subarray', '1-D Dynamic Programming', 'Medium', 'maximum-product-subarray'],
  [108, 139, 'Word Break', '1-D Dynamic Programming', 'Medium', 'word-break'],
  [109, 300, 'Longest Increasing Subsequence', '1-D Dynamic Programming', 'Medium', 'longest-increasing-subsequence'],
  [110, 416, 'Partition Equal Subset Sum', '1-D Dynamic Programming', 'Medium', 'partition-equal-subset-sum'],

  // 14. 2-D Dynamic Programming (11)
  [111, 62, 'Unique Paths', '2-D Dynamic Programming', 'Medium', 'unique-paths'],
  [112, 1143, 'Longest Common Subsequence', '2-D Dynamic Programming', 'Medium', 'longest-common-subsequence'],
  [113, 309, 'Best Time to Buy and Sell Stock with Cooldown', '2-D Dynamic Programming', 'Medium', 'best-time-to-buy-and-sell-stock-with-cooldown'],
  [114, 518, 'Coin Change II', '2-D Dynamic Programming', 'Medium', 'coin-change-ii'],
  [115, 494, 'Target Sum', '2-D Dynamic Programming', 'Medium', 'target-sum'],
  [116, 97, 'Interleaving String', '2-D Dynamic Programming', 'Medium', 'interleaving-string'],
  [117, 329, 'Longest Increasing Path in a Matrix', '2-D Dynamic Programming', 'Hard', 'longest-increasing-path-in-a-matrix'],
  [118, 115, 'Distinct Subsequences', '2-D Dynamic Programming', 'Hard', 'distinct-subsequences'],
  [119, 72, 'Edit Distance', '2-D Dynamic Programming', 'Medium', 'edit-distance'],
  [120, 312, 'Burst Balloons', '2-D Dynamic Programming', 'Hard', 'burst-balloons'],
  [121, 10, 'Regular Expression Matching', '2-D Dynamic Programming', 'Hard', 'regular-expression-matching'],

  // 15. Greedy (8)
  [122, 53, 'Maximum Subarray', 'Greedy', 'Medium', 'maximum-subarray'],
  [123, 55, 'Jump Game', 'Greedy', 'Medium', 'jump-game'],
  [124, 45, 'Jump Game II', 'Greedy', 'Medium', 'jump-game-ii'],
  [125, 134, 'Gas Station', 'Greedy', 'Medium', 'gas-station'],
  [126, 846, 'Hand of Straights', 'Greedy', 'Medium', 'hand-of-straights'],
  [127, 1899, 'Merge Triplets to Form Target Triplet', 'Greedy', 'Medium', 'merge-triplets-to-form-target-triplet'],
  [128, 763, 'Partition Labels', 'Greedy', 'Medium', 'partition-labels'],
  [129, 678, 'Valid Parenthesis String', 'Greedy', 'Medium', 'valid-parenthesis-string'],

  // 16. Intervals (6)
  [130, 57, 'Insert Interval', 'Intervals', 'Medium', 'insert-interval'],
  [131, 56, 'Merge Intervals', 'Intervals', 'Medium', 'merge-intervals'],
  [132, 435, 'Non-overlapping Intervals', 'Intervals', 'Medium', 'non-overlapping-intervals'],
  [133, 252, 'Meeting Rooms', 'Intervals', 'Easy', 'meeting-rooms', true],
  [134, 253, 'Meeting Rooms II', 'Intervals', 'Medium', 'meeting-rooms-ii', true],
  [135, 1851, 'Minimum Interval to Include Each Query', 'Intervals', 'Hard', 'minimum-interval-to-include-each-query'],

  // 17. Bit Manipulation (7)
  [136, 136, 'Single Number', 'Bit Manipulation', 'Easy', 'single-number'],
  [137, 191, 'Number of 1 Bits', 'Bit Manipulation', 'Easy', 'number-of-1-bits'],
  [138, 338, 'Counting Bits', 'Bit Manipulation', 'Easy', 'counting-bits'],
  [139, 190, 'Reverse Bits', 'Bit Manipulation', 'Easy', 'reverse-bits'],
  [140, 268, 'Missing Number', 'Bit Manipulation', 'Easy', 'missing-number'],
  [141, 371, 'Sum of Two Integers', 'Bit Manipulation', 'Medium', 'sum-of-two-integers'],
  [142, 7, 'Reverse Integer', 'Bit Manipulation', 'Medium', 'reverse-integer'],

  // 18. Math & Geometry (8)
  [143, 48, 'Rotate Image', 'Math & Geometry', 'Medium', 'rotate-image'],
  [144, 54, 'Spiral Matrix', 'Math & Geometry', 'Medium', 'spiral-matrix'],
  [145, 73, 'Set Matrix Zeroes', 'Math & Geometry', 'Medium', 'set-matrix-zeroes'],
  [146, 202, 'Happy Number', 'Math & Geometry', 'Easy', 'happy-number'],
  [147, 66, 'Plus One', 'Math & Geometry', 'Easy', 'plus-one'],
  [148, 50, 'Pow(x, n)', 'Math & Geometry', 'Medium', 'powx-n'],
  [149, 43, 'Multiply Strings', 'Math & Geometry', 'Medium', 'multiply-strings'],
  [150, 2013, 'Detect Squares', 'Math & Geometry', 'Medium', 'detect-squares'],
];

export const NEETCODE_150_PROBLEMS: NeetCodeProblem[] = RAW_NEETCODE_150.map(
  ([number, lcNumber, title, topic, difficulty, slug, isPremium]) => ({
    id: slug,
    number,
    lcNumber,
    title,
    topic,
    difficulty,
    slug,
    ...(isPremium ? { isPremium: true } : {}),
  })
);

/** Return the canonical LeetCode problem URL for a NeetCode 150 entry. */
export function getLeetCodeUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}

/** Deterministic UUID keyed by LeetCode number so Supabase row IDs remain order-independent. */
export function getNeetCodeRowId(lcNumber: number): string {
  return `00000150-0000-4000-8000-${String(lcNumber).padStart(12, '0')}`;
}
