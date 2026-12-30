# 17.3 Interval trees

Source pages 645–652 · [中文](../zh/clrs-17-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-17-4.md#b0) · [Manual](clrs-sup-2-l-17-4.md#b0)

参校 · 中文第 3 版 · 14.3 区间树 · 第 212 页

<a id="b0"></a>

This section shows how to augment red-black trees to support operations on dynamic sets of intervals. In this section, we’ll assume that intervals are closed. Extending the results to open and half-open intervals is conceptually straightforward. (See page 1157 for definitions of closed, open, and half-open intervals.)

<a id="b1"></a>

Intervals are convenient for representing events that each occupy a continuous period of time. For example, you could query a database of time intervals to find out which events occurred during a given interval. The data structure in this section provides an efficient means for maintaining such an interval database.

<a id="b2"></a>

A simple way to represent an interval \[<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>\] is as an object <em>i</em> with attributes <em>i</em>.<em>low</em> = <em>t</em><sub>1</sub> (the <strong><em>low endpoint</em></strong>) and <em>i</em>.<em>high</em> = <em>t</em><sub>2</sub> (the <strong><em>high endpoint</em></strong>). We say that intervals <em>i</em> and <em>i</em>′ <strong><em>overlap</em></strong> if <em>i</em> ∩<em>i</em>′ ≠ ∅, that is, if <em>i</em>.<em>low</em> ≤ <em>i</em>′.<em>high</em> and <em>i</em>′.<em>low</em> ≤ <em>i</em>.<em>high</em>.

<a id="b3"></a>

![Figure 17.3 · Trichotomy for closed intervals](../../assets/art4/i9932-en.svg)

<a id="b4"></a>

<strong>[Figure 17.3](clrs-17-3.md#b3)</strong> The interval trichotomy for two closed intervals <em>i</em> and <em>i</em>′. <strong>(a)</strong> If <em>i</em> and <em>i</em>′ overlap, there are four situations, and in each, <em>i</em>.<em>low</em> ≤ <em>i</em>′.<em>high</em> and <em>i</em>′.<em>low</em> ≤ <em>i</em>.<em>high</em>. <strong>(b)</strong> The intervals do not overlap, and <em>i</em>.<em>high</em> <em>&lt;</em> <em>i</em>′.<em>low</em>. <strong>(c)</strong> The intervals do not overlap, and <em>i</em>′.<em>high</em> <em>&lt;</em> <em>i</em>.<em>low</em>.

<a id="b5"></a>

As [Figure 17.3](clrs-17-3.md#b3) shows, any two intervals <em>i</em> and <em>i</em>′ satisfy the <strong><em>interval trichotomy</em></strong>, that is, exactly one of the following three properties holds:

<a id="b6"></a>

a. <em>i</em> and <em>i</em>′ overlap,

<a id="b7"></a>

b. <em>i</em> is to the left of <em>i</em>′ (i.e., <em>i</em>.<em>high</em> &lt; <em>i</em>′.<em>low</em>),

<a id="b8"></a>

c. <em>i</em> is to the right of <em>i</em>′ (i.e., <em>i</em>′.<em>high</em> &lt; <em>i</em>.<em>low</em>).

<a id="b9"></a>

An <strong><em>interval tree</em></strong> is a red-black tree that maintains a dynamic set of elements, with each element <em>x</em> containing an interval <em>x</em>.<em>int</em>. Interval trees support the following operations:

<a id="b10"></a>

INTERVAL-INSERT(<em>T</em>, <em>x</em>) adds the element <em>x</em>, whose <em>int</em> attribute is assumed to contain an interval, to the interval tree <em>T</em>.

<a id="b11"></a>

INTERVAL-DELETE(<em>T</em>, <em>x</em>) removes the element <em>x</em> from the interval tree <em>T</em>.

<a id="b12"></a>

INTERVAL-SEARCH(<em>T</em>, <em>i</em>) returns a pointer to an element <em>x</em> in the interval tree <em>T</em> such that <em>x</em>.<em>int</em> overlaps interval <em>i</em>, or a pointer to the sentinel <em>T</em>.<em>nil</em> if no such element belongs to the set.

<a id="b13"></a>

[Figure 17.4](clrs-17-3.md#b16) shows how an interval tree represents a set of intervals. The four-step method from [Section 17.2](clrs-17-2.md) will guide our design of an interval tree and the operations that run on it.

<a id="b14"></a>

### Step 1: Underlying data structure

<a id="b15"></a>

A red-black tree serves as the underlying data structure. Each node <em>x</em> contains an interval <em>x</em>.<em>int</em>. The key of <em>x</em> is the low endpoint, <em>x</em>.<em>int</em>.<em>low</em>, of the interval. Thus, an inorder tree walk of the data structure lists the intervals in sorted order by low endpoint.

<a id="b16"></a>

![Figure 17.4 · Ten closed intervals and their interval tree](../../assets/art4/i9940-en.svg)

<a id="b17"></a>

<strong>[Figure 17.4](clrs-17-3.md#b16)</strong> An interval tree. <strong>(a)</strong> A set of 10 intervals, shown sorted bottom to top by left endpoint. <strong>(b)</strong> The interval tree that represents them. Each node <em>x</em> contains an interval, shown above the dashed line, and the maximum value of any interval endpoint in the subtree rooted at <em>x</em>, shown below the dashed line. An inorder tree walk of the tree lists the nodes in sorted order by left endpoint.

<a id="b18"></a>

### Step 2: Additional information

<a id="b19"></a>

In addition to the intervals themselves, each node <em>x</em> contains a value <em>x</em>.<em>max</em>, which is the maximum value of any interval endpoint stored in the subtree rooted at <em>x</em>.

<a id="b20"></a>

### Step 3: Maintaining the information

<a id="b21"></a>

We must verify that insertion and deletion take <em>O</em>(lg <em>n</em>) time on an interval tree of <em>n</em> nodes. It is simple enough to determine <em>x</em>.<em>max</em> in <em>O</em>(1) time, given interval <em>x</em>.<em>int</em> and the <em>max</em> values of node <em>x</em>’s children:

<a id="b22"></a>

<em>x</em>.<em>max</em> = max {<em>x</em>.<em>int</em>.<em>high</em>, <em>x</em>.<em>left</em>.<em>max</em>, <em>x</em>.<em>right</em>.<em>max</em>}.

<a id="b23"></a>

Thus, by [Theorem 17.1](clrs-17-2.md#b13), insertion and deletion run in <em>O</em>(lg <em>n</em>) time. In fact, you can use either [Exercise 17.2-3](clrs-17-2.md#b23) or 17.3-1 to show how to update all the <em>max</em> attributes that change after a rotation in just <em>O</em>(1) time.

<a id="b24"></a>

### Step 4: Developing new operations

<a id="b25"></a>

The only new operation is INTERVAL-SEARCH(<em>T</em>, <em>i</em>), which finds a node in tree <em>T</em> whose interval overlaps interval <em>i</em>. If there is no interval in the tree that overlaps <em>i</em>, the procedure returns a pointer to the sentinel <em>T</em>.<em>nil</em>.

<a id="b26"></a>

```
INTERVAL-SEARCH(T, i)
1  x = T.root
2  while x ≠ T.nil and i does not overlap x.int
3      if x.left ≠ T.nil and x.left.max ≥ i.low
4          x = x.left   // overlap in left subtree or no overlap in right subtree
5      else x = x.right   // no overlap in left subtree
6  return x
```

<a id="b27"></a>

The search for an interval that overlaps <em>i</em> starts at the root of the tree and proceeds downward. It terminates when either it finds an overlapping interval or it reaches the sentinel <em>T</em>.<em>nil</em>. Since each iteration of the basic loop takes <em>O</em>(1) time, and since the height of an <em>n</em>-node red-black tree is <em>O</em>(lg <em>n</em>), the INTERVAL-SEARCH procedure takes <em>O</em>(lg <em>n</em>) time.

<a id="b28"></a>

Before we see why INTERVAL-SEARCH is correct, let’s examine how it works on the interval tree in [Figure 17.4](clrs-17-3.md#b16). Let’s look for an interval that overlaps the interval <em>i</em> = \[22, 25\]. Begin with <em>x</em> as the root, which contains \[16, 21\] and does not overlap <em>i</em>. Since <em>x</em>.<em>left</em>.<em>max</em> = 23 is greater than <em>i</em>.<em>low</em> = 22, the loop continues with <em>x</em> as the left child of the root—the node containing \[8, 9\], which also does not overlap <em>i</em>. This time, <em>x</em>.<em>left</em>.<em>max</em> = 10 is less than <em>i</em>.<em>low</em> = 22, and so the loop continues with the right child of <em>x</em> as the new <em>x</em>. Because the interval \[15, 23\] stored in this node overlaps <em>i</em>, the procedure returns this node.

<a id="b29"></a>

Now let’s try an unsuccessful search, for an interval that overlaps <em>i</em> = \[11, 14\] in the interval tree of [Figure 17.4](clrs-17-3.md#b16). Again, begin with <em>x</em> as the root. Since the root’s interval \[16, 21\] does not overlap <em>i</em>, and since <em>x</em>.<em>left</em>.<em>max</em> = 23 is greater than <em>i</em>.<em>low</em> = 11, go left to the node containing \[8, 9\]. Interval \[8, 9\] does not overlap <em>i</em>, and <em>x</em>.<em>left</em>.<em>max</em> = 10 is less than <em>i</em>.<em>low</em> = 11, and so the search goes right. (No interval in the left subtree overlaps <em>i</em>.) Interval \[15, 23\] does not overlap <em>i</em>, and its left child is <em>T</em>.<em>nil</em>, so again the search goes right, the loop terminates, and INTERVAL-SEARCH returns the sentinel <em>T</em>.<em>nil</em>.

<a id="b30"></a>

To see why INTERVAL-SEARCH is correct, we must understand why it suffices to examine a single path from the root. The basic idea is that at any node <em>x</em>, if <em>x</em>.<em>int</em> does not overlap <em>i</em>, the search always proceeds in a safe direction: the search will definitely find an overlapping interval if the tree contains one. The following theorem states this property more precisely.

<a id="b31"></a>

> <strong><em>Theorem 17.2</em></strong>

<a id="b32"></a>

Any execution of INTERVAL-SEARCH(<em>T</em>, <em>i</em>) either returns a node whose interval overlaps <em>i</em>, or it returns <em>T</em>.<em>nil</em> and the tree <em>T</em> contains no node whose interval overlaps <em>i</em>.

<a id="b33"></a>

<strong><em>Proof</em></strong> The <strong>while</strong> loop of lines 2–5 terminates when either <em>x</em> = <em>T</em>.<em>nil</em> or <em>i</em> overlaps <em>x</em>.<em>int</em>. In the latter case, it is certainly correct to return <em>x</em>. Therefore, we focus on the former case, in which the <strong>while</strong> loop terminates because <em>x</em> = <em>T</em>.<em>nil</em>, which is the node that INTERVAL-SEARCH returns.

<a id="b34"></a>

We’ll prove that if the procedure returns <em>T</em>.<em>nil</em>, then it did not miss any intervals in <em>T</em> that overlap <em>i</em>. The idea is to show that whether the search goes left in line 4 or right in line 5, it always heads toward a node containing an interval overlapping <em>i</em>, if any such interval exists. In particular, we’ll prove that

<a id="b35"></a>

1\. If the search goes left in line 4, then the left subtree of node <em>x</em> contains an interval that overlaps <em>i</em> or the right subtree of <em>x</em> contains no interval that overlaps <em>i</em>. Therefore, even if <em>x</em>’s left subtree contains no interval that overlaps <em>i</em> but the search goes left, it does not make a mistake, because <em>x</em>’s right subtree does not contain an interval overlapping <em>i</em>, either.

<a id="b36"></a>

2\. If the search goes right in line 5, then the left subtree of <em>x</em> contains no interval that overlaps <em>i</em>. Thus, if the search goes right, it does not make a mistake.

<a id="b37"></a>

For both cases, we rely on the interval trichotomy. Let’s start with the case where the search goes right, whose proof is simpler. By the tests in line 3, we know that <em>x</em>.<em>left</em> = <em>T</em>.<em>nil</em> or <em>x</em>.<em>left</em>.<em>max</em> <em>&lt;</em> <em>i</em>.<em>low</em>. If <em>x</em>.<em>left</em> = <em>T</em>.<em>nil</em>, then <em>x</em>’s left subtree contains no interval that overlaps <em>i</em>, since it contains no intervals at all. Now suppose that <em>x</em>.<em>left</em> ≠ <em>T</em>.<em>nil</em>, so that we must have <em>x</em>.<em>left</em>.<em>max</em> <em>&lt;</em> <em>i</em>.<em>low</em>. Consider any interval <em>i</em>′ in <em>x</em>’s left subtree. Because <em>x</em>.<em>left</em>.<em>max</em> is the maximum endpoint in <em>x</em>’s left subtree, we have <em>i</em>′.<em>high</em> ≤ <em>x</em>.<em>left</em>.<em>max</em>. Thus, as [Figure 17.5](clrs-17-3.md#b40)(a) shows,

<a id="b38"></a>

$$
\begin{aligned}i' . \mathrm{high} &\le  x . \mathrm{left} . \max\\&< i . \mathrm{low} .\end{aligned}
$$

<a id="b39"></a>

By the interval trichotomy, therefore, intervals <em>i</em> and <em>i</em>′ do not overlap, and so <em>x</em>’s left subtree contains no interval that overlaps <em>i</em>.

<a id="b40"></a>

![Figure 17.5 · The two branches of interval search](../../assets/art4/i9949-en.svg)

<a id="b41"></a>

<strong>[Figure 17.5](clrs-17-3.md#b40)</strong> Intervals in the proof of [Theorem 17.2](clrs-17-3.md#b31). The value of <em>x</em>.<em>left</em>.<em>max</em> is shown in each case as a dashed line. <strong>(a)</strong> The search goes right. No interval <em>i</em>′ in <em>x</em>’s left subtree can overlap <em>i</em>. <strong>(b)</strong> The search goes left. The left subtree of <em>x</em> contains an interval that overlaps <em>i</em> (situation not shown), or <em>x</em>’s left subtree contains an interval <em>i</em>′ such that <em>i</em>′.<em>high</em> = <em>x</em>.<em>left</em>.<em>max</em>. Since <em>i</em> does not overlap <em>i</em>′, neither does it overlap any interval <em>i</em>″ in <em>x</em>’s right subtree, since <em>i</em>′.<em>low</em> ≤ <em>i</em>″.<em>low</em>.

<a id="b42"></a>

Now we examine the case in which the search goes left. If the left subtree of node <em>x</em> contains an interval that overlaps <em>i</em>, we’re done, so let’s assume that no node in <em>x</em>’s left subtree overlaps <em>i</em>. We need to show that in this case, no node in <em>x</em>’s right subtree overlaps <em>i</em>, so that going left will not miss any overlaps in <em>x</em>’s right subtree. By the tests in line 3, the left subtree of <em>x</em> is not empty and <em>x</em>.<em>left</em>.<em>max</em> ≥ <em>i</em>.<em>low</em>. By the definition of the <em>max</em> attribute, <em>x</em>’s left subtree contains some interval <em>i</em>′ such that

<a id="b43"></a>

$$
\begin{aligned}i' . \mathrm{high} &= x . \mathrm{left} . \max\\&\ge  i . \mathrm{low} ,\end{aligned}
$$

<a id="b44"></a>

as illustrated in [Figure 17.5](clrs-17-3.md#b40)(b). Since <em>i</em>′ is in <em>x</em>’s left subtree, it does not overlap <em>i</em>, and since <em>i</em>′.<em>high</em> ≥ <em>i</em>.<em>low</em>, the interval trichotomy tells us that <em>i</em>.<em>high</em> <em>&lt;</em> <em>i</em>′.<em>low</em>. Now we bring in the property that interval trees are keyed on the low endpoints of intervals. Because <em>i</em>′ is in <em>x</em>’s left subtree, we have <em>i</em>′.<em>low</em> ≤ <em>x</em>.<em>int</em>.<em>low</em>. Now consider any interval <em>i</em>″ in <em>x</em>’s right subtree, so that <em>x</em>.<em>int</em>.<em>low</em> ≤ <em>i</em>″.<em>low</em>. Putting inequalities together, we get

<a id="b45"></a>

$$
\begin{aligned}i.\mathit{high}&<i'.\mathit{low}\\&\le x.\mathit{int}.\mathit{low}\\&\le i''.\mathit{low}.\end{aligned}
$$

<a id="b46"></a>

Because <em>i</em>.<em>high</em> <em>&lt;</em> <em>i</em>″.<em>low</em>, the interval trichotomy tells us that <em>i</em> and <em>i</em>″ do not overlap. Since we chose <em>i</em>″ as any interval in <em>x</em>’s right subtree, no node in <em>x</em>’s right subtree overlaps <em>i</em>. ▪

<a id="b47"></a>

Thus, the INTERVAL-SEARCH procedure works correctly.

<a id="b48"></a>

### Exercises

<a id="b49"></a>

<strong>17.3-1</strong> Write pseudocode for LEFT-ROTATE that operates on nodes in an interval tree and updates all the <em>max</em> attributes that change in <em>O</em>(1) time.

[Solution](clrs-sup-3-s-17-3-1.md#b0) · [Manual](clrs-sup-2-s-17-3-1.md#b0)

<a id="b50"></a>

<strong>17.3-2</strong> Describe an efficient algorithm that, given an interval <em>i</em>, returns an interval overlapping <em>i</em> that has the minimum low endpoint, or <em>T</em>.<em>nil</em> if no such interval exists.

[Solution](clrs-sup-3-s-17-3-2.md#b0) · [Manual](clrs-sup-2-s-17-3-2.md#b0)

<a id="b51"></a>

<strong>17.3-3</strong> Given an interval tree <em>T</em> and an interval <em>i</em>, describe how to list all intervals in <em>T</em> that overlap <em>i</em> in <em>O</em>(min {<em>n</em>, <em>k</em> lg <em>n</em>}) time, where <em>k</em> is the number of intervals in the output list. (<em>Hint</em>: One simple method makes several queries, modifying the tree between queries. A slightly more complicated method does not modify the tree.)

<a id="b52"></a>

<strong>17.3-4</strong> Suggest modifications to the interval-tree procedures to support the new operation INTERVAL-SEARCH-EXACTLY(<em>T</em>, <em>i</em>), where <em>T</em> is an interval tree and <em>i</em> is an interval. The operation should return a pointer to a node <em>x</em> in <em>T</em> such that <em>x</em>.<em>int</em>.<em>low</em> = <em>i</em>.<em>low</em> and <em>x</em>.<em>int</em>.<em>high</em> = <em>i</em>.<em>high</em>, or <em>T</em>.<em>nil</em> if <em>T</em> contains no such node. All operations, including INTERVAL-SEARCH-EXACTLY, should run in <em>O</em>(lg <em>n</em>) time on an <em>n</em>-node interval tree.

<a id="b53"></a>

<strong>17.3-5</strong> Show how to maintain a dynamic set <em>Q</em> of numbers that supports the operation MIN-GAP, which gives the absolute value of the difference of the two closest numbers in <em>Q</em>. For example, if we have <em>Q</em> = {1, 5, 9, 15, 18, 22}, then MIN-GAP(<em>Q</em>) returns 3, since 15 and 18 are the two closest numbers in <em>Q</em>. Make the operations INSERT, DELETE, SEARCH, and MIN-GAP as efficient as possible, and analyze their running times.

[Solution](clrs-sup-3-s-17-3-5.md#b0) · [Manual](clrs-sup-2-s-17-3-5.md#b0)

<a id="b54"></a>

<strong>★ 17.3-6</strong> VLSI databases commonly represent an integrated circuit as a list of rectangles. Assume that each rectangle is rectilinearly oriented (sides parallel to the <em>x</em>- and <em>y</em>-axes), so that each rectangle is represented by four values: its minimum and maximum <em>x</em>- and <em>y</em>-coordinates. Give an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm to decide whether a set of <em>n</em> rectangles so represented contains two rectangles that overlap. Your algorithm need not report all intersecting pairs, but it must report that an overlap exists if one rectangle entirely covers another, even if the boundary lines do not intersect. (<em>Hint</em>: Move a “sweep” line across the set of rectangles.)

[Solution](clrs-sup-3-s-17-3-6.md#b0) · [Manual](clrs-sup-2-s-17-3-6.md#b0)
