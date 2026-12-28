# Optimal binary search trees

Source pages 334–339 · [中文](../zh/clrs-sup-2-l-14-5.md) · [目录](../目录.md)

<a id="b0"></a>

- Given sequence K = ⟨k<sub>1</sub>, k<sub>2</sub>, …, k<sub>n</sub>⟩ of n distinct keys, sorted (k<sub>1</sub> &lt; k<sub>2</sub> &lt;

<a id="b1"></a>

⋯ &lt; k<sub>n</sub>).

<a id="b2"></a>

- Want to build a binary search tree from the keys.

<a id="b3"></a>

- For k<sub>i</sub>, have probability p<sub>i</sub> that a search is for k<sub>i</sub>.

<a id="b4"></a>

- Want BST with minimum expected search cost.

<a id="b5"></a>

- Actual cost = # of items examined.

<a id="b6"></a>

For key k<sub>i</sub>, cost = depth<sub>T</sub>(k<sub>i</sub>) + 1, where depth<sub>T</sub>(k<sub>i</sub>) = depth of k<sub>i</sub> in BST T.

<a id="b7"></a>

E \[search cost in T\]

<a id="b8"></a>

$$
=\sum^{n}_{i=1}(\text{depth}_{T}(k_{i})+1)\cdot p_{i}
$$

<a id="b9"></a>

$$
=\sum^{n}_{i=1}\text{depth}_{T}(k_{i})\cdot p_{i}+\sum^{n}_{i=1}p_{i}
$$

<a id="b10"></a>

$\displaystyle =1+\sum^{n}_{i=1}$ depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub> (since probabilities sum to 1) (∗)

<a id="b11"></a>

> \[Keep equation (∗) on board.\]

<a id="b12"></a>

> \[Similar to optimal BST problem in the textbook, but simplified here: we assume that all searches are successful. Textbook has probabilities of searches between keys in tree.\]

<a id="b13"></a>

#### Example

<a id="b14"></a>

| i | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| p<sub>i</sub> | .25 | .2 | .05 | .2 | .3 |

<a id="b15"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c060.svg)

<a id="b16"></a>

| i | depth<sub>T</sub>(k<sub>i</sub>) | depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub> |
| --- | --- | --- |
| 1 | 1 | .25 |
| 2 | 0 | 0 |
| 3 | 2 | .1 |
| 4 | 1 | .2 |
| 5 | 2 | .6 |
|   |   | 1.15 |

<a id="b17"></a>

Therefore, E \[search cost\] = 2.15.

<a id="b18"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c061.svg)

<a id="b19"></a>

| i | depth<sub>T</sub>(k<sub>i</sub>) | depth<sub>T</sub>(k<sub>i</sub>) ⋅ p<sub>i</sub> |
| --- | --- | --- |
| 1 | 1 | .25 |
| 2 | 0 | 0 |
| 3 | 3 | .15 |
| 4 | 2 | .4 |
| 5 | 1 | .3 |
|   |   | 1.10 |

<a id="b20"></a>

Therefore, E \[search cost\] = 2.10, which turns out to be optimal.

<a id="b21"></a>

#### Observations

<a id="b22"></a>

- Optimal BST might not have smallest height.

<a id="b23"></a>

- Optimal BST might not have highest-probability key at root.

<a id="b24"></a>

Build by exhaustive checking?

<a id="b25"></a>

- Construct each n-node BST.

<a id="b26"></a>

- For each, put in keys.

<a id="b27"></a>

- Then compute expected search cost.

<a id="b28"></a>

- But there are Ω(4<sup>n</sup>/n<sup>3/2</sup>) different BSTs with n nodes.

<a id="b29"></a>

### Step 1: The structure of an optimal binary search tree

<a id="b30"></a>

Consider any subtree of a BST. It contains keys in a contiguous range k<sub>i</sub>, …, k<sub>j</sub> for some 1 ≤ i ≤ j ≤ n.

<a id="b31"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c062.svg)

<a id="b32"></a>

If T is an optimal BST and T contains subtree T′ with keys k<sub>i</sub>, …, k<sub>j</sub>, then T′ must be an optimal BST for keys k<sub>i</sub>, …, k<sub>j</sub>.

<a id="b33"></a>

<strong><em>Proof</em></strong> Cut and paste. ∎

<a id="b34"></a>

Use optimal substructure to construct an optimal solution to the problem from optimal solutions to subproblems:

<a id="b35"></a>

- Given keys k<sub>i</sub>, …, k<sub>j</sub> (the problem).

