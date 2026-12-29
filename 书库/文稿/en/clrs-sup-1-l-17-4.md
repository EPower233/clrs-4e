# Interval trees

Source pages 207–210 · [中文](../zh/clrs-sup-1-l-17-4.md) · [目录](../目录.md)

[Textbook](clrs-17-3.md#b0)

<a id="b0"></a>

Maintain a set of intervals. For instance, time intervals.

<a id="b1"></a>

Represent an interval i by an object with attributes i.low and i.high.

<a id="b2"></a>

![Diagram from Interval trees](../../assets/supfig/c080.svg)

<a id="b3"></a>

> \[leave on board\]

<a id="b4"></a>

Each node x in an interval tree has an attribute x.int, so that there are attributes x.int.low and x.int.high.

<a id="b5"></a>

### Operations

<a id="b6"></a>

- `INTERVAL-INSERT`(T, x): x.int already filled in.

<a id="b7"></a>

- `INTERVAL-DELETE`(T, x)

<a id="b8"></a>

- `INTERVAL-SEARCH`(T, i): return pointer to a node x in T such that x.int overlaps interval i. Any overlapping node in T is OK. Return pointer to sentinel T.nil if no overlapping node in T.

<a id="b9"></a>

i and j overlap if and only if i.low ≤ j.high and j.low ≤ i.high.

<a id="b10"></a>

<strong><em>Interval trichotomy:</em></strong> For intervals i and i′, exactly one of the following holds:

<a id="b11"></a>

a. i and i′ overlap.

<a id="b12"></a>

b. i is to the left of i′ (i.high &lt; i′.low).

<a id="b13"></a>

c. i is to the right of i′ (i′.high &lt; i.low).

<a id="b14"></a>

![Diagram from Interval trees](../../assets/supfig/c081.svg)

<a id="b15"></a>

> \[Go through examples of proper inclusion, overlap without proper inclusion, no overlap.\]

<a id="b16"></a>

Another way: i and j <em>don’t</em> overlap if and only if i.low &gt; j.high or j.low &gt; i.high.

<a id="b17"></a>

> \[leave this on board\]

<a id="b18"></a>

Recall the 4-part methodology.

<a id="b19"></a>

### For interval trees

<a id="b20"></a>

<strong><em>Underlying data structure:</em></strong> Use red-black trees.

<a id="b21"></a>

- Each node x contains interval x.int.

<a id="b22"></a>

- Key is low endpoint (x.int.low).

<a id="b23"></a>

- Inorder walk would list intervals sorted by low endpoint.

<a id="b24"></a>

<strong><em>Additional information:</em></strong> Each node x contains

<a id="b25"></a>

x.max = max endpoint value in subtree rooted at x.

<a id="b26"></a>

![Diagram from Interval trees](../../assets/supfig/c082.svg)

<a id="b27"></a>

> \[Node colors are not shown, since they are not necessary to understand how an interval tree works. Leave on board.\]

<a id="b28"></a>

$$
x.\mathit{max}=\mathit{max}\left\{\begin{array}{l}x.\mathit{int}.\mathit{high},\\x.\mathit{left}.\mathit{max},\\x.\mathit{right}.\mathit{max}\end{array}\right.
$$

<a id="b29"></a>

Could x.left.max &gt; x.right.max? Sure. Position in tree is determined only by low endpoints, not high endpoints.

<a id="b30"></a>

#### Maintaining the information:

<a id="b31"></a>

- This is easy—x.max depends only on:

<a id="b32"></a>

- information in x: x.int.high

<a id="b33"></a>

- information in x.left: x.left.max

<a id="b34"></a>

- information in x.right: x.right.max

<a id="b35"></a>

- Apply the theorem.

<a id="b36"></a>

- In fact, can update <em>max</em> on way down during insertion, and in O(1) time per rotation.

<a id="b37"></a>

#### Developing new operations:

<a id="b38"></a>

```
INTERVAL-SEARCH(T, i)
  x = T.root
  while x ≠ T.nil and i does not overlap x.int
    if x.left ≠ T.nil and x.left.max ≥ i.low
      x = x.left  // overlap in left subtree or no overlap in right subtree
    else x = x.right // no overlap in left subtree
  return x
```

<a id="b39"></a>

#### Examples

<a id="b40"></a>

Search for \[14, 16\] and \[12, 14\].

<a id="b41"></a>

#### Time

<a id="b42"></a>

$$
O(\lg  n) .
$$

<a id="b43"></a>

#### Correctness

<a id="b44"></a>

Key idea: need check only 1 of node’s 2 children.

<a id="b45"></a>

#### Theorem

<a id="b46"></a>

> \[Stated differently from textbook.\]

<a id="b47"></a>

If search goes right, then either:

<a id="b48"></a>

- There is an overlap in right subtree, or

<a id="b49"></a>

- There is no overlap in either subtree.

<a id="b50"></a>

If search goes left, then either:

<a id="b51"></a>

- There is an overlap in left subtree, or

<a id="b52"></a>

- There is no overlap in either subtree.

<a id="b53"></a>

<strong><em>Proof</em></strong> If search goes right:

<a id="b54"></a>

- If there is an overlap in right subtree, done.

<a id="b55"></a>

- If there is no overlap in right, show that there is no overlap in left. Went right because

<a id="b56"></a>

- x.left = T.nil ⇒ no overlap in left.

<a id="b57"></a>

OR

<a id="b58"></a>

- x.left.max &lt; i.low ⇒ no overlap in left.

<a id="b59"></a>

![Diagram from Interval trees](../../assets/supfig/c083.svg)

<a id="b60"></a>

If search goes left:

<a id="b61"></a>

- If there is an overlap in left subtree, done.

<a id="b62"></a>

- If there is no overlap in left, show that there is no overlap in right.

<a id="b63"></a>

- Went left because:

<a id="b64"></a>

$$
i.\mathrm{low} \le  x.\mathrm{left}.\max
$$

<a id="b65"></a>

= j.high for some j in left subtree .

<a id="b66"></a>

- Since there is no overlap in left, i and j don’t overlap.

<a id="b67"></a>

- Refer back to: no overlap if

<a id="b68"></a>

i.low &gt; j.high or j.low &gt; i.high.

<a id="b69"></a>

- Since i.low ≤ j.high, must have j.low &gt; i.high.

<a id="b70"></a>

- Now consider <em>any</em> interval k in <em>right</em> subtree.

<a id="b71"></a>

- Because keys are low endpoint,

<a id="b72"></a>

$$
\underbrace{j.\mathit{low}}_{\text{in left}}\le\underbrace{k.\mathit{low}}_{\text{in right}}.
$$

<a id="b73"></a>

- Therefore, i.high &lt; j.low ≤ k.low.

<a id="b74"></a>

- Therefore, i.high &lt; k.low.

<a id="b75"></a>

- Therefore, i and k do not overlap. (theorem) ∎
