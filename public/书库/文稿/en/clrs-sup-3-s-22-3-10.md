# Solution to Exercise 22.3-10

Source page 325 · [中文](../zh/clrs-sup-3-s-22-3-10.md) · [目录](../目录.md)

[Question](clrs-22-3.md#b41)

<a id="b0"></a>

First, observe that at any time, there are at most W + 2 distinct key values in the priority queue. Why? A key value is either ∞ or it is not. Consider what happens whenever a key value v.d becomes finite. It must have occurred due to the relaxation of an edge (u, v). At that time, u was being placed into S, and u.d ≤ y.d for all vertices y ∈ V − S. After relaxing edge (u, v), we have v.d ≤ u.d + W. Since any other vertex y ∈ V − S with y.d &lt; ∞ also had its estimate changed by a relaxation of some edge x with x.d ≤ u.d, we must have y.d ≤ x.d + W ≤ u.d + W. Thus, at the time of relaxing edges from a vertex u, we must have, for all vertices v ∈ V − S, that u.d ≤ v.d ≤ u.d + W or v.d = ∞. Since shortest-path estimates are integer values (except for ∞), at any given moment we have at most W + 2 different ones: u.d, u.d + 1, u.d + 2, …, u.d + W and ∞.

<a id="b1"></a>

Therefore, we can maintain the min-priorty queue as a binary min-heap in which each node points to a doubly linked list of all vertices with a given key value. There are at most W + 2 nodes in the heap, and so `EXTRACT-MIN` runs in O(lg W) time. To perform `DECREASE-KEY`, we need to be able to find the heap node corresponding to a given key in O(lg W) time. We can do so in O(1) time as follows. First, keep a pointer <em>inf</em> to the node containing all the ∞ keys. Second, maintain an array <em>loc</em>\[0: W\], where <em>loc</em>\[i\] points to the unique heap entry whose key value is congruent to i(mod(W + 1)). As keys move around in the heap, this array can be updated in O(1) time per movement.

<a id="b2"></a>

Alternatively, instead of using a binary min-heap, we could use a red-black tree. Now `INSERT`, `DELETE`, `MINIMUM`, and `SEARCH`—from which we can construct the priority-queue operations—each run in O(lg W) time.