<a id="b36"></a>

- One of them, k<sub>r</sub>, where i ≤ r ≤ j, must be the root.

<a id="b37"></a>

- Left subtree of k<sub>r</sub> contains k<sub>i</sub>, …, k<sub>r −1</sub>.

<a id="b38"></a>

- Right subtree of k<sub>r</sub> contains k<sub>r +1</sub>, …, k<sub>j</sub>.

<a id="b39"></a>

![Diagram from Optimal binary search trees](../../assets/supfig/c063.svg)

<a id="b40"></a>

- If

<a id="b41"></a>

- you examine all candidate roots k<sub>r</sub>, for i ≤ r ≤ j, and

<a id="b42"></a>

- you determine all optimal BSTs containing k<sub>i</sub>, …, k<sub>r −1</sub> and containing

<a id="b43"></a>

$$
k_{r +1},\allowbreak  \ldots ,\allowbreak  k_{j} ,
$$

<a id="b44"></a>

then you’re guaranteed to find an optimal BST for k<sub>i</sub>, …, k<sub>j</sub>.

<a id="b45"></a>

### Step 2: Recursive solution

<a id="b46"></a>

Subproblem domain:

<a id="b47"></a>

- Find optimal BST for k<sub>i</sub>, …, k<sub>j</sub>, where i ≥ 1, j ≤ n, j ≥ i − 1.

<a id="b48"></a>

- When j = i − 1, the tree is empty.

<a id="b49"></a>

Define e\[i, j\] = expected search cost of optimal BST for k<sub>i</sub>, …, k<sub>j</sub>.

<a id="b50"></a>

If j = i − 1, then e\[i, j\] = 0.

<a id="b51"></a>

If j ≥ i,

<a id="b52"></a>

- Select a root k<sub>r</sub>, for some i ≤ r ≤ j.

<a id="b53"></a>

- Make an optimal BST with k<sub>i</sub>, …, k<sub>r −1</sub> as the left subtree.

<a id="b54"></a>

- Make an optimal BST with k<sub>r +1</sub>, …, k<sub>j</sub> as the right subtree.

<a id="b55"></a>

- Note: when r = i, left subtree is k<sub>i</sub>, …, k<sub>i −1</sub>; when r = j, right subtree is k<sub>j +1</sub>, …, k<sub>j</sub>. These subtreees are empty.

<a id="b56"></a>

When a subtree becomes a subtree of a node:

<a id="b57"></a>

- Depth of every node in subtree goes up by 1.

<a id="b58"></a>

- Expected search cost increases by

<a id="b59"></a>

$$
w(i,j)=\sum_{l=i}^{j}p_l\qquad\text{(refer to equation }(\ast)\text{).}
$$

<a id="b60"></a>

If k<sub>r</sub> is the root of an optimal BST for k<sub>i</sub>, …, k<sub>j</sub>:

<a id="b61"></a>

$$
e[i,\allowbreak  j] = p_{r} + (e[i,\allowbreak  r - 1] + w(i,\allowbreak  r - 1)) + (e[r + 1,\allowbreak  j] + w(r + 1,\allowbreak  j)).
$$

<a id="b62"></a>

But w(i, j) = w(i, r − 1) + p<sub>r</sub> + w(r + 1, j).

<a id="b63"></a>

Therefore, e\[i, j\] = e\[i, r − 1\] + e\[r + 1, j\] + w(i, j).

<a id="b64"></a>

This equation assumes that we already know which key is k<sub>r</sub>.

<a id="b65"></a>

We don’t.

<a id="b66"></a>

Try all candidates, and pick the best one:

<a id="b67"></a>

$$
e[i,j]=\begin{cases}0&\text{if }j=i-1,\\\min\{e[i,r-1]+e[r+1,j]+w(i,j):i\le r\le j\}&\text{if }i\le j.\end{cases}
$$

<a id="b68"></a>

Could write a recursive algorithm...

<a id="b69"></a>

### Step 3: Computing the expected search cost of an optimal binary search tree

<a id="b70"></a>

As “usual,” store the values in a table:

<a id="b71"></a>

$$
e[\underbrace{1:n+1},\underbrace{0:n}]
$$

<a id="b72"></a>

can store can store

<a id="b73"></a>

$$
e[n + 1,\allowbreak  n] e[1,\allowbreak  0]
$$

<a id="b74"></a>

- Will use only entries e\[i, j\], where j ≥ i − 1.

<a id="b75"></a>

- Will also compute

