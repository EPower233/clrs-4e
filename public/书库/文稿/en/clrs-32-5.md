# 32.5 Suffix arrays

Source pages 1270–1283 · [中文](../zh/clrs-32-5.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-32-5.md#b0) · [Manual](clrs-sup-2-l-32-5.md#b0)

<a id="b0"></a>

The algorithms we have seen thus far in this chapter can efficiently find all occurrences of a pattern in a text. That is, however, all they can do. This section presents a different approach—suffix arrays—with which you can find all occurrences of a pattern in a text, but also quite a bit more. A suffix array won’t find all occurrences of a pattern as quickly as, say, the Knuth-Morris-Pratt algorithm, but its additional flexibility makes it well worth studying.

<a id="b1"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T\[i\] | r | a | t | a | t | a | t |



| i | SA\[i\] | rank\[i\] | LCP\[i\] | suffix T\[SA\[i\] : \] |
| --- | --- | --- | --- | --- |
| 1 | 6 | 4 | 0 | at |
| 2 | 4 | 3 | 2 | atat |
| 3 | 2 | 7 | 4 | atatat |
| 4 | 1 | 2 | 0 | ratatat |
| 5 | 7 | 6 | 0 | t |
| 6 | 5 | 1 | 1 | tat |
| 7 | 3 | 5 | 3 | tatat |

<a id="b2"></a>

<strong>[Figure 32.11](clrs-32-5.md#b1)</strong> The suffix array <em>SA</em>, rank array <em>rank</em>, longest common prefix array <em>LCP</em>, and lexicographically sorted suffixes of the text <em>T</em> = `ratatat` with length <em>n</em> = 7. The value of <em>rank</em>\[<em>i</em>\] indicates the position of the suffix <em>T</em>\[<em>i</em>:\] in the lexicographically sorted order: <em>rank</em>\[<em>SA</em>\[<em>i</em>\]\] = <em>i</em> for <em>i</em> = 1, 2, …, <em>n</em>. The <em>rank</em> array is used to compute the <em>LCP</em> array.

<a id="b3"></a>

A suffix array is simply a compact way to represent the lexicographically sorted order of all <em>n</em> suffixes of a length-<em>n</em> text. Given a text <em>T</em>\[1:<em>n</em>\], let <em>T</em>\[<em>i</em>:\] denote the suffix <em>T</em>\[<em>i</em>:<em>n</em>\]. The <strong><em>suffix array</em></strong> <em>SA</em>\[1:<em>n</em>\] of <em>T</em> is defined such that if <em>SA</em>\[<em>i</em>\] = <em>j</em>, then <em>T</em>\[<em>j</em>:\] is the <em>i</em>th suffix of <em>T</em> in lexicographic order.[<sup>3</sup>](clrs-32-notes.md#b4) That is, the <em>i</em>th suffix of <em>T</em> in lexicographic order is <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\]. Along with the suffix array, another useful array is the <strong><em>longest common prefix array</em></strong> <em>LCPOE</em>\[1:<em>n</em>\]. The entry <em>LCP</em>\[<em>i</em>\] gives the length of the longest common prefix between the <em>i</em>th and (<em>i</em> – 1)st suffixes in the sorted order (with <em>LCP</em>\[<em>SA</em>\[1\]\] defined to be 0, since there is no prefix lexicographically smaller than <em>T</em>\[<em>SA</em>\[1\]:\]). [Figure 32.11](clrs-32-5.md#b1) shows the suffix array and longest common prefix array for the 7-character text `ratatat`.

> 校注　原页将数组名印成了 LCPOE，并把首项写成了 LCP\[SA\[1\]\]。对照图 32.11，数组应为 LCP\[1:n\]，首项为 LCP\[1\] = 0，因为按字典序排在首位的后缀没有前一个后缀可供比较。

<a id="b4"></a>

Given the suffix array for a text, you can search for a pattern via binary search on the suffix array. Each occurrence of a pattern in the text starts some suffix of the text, and because the suffix array is in lexicographically sorted order, all occurrences of a pattern will appear at the start of consecutive entries of the suffix array. For example, in [Figure 32.11](clrs-32-5.md#b1), the three occurrences of `at` in `ratatat` appear in entries 1 through 3 of the suffix array. If you find the length-<em>m</em> pattern in the length-<em>n</em> suffix array via binary search (taking <em>O</em>(<em>m</em> lg <em>n</em>) time because each comparison takes <em>O</em>(<em>m</em>) time), then you can find all occurrences of the pattern in the text by searching backward and forward from that spot until you find a suffix that does not start with the pattern (or you go beyond the bounds of the suffix array). If the pattern occurs <em>k</em> times, then the time to find all <em>k</em> occurrences is <em>O</em>(<em>m</em> lg <em>n</em> + <em>km</em>).

<a id="b5"></a>

With the longest common prefix array, you can find a longest repeated substring, that is, the longest substring that occurs more than once in the text. If <em>LCP</em>\[<em>i</em>\] contains a maximum value in the <em>LCP</em> array, then a longest repeated substring appears in <em>T</em>\[<em>SA</em>\[<em>i</em>\]:<em>SA</em>\[<em>i</em>\] + <em>LCP</em>\[<em>i</em>\] – 1\]. In the example of [Figure 32.11](clrs-32-5.md#b1), the <em>LCP</em> array has one maximum value: <em>LCP</em>\[3\] = 4. Therefore, since <em>SA</em>\[3\] = 2, the longest repeated substring is <em>T</em>\[2:5\] = `atat`. [Exercise 32.5-3](clrs-32-5.md#b53) asks you to use the suffix array and longest common prefix array to find the longest common substrings between two texts. Next, we’ll see how to compute the suffix array for an <em>n</em>-character text in <em>O</em>(<em>n</em> lg <em>n</em>) time and, given the suffix array and the text, how to compute the longest common prefix array in Θ(<em>n</em>) time.

<a id="b6"></a>

### Computing the suffix array

<a id="b7"></a>

There are several algorithms to compute the suffix array of a length-<em>n</em> text. Some run in linear time, but are rather complicated. One such algorithm is given in [Problem 32-2](clrs-32-problems.md#b6). Here we’ll explore a simpler algorithm that runs in Θ(<em>n</em> lg <em>n</em>) time.

<a id="b8"></a>

The idea behind the <em>O</em>(<em>n</em> lg <em>n</em>)-time procedure [COMPUTE-SUFFIX-ARRAY](clrs-32-5.md#b12) is to lexicographically sort substrings of the text with increasing lengths. The procedure makes several passes over the text, with the substring length doubling each time. By the ⌈lg <em>n</em>⌉th pass, the procedure is sorting all the suffixes, thereby gaining the information needed to construct the suffix array. The key to attaining an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm will be to have each pass after the first sort in linear time, which will indeed be possible by using radix sort.

<a id="b9"></a>

Let’s start with a simple observation. Consider any two strings, <em>s</em><sub>1</sub> and <em>s</em><sub>2</sub>. Decompose <em>s</em><sub>1</sub> into s′<sub>1</sub> and s″<sub>1</sub>, so that <em>s</em><sub>1</sub> is s′<sub>1</sub> concatenated with s″<sub>1</sub>. Likewise, let <em>s</em><sub>2</sub> be s′<sub>2</sub> concatenated with s″<sub>2</sub>. Now, suppose that s′<sub>1</sub> is lexicographically smaller than s′<sub>2</sub>. Then, regardless of s″<sub>1</sub> and s″<sub>2</sub>, it must be the case that <em>s</em><sub>1</sub> is lexicographically smaller than <em>s</em><sub>2</sub>. For example, let <em>s</em><sub>1</sub> = `aaz` and <em>s</em><sub>2</sub> = `aba`, and decompose <em>s</em><sub>1</sub> into s′<sub>1</sub> = aa and s″<sub>1</sub> = z and <em>s</em><sub>2</sub> into s′<sub>2</sub> = ab and s″<sub>2</sub> = a. Because s′<sub>1</sub> is lexicographically smaller than s′<sub>2</sub>, it follows that <em>s</em><sub>1</sub> is lexicographically smaller than <em>s</em><sub>2</sub>, even though s″<sub>2</sub> is lexicographically smaller than s″<sub>1</sub>.

<a id="b10"></a>

Instead of comparing substrings directly, COMPUTE-SUFFIX-ARRAY represents substrings of the text with integer <strong><em>ranks</em></strong>. Ranks have the simple property that one substring is lexicographically smaller then another if and only if it has a smaller rank. Identical substrings have equal ranks.

<a id="b11"></a>

Where do these ranks come from? Initially, the substrings being considered are just single characters from the text. Assume that, as in many programming languages, there is a function, ord, that maps a character to its underlying encoding, which is a positive integer. The ord function could be the ASCII or Unicode encodings or any other function that produces a relative ordering of the characters. For example if all the characters are known to be lowercase letters, then ord(`a`) = 1, ord(`b`) = 2, …, ord(`z`) = 26 would work. Once the substrings being considered contain multiple characters, their ranks will be positive integers less than or equal to <em>n</em>, coming from their relative order after being sorted. An empty substring always has rank 0, since it is lexicographically less than any nonempty substring.

<a id="b12"></a>

```
COMPUTE-SUFFIX-ARRAY(T, n)
 1  allocate arrays substr-rank[1:n], rank[1:n], and SA[1:n]
 2  for i = 1 to n
 3      substr-rank[i].left-rank = ord(T[i])
 4      if i < n
 5          substr-rank[i].right-rank = ord(T[i + 1])
 6      else substr-rank[i].right-rank = 0
 7      substr-rank[i].index = i
 8  sort the array substr-rank into monotonically increasing order based on the  left-rank attributes, using the  right-rank attributes to break ties; if still a tie, the order does not matter
 9  l = 2
10  while l < n
11      MAKE-RANKS(substr-rank, rank, n)
12      for i = 1 to n
13          substr-rank[i].left-rank = rank[i]
14          if i + l ≤ n
15              substr-rank[i].right-rank = rank[i + l]
16          else substr-rank[i].right-rank = 0
17          substr-rank[i].index = i
18      sort the array substr-rank into monotonically increasing order based on the left-rank attributes, using the right-rank attributes to break ties; if still a tie, the order does not matter
19      l = 2l
20  for i = 1 to n
21      SA[i] = substr-rank[i].index
22  return SA
```

<a id="b13"></a>

```
MAKE-RANKS(substr-rank, rank, n)
1  r = 1
2  rank[substr-rank[1].index] = r
3  for i = 2 to n
4      if substr-rank[i].left-rank ≠ substr-rank[i – 1].left-rank or substr-rank[i].right-rank ≠ substr-rank[i – 1].right-rank
5          r = r + 1
6      rank[substr-rank[i].index] = r
```

<a id="b14"></a>

After lines 2–7

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 114 | 97 | 1 | ra |
| 2 | 97 | 116 | 2 | at |
| 3 | 116 | 97 | 3 | ta |
| 4 | 97 | 116 | 4 | at |
| 5 | 116 | 97 | 5 | ta |
| 6 | 97 | 116 | 6 | at |
| 7 | 116 | 0 | 7 | t |



After line 8

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 97 | 116 | 2 | at |
| 2 | 97 | 116 | 4 | at |
| 3 | 97 | 116 | 6 | at |
| 4 | 114 | 97 | 1 | ra |
| 5 | 116 | 0 | 7 | t |
| 6 | 116 | 97 | 3 | ta |
| 7 | 116 | 97 | 5 | ta |

<a id="b15"></a>

<strong>[Figure 32.12](clrs-32-5.md#b14)</strong> The <em>substr-</em><em>rank</em> array for indices <em>i</em> = 1, 2, …, 7 after the <strong>for</strong> loop of lines 2–7 and after the sorting step in line 8 for input string <em>T</em> = `ratatat`.

<a id="b16"></a>

The COMPUTE-SUFFIX-ARRAY procedure uses objects internally to keep track of the relative ordering of the substrings according to their ranks. When considering substrings of a given length, the procedure creates and sorts an array <em>substr-</em><em>rank</em>\[1:<em>n</em>\] of <em>n</em> objects, each with the following attributes:

<a id="b17"></a>

- <em>left-rank</em> contains the rank of the left part of the substring.

<a id="b18"></a>

- <em>right-rank</em> contains the rank of the right part of the substring.

<a id="b19"></a>

- <em>index</em> contains the index into the text <em>T</em> of where the substring starts.

<a id="b20"></a>

Before delving into the details of how the procedure works, let’s look at how it operates on the input text `ratatat`, with <em>n</em> = 7. Assuming that the ord function returns the ASCII code for a character, [Figure 32.12](clrs-32-5.md#b14) shows the <em>substr-</em><em>rank</em> array after the <strong>for</strong> loop of lines 2–7 and then after the sorting step in line 8. The <em>left-rank</em> and <em>right-rank</em> values after lines 2–7 are the ranks of length-1 substrings in positions <em>i</em> and <em>i</em> + 1, for <em>i</em> = 1, 2, …, <em>n</em>. These initial ranks are the ASCII values of the characters. At this point, the <em>left-rank</em> and <em>right-rank</em> values give the ranks of the left and right part of each substring of length 2. Because the substring starting at index 7 consists of only one character, its right part is empty and so its <em>right-rank</em> is 0. After the sorting step in line 8, the <em>substr-</em><em>rank</em> array gives the relative lexicographic order of all the substrings of length 2, with starting points of these substrings in the <em>index</em> attribute. For example, the lexicographically smallest length-2 substring is `at`, which starts at position <em>substr-</em><em>rank</em>\[1\].<em>index</em>, which equals 2. This substring also occurs at positions <em>substr-</em><em>rank</em>\[2\].<em>index</em> = 4 and <em>substr-</em><em>rank</em>\[3\].<em>index</em> = 6.

<a id="b21"></a>

The procedure then enters the <strong>while</strong> loop of lines 10–19. The loop variable <em>l</em> gives an upper bound on the length of substrings that have been sorted thus far. Entering the <strong>while</strong> loop, therefore, the substrings of length at most <em>l</em> = 2 are sorted. The call of MAKE-RANKS in line 11 gives each of these substrings its rank in the sorted order, from 1 up to the number of unique length-2 substrings, based on the values it finds in the <em>substr-</em><em>rank</em> array. With <em>l</em> = 2, MAKE-RANKS sets <em>rank</em>\[<em>i</em>\] to be the rank of the length-2 substring <em>T</em>\[<em>i</em>:<em>i</em> + 1\]. [Figure 32.13](clrs-32-5.md#b22) shows these new ranks, which are not necessarily unique. For example, since the length-2 substring `at` occurs at positions 2, 4, and 6, MAKE-RANKS finds that <em>substr-</em><em>rank</em>\[1\], <em>substr-</em><em>rank</em>\[2\], and <em>substr-</em><em>rank</em>\[3\] have equal values in <em>left-rank</em> and in <em>right-rank</em>. Since <em>substr-</em><em>rank</em>\[1\].<em>index</em> = 2, <em>substr-</em><em>rank</em>\[2\].<em>index</em> = 4, and <em>substr-</em><em>rank</em>\[3\].<em>index</em> = 6, and since `at` is the smallest substring in lexicographic order, MAKE-RANKS sets <em>rank</em>\[2\] = <em>rank</em>\[4\] = <em>rank</em>\[6\] = 1.

<a id="b22"></a>

After line 11

| i | rank |
| --- | --- |
| 1 | 2 |
| 2 | 1 |
| 3 | 4 |
| 4 | 1 |
| 5 | 4 |
| 6 | 1 |
| 7 | 3 |



After lines 12–17

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 2 | 4 | 1 | rata |
| 2 | 1 | 1 | 2 | atat |
| 3 | 4 | 4 | 3 | tata |
| 4 | 1 | 1 | 4 | atat |
| 5 | 4 | 3 | 5 | tat |
| 6 | 1 | 0 | 6 | at |
| 7 | 3 | 0 | 7 | t |



After line 18

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | at |
| 2 | 1 | 1 | 2 | atat |
| 3 | 1 | 1 | 4 | atat |
| 4 | 2 | 4 | 1 | rata |
| 5 | 3 | 0 | 7 | t |
| 6 | 4 | 3 | 5 | tat |
| 7 | 4 | 4 | 3 | tata |

<a id="b23"></a>

<strong>[Figure 32.13](clrs-32-5.md#b22)</strong> The <em>rank</em> array after line 11 and the <em>substr-</em><em>rank</em> array after lines 12–17 and after line 18 in the first iteration of the <strong>while</strong> loop of lines 10–19, where <em>l</em> = 2.

<a id="b24"></a>

This iteration of the <strong>while</strong> loop will sort the substrings of length at most 4 based on the ranks from sorting the substrings of length at most 2.

<a id="b25"></a>

The <strong>for</strong> loop of lines 12–17 reconstitutes the <em>substr-</em><em>rank</em> array, with <em>substr-</em><em>rank</em>\[<em>i</em>\].<em>left-rank</em> based on <em>rank</em>\[<em>i</em>\] (the rank of the length-2 substring <em>T</em>\[<em>i</em>:<em>i</em>+1\]) and <em>substr-</em><em>rank</em>\[<em>i</em>\].<em>right-rank</em> based on <em>rank</em>\[<em>i</em> + 2\] (the rank of the length-2 substring <em>T</em>\[<em>i</em> + 2:<em>i</em> + 3\], which is 0 if this substring starts beyond the end of the length-<em>n</em> text). Together, these two ranks give the relative rank of the length-4 substring <em>T</em>\[<em>i</em>:<em>i</em> + 3\]. [Figure 32.13](clrs-32-5.md#b22) shows the effect of lines 12–17. The figure also shows the result of sorting the <em>substr-</em><em>rank</em> array in line 18, based on the <em>left-rank</em> attribute, and using the <em>right-rank</em> attribute to break ties. Now <em>substr-</em><em>rank</em> gives the lexicographically sorted order of all substrings with length at most 4.

<a id="b26"></a>

The next iteration of the <strong>while</strong> loop, with <em>l</em> = 4, sorts the substrings of length at most 8 based on the ranks from sorting the substrings of length at most[<sup>4</sup>](clrs-32-notes.md#b5) 4. [Figure 32.14](clrs-32-5.md#b27) shows the ranks of the length-4 substrings and the <em>substr-</em><em>rank</em> array before and after sorting. This iteration is the final one, since with the length <em>n</em> of the text equaling 7, the procedure has sorted all substrings.

<a id="b27"></a>

After line 11

| i | rank |
| --- | --- |
| 1 | 3 |
| 2 | 2 |
| 3 | 6 |
| 4 | 2 |
| 5 | 5 |
| 6 | 1 |
| 7 | 4 |



After lines 12–17

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 3 | 5 | 1 | ratatat |
| 2 | 2 | 1 | 2 | atatat |
| 3 | 6 | 4 | 3 | tatat |
| 4 | 2 | 0 | 4 | atat |
| 5 | 5 | 0 | 5 | tat |
| 6 | 1 | 0 | 6 | at |
| 7 | 4 | 0 | 7 | t |



After line 18

| i | left-rank | right-rank | index | substring |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | at |
| 2 | 2 | 0 | 4 | atat |
| 3 | 2 | 1 | 2 | atatat |
| 4 | 3 | 5 | 1 | ratatat |
| 5 | 4 | 0 | 7 | t |
| 6 | 5 | 0 | 5 | tat |
| 7 | 6 | 4 | 3 | tatat |

<a id="b28"></a>

<strong>[Figure 32.14](clrs-32-5.md#b27)</strong> The <em>rank</em> array after line 11 and the <em>substr-</em><em>rank</em> array after lines 12–17 and after line 18 in the second—and final—iteration of the <strong>while</strong> loop of lines 10–19, where <em>l</em> = 4.

<a id="b29"></a>

In general, as the loop variable <em>l</em> increases, more and more of the right parts of the substrings are empty. Therefore, more of the <em>right-rank</em> values are 0. Because <em>i</em> is at most <em>n</em> within the loop of lines 12–17, the left part of each substring is always nonempty, and so all <em>left-rank</em> values are always positive.

<a id="b30"></a>

This example illuminates why the COMPUTE-SUFFIX-ARRAY procedure works. The initial ranks established in lines 2–7 are simply the ord values of the characters in the text, and so when line 8 sorts the <em>substr-</em><em>rank</em> array, its ordering corresponds to the lexicographic ordering of the length-2 substrings. Each iteration of the <strong>while</strong> loop of lines 10–19 takes sorted substrings of length <em>l</em> and produces sorted substrings of length 2<em>l</em>. Once <em>l</em> reaches or exceeds <em>n</em>, all substrings have been sorted.

<a id="b31"></a>

Within an iteration of the <strong>while</strong> loop, the MAKE-RANKS procedure “re-ranks” the substrings that were sorted, either by line 8 before the first iteration or by line 18 in the previous iteration. MAKE-RANKS takes a <em>substr-</em><em>rank</em> array, which has been sorted, and fills in an array <em>rank</em>\[1:<em>n</em>\] so that <em>rank</em>\[<em>i</em>\] is the rank of the <em>i</em>th substring represented in the <em>substr-</em><em>rank</em> array. Each rank is a positive integer, starting from 1, and going up to the number of unique substrings of length 2<em>l</em>. Substrings with equal values of <em>left-rank</em> and <em>right-rank</em> receive the same rank. Otherwise, a substring that is lexicographically smaller than another appears earlier in the <em>substr-</em><em>rank</em> array, and it receives a smaller rank. Once the substrings of length 2<em>l</em> are re-ranked, line 18 sorts them by rank, preparing for the next iteration of the <strong>while</strong> loop.

<a id="b32"></a>

Once <em>l</em> reaches or exceeds <em>n</em> and all substrings are sorted, the values in the <em>index</em> attributes give the starting positions of the sorted substrings. These indices are precisely the values that constitute the suffix array.

<a id="b33"></a>

Let’s analyze the running time of COMPUTE-SUFFIX-ARRAY. Lines 1–7 take Θ(<em>n</em>) time. Line 8 takes <em>O</em>(<em>n</em> lg <em>n</em>) time, using either merge sort (see [Section 2.3.1](clrs-2-3.md#b2)) or heapsort (see [Chapter 6](clrs-6.md)). Because the value of <em>l</em> doubles in each iteration of the <strong>while</strong> loop of lines 10–19, this loop makes ⌈lg <em>n</em>⌉ – 1 iterations. Within each iteration, the call of MAKE-RANKS takes Θ(<em>n</em>) time, as does the <strong>for</strong> loop of lines 12–17. Line 18, like line 8, takes <em>O</em>(<em>n</em> lg <em>n</em>) time, using either merge sort or heapsort. Finally, the <strong>for</strong> loop of lines 20–21 takes Θ(<em>n</em>) time. The total time works out to <em>O</em>(<em>n</em> lg<sup>2</sup> <em>n</em>).

<a id="b34"></a>

A simple observation allows us to reduce the running time to Θ(<em>n</em> lg <em>n</em>). The values of <em>left-rank</em> and <em>right-rank</em> being sorted in line 18 are always integers in the range 0 to <em>n</em>. Therefore, radix sort can sort the <em>substr-</em><em>rank</em> array in Θ(<em>n</em>) time by first running counting sort (see [Chapter 8](clrs-8.md)) based on <em>right-rank</em> and then running counting sort based on <em>left-rank</em>. Now each iteration of the <strong>while</strong> loop of lines 10–19 takes only Θ(<em>n</em>) time, giving a total time of Θ(<em>n</em> lg <em>n</em>).

<a id="b35"></a>

[Exercise 32.5-2](clrs-32-5.md#b52) asks you to make a simple modification to COMPUTE-SUFFIX-ARRAY that allows the <strong>while</strong> loop of lines 10– 19 to iterate fewer than ⌈lg <em>n</em>⌉ – 1 times for certain inputs.

<a id="b36"></a>

### Computing the <em>LCP</em> array

<a id="b37"></a>

Recall that <em>LCP</em>\[<em>i</em>\] is defined as the length of the longest common prefix of the (<em>i</em> – 1)st and <em>i</em>th lexicographically smallest suffixes <em>T</em>\[<em>SA</em>\[<em>i</em> – 1\]:\] and <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\]. Because <em>T</em>\[<em>SA</em>\[1\]:\] is the lexicographically smallest suffix, we define <em>LCP</em>\[1\] to be 0.

<a id="b38"></a>

In order to compute the <em>LCP</em> array, we need an array <em>rank</em> that is the inverse of the <em>SA</em> array, just like the final <em>rank</em> array in COMPUTE-SUFFIX-ARRAY: if <em>SA</em>\[<em>i</em>\] = <em>j</em>, then <em>rank</em>\[<em>j</em>\] = <em>i</em>. That is, we have <em>rank</em>\[<em>SA</em>\[<em>i</em>\]\] = <em>i</em> for <em>i</em> = 1, 2, …, <em>n</em>. For a suffix <em>T</em>\[<em>i</em>:\], the value of <em>rank</em>\[<em>i</em>\] gives the position of this suffix in the lexicographically sorted order. [Figure 32.11](clrs-32-5.md#b1) includes the <em>rank</em> array for the `ratatat` example. For example, the suffix `tat` is <em>T</em>\[5:\]. To find this suffix’s position in the sorted order, look up <em>rank</em>\[5\] = 6.

<a id="b39"></a>

To compute the <em>LCP</em> array, we will need to determine where in the lexicographically sorted order a suffix appears, but with its first character removed. The <em>rank</em> array helps. Consider the <em>i</em>th smallest suffix, which is <em>T</em>\[<em>SA</em>\[<em>i</em>\]:\]. Dropping its first character gives the suffix <em>T</em>\[<em>SA</em>\[<em>i</em>\] + 1:\], that is, the suffix starting at position <em>SA</em>\[<em>i</em>\] + 1 in the text. The location of this suffix in the sorted order is given by <em>rank</em>\[<em>SA</em>\[<em>i</em>\] + 1\]. For example, for the suffix `atat`, let’s see where to find `tat` (`atat` with its first character removed) in the lexicographically sorted order. The suffix `atat` appears in position 2 of the suffix array, and <em>SA</em>\[2\] = 4. Thus, <em>rank</em>\[<em>SA</em>\[2\] + 1\] = <em>rank</em>\[5\] = 6, and sure enough the suffix `tat` appears in location 6 in the sorted order.

<a id="b40"></a>

The procedure [COMPUTE-LCP](clrs-32-5.md#b41) produces the <em>LCP</em> array. The following lemma helps show that the procedure is correct.

<a id="b41"></a>

```
COMPUTE-LCP(T, SA, n)
 1  allocate arrays rank[1:n] and LCP[1:n]
 2  for i = 1 to n
 3      rank[SA[i]] = i   // by definition
 4  LCP[1] = 0   // also by definition
 5  l = 0   // initialize length of LCP
 6  for i = 1 to n
 7      if rank[i] > 1
 8          j = SA[rank[i] – 1]   // T[j:] precedes T[i:] lexicographically
 9          m = max {i, j }
10          while m + l ≤ n and T[i + l] == T[j + l]
11              l = l + 1   // next character is in common prefix
12          LCP[rank[i]] = l   // length of LCP of T[j:] and T[i:]
13          if l > 0
14              l = l – 1   // peel off first character of common prefix
15  return LCP
```

<a id="b42"></a>

> <strong><em>Lemma 32.8</em></strong>

<a id="b43"></a>

Consider suffixes <em>T</em>\[<em>i</em> – 1:\] and <em>T</em>\[<em>i</em>:\], which appear at positions <em>rank</em>\[<em>i</em> – 1\] and <em>rank</em>\[<em>i</em>\], respectively, in the lexicographically sorted order of suffixes. If <em>LCP</em>\[<em>rank</em>\[<em>i</em> – 1\]\] = <em>l</em> &gt; 1, then the suffix <em>T</em>\[<em>i</em>:\], which is <em>T</em>\[<em>i</em> – 1:\] with its first character removed, has <em>LCP</em>\[<em>rank</em>\[<em>i</em>\]\] ≥ <em>l</em> – 1.

<a id="b44"></a>

<strong><em>Proof</em></strong> The suffix <em>T</em>\[<em>i</em> – 1:\] appears at position <em>rank</em>\[<em>i</em> – 1\] in the lexicographically sorted order. The suffix immediately preceding it in the sorted order appears at position <em>rank</em>\[<em>i</em> – 1\] – 1 and is <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\]:\]. By assumption and the definition of the <em>LCP</em> array, these two suffixes, <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em>–1\]–1\]:\] and <em>T</em>\[<em>i</em>–1:\], have a longest common prefix of length <em>l</em> &gt; 1. Removing the first character from each of these suffixes gives the suffixes <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] and <em>T</em>\[<em>i</em>:\], respectively. These suffixes have a longest common prefix of length <em>l</em> – 1. If <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] immediately precedes <em>T</em>\[<em>i</em>:\] in the lexicographically sorted order (that is, if <em>rank</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1\] = <em>rank</em>\[<em>i</em>\] – 1), then the lemma is proven.

<a id="b45"></a>

So now assume that <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] does not immediately precede <em>T</em>\[<em>i</em>:\] in the sorted order. Since <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\]:\] immediately precedes <em>T</em>\[<em>i</em>–1:\] and they have the same first <em>l</em> &gt; 1 characters, <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] must appear in the sorted order somewhere before <em>T</em>\[<em>i</em>:\], with one or more other suffixes intervening. Each of these suffixes must start with the same <em>l</em> – 1 characters as <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] and <em>T</em>\[<em>i</em>:\], for otherwise it would appear either before <em>T</em>\[<em>SA</em>\[<em>rank</em>\[<em>i</em> – 1\] – 1\] + 1:\] or after <em>T</em>\[<em>i</em>:\]. Therefore, whichever suffix appears in position <em>rank</em>\[<em>i</em>\] – 1, immediately before <em>T</em>\[<em>i</em>:\], has at least its first <em>l</em> – 1 characters in common with <em>T</em>\[<em>i</em>:\]. Thus, <em>LCP</em>\[<em>rank</em>\[<em>i</em>\]\] ≥ <em>l</em> – 1. ▪

<a id="b46"></a>

The COMPUTE-LCP procedure works as follows. After allocating the <em>rank</em> and <em>LCP</em> arrays in line 1, lines 2–3 fill in the <em>rank</em> array and line 4 pegs <em>LCP</em>\[1\] to 0, per the definition of the <em>LCP</em> array.

<a id="b47"></a>

The <strong>for</strong> loop of lines 6–14 fills in the rest of the <em>LCP</em> array going by decreasing-length suffixes. That is, it fills the position of the <em>LCP</em> array in the order <em>rank</em>\[1\], <em>rank</em>\[2\], <em>rank</em>\[3\], …, <em>rank</em>\[<em>n</em>\], with the assignment occurring in line 12. Upon considering a suffix <em>T</em>\[<em>i</em>:\], line 8 determines the suffix <em>T</em>\[<em>j</em>:\] that immediately precedes <em>T</em>\[<em>i</em>:\] in the lexicographically sorted order. At this point, the longest common prefix of <em>T</em>\[<em>j</em>:\] and <em>T</em>\[<em>i</em>:\] has length at least <em>l</em>. This property certainly holds upon the first iteration of the <strong>for</strong> loop, when <em>l</em> = 0. Assuming that line 12 sets <em>LCP</em>\[<em>rank</em>\[<em>i</em>\]\] correctly, line 14 (which decrements <em>l</em> if it is positive) and [Lemma 32.8](clrs-32-5.md#b42) maintain this property for the next iteration. The longest common prefix of <em>T</em>\[<em>j</em>:\] and <em>T</em>\[<em>i</em>:\] might be even longer than the value of <em>l</em> at the start of the iteration, however. Lines 9–11 increment <em>l</em> for each additional character the prefixes have in common so that it achieves the length of the longest common prefix. The index <em>m</em> is set in line 9 and used in the test in line 10 to make sure that the test <em>T</em>\[<em>i</em> + <em>l</em>\] == <em>T</em>\[<em>j</em> + <em>l</em>\] for extending the longest common prefix does not run off the end of the text <em>T</em>. When the <strong>while</strong> loop of lines 10–11 terminates, <em>l</em> is the length of the longest common prefix of <em>T</em>\[<em>j</em>:\] and <em>T</em>\[<em>i</em>:\].

<a id="b48"></a>

As a simple aggregate analysis shows, the COMPUTE-LCP procedure runs in Θ(<em>n</em>) time. Each of the two <strong>for</strong> loops iterates <em>n</em> times, and so it remains only to bound the total number of iterations by the <strong>while</strong> loop of lines 10–11. Each iteration increases <em>l</em> by 1, and the test <em>m</em> + <em>l</em> ≤ <em>n</em> ensures that <em>l</em> is always less than <em>n</em>. Because <em>l</em> has an initial value of 0 and decreases at most <em>n</em> – 1 times in line 14, line 11 increments <em>l</em> fewer than 2<em>n</em> times. Thus, COMPUTE-LCP takes Θ(<em>n</em>) time.

<a id="b49"></a>

### Exercises

<a id="b50"></a>

<strong>32.5-1</strong> Show the <em>substr-</em><em>rank</em> and <em>rank</em> arrays before each iteration of the <strong>while</strong> loop of lines 10–19 and after the last iteration of the <strong>while</strong> loop, the suffix array <em>SA</em> returned, and the sorted suffixes when COMPUTE-SUFFIX-ARRAY is run on the text `hippityhoppity`. Use the position of each letter in the alphabet as its ord value, so that ord(`b`) = 2.

<a id="b51"></a>

Then show the <em>LCP</em> array after each iteration of the <strong>for</strong> loop of lines 6–14 of COMPUTE-LCP given the text `hippityhoppity` and its suffix array.

<a id="b52"></a>

<strong>32.5-2</strong> For some inputs, the COMPUTE-SUFFIX-ARRAY procedure can produce the correct result with fewer than ⌈lg <em>n</em>⌉ – 1 iterations of the <strong>while</strong> loop of lines 10–19. Modify COMPUTE-SUFFIX-ARRAY (and, if necessary, MAKE-RANKS) so that the procedure can stop before making all ⌈lg <em>n</em>⌉ – 1 iterations in some cases. Describe an input that allows the procedure to make <em>O</em>(1) iterations. Describe an input that forces the procedure to make the maximum number of iterations.

[Solution](clrs-sup-3-s-32-5-2.md#b0) · [Manual](clrs-sup-2-s-32-5-2.md#b0)

<a id="b53"></a>

<strong>32.5-3</strong> Given two texts, <em>T</em><sub>1</sub> of length <em>n</em><sub>1</sub> and <em>T</em><sub>2</sub> of length <em>n</em><sub>2</sub>, show how to use the suffix array and longest common prefix array to find all of the <strong><em>longest common substrings</em></strong>, that is, the longest substrings that appear in both <em>T</em><sub>1</sub> and <em>T</em><sub>2</sub>. Your algorithm should run in <em>O</em>(<em>n</em> lg <em>n</em> + <em>kl</em>) time, where <em>n</em> = <em>n</em><sub>1</sub> + <em>n</em><sub>2</sub> and there are <em>k</em> such longest substrings, each with length <em>l</em>.

[Solution](clrs-sup-3-s-32-5-3.md#b0) · [Manual](clrs-sup-2-s-32-5-3.md#b0)

<a id="b54"></a>

<strong>32.5-4</strong> Professor Markram proposes the following method to find the longest palindromes in a string <em>T</em>\[1:<em>n</em>\] by using its suffix array and LCP array. (Recall from [Problem 14-2](clrs-14-problems.md#b2) that a palindrome is a nonempty string that reads the same forward and backward.)

[Solution](clrs-sup-3-s-32-5-4.md#b0) · [Manual](clrs-sup-2-s-32-5-4.md#b0)

<a id="b55"></a>

> Let `@` be a character that does not appear in <em>T</em>. Construct the text <em>T</em>′ as the concatenation of <em>T</em>, `@`, and the reverse of <em>T</em>. Denote the length of <em>T</em>′ by <em>n</em>′ = 2<em>n</em> + 1. Create the suffix array <em>SA</em> and <em>LCP</em> array <em>LCP</em> for <em>T</em>′. Since the indices for a palindrome and its reverse appear in consecutive positions in the suffix array, find the entries with the maximum <em>LCP</em> value <em>LCP</em>\[<em>i</em>\] such that <em>SA</em>\[<em>i</em> – 1\] = <em>n</em>′ – <em>SA</em>\[<em>i</em>\] – <em>LCP</em>\[<em>i</em>\] + 2. (This constraint prevents a substring—and its reverse—from being construed as a palindrome unless it really is one.) For each such index <em>i</em>, one of the longest palindromes is <em>T</em>′\[<em>SA</em>\[<em>i</em>\]:<em>SA</em>\[<em>i</em>\] + <em>LCP</em>\[<em>i</em>\] – 1\].

<a id="b56"></a>

For example, if the text <em>T</em> is `unreferenced`, with <em>n</em> = 12, then the text <em>T</em>′ is `unreferenced@decnerefernu`, with <em>n</em>′ = 25 and the following suffix array and LCP array:

<a id="b57"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T′\[i\] | u | n | r | e | f | e | r | e | n | c | e | d | @ | d | e | c | n | e | r | e | f | e | r | n | u |
| SA\[i\] | 13 | 10 | 16 | 12 | 14 | 15 | 11 | 4 | 20 | 8 | 18 | 6 | 22 | 5 | 21 | 9 | 17 | 2 | 24 | 3 | 19 | 7 | 23 | 25 | 1 |
| LCP\[i\] | 0 | 0 | 1 | 0 | 1 | 0 | 1 | 1 | 4 | 1 | 1 | 3 | 2 | 0 | 3 | 0 | 1 | 1 | 1 | 0 | 5 | 2 | 1 | 0 | 1 |

<a id="b58"></a>

The maximum <em>LCP</em> value is achieved at <em>LCP</em>\[21\] = 5, and <em>SA</em>\[20\] = 3 = <em>n</em>′ – <em>SA</em>\[21\] – <em>LCP</em>\[21\] + 2. The suffixes of <em>T</em>′ starting at indices <em>SA</em>\[20\] and <em>SA</em>\[21\] are `referenced@decnerefernu` and `refernu`, both of which start with the length-5 palindrome `refer`.

<a id="b59"></a>

Alas, this method is not foolproof. Give an input string <em>T</em> that causes this method to give results that are shorter than the longest palindrome contained within <em>T</em>, and explain why your input causes the method to fail.
