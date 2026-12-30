# Activity selection

Source pages 175–179 · [中文](../zh/clrs-sup-1-l-15-2.md) · [目录](../目录.md)

[Textbook](clrs-15-1.md#b0)

<a id="b0"></a>

n <strong><em>activities</em></strong> require <em>exclusive</em> use of a common resource. For example, scheduling the use of a classroom.

<a id="b1"></a>

Set of activities S = {a<sub>1</sub>, …, a<sub>n</sub>}.

<a id="b2"></a>

a<sub>i</sub> needs resource during period \[s<sub>i</sub>, f<sub>i</sub>), which is a half-open interval, where s<sub>i</sub> = start time and f<sub>i</sub> = finish time.

<a id="b3"></a>

#### Goal

<a id="b4"></a>

Select the largest possible set of nonoverlapping (<strong><em>mutually compatible</em></strong>) activities.

<a id="b5"></a>

Could have many other objectives:

<a id="b6"></a>

- Schedule room for longest time.

<a id="b7"></a>

- Maximize income rental fees.

<a id="b8"></a>

Assume that activities are sorted by finish time: f<sub>1</sub> ≤ f<sub>2</sub> ≤ f<sub>3</sub> ≤ ⋯ ≤ f<sub>n−1</sub> ≤ f<sub>n</sub>.

<a id="b9"></a>

#### Example

<a id="b10"></a>

S sorted by finish time: \[Leave on board\]

<a id="b11"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s<sub>i</sub> | 1 | 2 | 4 | 1 | 5 | 8 | 9 | 11 | 13 |
| f<sub>i</sub> | 3 | 5 | 7 | 8 | 9 | 10 | 11 | 14 | 16 |

<a id="b12"></a>

![Diagram from Activity selection](../../assets/supfig/c068.svg)

<a id="b13"></a>

Maximum-size mutually compatible set: {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}.

<a id="b14"></a>

Not unique: also {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>9</sub>}, {a<sub>1</sub>, a<sub>3</sub>, a<sub>7</sub>, a<sub>8</sub>}, {a<sub>1</sub>, a<sub>3</sub>, a<sub>7</sub>, a<sub>9</sub>}, {a<sub>1</sub>, a<sub>5</sub>, a<sub>7</sub>, a<sub>8</sub>},

<a id="b15"></a>

$$
\{ a_{1},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{9}\} ,  \{ a_{2},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{8}\} ,  \{ a_{2},\allowbreak  a_{5},\allowbreak  a_{7},\allowbreak  a_{9}\} .
$$

<a id="b16"></a>

### Optimal substructure of activity selection

<a id="b17"></a>

S<sub>ij</sub> = {a<sub>k</sub> ∈ S: f<sub>i</sub> ≤ s<sub>k</sub> &lt; f<sub>k</sub> ≤ s<sub>j</sub>} \[Leave on board\]

<a id="b18"></a>

= activities that start after a<sub>i</sub> finishes and finish before a<sub>j</sub> starts .

<a id="b19"></a>

![Diagram from Activity selection](../../assets/supfig/c069.svg)

<a id="b20"></a>

Activities in S<sub>ij</sub> are compatible with

<a id="b21"></a>

- all activities that finish by f<sub>i</sub>, and

<a id="b22"></a>

- all activities that start no earlier than s<sub>j</sub>.

<a id="b23"></a>

Let A<sub>ij</sub> be a maximum-size set of mutually compatible activities in S<sub>ij</sub>.

<a id="b24"></a>

Let a<sub>k</sub> ∈ A<sub>ij</sub> be some activity in A<sub>ij</sub>. Then we have two subproblems:

<a id="b25"></a>

- Find mutually compatible activities in S<sub>ik</sub> (activities that start after a<sub>i</sub> finishes and that finish before a<sub>k</sub> starts).

<a id="b26"></a>

- Find mutually compatible activities in S<sub>kj</sub> (activities that start after a<sub>k</sub> finishes and that finish before a<sub>j</sub> starts).

<a id="b27"></a>

Let

<a id="b28"></a>

A<sub>ik</sub> = A<sub>ij</sub> ∩ S<sub>ik</sub> = activities in A<sub>ij</sub> that finish before a<sub>k</sub> starts ,

<a id="b29"></a>

A<sub>kj</sub> = A<sub>ij</sub> ∩ S<sub>kj</sub> = activities in A<sub>ij</sub> that start afer a<sub>k</sub> finishes .

<a id="b30"></a>

Then A<sub>ij</sub> = A<sub>ik</sub> ∪ {a<sub>k</sub>} ∪ A<sub>kj</sub>

<a id="b31"></a>

$$
⇒ |A_{ij}| = |A_{ik}| + |A_{kj}| + 1 .
$$

<a id="b32"></a>

#### Claim

<a id="b33"></a><a id="b34"></a>

Optimal solution A<sub>ij</sub> must include optimal solutions for the two subproblems for S<sub>ik</sub> and S<sub>kj</sub>.

<a id="b35"></a>

<strong><em>Proof of claim</em></strong> Use the usual cut-and-paste argument. Will show the claim for S<sub>kj</sub>; proof for S<sub>ik</sub> is symmetric.

<a id="b36"></a>

Suppose we could find a set A′<sub>kj</sub> of mutually compatible activities in S<sub>kj</sub>, where |A′<sub>kj</sub>| &gt; |A<sub>kj</sub>|. Then use A′<sub>kj</sub> instead of A<sub>kj</sub> when solving the subproblem for S<sub>ij</sub>. Size of resulting set of mutually compatible activities would be |A<sub>ik</sub>| + |A′<sub>kj</sub>| + 1 &gt; |A<sub>ik</sub>| + |A<sub>kj</sub>| + 1 = |A|. Contradicts assumption that A<sub>ij</sub> is optimal. (claim) ∎

<a id="b37"></a>

### One recursive solution

<a id="b38"></a>

Since optimal solution A<sub>ij</sub> must include optimal solutions to the subproblems for S<sub>ik</sub> and S<sub>kj</sub>, could solve by dynamic programming.

<a id="b39"></a>

Let c\[i, j\] = size of optimal solution for S<sub>ij</sub>. Then

<a id="b40"></a>

$$
c[i,\allowbreak  j] = c[i,\allowbreak  k] + c[k,\allowbreak  j] + 1.
$$

<a id="b41"></a>

But we don’t know which activity a<sub>k</sub> to choose, so we have to try them all:

<a id="b42"></a>

$$
c[i,j]=\begin{cases}0&\text{if }S_{ij}=\emptyset,\\\max\{c[i,k]+c[k,j]+1:a_k\in S_{ij}\}&\text{if }S_{ij}\ne\emptyset.\end{cases}
$$

<a id="b43"></a>

Could then develop a recursive algorithm and memoize it. Or could develop a bottom-up algorithm and fill in table entries.

<a id="b44"></a>

Instead, we will look at a greedy approach.

<a id="b45"></a>

### Making the greedy choice

<a id="b46"></a>

Choose an activity to add to optimal solution <em>before</em> solving subproblems. For activity-selection problem, we can get away with considering only the greedy choice: the activity that leaves the resource available for as many other activities as possible.

<a id="b47"></a>

Question: Which activity leaves the resource available for the most other activities? Answer: The first activity to finish. (If more than one activity has earliest finish time, can choose any such activity.)

<a id="b48"></a>

Since activities are sorted by finish time, just choose activity a<sub>1</sub>.

<a id="b49"></a>

That leaves only one subproblem to solve: finding a maximum size set of mutually compatible activities that start after a<sub>1</sub> finishes. (Don’t have to worry about activities that finish before a<sub>1</sub> starts, because s<sub>1</sub> &lt; f<sub>1</sub> and no activity a<sub>i</sub> has finish time f<sub>i</sub> &lt; f<sub>1</sub> ⇒ no activity a<sub>i</sub> has f<sub>i</sub> ≤ s<sub>1</sub>.)

<a id="b50"></a>

Since have only subproblem to solve, simplify notation:

<a id="b51"></a>

S<sub>k</sub> = {a<sub>i</sub> ∈ S: s<sub>i</sub> ≥ f<sub>k</sub>} = activities that start after a<sub>k</sub> finishes .

<a id="b52"></a>

Making greedy choice of a<sub>1</sub> ⇒ S<sub>1</sub> remains as only subproblem to solve. \[Slight abuse of notation: referring to S<sub>k</sub> not only as a set of activities but as a subproblem consisting of these activities.\]

<a id="b53"></a>

By optimal substructure, if a<sub>1</sub> is in an optimal solution, then an optimal solution to the original problem consists of a<sub>1</sub> plus all activities in an optimal solution to S<sub>1</sub>.

<a id="b54"></a>

But need to prove that a<sub>1</sub> is always part of some optimal solution.

<a id="b55"></a>

#### Theorem

<a id="b56"></a>

If S<sub>k</sub> is nonempty and a<sub>m</sub> has the earliest finish time in S<sub>k</sub>, then a<sub>m</sub> is included in some optimal solution.

<a id="b57"></a>

<strong><em>Proof</em></strong> Let A<sub>k</sub> be an optimal solution to S<sub>k</sub>, and let a<sub>j</sub> have the earliest finish time of any activity in A<sub>k</sub>. If a<sub>j</sub> = a<sub>m</sub>, done. Otherwise, let A′<sub>k</sub> = A<sub>k</sub> − {a<sub>j</sub>} ∪ {a<sub>m</sub>} be A<sub>k</sub> but with a<sub>m</sub> substituted for a<sub>j</sub>.

<a id="b58"></a>

#### Claim

<a id="b59"></a>

Activities in A′<sub>k</sub> are disjoint.

<a id="b60"></a>

<strong><em>Proof of claim</em></strong> Activities in A<sub>k</sub> are disjoint, a<sub>j</sub> is first activity in A<sub>k</sub> to finish, and f<sub>m</sub> ≤ f<sub>j</sub>. (claim) ∎

<a id="b61"></a>

Since |A′<sub>k</sub>| = |A<sub>k</sub>|, conclude that A′<sub>k</sub> is an optimal solution to S<sub>k</sub>, and it includes a<sub>m</sub>. (theorem) ∎

<a id="b62"></a>

So, don’t need full power of dynamic programming. Don’t need to work bottom-up.

<a id="b63"></a>

Instead, can just repeatedly choose the activity that finishes first, keep only the activities that are compatible with that one, and repeat until no activities remain.

<a id="b64"></a>

Can work top-down: make a choice, then solve a subproblem. Don’t have to solve subproblems before making a choice.

<a id="b65"></a>

### Recursive greedy algorithm

<a id="b66"></a>

Start and finish times are represented by arrays s and f, where f is assumed to be already sorted in monotonically increasing order.

<a id="b67"></a>

To start, add fictitious activity a<sub>0</sub> with f<sub>0</sub> = 0, so that S<sub>0</sub> = S, the entire set of activities.

<a id="b68"></a>

Procedure `RECURSIVE-ACTIVITY-SELECTOR` takes as parameters the arrays s and f, index k of current subproblem, and number n of activities in the original problem.

<a id="b69"></a>

```
RECURSIVE-ACTIVITY-SELECTOR(s, f, k, n)
  m = k + 1
  while m ≤ n and s[m] < f [k]  // find the first activity in S_{k} to finish
    m = m + 1
  if m ≤ n
    return {a_{m}} ∪ RECURSIVE-ACTIVITY-SELECTOR(s, f, m, n)
  else return ∅
```

<a id="b70"></a>

#### Initial call

<a id="b71"></a>

`RECURSIVE-ACTIVITY-SELECTOR`(s, f, 0, n).

<a id="b72"></a>

#### Idea

<a id="b73"></a>

The <strong>while</strong> loop checks a<sub>k +1</sub>, a<sub>k +2</sub>, …, a<sub>n</sub> until it finds an activity a<sub>m</sub> that is compatible with a<sub>k</sub> (need s<sub>m</sub> ≥ f<sub>k</sub>).

<a id="b74"></a>

- If the loop terminates because a<sub>m</sub> is found (m ≤ n), then recursively solve S<sub>m</sub>, and return this solution, along with a<sub>m</sub>.

<a id="b75"></a>

- If the loop never finds a compatible a<sub>m</sub> (m &gt; n), then just return empty set.

<a id="b76"></a>

Go through example given earlier. Should get {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}.

<a id="b77"></a>

#### Time

<a id="b78"></a>

Θ(n)—each activity examined exactly once, assuming that activities are already sorted by finish times.

<a id="b79"></a>

### Iterative greedy algorithm

<a id="b80"></a>

Can convert the recursive algorithm to an iterative one. It’s already almost tail recursive.

<a id="b81"></a>

```
GREEDY-ACTIVITY-SELECTOR(s, f, n)
  A = {a₁}
  k = 1
  for m = 2 to n
    if s[m] ≥ f [k]  // is a_{m} in S_{k}?
      A = A ∪ {a_{m}}  // yes, so choose it
      k = m  // and continue from there
  return A
```

<a id="b82"></a>

Go through example given earlier. Should again get {a<sub>1</sub>, a<sub>3</sub>, a<sub>6</sub>, a<sub>8</sub>}.

<a id="b83"></a>

#### Time

<a id="b84"></a>

Θ(n), if activities are already sorted by finish times.

<a id="b85"></a>

For both the recursive and iterative algorithms, add O(n lg n) time if activities need to be sorted.
