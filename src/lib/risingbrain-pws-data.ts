import { NEETCODE_250_PROBLEMS, NeetCodeProblem } from './neetcode-data';
import { STRIVER_A2Z_PROBLEMS } from './striver-a2z-data';
import { DSA_31_PROBLEMS } from './dsa-31-data';
import { ProblemDifficulty } from './types';

export const RISINGBRAIN_PWS_TOPICS = [
  "Array",
  "Strings",
  "Binary Search",
  "Stack",
  "Queue",
  "Recursion",
  "Linked List",
  "Double Linked List",
  "HashMap",
  "Binary Tree",
  "Graph",
  "Heap",
  "Backtracking",
  "Greedy",
  "Dynamic Programming",
  "Trie",
  "Bit Manipulation",
] as const;

export type RisingBrainPwsTopic = (typeof RISINGBRAIN_PWS_TOPICS)[number];

type RisingBrainPwsTuple = [
  title: string,
  topic: RisingBrainPwsTopic,
  subtopic: string,
  difficulty: ProblemDifficulty,
  slug: string,
  rowHex: string,
  url: string,
  videoUrl: string,
  striverGfgKey: string
];

/** Deterministic UUID keyed by SHA-256 prefix of canonical ID under a dedicated RisingBrain namespace. */
export function getRisingBrainRowId(rowHex: string): string {
  return `00000b4a-0000-4000-8000-${rowHex}`;
}

// Verified exact matches between GFG-only RisingBrain entries and non-LeetCode Striver A2Z entries.
const GFG_TO_STRIVER_ID: Record<string, string> = {
  "0-1-knapsack-problem": "tuf-315",
  "aggressive-cows": "tuf-73",
  "articulation-point-1": "tuf-496",
  "bottom-view-of-binary-tree": "tuf-115",
  "fractional-knapsack-1587115620": "tuf-489",
  "implement-queue-using-array": "tuf-387",
  "implementing-dijkstra-set-1-adjacency-matrix": "tuf-520",
  "implementing-floyd-warshall2042": "tuf-522",
  "m-coloring-problem-1587115620": "tuf-869",
  "matrix-chain-multiplication0303": "tuf-327",
  "max-heap-implementation": "tuf-575",
  "merge-sort": "tuf-945",
  "min-heap-implementation": "tuf-576",
  "number-of-occurrence2259": "tuf-229",
  "quick-sort": "tuf-946",
  "rat-in-a-maze-problem": "tuf-872",
  "reverse-a-stack": "tuf-901",
  "search-in-linked-list-1664434326": "tuf-905",
  "subset-sum-problem-1611555638": "tuf-323",
  "subset-sum-problem2014": "tuf-323",
  "top-view-of-binary-tree": "tuf-124",
};

