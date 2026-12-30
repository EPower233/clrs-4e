# Problems

Source pages 363–367 · [中文](../zh/clrs-10-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>10-1 Comparisons among lists</em></strong>

<a id="b1"></a>

For each of the four types of lists in the following table, what is the asymptotic worst-case running time for each dynamic-set operation listed?

<a id="b2"></a>

|   | unsorted, singly linked | sorted, singly linked | unsorted, doubly linked | sorted, doubly linked |
| --- | --- | --- | --- | --- |
| SEARCH |   |   |   |   |
| INSERT |   |   |   |   |
| DELETE |   |   |   |   |
| SUCCESSOR |   |   |   |   |
| PREDECESSOR |   |   |   |   |
| MINIMUM |   |   |   |   |
| MAXIMUM |   |   |   |   |

<a id="b3"></a>

<strong><em>10-2 Mergeable heaps using linked lists</em></strong>

<a id="b4"></a>

A <strong><em>mergeable heap</em></strong> supports the following operations: MAKE-HEAP (which creates an empty mergeable heap), INSERT, MINIMUM, EXTRACT-MIN, and UNION.[<sup>1</sup>](clrs-10-notes.md#b3) Show how to implement mergeable heaps using linked lists in each of the following cases. Try to make each operation as efficient as possible. Analyze the running time of each operation in terms of the size of the dynamic set(s) being operated on.

<a id="b5"></a>

<strong><em>a.</em></strong> Lists are sorted.

<a id="b6"></a>

<strong><em>b.</em></strong> Lists are unsorted.

<a id="b7"></a>

<strong><em>c.</em></strong> Lists are unsorted, and dynamic sets to be merged are disjoint.

<a id="b8"></a>

<strong><em>10-3 Searching a sorted compact list</em></strong>

[Solution](clrs-sup-3-s-10-3.md#b0) · [Manual](clrs-sup-2-s-10-3.md#b0)

<a id="b9"></a>

We can represent a singly linked list with two arrays, <em>key</em> and <em>next</em>. Given the index <em>i</em> of an element, its value is stored in <em>key</em>\[<em>i</em>\], and the index of its successor is given by <em>next</em>\[<em>i</em>\], where <em>next</em>\[<em>i</em>\] = NIL for the last element. We also need the index <em>head</em> of the first element in the list. An <em>n</em>-element list stored in this way is <strong><em>compact</em></strong> if it is stored only in positions 1 through <em>n</em> of the <em>key</em> and <em>next</em> arrays.

<a id="b10"></a>

Let’s assume that all keys are distinct and that the compact list is also sorted, that is, <em>key</em>\[<em>i</em>\] &lt; <em>key</em>\[<em>next</em>\[<em>i</em>\]\] for all <em>i</em> = 1, 2, … , <em>n</em> such that <em>next</em>\[<em>i</em>\] ≠ NIL. Under these assumptions, you will show that the randomized algorithm COMPACT-LIST-SEARCH searches the list for key <em>k</em> in O(√n) expected time.

<a id="b11"></a>

```
COMPACT-LIST-SEARCH(key, next, head, n, k)
 1  i = head
 2  while i ≠ NIL and key[i] < k
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] ≤ k
 5          i = j
 6          if key[i] == k
 7              return i
 8      i = next[i]
 9  if i == NIL or key[i] > k
10      return NIL
11  else return i
```

<a id="b12"></a>

If you ignore lines 3–7 of the procedure, you can see that it’s an ordinary algorithm for searching a sorted linked list, in which index <em>i</em> points to each position of the list in turn. The search terminates once the index <em>i</em> “falls off” the end of the list or once <em>key</em>\[<em>i</em>\] ≥ <em>k</em>. In the latter case, if <em>key</em>\[<em>i</em>\] = <em>k</em>, the procedure has found a key with the value <em>k</em>. If, however, <em>key</em>\[<em>i</em>\] &gt; <em>k</em>, then the search will never find a key with the value <em>k</em>, so that terminating the search was the correct action.

<a id="b13"></a>

Lines 3–7 attempt to skip ahead to a randomly chosen position <em>j</em>. Such a skip helps if <em>key</em>\[<em>j</em>\] is larger than <em>key</em>\[<em>i</em>\] and no larger than <em>k</em>. In such a case, <em>j</em> marks a position in the list that <em>i</em> would reach during an ordinary list search. Because the list is compact, we know that any choice of <em>j</em> between 1 and <em>n</em> indexes some element in the list.

<a id="b14"></a>

Instead of analyzing the performance of COMPACT-LIST-SEARCH directly, you will analyze a related algorithm, COMPACT-LIST-SEARCH, which executes two separate loops. This algorithm takes an additional parameter <em>t</em>, which specifies an upper bound on the number of iterations of the first loop.

<a id="b15"></a>

```
COMPACT-LIST-SEARCH′ (key, next, head, n, k, t)
 1  i = head
 2  for q = 1 to t
 3      j = RANDOM(1, n)
 4      if key[i] < key[j] and key[j] ≤ k
 5          i = j
 6          if key[i] == k
 7              return i
 8  while i ≠ NIL and key[i] < k
 9      i = next[i]
10  if i == NIL or key[i] > k
11      return NIL
12  else return i
```

<a id="b16"></a>

To compare the execution of the two algorithms, assume that the sequence of calls of RANDOM(1, <em>n</em>) yields the same sequence of integers for both algorithms.

<a id="b17"></a>

<strong><em>a.</em></strong> Argue that for any value of <em>t</em>, COMPACT-LIST-SEARCH(<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>) and COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) return the same result and that the number of iterations of the <strong>while</strong> loop of lines 2–8 in COMPACT-LIST-SEARCH is at most the total number of iterations of both the <strong>for</strong> and <strong>while</strong> loops in COMPACT-LIST-SEARCH′.

<a id="b18"></a>

In the call COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>), let <em>X</em><sub><em>t</em></sub> be the random variable that describes the distance in the linked list (that is, through the chain of <em>next</em> pointers) from position <em>i</em> to the desired key <em>k</em> after <em>t</em> iterations of the <strong>for</strong> loop of lines 2–7 have occurred.

<a id="b19"></a>

<strong><em>b.</em></strong> Argue that COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) has an expected running time of <em>O</em>(<em>t</em> + E \[<em>X</em><sub><em>t</em></sub>\]).

