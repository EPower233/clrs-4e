# Solution to Exercise 21.2-4

Source page 538 · [中文](../zh/clrs-sup-2-s-21-2-4.md) · [目录](../目录.md)

[Question](clrs-21-2.md#b32)

<a id="b0"></a><a id="b1"></a>

Kruskal’s algorithm takes O(V) time for initialization, O(E lg E) time to sort the edges, and O(E α(V)) time for the disjoint-set operations, for a total running time of O(V + E lg E + E α(V)) = O(E lg E).

<a id="b2"></a>

If all of the edge weights in the graph are integers in the range from 1 to |V |, then counting sort can sort the edges in O(V + E) time. Since the graph is connected, |V | = O(E), and so the sorting time is just O(E). This change would yield a total running time of O(V + E + E α(V)) = O(E α(V)), again since |V | = O(E), and since |E| = O(E α(V)). The time to process the edges, not the time to sort them, is now the dominant term. Knowledge about the weights won’t help speed up any other part of the algorithm, since nothing besides the sorting step uses the weight values.

<a id="b3"></a>

If the edge weights are integers in the range from 1 to W for some constant W, then counting sort could sort the edges more quickly. Sorting would then take O(E + W) = O(E) time, since W is a constant. As in the first part, we get a total running time of O(E α(V)).

<a id="b4"></a>

Kruskal’s algorithm can avoid sorting altogether if edge weights are integers in the range 1 to W, where W is a constant. Instead of sorting, create W buckets, and put an edge in bucket k if the edge’s weight is k. The <strong>for</strong> loop in lines 6–9 goes through the edges by making a single pass through the buckets, from bucket 1 to bucket W, examining the edges (if any) in each bucket. The loop would have to examine each bucket and each edge, so that the running time would still be

<a id="b5"></a>

$$
O(E + W + E \alpha (V)) = O(E \alpha (V)) .
$$
