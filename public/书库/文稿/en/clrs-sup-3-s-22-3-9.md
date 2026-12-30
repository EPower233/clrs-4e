# Solution to Exercise 22.3-9

Source pages 324–325 · [中文](../zh/clrs-sup-3-s-22-3-9.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b40)

<a id="b0"></a>

Observe that if a shortest-path estimate is not ∞, then it’s at most (|V | − 1)W. Why? In order to have v.d &lt; ∞, the algorithm must have relaxed an edge (u, v) with u.d &lt; ∞. By induction, we can show that if edge (u, v) is relaxed, then v.d is at most the number of edges on a path from s to v times the maximum edge weight. Since any acyclic path has at most |V | − 1 edges and the maximum edge weight is W, we see that v.d ≤ (|V | − 1)W. Note also that v.d must also be an integer, unless it is ∞.

<a id="b1"></a>

We also observe that in Dijkstra’s algorithm, the values returned by the `EXTRACT-MIN` calls are monotonically increasing over time. Why? After the initial |V | `INSERT` operations occur, no others ever happen. The only other way that a key value can change is by a `DECREASE-KEY` operation. Since edge weights are nonnegative, upon relaxing an edge (u, v), we have that u.d ≤ v.d. Since u is the minimum vertex that was just extracted, we know that any other vertex extracted later has a key value that is at least u.d.

<a id="b2"></a>

When keys are known to be integers in the range 0 to k and the key values extracted are monotonically increasing over time, we can implement a min-priority queue so that any sequence of m `INSERT`, `EXTRACT-MIN`, and `DECREASE-KEY` operations takes O(m + k) time. Here’s how. Use an array, say A\[0: k\], where A\[j\] is a linked list of each element whose key is j. Think of A\[j\] as a bucket for all elements with key j. Implement each bucket by a circular, doubly linked list with a sentinel, so that a vertex can be inserted into or deleted from each bucket in O(1) time. Perform the min-priority queue operations as follows:

<a id="b3"></a>

- `INSERT`: To insert an element with key j, just insert it into the linked list in A\[j\]. Time: O(1) per `INSERT`.

<a id="b4"></a>

- `EXTRACT-MIN`: Maintain an index <em>min</em> of the value of the smallest key extracted. Initially, <em>min</em> is 0. To find the smallest key, look in A\[min\] and, if this list is nonempty, use any element in it, removing the element from the list and returning it to the caller. Otherwise, we rely on the monotonicity property and increment <em>min</em> until either finding a list A\[min\] that is nonempty (using any element in A\[min\] as before) or we run off the end of the array A (in which case the min-priority queue is empty).

<a id="b5"></a>

Since there are at most m `INSERT` operations, there are at most m elements in the min-priority queue. <em>min</em> is incremented at most k times, and some element is removed and returned at most m times. Thus, the total time over all `EXTRACT-MIN` operations is O(m + k).

<a id="b6"></a>

- `DECREASE-KEY`: To decrease the key of an element from j to i, first check whether i ≤ j, flagging an error if not. Otherwise, remove the element from its list A\[j\] in O(1) time and insert it into the list A\[i\] in O(1) time. Time: O(1) per `DECREASE-KEY`.

<a id="b7"></a>

To apply this kind of min-priority queue to Dijkstra’s algorithm, we need to let k = (|V | − 1)W, and we also need a separate list for keys with value ∞. The number m of operations is O(V + E) (since there are |V | `INSERT` and |V | `EXTRACT-MIN` operations and at most |E| `DECREASE-KEY` operations), and so the total time is O(V + E + V W) = O(V W + E).