<a id="b20"></a>

<strong><em>c.</em></strong> Show that E\[X<sub>t</sub>\] = ∑<sub>r=1</sub><sup>n</sup> (1−r/n)<sup>t</sup>. (<em>Hint:</em> Use equation (C.28) on page 1193.)

<a id="b21"></a>

<strong><em>d.</em></strong> Show that ∑<sub>r=0</sub><sup>n−1</sup> r<sup>t</sup> ≤ n<sup>t+1</sup>/(t + 1). (<em>Hint:</em> Use inequality (A.18) on page 1150.)

<a id="b22"></a>

<strong><em>e.</em></strong> Prove that E \[<em>X</em><sub><em>t</em></sub>\] ≤ <em>n</em>/(<em>t</em> + 1).

<a id="b23"></a>

<strong><em>f.</em></strong> Show that COMPACT-LIST-SEARCH′ (<em>key</em>, <em>next</em>, <em>head</em>, <em>n</em>, <em>k</em>, <em>t</em>) has an expected running time of <em>O</em>(<em>t</em> + <em>n</em>/<em>t</em>).

<a id="b24"></a>

<strong><em>g.</em></strong> Conclude that COMPACT-LIST-SEARCH runs in O(√n) expected time.

<a id="b25"></a>

<strong><em>h.</em></strong> Why do we assume that all keys are distinct in COMPACT-LIST-SEARCH? Argue that random skips do not necessarily help asymptotically when the list contains repeated key values.
