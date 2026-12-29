# Solution to Exercise 20.5-5

Source pages 296–297 · [中文](../zh/clrs-sup-3-s-20-5-5.md) · [目录](../目录.md)

[Question](clrs-20-5.md#b34)

<a id="b0"></a>

We have at our disposal an O(V + E)-time algorithm that computes strongly connected components. Let us assume that the output of this algorithm is a mapping u.scc, giving the number of the strongly connected component containing vertex u, for each vertex u. Without loss of generality, assume that u.scc is an integer in the set {1, 2, …, |V |}.

<a id="b1"></a>

Construct the multiset (a set that can contain the same object more than once) T = {u.scc: u ∈ V}, and sort it by using counting sort. Since the values being sorted are integers in the range 1 to |V |, the time to sort is O(V). Go through the sorted multiset T and upon finding an element x that is distinct from the one before it, add x to V<sup>SCC</sup>. (Consider the first element of the sorted set as “distinct from the one before it.”) It takes O(V) time to construct V<sup>SCC</sup>.

<a id="b2"></a>

Construct the set of ordered pairs

<a id="b3"></a>

S = {(x, y): there is an edge (u, v) ∈ E, x = u.scc, and y = v.scc}.

<a id="b4"></a>

Construct this set in Θ(E) time by going through all edges in E and looking up u.scc and v.scc for each edge (u, v) ∈ E.

<a id="b5"></a>

Having constructed S, remove all elements of the form (x, x). Alternatively, when constructing S, do not put an element in S when there is an edge (u, v) for which u.scc = v.scc. S now has at most |E| elements.

<a id="b6"></a><a id="b7"></a>

Now sort the elements of S using radix sort. Sort on one component at a time. The order does not matter. In other words, perform two passes of counting sort. The time to do so is O(V + E), since the values being sorted are integers in the range 1 to |V |.

<a id="b8"></a>

Finally, go through the sorted set S, and upon finding an element (x, y) that is distinct from the element before it (again considering the first element of the sorted set as distinct from the one before it), add (x, y) to E<sup>SCC</sup>. Sorting and then adding (x, y) only if it is distinct from the element before it ensures that (x, y) is added at most once. It takes O(E) time to go through S in this way, once S has been sorted.

<a id="b9"></a>

The total time is O(V + E).