/** RisingBrain Pattern Wise Sheet (17 topics, 68 subtopics, 386 entries) with official LeetCode difficulties. */
const RAW_RISINGBRAIN_PWS: RisingBrainPwsTuple[] = [
  // Array (24)
  ["Two Sum II", "Array", "Two-Pointer", "Medium", "two-sum-ii-input-array-is-sorted", "", "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", "https://www.youtube.com/watch?v=o_fANlVBKuU&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2", ""],
  ["3Sum", "Array", "Two-Pointer", "Medium", "3sum", "", "https://leetcode.com/problems/3sum/", "https://www.youtube.com/watch?v=PShx8lzd8_E&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2&index=2", ""],
  ["Sort Colors", "Array", "Two-Pointer", "Medium", "sort-colors", "", "https://leetcode.com/problems/sort-colors/", "https://www.youtube.com/watch?v=E-txNhS9TnI&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2&index=3", ""],
  ["Move Zeroes", "Array", "Two-Pointer", "Easy", "move-zeroes", "", "https://leetcode.com/problems/move-zeroes/", "https://www.youtube.com/watch?v=kxibKXHbgVs&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2&index=4", ""],
  ["Container With Most Water", "Array", "Two-Pointer", "Medium", "container-with-most-water", "", "https://leetcode.com/problems/container-with-most-water/", "https://www.youtube.com/watch?v=eiYG5tDu_Ok&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2&index=5", ""],
  ["Trapping Rain Water", "Array", "Two-Pointer", "Hard", "trapping-rain-water", "", "https://leetcode.com/problems/trapping-rain-water/", "https://www.youtube.com/watch?v=uLCmHMPQo2M&list=PLvNVexrplJJzvtkPJ6tTZGqbwd5NlJBF2&index=6", ""],
  ["Maximum Sum Subarray of Size K", "Array", "Sliding Window", "Medium", "maximum-sum-of-distinct-subarrays-with-length-k", "", "https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/", "https://www.youtube.com/watch?v=dgjKO46bu3A&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=2", ""],
  ["Max Consecutive ones", "Array", "Sliding Window", "Easy", "max-consecutive-ones", "", "https://leetcode.com/problems/max-consecutive-ones/", "https://www.youtube.com/watch?v=-ge71216LWw&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=3", ""],
  ["Max Consecutive ones III", "Array", "Sliding Window", "Medium", "max-consecutive-ones-iii", "", "https://leetcode.com/problems/max-consecutive-ones-iii/", "https://www.youtube.com/watch?v=sVEFAIUmTuM&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=4", ""],
  ["Subarray Product Less Than K", "Array", "Sliding Window", "Medium", "subarray-product-less-than-k", "c41f27c5312a", "https://leetcode.com/problems/subarray-product-less-than-k/", "http://youtube.com/watch?v=-eEZskncDLc&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=5", ""],
  ["Sliding Window Maximum", "Array", "Sliding Window", "Hard", "sliding-window-maximum", "", "https://leetcode.com/problems/sliding-window-maximum/", "https://www.youtube.com/watch?v=e8iJPXS64MY&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=9", ""],
  ["Subarray with k distinct integers", "Array", "Sliding Window", "Hard", "subarrays-with-k-different-integers", "", "https://leetcode.com/problems/subarrays-with-k-different-integers/", "https://www.youtube.com/watch?v=fJNlpnYZpY8&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=8", ""],
  ["Fruits Into Baskets", "Array", "Sliding Window", "Medium", "fruit-into-baskets", "", "https://leetcode.com/problems/fruit-into-baskets/", "https://www.youtube.com/watch?v=kge_3sdDWfE&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=7", ""],
  ["Minimum Size Subarray Sum", "Array", "Sliding Window", "Medium", "minimum-size-subarray-sum", "", "https://leetcode.com/problems/minimum-size-subarray-sum/", "https://www.youtube.com/watch?v=A5XgKA7FDQE&list=PLvNVexrplJJyQTJ7a6sx3MzZjq1cR2geB&index=6", ""],
  ["Subarray Sum Equals K", "Array", "Prefix Sum", "Medium", "subarray-sum-equals-k", "", "https://leetcode.com/problems/subarray-sum-equals-k/", "https://www.youtube.com/watch?v=d2wUDNz_6iA&list=PLvNVexrplJJzc0FYDK1M7feNLJVSCV-cL&index=5", ""],
  ["Matrix Block Sum (Running Sum of 2D Array)", "Array", "Prefix Sum", "Medium", "matrix-block-sum", "41bb4b0c9e0e", "https://leetcode.com/problems/matrix-block-sum/", "https://www.youtube.com/watch?v=3hF88U-KHyY&list=PLvNVexrplJJzc0FYDK1M7feNLJVSCV-cL&index=4", ""],
  ["Product of Array Except Self", "Array", "Prefix Sum", "Medium", "product-of-array-except-self", "", "https://leetcode.com/problems/product-of-array-except-self/", "https://www.youtube.com/watch?v=I4zq1fXgugY&list=PLvNVexrplJJzc0FYDK1M7feNLJVSCV-cL&index=3", ""],
  ["Continuous Subarray Sum", "Array", "Prefix Sum", "Medium", "continuous-subarray-sum", "", "https://leetcode.com/problems/continuous-subarray-sum/", "https://www.youtube.com/watch?v=1EToqmJBNjY&list=PLvNVexrplJJzc0FYDK1M7feNLJVSCV-cL&index=2", ""],
  ["Subarray Sum Divisible by K", "Array", "Prefix Sum", "Medium", "subarray-sums-divisible-by-k", "", "https://leetcode.com/problems/subarray-sums-divisible-by-k/", "https://youtu.be/7IJdLmNJaSA?si=C0kzObuVWbuQvV4J", ""],
  ["Find Pivot Index", "Array", "Prefix Sum", "Easy", "find-pivot-index", "", "https://leetcode.com/problems/find-pivot-index/", "https://www.youtube.com/watch?v=WOivGAlWxlM&list=PLvNVexrplJJzc0FYDK1M7feNLJVSCV-cL", ""],
  ["Maximum Subarray", "Array", "Kadane’s Algorithm", "Medium", "maximum-subarray", "", "https://leetcode.com/problems/maximum-subarray/", "https://www.youtube.com/watch?v=CU_TwNzuttQ&list=PLvNVexrplJJy-eQ3PNGlfRN2IvC9VE_Zz&index=22", ""],
  ["Maximum Product Subarray", "Array", "Kadane’s Algorithm", "Medium", "maximum-product-subarray", "", "https://leetcode.com/problems/maximum-product-subarray/", "https://www.youtube.com/watch?v=JjxEFeNdOoE&list=PLvNVexrplJJy-eQ3PNGlfRN2IvC9VE_Zz&index=23", ""],
  ["Maximum Sum Circular Subarray", "Array", "Kadane’s Algorithm", "Medium", "maximum-sum-circular-subarray", "", "https://leetcode.com/problems/maximum-sum-circular-subarray/", "", ""],
  ["Maximum Absolute Sum of Any Subarray", "Array", "Kadane’s Algorithm", "Medium", "maximum-absolute-sum-of-any-subarray", "", "https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/", "", ""],

  // Strings (11)
  ["Reverse a String", "Strings", "Two-Pointer (Palindrome)", "Easy", "reverse-string", "", "https://leetcode.com/problems/reverse-string/", "", ""],
  ["Valid Palindrome", "Strings", "Two-Pointer (Palindrome)", "Easy", "valid-palindrome", "", "https://leetcode.com/problems/valid-palindrome/", "https://www.youtube.com/watch?v=L84y20axpIA", ""],
  ["Valid Palindrome II", "Strings", "Two-Pointer (Palindrome)", "Easy", "valid-palindrome-ii", "", "https://leetcode.com/problems/valid-palindrome-ii/", "https://youtu.be/lVFCrcWz7JA?si=1jKSZ9WWGjLwr7mS", ""],
  ["Longest Palindromic Substring", "Strings", "Two-Pointer (Palindrome)", "Medium", "longest-palindromic-substring", "", "https://leetcode.com/problems/longest-palindromic-substring/", "https://youtu.be/5MS14_6rSa8", ""],
  ["Palindromic Substrings", "Strings", "Two-Pointer (Palindrome)", "Medium", "palindromic-substrings", "", "https://leetcode.com/problems/palindromic-substrings/", "https://youtu.be/vb88HyMMbig", ""],
  ["Find All Anagrams in a String", "Strings", "Sliding Window (String)", "Medium", "find-all-anagrams-in-a-string", "", "https://leetcode.com/problems/find-all-anagrams-in-a-string/", "https://youtu.be/91SdYBHSvjE", ""],
  ["Longest Substring Without Repeating Characters", "Strings", "Sliding Window (String)", "Medium", "longest-substring-without-repeating-characters", "", "https://leetcode.com/problems/longest-substring-without-repeating-characters/", "https://youtu.be/92dMI4paQY4", ""],
  ["Longest Substring with K Uniques", "Strings", "Sliding Window (String)", "Medium", "longest-substring-with-at-most-k-distinct-characters", "", "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/", "https://youtu.be/Gsz_bGhI6v4", ""],
  ["Permutation in String", "Strings", "Sliding Window (String)", "Medium", "permutation-in-string", "", "https://leetcode.com/problems/permutation-in-string/", "https://youtu.be/7ZKe7P5bJbA", ""],
  ["Minimum Window Substring", "Strings", "Sliding Window (String)", "Hard", "minimum-window-substring", "", "https://leetcode.com/problems/minimum-window-substring/", "https://youtu.be/9w9xip122n8", ""],
  ["Substring with Concatenation of All Words", "Strings", "Sliding Window (String)", "Hard", "substring-with-concatenation-of-all-words", "", "https://leetcode.com/problems/substring-with-concatenation-of-all-words/", "", ""],

  // Binary Search (23)
  ["Binary Search", "Binary Search", "Classic Binary Search", "Easy", "binary-search", "", "https://leetcode.com/problems/binary-search/", "https://youtu.be/bjMOevaiZn0?si=1En1Sz8BoLlpg9LD", ""],
  ["Sqrt(x)", "Binary Search", "Classic Binary Search", "Easy", "sqrtx", "", "https://leetcode.com/problems/sqrtx/", "https://www.youtube.com/watch?v=-gUwj9ZSRn8&list=PLvNVexrplJJx8Fi1geIYySPo3L13-0ZJr&index=2", ""],
  ["Search Insert Position", "Binary Search", "Classic Binary Search", "Easy", "search-insert-position", "", "https://leetcode.com/problems/search-insert-position/", "https://youtu.be/wS0AAIfS2Yw?si=1lq_pLDcPf_x2vLG", ""],
  ["Search in Rotated Sorted Array", "Binary Search", "Classic Binary Search", "Medium", "search-in-rotated-sorted-array", "", "https://leetcode.com/problems/search-in-rotated-sorted-array/", "https://youtu.be/aFN2LrKg6i0?si=djEiRxbZse_2GViD", ""],
  ["Find Minimum in Rotated Sorted Array", "Binary Search", "Classic Binary Search", "Medium", "find-minimum-in-rotated-sorted-array", "", "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", "https://youtu.be/eDC6Pk-LQDw?si=ERs4FwLlwDkCSNMO", ""],
  ["Find Peak Element", "Binary Search", "Classic Binary Search", "Medium", "find-peak-element", "", "https://leetcode.com/problems/find-peak-element/", "https://youtu.be/NUnhHa47f-Q?si=S37zB8zQ2B2k5g6G", ""],
  ["Find First and Last Position of Element", "Binary Search", "Lower / Upper Bound", "Medium", "find-first-and-last-position-of-element-in-sorted-array", "", "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", "https://youtu.be/ThfrnBTyPNY?si=90O7yBlX6Yr_wtVm", ""],
  ["Find kth rotation", "Binary Search", "Lower / Upper Bound", "Medium", "rotate-array", "", "https://leetcode.com/problems/rotate-array/", "https://youtu.be/DuMn3EezZUo?si=-9wGWDwGLv-S7l7B", ""],
  ["Count Occurrences", "Binary Search", "Lower / Upper Bound", "Easy", "number-of-occurrence2259", "", "https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1", "https://youtu.be/m3a0NRGqrNg?si=XuI1aKVz4062Rn-u", "number-of-occurrence2259"],
  ["Ceiling in a Sorted Array", "Binary Search", "Lower / Upper Bound", "Easy", "rb-ceil-in-a-sorted-array", "fbd02c0e0331", "https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1", "https://youtu.be/jkqDSR_PUDs?si=9Qlu9PJWEW8xnZm_", ""],
  ["Floor in a Sorted Array", "Binary Search", "Lower / Upper Bound", "Easy", "rb-floor-in-a-sorted-array-1587115620", "0dd9d6df1033", "https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1", "https://youtu.be/jkqDSR_PUDs?si=9Qlu9PJWEW8xnZm_", ""],
  ["Koko Eating Bananas", "Binary Search", "Binary Search on Answers", "Medium", "koko-eating-bananas", "", "https://leetcode.com/problems/koko-eating-bananas/", "https://youtu.be/sPlRs126bFU?si=8mCShPyIVcIMUgPe", ""],
  ["Capacity To Ship Packages Within D Days", "Binary Search", "Binary Search on Answers", "Medium", "capacity-to-ship-packages-within-d-days", "", "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", "https://youtu.be/rJ1Ih0BLRW0?si=DUydKTlbeARqjYIC", ""],
  ["Min Speed to Arrive on Time", "Binary Search", "Binary Search on Answers", "Medium", "minimum-speed-to-arrive-on-time", "bd4b1b2144c2", "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/", "https://youtu.be/yhhfDh3TEzg?si=Z8m7CfU6inCkZUPk", ""],
  ["Aggressive cows", "Binary Search", "Binary Search on Answers", "Medium", "aggressive-cows", "", "https://www.geeksforgeeks.org/problems/aggressive-cows/1", "https://youtu.be/WMtvM9BrrM0?si=YbrPPUabxAyo7FQ9", "aggressive-cows"],
  ["Min number of days to make m bouquets", "Binary Search", "Binary Search on Answers", "Medium", "minimum-number-of-days-to-make-m-bouquets", "", "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", "https://youtu.be/n4F8Q5HV8RY?si=ijL3GyO4BO37r01X", ""],
  ["Magnetic Force Between Two Balls", "Binary Search", "Binary Search on Answers", "Medium", "magnetic-force-between-two-balls", "5a03b8513bcc", "https://leetcode.com/problems/magnetic-force-between-two-balls/", "https://www.youtube.com/watch?v=oAD4ctsWRpY", ""],
  ["Allocate Minimum Number of Pages", "Binary Search", "Binary Search on Answers", "Medium", "rb-allocate-minimum-number-of-pages0937", "b21949912471", "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1", "https://www.youtube.com/watch?v=Flewu6KqN54", ""],
  ["Split Array Largest Sum", "Binary Search", "Binary Search on Answers", "Hard", "split-array-largest-sum", "", "https://leetcode.com/problems/split-array-largest-sum/", "https://www.youtube.com/watch?v=nNlRAJ_jv_Y", ""],
  ["Search a 2D Matrix", "Binary Search", "Search in 2D Matrix", "Medium", "search-a-2d-matrix", "", "https://leetcode.com/problems/search-a-2d-matrix/", "https://www.youtube.com/watch?v=2jqTPmHyz8U", ""],
  ["Search a 2D Matrix II", "Binary Search", "Search in 2D Matrix", "Medium", "search-a-2d-matrix-ii", "", "https://leetcode.com/problems/search-a-2d-matrix-ii/", "https://www.youtube.com/watch?v=bNKpSXldPh4", ""],
  ["Kth Smallest Element in Sorted Matrix", "Binary Search", "Search in 2D Matrix", "Medium", "kth-smallest-element-in-a-sorted-matrix", "c86a0cbb6fbc", "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/", "https://www.youtube.com/watch?v=16YmDvztm8I", ""],
  ["Matrix Median", "Binary Search", "Search in 2D Matrix", "Hard", "rb-median-in-a-row-wise-sorted-matrix1527", "9fdf7879a326", "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1", "", ""],

  // Stack (32)
  ["Next Greater Element I", "Stack", "Monotonic Stack", "Easy", "next-greater-element-i", "", "https://leetcode.com/problems/next-greater-element-i/", "https://youtu.be/rfl_M3SuvIE", ""],
  ["Next Greater Element II", "Stack", "Monotonic Stack", "Medium", "next-greater-element-ii", "", "https://leetcode.com/problems/next-greater-element-ii/", "https://youtu.be/s0ly3pzYnVo", ""],
  ["Daily Temperatures", "Stack", "Monotonic Stack", "Medium", "daily-temperatures", "", "https://leetcode.com/problems/daily-temperatures/", "https://youtu.be/OQY4tbt_m6I", ""],
  ["Online Stock Span", "Stack", "Monotonic Stack", "Medium", "online-stock-span", "", "https://leetcode.com/problems/online-stock-span/", "https://youtu.be/6Izu3F3vibo", ""],
  ["Largest Rectangle in Histogram", "Stack", "Monotonic Stack", "Hard", "largest-rectangle-in-histogram", "", "https://leetcode.com/problems/largest-rectangle-in-histogram/", "https://youtu.be/OQJjh6AT00g", ""],
  ["Maximal Rectangle", "Stack", "Monotonic Stack", "Hard", "maximal-rectangle", "", "https://leetcode.com/problems/maximal-rectangle/", "https://youtu.be/9BsmRHimO1I", ""],
  ["Asteroid Collision", "Stack", "Monotonic Stack", "Medium", "asteroid-collision", "", "https://leetcode.com/problems/asteroid-collision/", "https://youtu.be/sLdOQswhsQQ", ""],
  ["Basic Calculator I", "Stack", "Expression Evaluation", "Hard", "basic-calculator", "", "https://leetcode.com/problems/basic-calculator/", "", ""],
  ["Basic Calculator II", "Stack", "Expression Evaluation", "Medium", "basic-calculator-ii", "", "https://leetcode.com/problems/basic-calculator-ii/", "https://youtu.be/UFU7usbJj3s", ""],
  ["Evaluate Reverse Polish Notation", "Stack", "Expression Evaluation", "Medium", "evaluate-reverse-polish-notation", "", "https://leetcode.com/problems/evaluate-reverse-polish-notation/", "https://youtu.be/wKbDy5FWksE", ""],
  ["Decode String", "Stack", "Expression Evaluation", "Medium", "decode-string", "", "https://leetcode.com/problems/decode-string/", "https://youtu.be/hTf5N2vOCL8?si=4H7jCGEYzMy8wOfL", ""],
  ["Backspace String Compare", "Stack", "Stack Simulation / Undo Operation", "Easy", "backspace-string-compare", "", "https://leetcode.com/problems/backspace-string-compare/", "https://youtu.be/mRCQeS5wFfQ?si=ZPXG095PWtTf08sw", ""],
  ["Remove All Adjacent Duplicates", "Stack", "Stack Simulation / Undo Operation", "Easy", "remove-all-adjacent-duplicates-in-string", "", "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/", "https://youtu.be/lNJBYVQwE7Q?si=cycOhFzVjx4v48dI", ""],
  ["Make the String Great", "Stack", "Stack Simulation / Undo Operation", "Easy", "make-the-string-great", "ae42b8b3b473", "https://leetcode.com/problems/make-the-string-great/", "https://youtu.be/HQWyxg4dxxM?si=LE2QLIv-EcpNIBxv", ""],
  ["Minimum String Length After Removing Substrings", "Stack", "Stack Simulation / Undo Operation", "Easy", "minimum-string-length-after-removing-substrings", "95e10eaea260", "https://leetcode.com/problems/minimum-string-length-after-removing-substrings/", "https://youtu.be/eYGXPLsEqMo?si=PyWmgau5uM2raSW7", ""],
  ["Valid Parentheses", "Stack", "Parenthesis & Scoring", "Easy", "valid-parentheses", "", "https://leetcode.com/problems/valid-parentheses/", "https://youtu.be/3VCxVEkraw8?si=p-bvF1Rx6gdsHaSe", ""],
  ["Minimum Add to Make Parentheses Valid", "Stack", "Parenthesis & Scoring", "Medium", "minimum-add-to-make-parentheses-valid", "", "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/", "https://youtu.be/OJnsjxISoP0?si=YWC2gEdH8LiLbmnr", ""],
  ["Longest Valid Parentheses", "Stack", "Parenthesis & Scoring", "Hard", "longest-valid-parentheses", "", "https://leetcode.com/problems/longest-valid-parentheses/", "https://youtu.be/rOy5MWUs18Q?si=GDPgZlMppmDPCv_6", ""],
  ["Score of Parentheses", "Stack", "Parenthesis & Scoring", "Medium", "score-of-parentheses", "", "https://leetcode.com/problems/score-of-parentheses/", "https://youtu.be/6ELzHiH4kZ8?si=W-Bjvo4FpLvJYcb8", ""],
  ["Min Stack", "Stack", "Stack-Based Design", "Medium", "min-stack", "", "https://leetcode.com/problems/min-stack/", "https://youtu.be/D9HDBEx_Bac?si=4d-suWPCG6phLsvU", ""],
  ["Max Stack", "Stack", "Stack-Based Design", "Hard", "max-stack", "501eb4aa5285", "https://leetcode.com/problems/max-stack/", "", ""],
  ["Implement Queue using Stacks", "Stack", "Stack-Based Design", "Easy", "implement-queue-using-stacks", "", "https://leetcode.com/problems/implement-queue-using-stacks/", "https://youtu.be/83r2JVsu5Ro?si=1Lz8Vw7H58Duim_n", ""],
  ["Implement Stack using Queues", "Stack", "Stack-Based Design", "Easy", "implement-stack-using-queues", "", "https://leetcode.com/problems/implement-stack-using-queues/", "https://youtu.be/leR-4ANdsRQ?si=cufoTT1MA0d7t47Z", ""],
  ["Design Stack with Increment Operation", "Stack", "Stack-Based Design", "Medium", "design-a-stack-with-increment-operation", "", "https://leetcode.com/problems/design-a-stack-with-increment-operation/", "https://youtu.be/v6lQm02OEiw?si=DcGBVdIpEHyFKTqU", ""],
  ["Remove K Digits", "Stack", "Stack + Greedy", "Medium", "remove-k-digits", "", "https://leetcode.com/problems/remove-k-digits/", "https://youtu.be/u9Ih5uY-6U0?si=qBZ1HKJ63A5yBHIy", ""],
  ["Remove Duplicate Letters", "Stack", "Stack + Greedy", "Medium", "remove-duplicate-letters", "", "https://leetcode.com/problems/remove-duplicate-letters/", "https://youtu.be/VNBVQ89mlTo?si=_m94Uvyq0XIHJ2Ra", ""],
  ["Smallest Subsequence of Distinct Characters", "Stack", "Stack + Greedy", "Medium", "smallest-subsequence-of-distinct-characters", "de863245d8f0", "https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/", "", ""],
  ["Create Maximum Number", "Stack", "Stack + Greedy", "Hard", "create-maximum-number", "", "https://leetcode.com/problems/create-maximum-number/", "", ""],
  ["Minimum Remove to Make Valid Parentheses", "Stack", "Stack + Greedy", "Medium", "minimum-remove-to-make-valid-parentheses", "cf9483bca1a9", "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/", "https://youtu.be/54m6kYA9QFE?si=jXy2ClmV9PpTh5Ko", ""],
  ["Reverse a Stack (Recursive)", "Stack", "Recursive Stack", "Medium", "reverse-a-stack", "", "https://www.geeksforgeeks.org/problems/reverse-a-stack/1", "https://youtu.be/PrvZ91XczPA?si=zEscxcN3j6Rh3C31", "reverse-a-stack"],
  ["Insert at Bottom of Stack", "Stack", "Recursive Stack", "Medium", "rb-insert-an-element-at-the-bottom-of-a-stack", "ac5ee0f8568c", "https://www.geeksforgeeks.org/problems/insert-an-element-at-the-bottom-of-a-stack/1", "https://youtu.be/leR-4ANdsRQ?si=cufoTT1MA0d7t47Z", ""],
  ["Delete Middle Element of Stack", "Stack", "Recursive Stack", "Easy", "rb-delete-middle-element-of-a-stack", "17d29292fa36", "https://www.geeksforgeeks.org/problems/delete-middle-element-of-a-stack/1", "", ""],

  // Queue (6)
  ["Design Circular Queue", "Queue", "Queue Implementation & Circular Queue", "Medium", "design-circular-queue", "", "https://leetcode.com/problems/design-circular-queue/", "", ""],
  ["Design Circular Deque", "Queue", "Queue Implementation & Circular Queue", "Medium", "design-circular-deque", "", "https://leetcode.com/problems/design-circular-deque/", "", ""],
  ["Implement Queue using Array", "Queue", "Queue Implementation & Circular Queue", "Medium", "implement-queue-using-array", "", "https://www.geeksforgeeks.org/problems/implement-queue-using-array/1", "", "implement-queue-using-array"],
  ["Time Needed to Buy Tickets", "Queue", "Queue Simulation / FIFO Processing", "Easy", "time-needed-to-buy-tickets", "", "https://leetcode.com/problems/time-needed-to-buy-tickets/", "", ""],
  ["Find the Winner of the Circular Game", "Queue", "Queue Simulation / FIFO Processing", "Medium", "find-the-winner-of-the-circular-game", "87701c6f6c5a", "https://leetcode.com/problems/find-the-winner-of-the-circular-game/", "", ""],
  ["Josephus Problem", "Queue", "Queue Simulation / FIFO Processing", "Medium", "rb-josephus-problem", "fa92a7bd5a8d", "https://www.geeksforgeeks.org/problems/josephus-problem/1", "", ""],

  // Recursion (20)
  ["Factorial of N", "Recursion", "Linear Recursion", "Easy", "rb-factorial5739", "19336b819665", "https://practice.geeksforgeeks.org/problems/factorial5739/1", "https://youtu.be/085ESSh8LJQ?si=_d87KP4InoMdL_Ab", ""],
  ["Print 1 to N / N to 1", "Recursion", "Linear Recursion", "Easy", "rb-print-1-to-n-without-using-loops3621", "1aa80c22313b", "https://practice.geeksforgeeks.org/problems/print-1-to-n-without-using-loops3621/1", "https://youtu.be/085ESSh8LJQ?si=_d87KP4InoMdL_Ab", ""],
  ["Check Palindrome (Recursive)", "Recursion", "Linear Recursion", "Easy", "rb-palindrome0746", "27e0d6dffd51", "https://practice.geeksforgeeks.org/problems/palindrome0746/1", "https://youtu.be/085ESSh8LJQ?si=_d87KP4InoMdL_Ab", ""],
  ["Pow(x, n)", "Recursion", "Linear Recursion", "Medium", "powx-n", "", "https://leetcode.com/problems/powx-n/", "https://youtu.be/4XKU03AZt54?si=wMUCTlShlzgyz4ar", ""],
  ["Fibonacci Number", "Recursion", "Non-Linear Recursion", "Easy", "fibonacci-number", "", "https://leetcode.com/problems/fibonacci-number/", "https://youtu.be/Z27GTaBEiMg?si=SMDB8BYTXkZk7G2p", ""],
  ["Climbing Stairs", "Recursion", "Non-Linear Recursion", "Easy", "climbing-stairs", "", "https://leetcode.com/problems/climbing-stairs/", "https://youtu.be/Z27GTaBEiMg?si=SMDB8BYTXkZk7G2p", ""],
  ["Unique Paths", "Recursion", "Non-Linear Recursion", "Medium", "unique-paths", "", "https://leetcode.com/problems/unique-paths/", "https://youtu.be/NA4E0QQdTOk?si=tzUU5ismfzX4CCxn", ""],
  ["House Robber / Stickler Thief", "Recursion", "Non-Linear Recursion", "Medium", "house-robber", "", "https://leetcode.com/problems/house-robber/", "", ""],
  ["Merge Sort", "Recursion", "Divide & Conquer", "Medium", "merge-sort", "", "https://practice.geeksforgeeks.org/problems/merge-sort/1", "https://youtu.be/G1-oSUP2vcU?si=RM_FMdpCtCkLydZK", "merge-sort"],
  ["Quick Sort", "Recursion", "Divide & Conquer", "Medium", "quick-sort", "", "https://practice.geeksforgeeks.org/problems/quick-sort/1", "", "quick-sort"],
  ["Binary Search (Recursive)", "Recursion", "Divide & Conquer", "Easy", "binary-search", "", "https://leetcode.com/problems/binary-search/", "https://youtu.be/bjMOevaiZn0?si=1En1Sz8BoLlpg9LD", ""],
  ["Power (xⁿ)", "Recursion", "Divide & Conquer", "Medium", "powx-n", "", "https://leetcode.com/problems/powx-n/", "https://youtu.be/4XKU03AZt54?si=wMUCTlShlzgyz4ar", ""],
  ["Median of Two Sorted Arrays", "Recursion", "Divide & Conquer", "Hard", "median-of-two-sorted-arrays", "", "https://leetcode.com/problems/median-of-two-sorted-arrays/", "https://youtu.be/eeJQFxknAv4?si=fab8lCqNpvojX5ik", ""],
  ["Reverse Linked List", "Recursion", "Recursion on LinkedList/Stack", "Easy", "reverse-linked-list", "", "https://leetcode.com/problems/reverse-linked-list/", "https://youtu.be/XnNaU61HG0U?si=E7YxxdVnQnQkkYiP", ""],
  ["Merge 2 Sorted Lists", "Recursion", "Recursion on LinkedList/Stack", "Easy", "merge-two-sorted-lists", "", "https://leetcode.com/problems/merge-two-sorted-lists/", "https://www.youtube.com/watch?v=WWOvCh31xBk", ""],
  ["Delete Middle of Stack", "Recursion", "Recursion on LinkedList/Stack", "Easy", "rb-delete-middle-element-of-a-stack", "17d29292fa36", "https://practice.geeksforgeeks.org/problems/delete-middle-element-of-a-stack/1", "https://youtu.be/WyU32Nj0iAY?si=lry2YTI02Jc25Ozt", ""],
  ["Reverse Stack", "Recursion", "Recursion on LinkedList/Stack", "Medium", "reverse-a-stack", "", "https://practice.geeksforgeeks.org/problems/reverse-a-stack/1", "https://youtu.be/PrvZ91XczPA?si=4p8IwVUzKUPV_jtX", "reverse-a-stack"],
  ["Generate All Subsets", "Recursion", "Subsequences", "Medium", "subsets", "", "https://leetcode.com/problems/subsets/", "", ""],
  ["Subset Sum", "Recursion", "Subsequences", "Medium", "subset-sum-problem2014", "", "https://practice.geeksforgeeks.org/problems/subset-sum-problem2014/1", "", "subset-sum-problem2014"],
  ["Count Subsequences with Given Sum", "Recursion", "Subsequences", "Medium", "target-sum", "", "https://leetcode.com/problems/target-sum/", "", ""],

  // Linked List (29)
  ["Search in Linked List", "Linked List", "Basic Operations", "Easy", "search-in-linked-list-1664434326", "", "https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1", "https://youtu.be/wS0AAIfS2Yw?si=g3OBkdYVV2lKjekI", "search-in-linked-list-1664434326"],
  ["Insert at Head / Tail / Nth Position", "Linked List", "Basic Operations", "Easy", "rb-linked-list-insertion-1587115620", "95885df4cbb5", "https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/1", "https://youtu.be/wS0AAIfS2Yw?si=g3OBkdYVV2lKjekI", ""],
  ["Delete Head / Tail / Nth Node", "Linked List", "Basic Operations", "Medium", "remove-nth-node-from-end-of-list", "", "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", "https://youtu.be/zJg7Heus8RI?si=8QCVcrBzjkRq_tJo", ""],
  ["Design Linked List", "Linked List", "Basic Operations", "Medium", "design-linked-list", "", "https://leetcode.com/problems/design-linked-list/", "https://youtu.be/szJxAKv16es?si=xZwqE9OfmMZ2_bug", ""],
  ["Odd–Even Linked List", "Linked List", "Basic Operations", "Medium", "odd-even-linked-list", "", "https://leetcode.com/problems/odd-even-linked-list/", "https://youtu.be/nmakP0KDsOU?si=yH16N6bt-iH9hDuq", ""],
  ["Intersection of Two Linked Lists", "Linked List", "Basic Operations", "Easy", "intersection-of-two-linked-lists", "", "https://leetcode.com/problems/intersection-of-two-linked-lists/", "https://youtu.be/WZdOHNebhdo?si=nDtpJ_ZJN8X74Zr-", ""],
  ["Middle of the Linked List", "Linked List", "Fast and Slow Pointers", "Easy", "middle-of-the-linked-list", "", "https://leetcode.com/problems/middle-of-the-linked-list/", "https://youtu.be/ZSyUwlzmN-U?si=A2yKylgvGNGFeGjf", ""],
  ["Linked List Cycle", "Linked List", "Fast and Slow Pointers", "Easy", "linked-list-cycle", "", "https://leetcode.com/problems/linked-list-cycle/", "https://youtu.be/CVPhZHylPsg?si=gO_kVbhbvwSatOBp", ""],
  ["Linked List Cycle II", "Linked List", "Fast and Slow Pointers", "Medium", "linked-list-cycle-ii", "", "https://leetcode.com/problems/linked-list-cycle-ii/", "https://youtu.be/7Gp7DV5ufm4?si=YFIbM6_XF880F9_Q", ""],
  ["Remove Nth Node From End", "Linked List", "Fast and Slow Pointers", "Medium", "remove-nth-node-from-end-of-list", "", "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", "https://youtu.be/zJg7Heus8RI?si=8QCVcrBzjkRq_tJo", ""],
  ["Reverse a Linked List", "Linked List", "Reversal Pattern", "Easy", "reverse-linked-list", "", "https://leetcode.com/problems/reverse-linked-list/", "https://youtu.be/XnNaU61HG0U?si=I34Y7OH3UFBqRqTG", ""],
  ["Reverse Linked List II (between m & n)", "Linked List", "Reversal Pattern", "Medium", "reverse-linked-list-ii", "", "https://leetcode.com/problems/reverse-linked-list-ii/", "https://youtu.be/aZ3L4M5SaXE?si=iW-s5HdY8HSf4kTT", ""],
  ["Palindrome Linked List", "Linked List", "Reversal Pattern", "Easy", "palindrome-linked-list", "", "https://leetcode.com/problems/palindrome-linked-list/", "https://youtu.be/N6Gg4zUI73E?si=CudotWkbW89Fh_Cm", ""],
  ["Maximum Twin Sum of a Linked List", "Linked List", "Reversal Pattern", "Medium", "maximum-twin-sum-of-a-linked-list", "4376d1cb1581", "https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/", "https://youtu.be/ITlTfoXSXR4?si=vYe6kZSCgGrzyYRd", ""],
  ["Reverse Nodes in k-Group", "Linked List", "Reversal Pattern", "Hard", "reverse-nodes-in-k-group", "", "https://leetcode.com/problems/reverse-nodes-in-k-group/", "https://youtu.be/vMKUlvivp0A?si=51zg0TG2Di26n3Yu", ""],
  ["Swap Nodes in Pairs", "Linked List", "Reversal Pattern", "Medium", "swap-nodes-in-pairs", "352664027d72", "https://leetcode.com/problems/swap-nodes-in-pairs/", "https://youtu.be/-sAXKktW0xg?si=oLPA08CFSR1M6Dnj", ""],
  ["Rotate List (circular linkedlist)", "Linked List", "Reversal Pattern", "Medium", "rotate-list", "", "https://leetcode.com/problems/rotate-list/", "https://youtu.be/RdXan2ryzTA?si=dESwXc4DGIuFawRh", ""],
  ["Merge Two Sorted Lists", "Linked List", "Merge / Sort", "Easy", "merge-two-sorted-lists", "", "https://leetcode.com/problems/merge-two-sorted-lists/", "https://youtu.be/WWOvCh31xBk?si=SYP4e99-gFN9dfSj", ""],
  ["Merge K Sorted Lists", "Linked List", "Merge / Sort", "Hard", "merge-k-sorted-lists", "", "https://leetcode.com/problems/merge-k-sorted-lists/", "https://youtu.be/bsHyg2eUYg8", ""],
  ["Sort List", "Linked List", "Merge / Sort", "Medium", "sort-list", "", "https://leetcode.com/problems/sort-list/", "https://youtu.be/G1-oSUP2vcU?si=RM_FMdpCtCkLydZK", ""],
  ["Reorder List", "Linked List", "Merge / Sort", "Medium", "reorder-list", "", "https://leetcode.com/problems/reorder-list/", "https://youtu.be/drBFwqH4JrM?si=5F-qppEdP2AnRM0F", ""],
  ["Remove Duplicates from Sorted List", "Linked List", "Merge / Sort", "Easy", "remove-duplicates-from-sorted-list", "", "https://leetcode.com/problems/remove-duplicates-from-sorted-list/", "https://youtu.be/NXoc0cTJseU?si=qmq0kK4ay7LwdxAx", ""],
  ["Remove Duplicates from Sorted List II", "Linked List", "Merge / Sort", "Medium", "remove-duplicates-from-sorted-list-ii", "", "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/", "https://youtu.be/mU4xJV-tquY?si=-YRKv9juKWFt-PUJ", ""],
  ["Partition List", "Linked List", "Merge / Sort", "Medium", "partition-list", "", "https://leetcode.com/problems/partition-list/", "https://youtu.be/YmkUl_Qsunk?si=y0jDuX6UDYvJCP72", ""],
  ["Add Two Numbers", "Linked List", "LinkedList with Stack/HashMap", "Medium", "add-two-numbers", "", "https://leetcode.com/problems/add-two-numbers/", "https://youtu.be/XDTUbHHaJ9s", ""],
  ["Add Two Numbers II", "Linked List", "LinkedList with Stack/HashMap", "Medium", "add-two-numbers-ii", "141ecfb6f3b0", "https://leetcode.com/problems/add-two-numbers-ii/", "https://youtu.be/nkBX6Ew5fys", ""],
  ["Next Greater Node in Linked List", "Linked List", "LinkedList with Stack/HashMap", "Medium", "next-greater-node-in-linked-list", "", "https://leetcode.com/problems/next-greater-node-in-linked-list/", "https://youtu.be/JNEKtUnIlOI", ""],
  ["Remove Nodes From Linked List", "Linked List", "LinkedList with Stack/HashMap", "Medium", "remove-nodes-from-linked-list", "a075bfd89bfb", "https://leetcode.com/problems/remove-nodes-from-linked-list/", "https://youtu.be/RXpV_CLC9UU", ""],
  ["Copy List with Random Pointer", "Linked List", "LinkedList with Stack/HashMap", "Medium", "copy-list-with-random-pointer", "", "https://leetcode.com/problems/copy-list-with-random-pointer/", "", ""],

  // Double Linked List (9)
  ["Implement Doubly Linked List", "Double Linked List", "Basic DLL Operations", "Easy", "rb-insert-a-node-in-doubly-linked-list", "041b4a04930a", "https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1", "", ""],
  ["Insert a node in a doubly Linkedlist", "Double Linked List", "Basic DLL Operations", "Easy", "rb-insert-a-node-in-doubly-linked-list", "041b4a04930a", "https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1", "", ""],
  ["Delete a node from a doubly Linkedlist", "Double Linked List", "Basic DLL Operations", "Easy", "rb-delete-node-in-doubly-linked-list", "febea1f0461d", "https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1", "", ""],
  ["Reverse Doubly Linked List", "Double Linked List", "Basic DLL Operations", "Easy", "rb-reverse-a-doubly-linked-list", "f9cb9236856d", "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1", "", ""],
  ["LRU Cache", "Double Linked List", "Basic DLL Operations", "Medium", "lru-cache", "", "https://leetcode.com/problems/lru-cache/", "", ""],
  ["LFU Cache", "Double Linked List", "Basic DLL Operations", "Hard", "lfu-cache", "", "https://leetcode.com/problems/lfu-cache/", "", ""],
  ["Merge Two Sorted DLLs", "Double Linked List", "Merge / Sort / Reorder", "Medium", "rb-merge-two-sorted-linked-lists", "ec2329fd2d26", "https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/1", "", ""],
  ["Flatten Multilevel DLL", "Double Linked List", "Merge / Sort / Reorder", "Medium", "flatten-a-multilevel-doubly-linked-list", "", "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", "", ""],
  ["Convert DLL to Binary Tree", "Double Linked List", "Merge / Sort / Reorder", "Medium", "rb-binary-tree-to-dll", "bd9b61308743", "https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1", "", ""],

  // HashMap (5)
  ["Majority Element", "HashMap", "Frequency Map / Counting", "Easy", "majority-element", "", "https://leetcode.com/problems/majority-element/", "", ""],
  ["Top K Frequent Elements", "HashMap", "Frequency Map / Counting", "Medium", "top-k-frequent-elements", "", "https://leetcode.com/problems/top-k-frequent-elements/", "", ""],
  ["Sort Characters By Frequency", "HashMap", "Frequency Map / Counting", "Medium", "sort-characters-by-frequency", "", "https://leetcode.com/problems/sort-characters-by-frequency/", "", ""],
  ["Task Scheduler (frequency-based greedy)", "HashMap", "Frequency Map / Counting", "Medium", "task-scheduler", "", "https://leetcode.com/problems/task-scheduler/", "", ""],
  ["Count Subarrays with Sum K", "HashMap", "Prefix-Sum with Map", "Medium", "rb-subarrays-with-sum-k", "57bedab7242d", "https://www.geeksforgeeks.org/problems/subarrays-with-sum-k/1", "", ""],

  // Binary Tree (54)
  ["Inorder Traversal", "Binary Tree", "DFS Traversals", "Easy", "binary-tree-inorder-traversal", "", "https://leetcode.com/problems/binary-tree-inorder-traversal/", "https://youtu.be/bc-qEyh8eW8?si=VXaYXs7WAAXjCkZz", ""],
  ["Preorder Traversal", "Binary Tree", "DFS Traversals", "Easy", "binary-tree-preorder-traversal", "", "https://leetcode.com/problems/binary-tree-preorder-traversal/", "https://youtu.be/bc-qEyh8eW8?si=VXaYXs7WAAXjCkZz", ""],
  ["Postorder Traversal", "Binary Tree", "DFS Traversals", "Easy", "binary-tree-postorder-traversal", "", "https://leetcode.com/problems/binary-tree-postorder-traversal/", "https://youtu.be/bc-qEyh8eW8?si=VXaYXs7WAAXjCkZz", ""],
  ["Same Tree Check (DFS variant)", "Binary Tree", "DFS Traversals", "Easy", "same-tree", "", "https://leetcode.com/problems/same-tree/", "https://youtu.be/UbB1dNqCvMI?si=wQ2CYP0oObj4BP2_", ""],
  ["Symmetric Tree", "Binary Tree", "DFS Traversals", "Easy", "symmetric-tree", "", "https://leetcode.com/problems/symmetric-tree/", "https://youtu.be/UbB1dNqCvMI?si=wQ2CYP0oObj4BP2_", ""],
  ["Diameter of Binary Tree", "Binary Tree", "DFS Traversals", "Easy", "diameter-of-binary-tree", "", "https://leetcode.com/problems/diameter-of-binary-tree/", "https://youtu.be/Gu2qwHI54jI?si=fVoyoCr_jhkS5J9B", ""],
  ["Balanced Binary Tree", "Binary Tree", "DFS Traversals", "Easy", "balanced-binary-tree", "", "https://leetcode.com/problems/balanced-binary-tree/", "https://youtu.be/FuEtvz2HmMY?si=XarNYeSdthkoCyfG", ""],
  ["Maximum Depth of Binary Tree", "Binary Tree", "DFS Traversals", "Easy", "maximum-depth-of-binary-tree", "", "https://leetcode.com/problems/maximum-depth-of-binary-tree/", "https://youtu.be/GLPeZfpjR80?si=QURbfLGKNv23CPlq", ""],
  ["Minimum Depth of Binary Tree", "Binary Tree", "DFS Traversals", "Easy", "minimum-depth-of-binary-tree", "5c2f473b8a1d", "https://leetcode.com/problems/minimum-depth-of-binary-tree/", "https://youtu.be/GLPeZfpjR80?si=QURbfLGKNv23CPlq", ""],
  ["Subtree of Another Tree", "Binary Tree", "DFS Traversals", "Easy", "subtree-of-another-tree", "", "https://leetcode.com/problems/subtree-of-another-tree/", "https://youtu.be/QELiK5frdmo?si=Rx8QyOR-hcpP8tJD", ""],
  ["Path Sum", "Binary Tree", "DFS Traversals", "Easy", "path-sum", "", "https://leetcode.com/problems/path-sum/", "https://youtu.be/kRMBNp4G888?si=8G9V7giQuyc1l73j", ""],
  ["Path Sum II", "Binary Tree", "DFS Traversals", "Medium", "path-sum-ii", "", "https://leetcode.com/problems/path-sum-ii/", "https://youtu.be/fVM2bqhBxyI?si=Gkm7nznB3HHXRVS6", ""],
  ["Path Sum III", "Binary Tree", "DFS Traversals", "Medium", "path-sum-iii", "", "https://leetcode.com/problems/path-sum-iii/", "", ""],
  ["Binary Tree Maximum Path Sum", "Binary Tree", "DFS Traversals", "Hard", "binary-tree-maximum-path-sum", "", "https://leetcode.com/problems/binary-tree-maximum-path-sum/", "", ""],
  ["Print All Nodes at Distance K", "Binary Tree", "DFS Traversals", "Medium", "all-nodes-distance-k-in-binary-tree", "", "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", "https://youtu.be/rkoq1xYgysc?si=NP-30U3Q_3dWAMyi", ""],
  ["Boundary Traversal of a Binary Tree", "Binary Tree", "DFS Traversals", "Medium", "rb-boundary-traversal-of-binary-tree", "be95d2c1486e", "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1", "https://youtu.be/PtVeA8Vtf-k?si=9jzcqaD2qx5XkHgn", ""],
  ["Count Complete Tree Nodes", "Binary Tree", "DFS Traversals", "Medium", "count-complete-tree-nodes", "", "https://leetcode.com/problems/count-complete-tree-nodes/", "https://www.youtube.com/watch?v=MAoCOZbsV8g", ""],
  ["Binary Tree Level Order Traversal", "Binary Tree", "BFS / Level-Order", "Medium", "binary-tree-level-order-traversal", "", "https://leetcode.com/problems/binary-tree-level-order-traversal/", "https://youtu.be/wkpSXB4bzdA?si=ppAtZP2piYclf0q8", ""],
  ["Binary Tree Zigzag Level Order Traversal", "Binary Tree", "BFS / Level-Order", "Medium", "binary-tree-zigzag-level-order-traversal", "", "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", "https://youtu.be/g5pwB1X-rfY?si=V_3k-gs_1P0o4D1P", ""],
  ["Average of Levels in Binary Tree", "Binary Tree", "BFS / Level-Order", "Easy", "average-of-levels-in-binary-tree", "5ba4cf002c59", "https://leetcode.com/problems/average-of-levels-in-binary-tree/", "https://youtu.be/6SBaKv6p6bQ?si=XlZIXjaNAAU9WGeq", ""],
  ["Binary Tree Right Side View", "Binary Tree", "BFS / Level-Order", "Medium", "binary-tree-right-side-view", "", "https://leetcode.com/problems/binary-tree-right-side-view/", "https://youtu.be/xo3i19SvDaU?si=hVG03nDbOvKocGu0", ""],
  ["Cousins in Binary Tree", "Binary Tree", "BFS / Level-Order", "Easy", "cousins-in-binary-tree", "66d68e7fc45e", "https://leetcode.com/problems/cousins-in-binary-tree/", "https://youtu.be/BjFCmspVQl4?si=PZHL17gYvNQxtWP3", ""],
  ["Populating Next Right Pointers in Each Node", "Binary Tree", "BFS / Level-Order", "Medium", "populating-next-right-pointers-in-each-node", "14bb97e0be0b", "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/", "https://youtu.be/xt96GOBa02w?si=K305_AjwAaTK3LGM", ""],
  ["Left Side View", "Binary Tree", "BFS / Level-Order", "Easy", "rb-left-view-of-binary-tree", "e87b1f73a61c", "https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1", "https://youtu.be/xo3i19SvDaU?si=hVG03nDbOvKocGu0", ""],
  ["Vertical Order Traversal", "Binary Tree", "BFS / Level-Order", "Hard", "vertical-order-traversal-of-a-binary-tree", "", "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", "https://youtu.be/d5kbLp3BEqs?si=IPUWomfEU55SNSVL", ""],
  ["Top View of a Binary Tree", "Binary Tree", "BFS / Level-Order", "Medium", "top-view-of-binary-tree", "", "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1", "https://youtu.be/tYB3oYK1woo?si=LZk_ea9xU39xMjMu", "top-view-of-binary-tree"],
  ["Bottom View of Binary Tree", "Binary Tree", "BFS / Level-Order", "Medium", "bottom-view-of-binary-tree", "", "https://practice.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1", "https://youtu.be/mTCcQ7StEO4?si=4M8QzN5v_msUKh09", "bottom-view-of-binary-tree"],
  ["Maximum Width of Binary Tree", "Binary Tree", "BFS / Level-Order", "Medium", "maximum-width-of-binary-tree", "", "https://leetcode.com/problems/maximum-width-of-binary-tree/", "https://youtu.be/J-EsqQjcx8E?si=sQa5Yyp4rapCRm4K", ""],
  ["Lowest Common Ancestor of Binary Tree", "Binary Tree", "Lowest Common Ancestor", "Medium", "lowest-common-ancestor-of-a-binary-tree", "", "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", "https://www.youtube.com/watch?v=2jxRXirO0KY&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=25", ""],
  ["Lowest Common Ancestor of BST", "Binary Tree", "Lowest Common Ancestor", "Medium", "lowest-common-ancestor-of-a-binary-search-tree", "", "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", "https://www.youtube.com/watch?v=Pb7JkdqyUgA&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=34", ""],
  ["Lowest Common Ancestor of Deepest Leaves", "Binary Tree", "Lowest Common Ancestor", "Medium", "lowest-common-ancestor-of-deepest-leaves", "b679543907f8", "https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/", "https://www.youtube.com/watch?v=T6tWrjIFB44&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=26", ""],
  ["Invert Binary Tree", "Binary Tree", "Serialization / Construction", "Easy", "invert-binary-tree", "", "https://leetcode.com/problems/invert-binary-tree/", "https://www.youtube.com/watch?v=FYQfQH4Qz0Q&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=27", ""],
  ["Flatten Binary Tree to Linked List", "Binary Tree", "Serialization / Construction", "Medium", "flatten-binary-tree-to-linked-list", "", "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/", "https://www.youtube.com/watch?v=_x-YRLHP0t0&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=28", ""],
  ["Construct Binary Tree from Preorder & Inorder", "Binary Tree", "Serialization / Construction", "Medium", "construct-binary-tree-from-preorder-and-inorder-traversal", "", "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", "https://www.youtube.com/watch?v=j32fle-iDfk&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=32", ""],
  ["Construct Binary Tree from Inorder and Postorder Traversal", "Binary Tree", "Serialization / Construction", "Medium", "construct-binary-tree-from-inorder-and-postorder-traversal", "", "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", "https://www.youtube.com/watch?v=kMyIzBmF9iU&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=33", ""],
  ["Construct Binary Tree from Preorder and Postorder Traversal", "Binary Tree", "Serialization / Construction", "Medium", "construct-binary-tree-from-preorder-and-postorder-traversal", "b7506393aae4", "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/", "https://www.youtube.com/watch?v=M4rM_OgrB3k&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=42", ""],
  ["Serialize and Deserialize Binary Tree", "Binary Tree", "Serialization / Construction", "Hard", "serialize-and-deserialize-binary-tree", "", "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", "https://www.youtube.com/watch?v=d6PoQqO7DPQ&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=44", ""],
  ["Convert Sorted Array to BST", "Binary Tree", "BST", "Easy", "convert-sorted-array-to-binary-search-tree", "", "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/", "https://www.youtube.com/watch?v=mCXUPQ4M7A8&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=29", ""],
  ["Search in a BST", "Binary Tree", "BST", "Easy", "search-in-a-binary-search-tree", "", "https://leetcode.com/problems/search-in-a-binary-search-tree/", "https://www.youtube.com/watch?v=W7E4-j5XeJk&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=30", ""],
  ["Insert into a BST", "Binary Tree", "BST", "Medium", "insert-into-a-binary-search-tree", "", "https://leetcode.com/problems/insert-into-a-binary-search-tree/", "https://www.youtube.com/watch?v=Lc91OxlDct4&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=31", ""],
  ["Validate Binary Search Tree", "Binary Tree", "BST", "Medium", "validate-binary-search-tree", "", "https://leetcode.com/problems/validate-binary-search-tree/", "https://www.youtube.com/watch?v=JhbP1U0iivs&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=35", ""],
  ["Binary Search Tree Iterator", "Binary Tree", "BST", "Medium", "binary-search-tree-iterator", "", "https://leetcode.com/problems/binary-search-tree-iterator/", "https://www.youtube.com/watch?v=vrN1bnWSOeI&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=36", ""],
  ["Two Sum IV: Input is a BST", "Binary Tree", "BST", "Easy", "two-sum-iv-input-is-a-bst", "", "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/", "https://www.youtube.com/watch?v=_XzIm7GukRQ&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=37", ""],
  ["Closest Binary Search Tree Value", "Binary Tree", "BST", "Easy", "closest-binary-search-tree-value", "4b0c1bc51a88", "https://leetcode.com/problems/closest-binary-search-tree-value/", "https://www.youtube.com/watch?v=okSuBa7SrZc&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=38", ""],
  ["Delete Node in a BST", "Binary Tree", "BST", "Medium", "delete-node-in-a-bst", "", "https://leetcode.com/problems/delete-node-in-a-bst/", "https://www.youtube.com/watch?v=_tOkQ_STDNs&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=39", ""],
  ["Recover BST", "Binary Tree", "BST", "Medium", "recover-binary-search-tree", "", "https://leetcode.com/problems/recover-binary-search-tree/", "https://www.youtube.com/watch?v=MiSHWgfIxUo&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=45", ""],
  ["Merge 2 Binary trees", "Binary Tree", "BST", "Easy", "merge-two-binary-trees", "241cf737d5ac", "https://leetcode.com/problems/merge-two-binary-trees/", "https://www.youtube.com/watch?v=iTXlbJmHT9E&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=40", ""],
  ["Merge BSTs", "Binary Tree", "BST", "Hard", "merge-bsts-to-create-single-bst", "09fd103e31b6", "https://leetcode.com/problems/merge-bsts-to-create-single-bst/", "", ""],
  ["Maximum sum BST in binary Tree", "Binary Tree", "BST", "Hard", "maximum-sum-bst-in-binary-tree", "", "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/", "https://www.youtube.com/watch?v=2DyhfvAetlU&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=41", ""],
  ["Kth Smallest Element in BST", "Binary Tree", "BST", "Medium", "kth-smallest-element-in-a-bst", "", "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", "https://www.youtube.com/watch?v=PybyPAH-m0U&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=43", ""],
  ["Convert Binary Tree to Doubly Linked List", "Binary Tree", "BST", "Hard", "rb-binary-tree-to-dll", "bd9b61308743", "https://practice.geeksforgeeks.org/problems/binary-tree-to-dll/1", "", ""],
  ["Convert BST to Greater Tree", "Binary Tree", "BST", "Medium", "convert-bst-to-greater-tree", "766683ff16f7", "https://leetcode.com/problems/convert-bst-to-greater-tree/", "https://www.youtube.com/watch?v=4_UsLSMm0lA&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=46", ""],
  ["Inorder Successor / Predecessor in BST", "Binary Tree", "BST", "Medium", "rb-predecessor-and-successor", "d4f5e497195d", "https://practice.geeksforgeeks.org/problems/predecessor-and-successor/1", "https://www.youtube.com/watch?v=XD7d_0cd6ko&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=47", ""],
  ["Construct Binary Search Tree from Preorder Traversal", "Binary Tree", "BST", "Medium", "construct-binary-search-tree-from-preorder-traversal", "", "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", "https://www.youtube.com/watch?v=z2DFaS2qC6Q&list=PLvNVexrplJJxdpMCmo8SKjoxYv5gizgEK&index=48", ""],

  // Graph (43)
  ["01 Matrix", "Graph", "BFS Pattern", "Medium", "01-matrix", "", "https://leetcode.com/problems/01-matrix/", "", ""],
  ["Shortest Path in Binary Matrix", "Graph", "BFS Pattern", "Medium", "shortest-path-in-binary-matrix", "", "https://leetcode.com/problems/shortest-path-in-binary-matrix/", "", ""],
  ["Rotting Oranges", "Graph", "BFS Pattern", "Medium", "rotting-oranges", "", "https://leetcode.com/problems/rotting-oranges/", "", ""],
  ["Keys and Rooms", "Graph", "BFS Pattern", "Medium", "keys-and-rooms", "deb8d0c63978", "https://leetcode.com/problems/keys-and-rooms/", "", ""],
  ["Word Ladder", "Graph", "BFS Pattern", "Hard", "word-ladder", "", "https://leetcode.com/problems/word-ladder/", "", ""],
  ["Snakes and Ladders", "Graph", "BFS Pattern", "Medium", "snakes-and-ladders", "7c5fcde05125", "https://leetcode.com/problems/snakes-and-ladders/", "", ""],
  ["Shortest Path Visiting All Nodes", "Graph", "BFS Pattern", "Hard", "shortest-path-visiting-all-nodes", "", "https://leetcode.com/problems/shortest-path-visiting-all-nodes/", "", ""],
  ["Flood Fill", "Graph", "DFS (Connectivity)", "Easy", "flood-fill", "", "https://leetcode.com/problems/flood-fill/", "", ""],
  ["Count Components in Graph", "Graph", "DFS (Connectivity)", "Medium", "number-of-provinces", "", "https://leetcode.com/problems/number-of-provinces/", "", ""],
  ["Number of Islands", "Graph", "DFS (Connectivity)", "Medium", "number-of-islands", "", "https://leetcode.com/problems/number-of-islands/", "", ""],
  ["All paths from source to target", "Graph", "DFS (Connectivity)", "Medium", "all-paths-from-source-to-target", "", "https://leetcode.com/problems/all-paths-from-source-to-target/", "", ""],
  ["Surrounded Regions", "Graph", "DFS (Connectivity)", "Medium", "surrounded-regions", "", "https://leetcode.com/problems/surrounded-regions/", "", ""],
  ["Pacific Atlantic Water Flow", "Graph", "DFS (Connectivity)", "Medium", "pacific-atlantic-water-flow", "", "https://leetcode.com/problems/pacific-atlantic-water-flow/", "", ""],
  ["Is Graph Bipartite", "Graph", "DFS (Connectivity)", "Medium", "is-graph-bipartite", "", "https://leetcode.com/problems/is-graph-bipartite/", "", ""],
  ["Undirected Cycle Detection", "Graph", "DFS (Connectivity)", "Medium", "rb-detect-cycle-in-an-undirected-graph", "72fb460a23a3", "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1", "", ""],
  ["Directed Cycle Detection", "Graph", "DFS (Connectivity)", "Medium", "rb-detect-cycle-in-a-directed-graph", "d77e1c4b3bc8", "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1", "", ""],
  ["Longest Cycle in a Graph", "Graph", "DFS (Connectivity)", "Hard", "longest-cycle-in-a-graph", "4e3826252f6f", "https://leetcode.com/problems/longest-cycle-in-a-graph/", "", ""],
  ["Articulation Points", "Graph", "DFS (Connectivity)", "Hard", "articulation-point-1", "", "https://www.geeksforgeeks.org/problems/articulation-point-1/1", "", "articulation-point-1"],
  ["Bridges in Graph / Critical Connections", "Graph", "DFS (Connectivity)", "Hard", "critical-connections-in-a-network", "", "https://leetcode.com/problems/critical-connections-in-a-network/", "", ""],
  ["Course Schedule", "Graph", "Topological Sort", "Medium", "course-schedule", "", "https://leetcode.com/problems/course-schedule/", "", ""],
  ["Course Schedule II", "Graph", "Topological Sort", "Medium", "course-schedule-ii", "", "https://leetcode.com/problems/course-schedule-ii/", "", ""],
  ["Find All Possible Recipes from Given Supplies", "Graph", "Topological Sort", "Medium", "find-all-possible-recipes-from-given-supplies", "59ef4f9a5b8b", "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/", "", ""],
  ["Find Eventual Safe States", "Graph", "Topological Sort", "Medium", "find-eventual-safe-states", "", "https://leetcode.com/problems/find-eventual-safe-states/", "", ""],
  ["Alien Dictionary", "Graph", "Topological Sort", "Hard", "alien-dictionary", "", "https://leetcode.com/problems/alien-dictionary/", "", ""],
  ["Minimum spanning Tree", "Graph", "MST / Union-Find", "Medium", "rb-minimum-spanning-tree", "524c30486c08", "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1", "", ""],
  ["Redundant Connection", "Graph", "MST / Union-Find", "Medium", "redundant-connection", "", "https://leetcode.com/problems/redundant-connection/", "", ""],
  ["Kruskal’s algorithm", "Graph", "MST / Union-Find", "Medium", "rb-minimum-spanning-tree-kruskals-algorithm", "812556e7c405", "https://www.geeksforgeeks.org/problems/minimum-spanning-tree-kruskals-algorithm/1", "", ""],
  ["Number of Operations to Make Network Connected", "Graph", "MST / Union-Find", "Medium", "number-of-operations-to-make-network-connected", "", "https://leetcode.com/problems/number-of-operations-to-make-network-connected/", "", ""],
  ["Most Stones Removed with Same Row or Column", "Graph", "MST / Union-Find", "Medium", "most-stones-removed-with-same-row-or-column", "", "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/", "", ""],
  ["Min Cost to Connect All Points", "Graph", "MST / Union-Find", "Medium", "min-cost-to-connect-all-points", "", "https://leetcode.com/problems/min-cost-to-connect-all-points/", "", ""],
  ["Accounts Merge", "Graph", "MST / Union-Find", "Medium", "accounts-merge", "", "https://leetcode.com/problems/accounts-merge/", "", ""],
  ["Lexicographically Smallest Equivalent String", "Graph", "MST / Union-Find", "Medium", "lexicographically-smallest-equivalent-string", "a1731770af54", "https://leetcode.com/problems/lexicographically-smallest-equivalent-string/", "", ""],
  ["Dijkstra Implementation", "Graph", "Dijkstra (Weighted)", "Medium", "implementing-dijkstra-set-1-adjacency-matrix", "", "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1", "", "implementing-dijkstra-set-1-adjacency-matrix"],
  ["Network Delay Time", "Graph", "Dijkstra (Weighted)", "Medium", "network-delay-time", "", "https://leetcode.com/problems/network-delay-time/", "", ""],
  ["Cheapest Flights Within K Stops", "Graph", "Dijkstra (Weighted)", "Medium", "cheapest-flights-within-k-stops", "", "https://leetcode.com/problems/cheapest-flights-within-k-stops/", "", ""],
  ["Path With Minimum Effort", "Graph", "Dijkstra (Weighted)", "Medium", "path-with-minimum-effort", "", "https://leetcode.com/problems/path-with-minimum-effort/", "", ""],
  ["Swim in Rising Water", "Graph", "Dijkstra (Weighted)", "Hard", "swim-in-rising-water", "", "https://leetcode.com/problems/swim-in-rising-water/", "", ""],
  ["Negative Weight Cycle Detection", "Graph", "Bellman-Ford", "Medium", "rb-negative-weight-cycle3504", "4db558c015d6", "https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1", "", ""],
  ["Cheapest Flights Within K Stops (Bellman-Ford variant)", "Graph", "Bellman-Ford", "Medium", "cheapest-flights-within-k-stops", "", "https://leetcode.com/problems/cheapest-flights-within-k-stops/", "", ""],
  ["Detect Negative Cycle Using Floyd-Warshall", "Graph", "Floyd-Warshall", "Medium", "rb-negative-weight-cycle3504", "4db558c015d6", "https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1", "", ""],
  ["Find the City With the Smallest Number of Neighbors at a Threshold Distance", "Graph", "Floyd-Warshall", "Medium", "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance", "", "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/", "", ""],
  ["All-Pairs Shortest Path", "Graph", "Floyd-Warshall", "Medium", "implementing-floyd-warshall2042", "", "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1", "", "implementing-floyd-warshall2042"],
  ["Transitive Closure", "Graph", "Floyd-Warshall", "Medium", "rb-transitive-closure-of-a-graph", "14f8a3a1270e", "https://www.geeksforgeeks.org/problems/transitive-closure-of-a-graph/1", "", ""],

  // Heap (16)
  ["Implement priority queue", "Heap", "Implementation of Heap", "Easy", "rb-operations-on-priorityqueue", "7d2d9016133d", "https://www.geeksforgeeks.org/problems/operations-on-priorityqueue/1", "", ""],
  ["Implement min heap", "Heap", "Implementation of Heap", "Medium", "min-heap-implementation", "", "https://www.geeksforgeeks.org/problems/min-heap-implementation/1", "", "min-heap-implementation"],
  ["Implement max heap", "Heap", "Implementation of Heap", "Medium", "max-heap-implementation", "", "https://www.geeksforgeeks.org/problems/max-heap-implementation/1", "", "max-heap-implementation"],
  ["Kth Largest Element in an Array", "Heap", "Top-K Elements", "Medium", "kth-largest-element-in-an-array", "", "https://leetcode.com/problems/kth-largest-element-in-an-array/", "", ""],
  ["K Frequent Words", "Heap", "Top-K Elements", "Medium", "top-k-frequent-words", "", "https://leetcode.com/problems/top-k-frequent-words/", "", ""],
  ["Top K Frequent Elements", "Heap", "Top-K Elements", "Medium", "top-k-frequent-elements", "", "https://leetcode.com/problems/top-k-frequent-elements/", "", ""],
  ["Sort characters by frequency", "Heap", "Top-K Elements", "Medium", "sort-characters-by-frequency", "", "https://leetcode.com/problems/sort-characters-by-frequency/", "", ""],
  ["Kth Largest Element in a Stream", "Heap", "Top-K Elements", "Easy", "kth-largest-element-in-a-stream", "", "https://leetcode.com/problems/kth-largest-element-in-a-stream/", "", ""],
  ["Find Median from Data Stream", "Heap", "Top-K Elements", "Hard", "find-median-from-data-stream", "", "https://leetcode.com/problems/find-median-from-data-stream/", "", ""],
  ["Merge K Sorted Lists", "Heap", "Merge K Sorted", "Hard", "merge-k-sorted-lists", "", "https://leetcode.com/problems/merge-k-sorted-lists/", "https://youtu.be/bsHyg2eUYg8", ""],
  ["Find K Pairs with Smallest Sums", "Heap", "Merge K Sorted", "Medium", "find-k-pairs-with-smallest-sums", "", "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/", "", ""],
  ["Smallest Range Covering Elements from K Lists", "Heap", "Merge K Sorted", "Hard", "smallest-range-covering-elements-from-k-lists", "", "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/", "", ""],
  ["Minimum Cost to Connect Sticks", "Heap", "Huffman pattern", "Medium", "min-cost-to-connect-all-points", "", "https://leetcode.com/problems/min-cost-to-connect-all-points/", "", ""],
  ["Minimum Cost of Ropes", "Heap", "Huffman pattern", "Medium", "rb-minimum-cost-of-ropes-1587115620", "e106e1dac720", "https://www.geeksforgeeks.org/problems/minimum-cost-of-ropes-1587115620/1", "", ""],
  ["Merge Files with Minimum Cost", "Heap", "Huffman pattern", "Medium", "rb-optimal-file-merge", "28f3f7260088", "https://www.geeksforgeeks.org/problems/optimal-file-merge/1", "", ""],
  ["Combine Cards / Numbers with Minimum Cost", "Heap", "Huffman pattern", "Hard", "minimum-cost-to-merge-stones", "90394bb05e6f", "https://leetcode.com/problems/minimum-cost-to-merge-stones/", "", ""],

  // Backtracking (24)
  ["Subsets", "Backtracking", "Choice-Based Backtracking", "Medium", "subsets", "", "https://leetcode.com/problems/subsets/", "", ""],
  ["Subsets II", "Backtracking", "Choice-Based Backtracking", "Medium", "subsets-ii", "", "https://leetcode.com/problems/subsets-ii/", "", ""],
  ["Combination Sum", "Backtracking", "Choice-Based Backtracking", "Medium", "combination-sum", "", "https://leetcode.com/problems/combination-sum/", "", ""],
  ["Combination Sum II", "Backtracking", "Choice-Based Backtracking", "Medium", "combination-sum-ii", "", "https://leetcode.com/problems/combination-sum-ii/", "", ""],
  ["Permutations", "Backtracking", "Choice-Based Backtracking", "Medium", "permutations", "", "https://leetcode.com/problems/permutations/", "", ""],
  ["Permutations II", "Backtracking", "Choice-Based Backtracking", "Medium", "permutations-ii", "", "https://leetcode.com/problems/permutations-ii/", "", ""],
  ["Generate Parentheses", "Backtracking", "Choice-Based Backtracking", "Medium", "generate-parentheses", "", "https://leetcode.com/problems/generate-parentheses/", "", ""],
  ["Palindrome Partitioning", "Backtracking", "Choice-Based Backtracking", "Medium", "palindrome-partitioning", "", "https://leetcode.com/problems/palindrome-partitioning/", "", ""],
  ["Restore IP Addresses", "Backtracking", "Choice-Based Backtracking", "Medium", "restore-ip-addresses", "c0e5ceecfc72", "https://leetcode.com/problems/restore-ip-addresses/", "", ""],
  ["N-Queens", "Backtracking", "Constraint-Based Backtracking", "Hard", "n-queens", "", "https://leetcode.com/problems/n-queens/", "", ""],
  ["N-Queens II", "Backtracking", "Constraint-Based Backtracking", "Hard", "n-queens-ii", "", "https://leetcode.com/problems/n-queens-ii/", "", ""],
  ["Graph Coloring (M-Coloring Problem)", "Backtracking", "Constraint-Based Backtracking", "Medium", "m-coloring-problem-1587115620", "", "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", "", "m-coloring-problem-1587115620"],
  ["Knight’s Tour", "Backtracking", "Constraint-Based Backtracking", "Medium", "rb-knight-walk4521", "b4bdd1dd7e7a", "https://www.geeksforgeeks.org/problems/knight-walk4521/1", "", ""],
  ["Partition to K Equal Sum Subsets", "Backtracking", "Constraint-Based Backtracking", "Medium", "partition-to-k-equal-sum-subsets", "", "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/", "", ""],
  ["Matchsticks to Square", "Backtracking", "Constraint-Based Backtracking", "Medium", "matchsticks-to-square", "", "https://leetcode.com/problems/matchsticks-to-square/", "", ""],
  ["Rat in a Maze", "Backtracking", "Grid / Path Backtracking", "Medium", "rat-in-a-maze-problem", "", "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", "", "rat-in-a-maze-problem"],
  ["Sudoku Solver", "Backtracking", "Grid / Path Backtracking", "Hard", "sudoku-solver", "", "https://leetcode.com/problems/sudoku-solver/", "", ""],
  ["Word Search II", "Backtracking", "Grid / Path Backtracking", "Hard", "word-search-ii", "", "https://leetcode.com/problems/word-search-ii/", "", ""],
  ["Unique Paths III", "Backtracking", "Grid / Path Backtracking", "Hard", "unique-paths-iii", "7290023a774a", "https://leetcode.com/problems/unique-paths-iii/", "", ""],
  ["Path with Maximum Gold", "Backtracking", "Grid / Path Backtracking", "Medium", "path-with-maximum-gold", "ce802eee7fce", "https://leetcode.com/problems/path-with-maximum-gold/", "", ""],
  ["Letter Combinations of a Phone Number", "Backtracking", "Decision Tree / Sequence Generation", "Medium", "letter-combinations-of-a-phone-number", "", "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", "", ""],
  ["Expression Add Operators", "Backtracking", "Decision Tree / Sequence Generation", "Hard", "expression-add-operators", "", "https://leetcode.com/problems/expression-add-operators/", "", ""],
  ["All possible Full binary Trees", "Backtracking", "Decision Tree / Sequence Generation", "Medium", "all-possible-full-binary-trees", "e23e4a320fc8", "https://leetcode.com/problems/all-possible-full-binary-trees/", "", ""],
  ["Word Break 2", "Backtracking", "Decision Tree / Sequence Generation", "Hard", "word-break-ii", "", "https://leetcode.com/problems/word-break-ii/", "", ""],

  // Greedy (18)
  ["Merge Intervals", "Greedy", "Intervals & Reach", "Medium", "merge-intervals", "", "https://leetcode.com/problems/merge-intervals/", "", ""],
  ["Insert Interval", "Greedy", "Intervals & Reach", "Medium", "insert-interval", "", "https://leetcode.com/problems/insert-interval/", "", ""],
  ["Non-overlapping Intervals", "Greedy", "Intervals & Reach", "Medium", "non-overlapping-intervals", "", "https://leetcode.com/problems/non-overlapping-intervals/", "", ""],
  ["Meeting Rooms II", "Greedy", "Intervals & Reach", "Medium", "meeting-rooms-ii", "", "https://leetcode.com/problems/meeting-rooms-ii/", "", ""],
  ["Minimum Number of Arrows to Burst Balloons", "Greedy", "Intervals & Reach", "Medium", "minimum-number-of-arrows-to-burst-balloons", "", "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/", "", ""],
  ["Activity Selection Problem", "Greedy", "Intervals & Reach", "Easy", "rb-activity-selection-1587115620", "3e02ef98beb8", "https://www.geeksforgeeks.org/problems/activity-selection-1587115620/1", "", ""],
  ["Jump Game", "Greedy", "Intervals & Reach", "Medium", "jump-game", "", "https://leetcode.com/problems/jump-game/", "", ""],
  ["Jump Game II", "Greedy", "Intervals & Reach", "Medium", "jump-game-ii", "", "https://leetcode.com/problems/jump-game-ii/", "", ""],
  ["Minimum Number of Taps to Open to Water Garden", "Greedy", "Intervals & Reach", "Hard", "minimum-number-of-taps-to-open-to-water-a-garden", "", "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/", "", ""],
  ["Car Pooling / Capacity to Transport", "Greedy", "Intervals & Reach", "Medium", "car-pooling", "", "https://leetcode.com/problems/car-pooling/", "", ""],
  ["Largest Number", "Greedy", "Sorting / Local Choice", "Medium", "largest-number", "", "https://leetcode.com/problems/largest-number/", "", ""],
  ["Fractional Knapsack", "Greedy", "Sorting / Local Choice", "Medium", "fractional-knapsack-1587115620", "", "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1", "", "fractional-knapsack-1587115620"],
  ["Partition Labels", "Greedy", "Sorting / Local Choice", "Medium", "partition-labels", "", "https://leetcode.com/problems/partition-labels/", "", ""],
  ["Candy Distribution", "Greedy", "Sorting / Local Choice", "Hard", "candy", "", "https://leetcode.com/problems/candy/", "", ""],
  ["Task Scheduler (frequency-based greedy)", "Greedy", "Sorting / Local Choice", "Medium", "task-scheduler", "", "https://leetcode.com/problems/task-scheduler/", "", ""],
  ["Minimum Platforms / Resource Allocation", "Greedy", "Sorting / Local Choice", "Medium", "rb-minimum-platforms-1587115620", "1dcddf5c40c6", "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1", "", ""],
  ["Maximum Units on a Truck", "Greedy", "Sorting / Local Choice", "Easy", "maximum-units-on-a-truck", "", "https://leetcode.com/problems/maximum-units-on-a-truck/", "", ""],
  ["Next Permutation", "Greedy", "Sorting / Local Choice", "Medium", "next-permutation", "", "https://leetcode.com/problems/next-permutation/", "", ""],

  // Dynamic Programming (45)
  ["Climbing Stairs", "Dynamic Programming", "1D / Linear DP", "Easy", "climbing-stairs", "", "https://leetcode.com/problems/climbing-stairs/", "https://youtu.be/Z27GTaBEiMg?si=SMDB8BYTXkZk7G2p", ""],
  ["N-th Tribonacci Number", "Dynamic Programming", "1D / Linear DP", "Easy", "n-th-tribonacci-number", "", "https://leetcode.com/problems/n-th-tribonacci-number/", "", ""],
  ["House Robber", "Dynamic Programming", "1D / Linear DP", "Medium", "house-robber", "", "https://leetcode.com/problems/house-robber/", "", ""],
  ["House Robber II", "Dynamic Programming", "1D / Linear DP", "Medium", "house-robber-ii", "", "https://leetcode.com/problems/house-robber-ii/", "", ""],
  ["Unique Paths", "Dynamic Programming", "2D / Grid DP", "Medium", "unique-paths", "", "https://leetcode.com/problems/unique-paths/", "https://youtu.be/NA4E0QQdTOk?si=tzUU5ismfzX4CCxn", ""],
  ["Unique Paths 2", "Dynamic Programming", "2D / Grid DP", "Medium", "unique-paths-ii", "", "https://leetcode.com/problems/unique-paths-ii/", "", ""],
  ["Minimum Path Sum", "Dynamic Programming", "2D / Grid DP", "Medium", "minimum-path-sum", "", "https://leetcode.com/problems/minimum-path-sum/", "", ""],
  ["Minimum Falling Path Sum", "Dynamic Programming", "2D / Grid DP", "Medium", "minimum-falling-path-sum", "", "https://leetcode.com/problems/minimum-falling-path-sum/", "", ""],
  ["Maximum Path Sum in Grid", "Dynamic Programming", "2D / Grid DP", "Medium", "rb-path-in-matrix3805", "e5813d24ce7a", "https://www.geeksforgeeks.org/problems/path-in-matrix3805/1", "", ""],
  ["Frog Jump", "Dynamic Programming", "2D / Grid DP", "Hard", "frog-jump", "fb54f3b357ed", "https://leetcode.com/problems/frog-jump/", "", ""],
  ["Cherry Pickup 2", "Dynamic Programming", "2D / Grid DP", "Hard", "cherry-pickup-ii", "", "https://leetcode.com/problems/cherry-pickup-ii/", "", ""],
  ["Dungeon Game", "Dynamic Programming", "2D / Grid DP", "Hard", "dungeon-game", "", "https://leetcode.com/problems/dungeon-game/", "", ""],
  ["Longest Common Subsequence", "Dynamic Programming", "DP on Strings", "Medium", "longest-common-subsequence", "", "https://leetcode.com/problems/longest-common-subsequence/", "", ""],
  ["Longest Palindromic Subsequence", "Dynamic Programming", "DP on Strings", "Medium", "longest-palindromic-subsequence", "", "https://leetcode.com/problems/longest-palindromic-subsequence/", "", ""],
  ["Minimum Insertions to Make String Palindrome", "Dynamic Programming", "DP on Strings", "Hard", "minimum-insertion-steps-to-make-a-string-palindrome", "", "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/", "", ""],
  ["Minimum Number of Insertions and Deletions", "Dynamic Programming", "DP on Strings", "Medium", "delete-operation-for-two-strings", "", "https://leetcode.com/problems/delete-operation-for-two-strings/", "", ""],
  ["Edit Distance", "Dynamic Programming", "DP on Strings", "Medium", "edit-distance", "", "https://leetcode.com/problems/edit-distance/", "", ""],
  ["Regular Expression Matching", "Dynamic Programming", "DP on Strings", "Hard", "regular-expression-matching", "", "https://leetcode.com/problems/regular-expression-matching/", "", ""],
  ["Distinct Subsequences", "Dynamic Programming", "DP on Strings", "Hard", "distinct-subsequences", "", "https://leetcode.com/problems/distinct-subsequences/", "", ""],
  ["Palindrome Partitioning II", "Dynamic Programming", "DP on Strings", "Hard", "palindrome-partitioning-ii", "", "https://leetcode.com/problems/palindrome-partitioning-ii/", "", ""],
  ["Shortest Common Supersequence", "Dynamic Programming", "DP on Strings", "Hard", "shortest-common-supersequence", "", "https://leetcode.com/problems/shortest-common-supersequence/", "", ""],
  ["Scramble String", "Dynamic Programming", "DP on Strings", "Hard", "scramble-string", "091b8a31bad3", "https://leetcode.com/problems/scramble-string/", "", ""],
  ["0-1 Knapsack", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "0-1-knapsack-problem", "", "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem/1", "", "0-1-knapsack-problem"],
  ["Partition Equal Subset Sum", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "partition-equal-subset-sum", "", "https://leetcode.com/problems/partition-equal-subset-sum/", "", ""],
  ["Partition with given difference", "Dynamic Programming", "Knapsack / Subset Sum", "Hard", "partition-array-into-two-arrays-to-minimize-sum-difference", "a0f2bb38aef4", "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/", "", ""],
  ["Coin Change", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "coin-change", "", "https://leetcode.com/problems/coin-change/", "", ""],
  ["Coin Change II", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "coin-change-ii", "", "https://leetcode.com/problems/coin-change-ii/", "", ""],
  ["Target Sum", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "target-sum", "", "https://leetcode.com/problems/target-sum/", "", ""],
  ["Subset Sum", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "subset-sum-problem-1611555638", "", "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1", "", "subset-sum-problem-1611555638"],
  ["Combination Sum IV", "Dynamic Programming", "Knapsack / Subset Sum", "Medium", "combination-sum-iv", "", "https://leetcode.com/problems/combination-sum-iv/", "", ""],
  ["House Robber III", "Dynamic Programming", "DP on Trees / DAGs", "Medium", "house-robber-iii", "", "https://leetcode.com/problems/house-robber-iii/", "", ""],
  ["Path Sum III", "Dynamic Programming", "DP on Trees / DAGs", "Medium", "path-sum-iii", "", "https://leetcode.com/problems/path-sum-iii/", "", ""],
  ["Binary Tree Cameras", "Dynamic Programming", "DP on Trees / DAGs", "Hard", "binary-tree-cameras", "", "https://leetcode.com/problems/binary-tree-cameras/", "", ""],
  ["Matrix Chain Multiplication (MCM)", "Dynamic Programming", "DP on Intervals", "Medium", "matrix-chain-multiplication0303", "", "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1", "", "matrix-chain-multiplication0303"],
  ["Burst Balloons", "Dynamic Programming", "DP on Intervals", "Hard", "burst-balloons", "", "https://leetcode.com/problems/burst-balloons/", "", ""],
  ["Minimum Cost to Merge Stones", "Dynamic Programming", "DP on Intervals", "Hard", "minimum-cost-to-merge-stones", "90394bb05e6f", "https://leetcode.com/problems/minimum-cost-to-merge-stones/", "", ""],
  ["Min cost to cut a stick", "Dynamic Programming", "DP on Intervals", "Hard", "minimum-cost-to-cut-a-stick", "", "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", "", ""],
  ["Merge Intervals with Cost", "Dynamic Programming", "DP on Intervals", "Medium", "matrix-chain-multiplication0303", "", "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1", "", "matrix-chain-multiplication0303"],
  ["Evaluate Expression to True (Boolean Parenthesization)", "Dynamic Programming", "DP on Intervals", "Hard", "rb-boolean-parenthesization5610", "15e56b8f1461", "https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1", "", ""],
  ["Best Time to Buy and Sell Stock", "Dynamic Programming", "DP on Stocks", "Easy", "best-time-to-buy-and-sell-stock", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", "", ""],
  ["Best Time to Buy and Sell Stock II", "Dynamic Programming", "DP on Stocks", "Medium", "best-time-to-buy-and-sell-stock-ii", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", "", ""],
  ["Best Time to Buy and Sell Stock III", "Dynamic Programming", "DP on Stocks", "Hard", "best-time-to-buy-and-sell-stock-iii", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/", "", ""],
  ["Best Time to Buy and Sell Stock IV", "Dynamic Programming", "DP on Stocks", "Hard", "best-time-to-buy-and-sell-stock-iv", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", "", ""],
  ["Best Time to Buy and Sell Stock with Cooldown", "Dynamic Programming", "DP on Stocks", "Medium", "best-time-to-buy-and-sell-stock-with-cooldown", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/", "", ""],
  ["Best Time to Buy and Sell Stock with Transaction Fee", "Dynamic Programming", "DP on Stocks", "Medium", "best-time-to-buy-and-sell-stock-with-transaction-fee", "", "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", "", ""],

  // Trie (11)
  ["Implement Trie (Prefix Tree)", "Trie", "Basic Trie Operations", "Medium", "implement-trie-prefix-tree", "", "https://leetcode.com/problems/implement-trie-prefix-tree/", "", ""],
  ["Add and Search Word", "Trie", "Basic Trie Operations", "Medium", "design-add-and-search-words-data-structure", "", "https://leetcode.com/problems/design-add-and-search-words-data-structure/", "", ""],
  ["Longest common prefix", "Trie", "Basic Trie Operations", "Easy", "longest-common-prefix", "", "https://leetcode.com/problems/longest-common-prefix/", "", ""],
  ["Longest word in dictionary", "Trie", "Basic Trie Operations", "Medium", "longest-word-in-dictionary", "", "https://leetcode.com/problems/longest-word-in-dictionary/", "", ""],
  ["Search Suggestions System", "Trie", "Basic Trie Operations", "Medium", "search-suggestions-system", "", "https://leetcode.com/problems/search-suggestions-system/", "", ""],
  ["Word Break", "Trie", "Word Break / Segmentation", "Medium", "word-break", "", "https://leetcode.com/problems/word-break/", "", ""],
  ["Concatenated Words", "Trie", "Word Break / Segmentation", "Hard", "concatenated-words", "", "https://leetcode.com/problems/concatenated-words/", "", ""],
  ["Replace Words", "Trie", "Word Break / Segmentation", "Medium", "replace-words", "", "https://leetcode.com/problems/replace-words/", "", ""],
  ["Maximum XOR of Two Numbers in Array", "Trie", "Bitwise Trie / XOR", "Medium", "maximum-xor-of-two-numbers-in-an-array", "", "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", "", ""],
  ["Maximum XOR With an Element From Array", "Trie", "Bitwise Trie / XOR", "Hard", "maximum-xor-with-an-element-from-array", "", "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", "", ""],
  ["Bit Manipulation / Subset XOR Problems", "Trie", "Bitwise Trie / XOR", "Easy", "sum-of-all-subset-xor-totals", "", "https://leetcode.com/problems/sum-of-all-subset-xor-totals/", "", ""],

  // Bit Manipulation (16)
  ["Missing Number", "Bit Manipulation", "Basic Bit Operations", "Easy", "missing-number", "", "https://leetcode.com/problems/missing-number/", "", ""],
  ["Number of 1 Bits / Hamming Weight", "Bit Manipulation", "Basic Bit Operations", "Easy", "number-of-1-bits", "", "https://leetcode.com/problems/number-of-1-bits/", "", ""],
  ["Alternating Bits", "Bit Manipulation", "Basic Bit Operations", "Easy", "binary-number-with-alternating-bits", "73f66a93acd8", "https://leetcode.com/problems/binary-number-with-alternating-bits/", "", ""],
  ["Check kth bit is set or not", "Bit Manipulation", "Basic Bit Operations", "Medium", "find-kth-bit-in-nth-binary-string", "e9e7b560063b", "https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/", "", ""],
  ["Power of Two", "Bit Manipulation", "Basic Bit Operations", "Easy", "power-of-two", "", "https://leetcode.com/problems/power-of-two/", "", ""],
  ["Unique Numbers 2", "Bit Manipulation", "Basic Bit Operations", "Medium", "rb-finding-the-numbers0215", "9eb4b46c98d6", "https://www.geeksforgeeks.org/problems/finding-the-numbers0215/1", "", ""],
  ["Single Number", "Bit Manipulation", "Basic Bit Operations", "Easy", "single-number", "", "https://leetcode.com/problems/single-number/", "", ""],
  ["Single Number II", "Bit Manipulation", "Basic Bit Operations", "Medium", "single-number-ii", "", "https://leetcode.com/problems/single-number-ii/", "", ""],
  ["Single Number III", "Bit Manipulation", "Basic Bit Operations", "Medium", "single-number-iii", "", "https://leetcode.com/problems/single-number-iii/", "", ""],
  ["Subsets", "Bit Manipulation", "Subsets / Bitmask", "Medium", "subsets", "", "https://leetcode.com/problems/subsets/", "", ""],
  ["Subsets II", "Bit Manipulation", "Subsets / Bitmask", "Medium", "subsets-ii", "", "https://leetcode.com/problems/subsets-ii/", "", ""],
  ["Partition to K Equal Sum Subsets", "Bit Manipulation", "Subsets / Bitmask", "Medium", "partition-to-k-equal-sum-subsets", "", "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/", "", ""],
  ["Maximum XOR of Two Numbers in Array", "Bit Manipulation", "Advanced XOR", "Medium", "maximum-xor-of-two-numbers-in-an-array", "", "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/", "", ""],
  ["Maximum XOR With an Element From Array", "Bit Manipulation", "Advanced XOR", "Hard", "maximum-xor-with-an-element-from-array", "", "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", "", ""],
  ["Subarray XOR Queries / K-th XOR", "Bit Manipulation", "Advanced XOR", "Medium", "xor-queries-of-a-subarray", "e3093ebfdc74", "https://leetcode.com/problems/xor-queries-of-a-subarray/", "", ""],
  ["Sum of Subset XOR Totals", "Bit Manipulation", "Advanced XOR", "Easy", "sum-of-all-subset-xor-totals", "", "https://leetcode.com/problems/sum-of-all-subset-xor-totals/", "", ""],
];

function extractLeetCodeProblemSlug(url: string): string | null {
  if (!url || url.includes('/discuss/')) return null;
  const match = url.match(/^https:\/\/leetcode\.com\/problems\/([^/?#]+)/);
  return match ? match[1] : null;
}

const ncBySlug = new Map<string, NeetCodeProblem>(
  NEETCODE_250_PROBLEMS.map((p) => [p.id, p])
);

const striverById = new Map<string, NeetCodeProblem>(
  STRIVER_A2Z_PROBLEMS.map((p) => [p.id, p])
);

const striverByLcSlug = new Map<string, NeetCodeProblem>();
for (const p of STRIVER_A2Z_PROBLEMS) {
  if (ncBySlug.has(p.id) || !p.url) continue;
  const lcSlug = extractLeetCodeProblemSlug(p.url);
  if (lcSlug && !striverByLcSlug.has(lcSlug)) {
    striverByLcSlug.set(lcSlug, p);
  }
}

const dsa31OnlyByLcSlug = new Map<string, NeetCodeProblem>();
for (const p of DSA_31_PROBLEMS) {
  if (ncBySlug.has(p.id) || striverById.has(p.id) || !p.url) continue;
  const lcSlug = extractLeetCodeProblemSlug(p.url);
  if (lcSlug && !dsa31OnlyByLcSlug.has(lcSlug)) {
    dsa31OnlyByLcSlug.set(lcSlug, p);
  }
}

export const RISINGBRAIN_PWS_PROBLEMS: NeetCodeProblem[] = RAW_RISINGBRAIN_PWS.map(
  ([title, topic, subtopic, difficulty, slug, rowHex, url, videoUrl, striverGfgKey], idx) => {
    const lcSlug = extractLeetCodeProblemSlug(url);
    const rowKey = `rb-pws-${idx + 1}`;
    const videoField = videoUrl ? { videoUrl } : {};

    const ncMatch = lcSlug ? ncBySlug.get(lcSlug) : undefined;
    if (ncMatch) {
      return {
        id: ncMatch.id,
        rowKey,
        number: idx + 1,
        lcNumber: ncMatch.lcNumber,
        title,
        topic,
        subtopic,
        difficulty,
        slug: ncMatch.slug,
        url,
        ...videoField,
        ...(ncMatch.isPremium ? { isPremium: true } : {}),
      };
    }

    const striverMatch =
      (lcSlug ? striverByLcSlug.get(lcSlug) : undefined) ??
      (striverGfgKey ? striverById.get(GFG_TO_STRIVER_ID[striverGfgKey]) : undefined);
    if (striverMatch) {
      return {
        id: striverMatch.id,
        rowKey,
        number: idx + 1,
        title,
        topic,
        subtopic,
        difficulty,
        slug: striverMatch.slug,
        url,
        ...videoField,
        ...(striverMatch.rowUuid ? { rowUuid: striverMatch.rowUuid } : {}),
      };
    }

    const dsa31Match = lcSlug ? dsa31OnlyByLcSlug.get(lcSlug) : undefined;
    if (dsa31Match) {
      return {
        id: dsa31Match.id,
        rowKey,
        number: idx + 1,
        title,
        topic,
        subtopic,
        difficulty,
        slug: dsa31Match.slug,
        url,
        ...videoField,
        ...(dsa31Match.rowUuid ? { rowUuid: dsa31Match.rowUuid } : {}),
      };
    }

    return {
      id: slug,
      rowKey,
      number: idx + 1,
      title,
      topic,
      subtopic,
      difficulty,
      slug,
      url,
      ...videoField,
      rowUuid: getRisingBrainRowId(rowHex),
    };
  }
);
