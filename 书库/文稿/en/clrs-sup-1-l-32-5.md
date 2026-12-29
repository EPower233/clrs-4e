# Suffix arrays

Source pages 312–319 · [中文](../zh/clrs-sup-1-l-32-5.md) · [目录](../目录.md)

[Textbook](clrs-32-5.md#b0)

<a id="b0"></a>

Different goal from the string-matching algorithms in the preceding sections. Can use a suffix array to find all occurrences of a pattern in a text, but that’s not the most efficient way. But can use suffix arrays to solve additional problems.

<a id="b1"></a>

### Definition of a suffix array

<a id="b2"></a>

- For a text T\[1: n\], denote the suffix T \[i: n\] by T\[i:\].

<a id="b3"></a>

- Suppose that you sort all n suffixes lexicographically and that T\[j:\] is the ith suffix in the sorted order.

<a id="b4"></a>

- Then, denoting the suffix array for T by <em>SA</em>\[1: n\], have <em>SA</em>\[i\] = j.

<a id="b5"></a>

<strong><em>Example:</em></strong> Using the text T = `ratatat`\[same example as in the textbook\], have the suffixes

<a id="b6"></a>

| j | T\[j :\] |
| --- | --- |
| 1 | `ratatat` |
| 2 | `atatat` |
| 3 | `tatat` |
| 4 | `atat` |
| 5 | `tat` |
| 6 | `at` |
| 7 | `t` |

<a id="b7"></a>

so that

<a id="b8"></a>

| i | <em>SA</em>\[i\] | rank\[i\] | <em>LCP</em>\[i\] | suffix T\[<em>SA</em>\[i\] :\] |
| --- | --- | --- | --- | --- |
| 1 | 6 | 4 | 0 | `at` |
| 2 | 4 | 3 | 2 | `atat` |
| 3 | 2 | 7 | 4 | `atatat` |
| 4 | 1 | 2 | 0 | `ratatat` |
| 5 | 7 | 6 | 0 | `t` |
| 6 | 5 | 1 | 1 | `tat` |
| 7 | 3 | 5 | 3 | `tatat` |

<a id="b9"></a>

> \[Omit the <em>rank</em> and <em>LCP</em> columns for now, and add them in later.\]

<a id="b10"></a>

#### How to search for pattern with a suffix array

<a id="b11"></a>

- All occurrences of the pattern appear in consecutive entries of the suffix array.

<a id="b12"></a>

- Find the length-m pattern using binary search on the suffix array. <strong><em>Time:</em></strong> O(m lg n). Factor of m is to compare suffixes with the pattern.

<a id="b13"></a>

- If the pattern is found, search backward and forward from that spot until finding a suffix that does not begin with the pattern. (Or run off the end of the suffix array.)

<a id="b14"></a>

- <strong><em>Time:</em></strong> If k occurrences, O(m lg n + km).

<a id="b15"></a>

### LCP array

<a id="b16"></a>

LCP = longest common prefix

<a id="b17"></a>

<em>LCP</em>\[i\] equals the length of the longest common prefix between the ith and (i − 1)st suffixes in the sorted order (T\[<em>SA</em>\[i\]:\] and T\[<em>SA</em>\[i − 1\]:\]).

<a id="b18"></a>

<em>LCP</em>\[<em>SA</em>\[1\]\] = 0, since no suffix precedes T\[<em>SA</em>\[1\]:\] lexicographically.

<a id="b19"></a>

> \[Now add in the <em>LCP</em> column in the `ratatat` example.\]

<a id="b20"></a>

#### How to find a longest repeated substring

<a id="b21"></a>

<strong><em>Note:</em></strong> Not guaranteed to be unique.

<a id="b22"></a>

Find the maximum value in the <em>LCP</em> array.

<a id="b23"></a>

If <em>LCP</em>\[i\] contains the maximum value, then T\[<em>SA</em>\[i\]: <em>SA</em>\[i\] + <em>LCP</em>\[i\] − 1\] is a longest repeated substring.

<a id="b24"></a>

<strong><em>Example:</em></strong> For `ratatat`, maximum <em>LCP</em> value is 4, appearing in <em>LCP</em>\[3\]. Longest repeated substring is T \[<em>SA</em>\[3\]: <em>SA</em>\[3\] + <em>LCP</em>\[3\] − 1\] = T\[2: 5\] = `atat`.

<a id="b25"></a>

### Computing the suffix array

<a id="b26"></a>

Will see an O(n lg n)-time algorithm. \[[Problem 32-2](clrs-32-problems.md#b6) walks through a Θ(n)-time algorithm.\]

<a id="b27"></a>

<strong><em>Idea:</em></strong> Make several passes over the text, where each pass lexicographically sort substrings whose length is twice the length in the previous pass. By the ⌈lg n⌉th pass, sorting all the suffixes. ⇒ Have the information needed to construct the suffix array.

<a id="b28"></a>

Since ⌈lg n⌉ passes, if each pass used an O(n lg n)-time sorting algorithm, total time would be O(n lg<sup>2</sup> n). Instead, only the first pass uses an O(n lg n)-time sort. All others use radix sort, running in Θ(n) time per pass.

<a id="b29"></a>

<strong><em>Observation:</em></strong> Consider strings s<sub>1</sub> = s′<sub>1</sub> s′′<sub>1</sub> (concatenation) and s<sub>2</sub> = s′<sub>2</sub> s′′<sub>2</sub>. Suppose s′<sub>1</sub> &lt; s′<sub>2</sub> (lexicographically). Then, regardless of s′′<sub>1</sub> and s′′<sub>2</sub>, must have s<sub>1</sub> &lt; s<sub>2</sub>.

<a id="b30"></a>

<strong><em>Idea:</em></strong> Don’t represent substrings directly. Instead use integer <strong><em>ranks</em></strong>. s<sub>1</sub> &lt; s<sub>2</sub> if and only if rank of s<sub>1</sub> &lt; rank of s<sub>2</sub>. Identical substrings have equal ranks.

<a id="b31"></a>

Initial substrings are just one character long. For their ranks, use their character codes (such as ASCII or Unicode). Assume that there is a function ord that maps a character to its character code.

<a id="b32"></a>

Substrings longer than one character will have positive ranks ≤ n. Empty substring always has rank 0.

<a id="b33"></a>

<strong><em>Use objects internally to keep track of substrings and ranks:</em></strong> Create and sort array <em>substr</em>-rank\[1: n\] of objects with attributes

<a id="b34"></a>

- <em>left</em>-<em>rank</em>: rank of the left part of the substring,

<a id="b35"></a>

- <em>right</em>-<em>rank</em>: rank of the right part of the substring,

<a id="b36"></a>

- <em>index</em>: index into the text T of where the substring starts.

<a id="b37"></a>

Will show pseudocode and then walk through an example.

<a id="b38"></a>

```
COMPUTE-SUFFIX-ARRAY(T, n)
  allocate arrays substr-rank[1 : n], rank[1 : n], and SA[1 : n]
  for i = 1 to n
    substr-rank[i].left-rank = ord(T[i])
    if i < n
      substr-rank[i].right-rank = ord(T[i + 1])
    else substr-rank[i].right-rank = 0
    substr-rank[i].index = i
  sort the array substr-rank into monotonically increasing order based
    on the left-rank attributes, using the right-rank attributes to break ties;
    if still a tie, the order does not matter
  l = 2
  while l < n
    MAKE-RANKS(substr-rank, rank, n)
    for i = 1 to n
      substr-rank[i].left-rank = rank[i]
      if i + l ≤ n
        substr-rank[i].right-rank = rank[i + l]
      else substr-rank[i].right-rank = 0
      substr-rank[i].index = i
    sort the array substr-rank into monotonically increasing order based
      on the left-rank attributes, using the right-rank attributes
      to break ties; if still a tie, the order does not matter
    l = 2l
  for i = 1 to n
    SA[i] = substr-rank[i].index
  return SA
```

<a id="b39"></a>

```
MAKE-RANKS(substr-rank, rank, n)
  r = 1
  rank[substr-rank[1].index] = r
  for i = 2 to n
    if substr-rank[i].left-rank ≠ substr-rank[i − 1].left-rank
        or substr-rank[i].right-rank ≠ substr-rank[i − 1].right-rank
      r = r + 1
    rank[substr-rank[i].index] = r
```

<a id="b40"></a>

For `ratatat`, and using ASCII codes for the ord function, here is the <em>substr</em>-<em>rank</em> array after the first <strong>for</strong> loop, for substrings of length 2:

<a id="b41"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 114 | 97 | 1 | `ra` |
| 2 | 97 | 116 | 2 | `at` |
| 3 | 116 | 97 | 3 | `ta` |
| 4 | 97 | 116 | 4 | `at` |
| 5 | 116 | 97 | 5 | `ta` |
| 6 | 97 | 116 | 6 | `at` |
| 7 | 116 | 0 | 7 | `t` |

<a id="b42"></a>

After the first sorting step:

<a id="b43"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 97 | 116 | 2 | `at` |
| 2 | 97 | 116 | 4 | `at` |
| 3 | 97 | 116 | 6 | `at` |
| 4 | 114 | 97 | 1 | `ra` |
| 5 | 116 | 0 | 7 | `t` |
| 6 | 116 | 97 | 3 | `ta` |
| 7 | 116 | 97 | 5 | `ta` |

<a id="b44"></a>

Going into each iteration of the <strong>while</strong> loop, variable l gives an upper bound on lengths of substrings sorted so far. Once l ≥ n, can stop. Some substrings might have fewer than l characters, if they cut off at the end of the text.

<a id="b45"></a>

In each iteration, `MAKE-RANKS` gives each substring its rank in the sorted order. Each rank is an integer from 1 up to the number of unique length-l substrings. `MAKE-RANKS` starts the ranks at r = 1 and increments r each time it sees a new substring.

<a id="b46"></a>

Within the <strong>while</strong> loop, the <strong>for</strong> loop revises the <em>substr</em>-<em>rank</em> array:

<a id="b47"></a>

- <em>substr</em>-rank\[i\].left-<em>rank</em> gets the value of rank\[i\], which is the rank of the substring T\[i: i + l − 1\].

<a id="b48"></a>

- <em>substr</em>-rank\[i\].right-<em>rank</em> gets the value of rank\[i + l\], which is the rank of the substring T\[i + l: i + 2l − 1\]. But if i + l &gt; n, then there is no such substring, and <em>substr</em>-rank\[i\].right-<em>rank</em> gets 0. Note also that it’s possible that i + 2l − 1 &gt; n, in which case the rank is for T\[i + l: n\].

<a id="b49"></a>

- <em>substr</em>-rank\[i\].index gets the value i.

<a id="b50"></a>

Then the <em>substr</em>-<em>rank</em> array is sorted, based on the <em>left</em>-<em>rank</em> attribute and breaking ties by the <em>right</em>-<em>rank</em> attribute. After sorting, the length of sorted substrings has doubled.

<a id="b51"></a>

Best shown by continuing the example for `ratatat`.

<a id="b52"></a>

For the <strong>while</strong> loop iteration with l = 2:

<a id="b53"></a>

After calling `MAKE-RANKS`

<a id="b54"></a>

| i | <em>rank</em> |
| --- | --- |
| 1 | 2 |
| 2 | 1 |
| 3 | 4 |
| 4 | 1 |
| 5 | 4 |
| 6 | 1 |
| 7 | 3 |

<a id="b55"></a>

After the <strong>for</strong> loop

<a id="b56"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 2 | 4 | 1 | `rata` |
| 2 | 1 | 1 | 2 | `atat` |
| 3 | 4 | 4 | 3 | `tata` |
| 4 | 1 | 1 | 4 | `atat` |
| 5 | 4 | 3 | 5 | `tat` |
| 6 | 1 | 0 | 6 | `at` |
| 7 | 3 | 0 | 7 | `t` |

<a id="b57"></a>

After sorting

<a id="b58"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | `at` |
| 2 | 1 | 1 | 2 | `atat` |
| 3 | 1 | 1 | 4 | `atat` |
| 4 | 2 | 4 | 1 | `rata` |
| 5 | 3 | 0 | 7 | `t` |
| 6 | 4 | 3 | 5 | `tat` |
| 7 | 4 | 4 | 3 | `tata` |

<a id="b59"></a>

To understand what `MAKE-RANKS` does:

<a id="b60"></a>

- The sorted substrings of length at most 2 are

<a id="b61"></a>

1\. `at`, appearing at indices 2, 4, 6,

<a id="b62"></a>

2\. `ra`, appearing at index 1,

<a id="b63"></a>

3\. `t`, appearing at index 7,

<a id="b64"></a>

4\. `ta`, appearing at indices 3, 5.

<a id="b65"></a>

- So rank\[2\] = rank\[4\] = rank\[6\] = 1, rank\[1\] = 2, rank\[7\] = 3, and rank\[3\] = rank\[5\] = 4.

<a id="b66"></a>

To understand what the <strong>for</strong> loop does:

<a id="b67"></a>

- Concatenating adjacent substrings of length at most 2, it creates substrings of length at most 4.

<a id="b68"></a>

- <em>substr</em>-rank\[i\] = rank\[i\], the rank of the left substring.

<a id="b69"></a>

- <em>substr</em>-rank\[i\] = rank\[i + 2\], the rank of the right substring, unless i + 2 &gt; n, in which case it’s 0.

<a id="b70"></a>

To understand what the sorting step does:

<a id="b71"></a>

- Sorts the substrings of length at most 4.

<a id="b72"></a>

- Sorts based first on <em>left</em>-<em>rank</em>. If two substrings of length at most 2 have different values in <em>left</em>-<em>rank</em>, the lower one comes first.

<a id="b73"></a>

- If tied in <em>left</em>-<em>rank</em>, sorts based on <em>right</em>-<em>rank</em>. If two substrings of length at most 2 are tied in <em>left</em>-<em>rank</em> but have different values in <em>right</em>-<em>rank</em>, the one with lower <em>right</em>-<em>rank</em> comes first.

<a id="b74"></a>

- If tied in both <em>left</em>-<em>rank</em> and <em>right</em>-<em>rank</em>, then either substring can come first.

<a id="b75"></a>

In general, change 2 to l, and change 4 to 2l. Doubling l at the end of each <strong>while</strong> loop iteration sets up for the next iteration.

<a id="b76"></a>

For l = 4:

<a id="b77"></a>

After calling `MAKE-RANKS`

<a id="b78"></a>

| i | <em>rank</em> |
| --- | --- |
| 1 | 3 |
| 2 | 2 |
| 3 | 6 |
| 4 | 2 |
| 5 | 5 |
| 6 | 1 |
| 7 | 4 |

<a id="b79"></a>

After the <strong>for</strong> loop

<a id="b80"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 3 | 5 | 1 | `ratatat` |
| 2 | 2 | 1 | 2 | `atatat` |
| 3 | 6 | 4 | 3 | `tatat` |
| 4 | 2 | 0 | 4 | `atat` |
| 5 | 5 | 0 | 5 | `tat` |
| 6 | 1 | 0 | 6 | `at` |
| 7 | 4 | 0 | 7 | `t` |

<a id="b81"></a>

After sorting

<a id="b82"></a>

| i | <em>left</em>-<em>rank</em> | <em>right</em>-<em>rank</em> | <em>index</em> | substring |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 6 | `at` |
| 2 | 2 | 0 | 4 | `atat` |
| 3 | 2 | 1 | 2 | `atatat` |
| 4 | 3 | 5 | 1 | `ratatat` |
| 5 | 4 | 0 | 7 | `t` |
| 6 | 5 | 0 | 5 | `tat` |
| 7 | 6 | 4 | 3 | `tatat` |

<a id="b83"></a>

Once the length of the longest sorted substring (i.e., the entire text) is ≥ n, can stop.

<a id="b84"></a>

At that point, the value of <em>substr</em>-rank\[i\].index gives <em>SA</em>\[i\].

<a id="b85"></a>

#### Running time

<a id="b86"></a>

- First <strong>for</strong> loop: Θ(n).

<a id="b87"></a>

- First sorting step: O(n lg n), using heapsort or merge sort.

<a id="b88"></a>

- <strong>while</strong> loop makes ⌈lg n⌉ − 1 iterations.

<a id="b89"></a>

- Each call of `MAKE-RANKS`: Θ(n).

<a id="b90"></a>

- Inner <strong>for</strong> loop: Θ(n).

<a id="b91"></a>

- Inner sorting step: O(n lg n).

<a id="b92"></a>

- Total <strong>while</strong> loop time: O(n lg<sup>2</sup> n).

<a id="b93"></a>

- Final <strong>for</strong> loop: Θ(n).

<a id="b94"></a>

- Total time: O(n lg<sup>2</sup> n).

<a id="b95"></a>

<strong><em>Observation:</em></strong> Values of <em>left</em>-<em>rank</em> and <em>right</em>-<em>rank</em> being sorted within the <strong>while</strong> loop are always integers in the range 0 to n.

<a id="b96"></a>

- Can use radix sort by first sorting based on <em>right</em>-<em>rank</em> and then sorting based on <em>left</em>-<em>rank</em>.

<a id="b97"></a>

- Reduces sorting time within the <strong>while</strong> loop to Θ(n).

<a id="b98"></a>

- Which reduces total <strong>while</strong> loop time to O(n lg n).

<a id="b99"></a>

- So that total time is O(n lg n).

<a id="b100"></a>

For certain inputs, can stop the <strong>while</strong> loop early ([Exercise 32.5-2](clrs-32-5.md#b52)).

<a id="b101"></a>

### Computing the LCP array

<a id="b102"></a>

Use array <em>rank</em> that is the inverse of the <em>SA</em> array, like the final <em>rank</em> array in `COMPUTE-SUFFIX-ARRAY`. <em>SA</em>\[i\] = j ⇒ rank\[j\] = i, so that rank\[<em>SA</em>\[i\]\] = i.

<a id="b103"></a>

rank\[i\] gives the position of T\[i:\] in the final sorted order of suffixes.

<a id="b104"></a>

> \[Now go back and fill in the <em>rank</em> values in the first example.\]

<a id="b105"></a>

To compute the <em>LCP</em> array, need to determine where in the sorted order a suffix appears, but with first character removed.

<a id="b106"></a>

- Use the <em>rank</em> array.

<a id="b107"></a>

- Consider the ith small suffix, T\[<em>SA</em>\[i\]:\].

<a id="b108"></a>

- Dropping the first character gives T\[<em>SA</em>\[i\] + 1:\]: the suffix starting at index <em>SA</em>\[i\] in the text.

> 校注　公式 T\[SA\[i\] + 1:\] 正确。后面的文字把起始下标写成了 SA\[i\]，去掉首字符后应从 SA\[i\] + 1 开始。

<a id="b109"></a>

- Location of this suffix in the sorted order is given by rank\[<em>SA</em>\[i\] + 1\].

<a id="b110"></a>

- <strong><em>Example:</em></strong> For suffix `atat`, starting at index 4 in the text, where is `tat`, starting at index 5, in the sorted order?

<a id="b111"></a>

- `atat` appears in position 2 of <em>SA</em>, so that <em>SA</em>\[2\] = 4.

<a id="b112"></a>

- rank\[<em>SA</em>\[2\] + 1\] = rank\[4 + 1\] = rank\[5\] = 6.

<a id="b113"></a>

- And `tat` appears at position 6 in the sorted order: <em>SA</em>\[6\] = 5.

<a id="b114"></a>

#### Lemma

<a id="b115"></a>

Consider suffixes T \[i − 1:\] and T\[i:\], with ranks rank\[i − 1\] and rank\[i\], respectively. If <em>LCP</em>\[rank\[i − 1\]\] = l &gt; 1, then T\[i:\] (T\[i − 1:\] with first character removed) has <em>LCP</em>\[rank\[i\]\] ≥ l − 1.

<a id="b116"></a>

> \[Proof omitted.\]

<a id="b117"></a>

```
COMPUTE-LCP(T, SA, n)
  allocate arrays rank[1 : n] and LCP[1 : n]
  for i = 1 to n
    rank[SA[i]] = i  // by definition
  LCP[1] = 0  // also by definition
  l = 0  // initialize length of LCP
  for i = 1 to n
    if rank[i] > 1
      j = SA[rank[i] − 1] // T[j :] precedes T[i :] lexicographically
      m = max {i, j}
      while m + l ≤ n and T[i + l] == T[j + l]
        l = l + 1  // next character is in common prefix
      LCP[rank[i]] = l  // length of LCP of T[j :] and T[i :]
      if l > 0
        l = l − 1  // peel off first character of common prefix
  return LCP
```

<a id="b118"></a>

First <strong>for</strong> loop fills in the <em>rank</em> array per its definition. Then set <em>LCP</em>\[1\] = 0, per definition.

<a id="b119"></a>

The main <strong>for</strong> loop fills in the rest of the <em>LCP</em> array, going by decreasing-length suffixes: fills in going in order of rank\[1\], rank\[2\], …, rank\[n\]:

<a id="b120"></a>

- When considering a suffix T\[i:\], determine the suffix T\[j:\] immediately preceding T\[i:\] in the sorted order.

<a id="b121"></a>

- LCP of T\[j:\] and T\[i:\] has length ≥ l:

<a id="b122"></a>

- True in first iteration of the <strong>for</strong> loop, when l = 0.

<a id="b123"></a>

- If <em>LCP</em>\[rank\[i\]\] is set correctly, then decrementing l and the lemma maintain this property for the next iteration.

<a id="b124"></a>

- LCP of T\[j:\] and T\[i:\] could be &gt; l, however.

<a id="b125"></a>

- The <strong>while</strong> loop increments l for each additional character they have in common.

<a id="b126"></a>

- Index m is used to ensure that the test T\[i + l\] `==` T\[j + l\] doesn’t run off the end of the text.

<a id="b127"></a>

- When the <strong>while</strong> loop terminates, l is the length of the LCP of T\[j:\] and T\[i:\]. It then gets filled into the <em>LCP</em> array.

<a id="b128"></a>

#### Running time

<a id="b129"></a>

Use aggregate analysis.

<a id="b130"></a>

- Each of the <strong>for</strong> loops iterates n times, so just need to bound total number of iterations of the <strong>while</strong> loop.

<a id="b131"></a>

- Each iteration of the <strong>while</strong> loop increases l by 1.

<a id="b132"></a>

- Test m + l ≤ n ensures that l ≤ n.

<a id="b133"></a>

- Initial value of l is 0, and l decreases ≤ n − 1 times in the last line of the <strong>for</strong> loop ⇒ l is incremented &lt; 2n times.

<a id="b134"></a>

- Total time is Θ(n).
