# Solution to Exercise 20.1-6

Source pages 501–502 · [中文](../zh/clrs-sup-2-s-20-1-6.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b24)

<a id="b0"></a>

We start by observing that if a<sub>ij</sub> = 1, so that (i, j) ∈ E, then vertex i cannot be a universal sink, for it has an outgoing edge. Thus, if row i contains a 1, then vertex i cannot be a universal sink. This observation also means that if there is a self-loop (i, i), then vertex i is not a universal sink. Now suppose that a<sub>ij</sub> = 0, so that (i, j) ∉ E, and also that i ≠ j. Then vertex j cannot be a universal sink, for either its in-degree must be strictly less than |V | − 1 or it has a self-loop. Thus if column j contains a 0 in any position other than the diagonal entry (j, j), then vertex j cannot be a universal sink.

<a id="b1"></a>

Using the above observations, the following procedure returns `TRUE` if vertex k is a universal sink, and `FALSE` otherwise. It takes as input a |V | × |V | adjacency matrix A = (a<sub>ij</sub>).

<a id="b2"></a>

```
IS-SINK(A, k)
  let A be |V | × |V |
  for j = 1 to |V |  // check for a 1 in row k
    if a_{kj} == 1
      return FALSE
  for i = 1 to |V |  // check for an off-diagonal 0 in column k
    if a_{ik} == 0 and i ≠ k
      return FALSE
  return TRUE
```

<a id="b3"></a>

Because this procedure runs in O(V) time, we may call it only O(1) times in order to achieve our O(V)-time bound for determining whether directed graph G contains a universal sink.

<a id="b4"></a>

Observe also that a directed graph can have at most one universal sink. This property holds because if vertex j is a universal sink, then we would have (i, j) ∈ E for all i ≠ j, so that no other vertex i could be a universal sink.

<a id="b5"></a>

The following procedure takes a |V | × |V | adjacency matrix A as input and returns either a message that there is no universal sink or a message containing the identity of the universal sink. It works by eliminating all but one vertex as a potential universal sink and then checking the remaining candidate vertex by a single call to `IS-SINK`.

<a id="b6"></a>

```
UNIVERSAL-SINK(A)
  let A be |V | × |V |
  i = 1
  j = 1
  while i ≤ |V | and j ≤ |V |
    if a_{ij} == 1
      i = i + 1
    else j = j + 1
  if i ≤ |V | and IS-SINK(A, i) == TRUE
    return i “is a universal sink”
  else return “there is no universal sink”
```

<a id="b7"></a>

`UNIVERSAL-SINK` walks through the adjacency matrix, starting at the upper left corner and always moving either right or down by one position, depending on whether the current entry a<sub>ij</sub> it is examining is 0 or 1. It stops once either i or j exceeds |V |.

<a id="b8"></a>

To understand why `UNIVERSAL-SINK` works, we need to show that after the <strong>while</strong> loop terminates, the only vertex that might be a universal sink is vertex i. The call to `IS-SINK` then determines whether vertex i is indeed a universal sink.

<a id="b9"></a>

Let us fix i and j to be values of these variables at the termination of the <strong>while</strong> loop. We claim that every vertex k such that 1 ≤ k &lt; i cannot be a universal sink. That is because the way that i achieved its final value at loop termination was by finding a 1 in each row k for which 1 ≤ k &lt; i. As we observed above, any vertex k whose row contains a 1 cannot be a universal sink.

<a id="b10"></a>

If i &gt; |V | at loop termination, then all vertices have been eliminated from consideration, and so there is no universal sink. If, on the other hand, i ≤ |V | at loop termination, we need to show that every vertex k such that i &lt; k ≤ |V | cannot be a universal sink. If i ≤ |V | at loop termination, then the <strong>while</strong> loop terminated because j &gt; |V |. That means that the procedure found a 0 in every column. Recall our earlier observation that if column k contains a 0 in an off-diagonal position, then vertex k cannot be a universal sink. Since the procedure found a 0 in every column, it found a 0 in every column k such that i &lt; k ≤ |V |. Moreover, it never examined any matrix entries in rows greater than i, and so it never examined the diagonal entry in any column k such that i &lt; k ≤ |V |. Therefore, all the 0s that were found in columns k such that i &lt; k ≤ |V | were off-diagonal. We conclude that every vertex k such that i &lt; k ≤ |V | cannot be a universal sink.

<a id="b11"></a>

Thus, we have shown that every vertex less than i and every vertex greater than i cannot be a universal sink. The only remaining possibility is that vertex i might be a universal sink, and the call to `IS-SINK` checks whether it is.

<a id="b12"></a>

To see that `UNIVERSAL-SINK` runs in O(V) time, observe that either i or j is incremented in each iteration of the <strong>while</strong> loop. Thus, the <strong>while</strong> loop makes at most 2 |V | − 1 iterations. Each iteration takes O(1) time, for a total <strong>while</strong> loop time of O(V) and, combined with the O(V)-time call to `IS-SINK`, we get a total running time of O(V).
