# Solution to Problem 22-6

Source pages 576–577 · [中文](../zh/clrs-sup-2-s-22-6.md) · [目录](../目录.md)

[Question](clrs-22-problems.md#b55)

<a id="b0"></a>

Observe that a bitonic sequence can increase, then decrease, then increase, or it can decrease, then increase, then decrease. That is, there can be at most two changes of direction in a bitonic sequence. Any sequence that increases, then decreases, then increases, then decreases has a bitonic sequence as a subsequence.

<a id="b1"></a>

Now, let us suppose that we had an even stronger condition than the bitonic property given in the problem: for each vertex v ∈ V, the weights of the edges along any shortest path from s to v are increasing. Then we could call `INITIALIZE-SINGLE-SOURCE` and then just relax all edges one time, going in increasing order of weight. Then the edges along every shortest path would be relaxed in order of their appearance on the path. (We rely on the uniqueness of edge weights to ensure that the ordering is correct.) The path-relaxation property ([Lemma 22.15](clrs-22-5.md#b29)) would guarantee that we would have computed correct shortest paths from s to each vertex.

<a id="b2"></a>

If we weaken the condition so that the weights of the edges along any shortest path increase and then decrease, we could relax all edges one time, in increasing order of weight, and then one more time, in decreasing order of weight. That order, along with uniqueness of edge weights, would ensure that we had relaxed the edges of every shortest path in order, and again the path-relaxation property would guarantee that we would have computed correct shortest paths.

<a id="b3"></a>

To make sure that we handle all bitonic sequences, we do as suggested above. That is, we perform four passes, relaxing each edge once in each pass. The first and third passes relax edges in increasing order of weight, and the second and fourth passes in decreasing order. Again, by the path-relaxation property and the uniqueness of edge weights, we have computed correct shortest paths.

<a id="b4"></a>

The total time is O(V + E lg V), as follows. The time to sort |E| edges by weight is O(E lg E) = O(E lg V) (since |E| = O(V<sup>2</sup>)). `INITIALIZE-SINGLE-SOURCE` takes O(V) time. Each of the four passes takes O(E) time. Thus, the total time is

<a id="b5"></a>

$$
O(E \lg  V + V + E) = O(V + E \lg  V) .
$$