<a id="b76"></a>

root\[i, j\] = root of subtree with keys k<sub>i</sub>, …, k<sub>j</sub>, for 1 ≤ i ≤ j ≤ n.

<a id="b77"></a>

One other table: don’t recompute w(i, j) from scratch every time we need it. (Would take Θ(j − i) additions.)

<a id="b78"></a>

Instead:

<a id="b79"></a>

- Table w\[1: n + 1, 0: n\]

<a id="b80"></a>

- w\[i, i − 1\] = 0 for 1 ≤ i ≤ n

<a id="b81"></a>

- w\[i, j\] = w\[i, j − 1\] + p<sub>j</sub> for 1 ≤ i ≤ j ≤ n

<a id="b82"></a>

Can compute all Θ(n<sup>2</sup>) values in O(1) time each.

<a id="b83"></a>

```
OPTIMAL-BST(p, q, n)
  let e[1 : n + 1, 0 : n], w[1 : n + 1, 0 : n], and root[1 : n, 1 : n] be new tables
  for i = 1 to n + 1  // base cases
    e[i, i − 1] = 0
    w[i, i − 1] = 0
  for l = 1 to n
    for i = 1 to n − l + 1
      j = i + l − 1
      e[i, j] = ∞
      w[i, j] = w[i, j − 1] + p_{j}
      for r = i to j  // try all possible roots r
        t = e[i, r − 1] + e[r + 1, j] + w[i, j]
        if t < e[i, j]  // new minimum?
          e[i, j] = t
          root[i, j] = r
  return e and root
```

<a id="b84"></a>

First <strong>for</strong> loop initializes e, w entries for subtrees with 0 keys.

<a id="b85"></a>

Main <strong>for</strong> loop:

<a id="b86"></a>

- Iteration for l works on subtrees with l keys.

<a id="b87"></a>

- Idea: compute in order of subtree sizes, smaller (1 key) to larger (n keys).

<a id="b88"></a>

For example at beginning:

<a id="b89"></a>

| e\[i, j\] | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | <strong>.25</strong> | .65 | .8 | 1.25 | 2.10 |
| 2 |   | 0 | <strong>.2</strong> | .3 | .75 | 1.35 |
| 3 |   |   | 0 | <strong>.05</strong> | .3 | .85 |
| 4 |   |   |   | 0 | <strong>.2</strong> | .7 |
| 5 |   |   |   |   | 0 | <strong>.3</strong> |
| 6 |   |   |   |   |   | 0 |

<a id="b90"></a>

e\[i, i\] = p<sub>i</sub>

<a id="b91"></a>

| w\[i, j\] | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | .25 | .45 | .5 | .7 | 1.0 |
| 2 |   | 0 | .2 | .25 | .45 | .75 |
| 3 |   |   | 0 | .05 | .25 | .55 |
| 4 |   |   |   | 0 | .2 | .5 |
| 5 |   |   |   |   | 0 | .3 |
| 6 |   |   |   |   |   | 0 |

<a id="b92"></a>

| root\[i, j\] | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 2 | 2 |
| 2 |   | 2 | 2 | 2 | 4 |
| 3 |   |   | 3 | 4 | 5 |
| 4 |   |   |   | 4 | 5 |
| 5 |   |   |   |   | 5 |

<a id="b93"></a>

#### Time

<a id="b94"></a>

O(n<sup>3</sup>): for loops nested 3 deep, each loop index takes on ≤ n values. Can also show Ω(n<sup>3</sup>). Therefore, Θ(n<sup>3</sup>).

<a id="b95"></a>

### Step 4: Construct an optimal binary search tree

<a id="b96"></a>

> \[[Exercise 14.5-1](clrs-14-5.md#b43) asks to write this pseudocode.\]

<a id="b97"></a>

```
CONSTRUCT-OPTIMAL-BST(root)
  r = root[1, n]
  print “k”_{r} “is the root”
  CONSTRUCT-OPT-SUBTREE(1, r − 1, r, “left”, root)
  CONSTRUCT-OPT-SUBTREE(r + 1, n, r, “right”, root)
```

<a id="b98"></a>

```
CONSTRUCT-OPT-SUBTREE(i, j, r, dir, root)
  if i ≤ j
    t = root[i, j]
    print “k”_{t} “is” dir “child of k”_{r}
    CONSTRUCT-OPT-SUBTREE(i, t − 1, t, “left”, root)
    CONSTRUCT-OPT-SUBTREE(t + 1, j, t, “right”, root)
```
