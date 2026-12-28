# Solution to Problem 22-4

Source pages 334–335 · [中文](../zh/clrs-sup-3-s-22-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> Since all weights are nonnegative, use Dijkstra’s algorithm. Implement the priority queue as an array Q\[0: |E| + 1\], where Q\[i\] is a list of vertices v for which v.d = i. Initialize v.d for v ≠ s to |E| + 1 instead of to ∞, so that all vertices have a place in Q. (Any initial v.d &gt; δ(s, v) works in the algorithm, since v.d decreases until it reaches δ(s, v).)

<a id="b1"></a>

The |V | `EXTRACT-MINs` can be done in O(E) total time, and decreasing a d value during relaxation can be done in O(1) time, for a total running time

<a id="b2"></a>

of O(E).

<a id="b3"></a>

- When v.d decreases, just add v to the front of the list in Q\[v.d\].

<a id="b4"></a>

- `EXTRACT-MIN` removes the head of the list in the first nonempty slot of Q. To perform `EXTRACT-MIN` without scanning all of Q, keep track of the smallest index j for which Q\[j\] is not empty. The key point is that when v.d decreases due to relaxation of edge (u, v), v.d remains at least u.d, so that it never moves to an earlier slot of Q than the one that had u, the previous minimum. Thus `EXTRACT-MIN` can always scan upward in the array, taking a total of O(E) time for all `EXTRACT-MIN` operations together.

<a id="b5"></a>

<strong><em>b.</em></strong> For all (u, v) ∈ E, we have w<sub>1</sub>(u, v) ∈ {0, 1}, so that δ<sub>1</sub>(s, v) ≤ |V | − 1 ≤ |E|. Use part (a) to get the O(E) time bound.

<a id="b6"></a>

<strong><em>c.</em></strong> To show that w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) or w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) + 1, observe that the i bits of w<sub>i</sub>(u, v) consist of the i − 1 bits of w<sub>i −1</sub>(u, v) followed by one more bit. If that low-order bit is 0, then w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v); if it is 1, then

<a id="b7"></a>

w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) + 1.

<a id="b8"></a>

Notice the following two properties of shortest paths:

<a id="b9"></a>

1\. If all edge weights are multiplied by a factor of c, then all shortest-path weights are multiplied by c.

<a id="b10"></a>

2\. If all edge weights are increased by at most c, then all shortest-path weights are increased by at most c(|V | − 1), since all shortest paths have at most |V | − 1 edges.

<a id="b11"></a>

The lowest possible value for w<sub>i</sub>(u, v) is 2w<sub>i −1</sub>(u, v), so that by the first observation, the lowest possible value for δ<sub>i</sub>(s, v) is 2δ<sub>i −1</sub>(s, v).

<a id="b12"></a>

The highest possible value for w<sub>i</sub>(u, v) is 2w<sub>i −1</sub>(u, v) + 1. Therefore, using the two observations together, the highest possible value for δ<sub>i</sub>(s, v) is

<a id="b13"></a>

2δ<sub>i −1</sub>(s, v) + |V | − 1.

<a id="b14"></a>

<strong><em>d.</em></strong> We have

<a id="b15"></a>

$$
\begin{aligned}\widehat w_i(u,v)&=w_i(u,v)+2\delta_{i-1}(s,u)-2\delta_{i-1}(s,v)\\ &\ge2w_{i-1}(u,v)+2\delta_{i-1}(s,u)-2\delta_{i-1}(s,v)\end{aligned}
$$

<a id="b16"></a>

≥ 0.

<a id="b17"></a>

The second line follows from part (c), and the third line follows from [Lemma 22.10](clrs-22-5.md#b3): δ<sub>i −1</sub>(s, v) ≤ δ<sub>i −1</sub>(s, u) + w<sub>i −1</sub>(u, v).

<a id="b18"></a>

<strong><em>e.</em></strong> Observe that if we compute ŵ<sub>i</sub>(p) for any path p: u ⇝ v, the terms δ<sub>i −1</sub>(s, t) cancel for every intermediate vertex t on the path. Thus,

<a id="b19"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><msub><mover accent="true"><mi>w</mi><mo>^</mo></mover><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>p</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msub><mi>w</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>p</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>2</mn><msub><mi>δ</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">−</mo><mn>2</mn><msub><mi>δ</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math>

<a id="b20"></a>

(This relationship will be shown in detail in equation (23.11) within the proof of [Lemma 23.1](clrs-23-3.md#b7).) The δ<sub>i −1</sub> terms depend only on u, v, and s, but not on the path p; therefore the same paths will be of minimum w<sub>i</sub> weight and of minimum ŵ<sub>i</sub> weight between u and v. Letting u = s, we get

<a id="b21"></a>

$$
\begin{aligned}\hat{\delta}_{i}(s,v)&=\delta_{i}(s,v)+2\delta_{i-1}(s,s)-2\delta_{i-1}(s,v)\\&=\delta_{i}(s,v)-2\delta_{i-1}(s,v).\end{aligned}
$$

<a id="b22"></a>

Rewriting this result as δ<sub>i</sub>(s, v) =δ̂<sub>i</sub>(s, v) + 2δ<sub>i −1</sub>(s, v) and combining it with δ<sub>i</sub>(s, v) ≤ 2δ<sub>i −1</sub>(s, v) + |V | − 1 (from part (c)) gives us δ̂<sub>i</sub>(s, v) ≤ |V | − 1 ≤ |E|.

<a id="b23"></a>

<strong><em>f.</em></strong> To compute δ<sub>i</sub>(s, v) from δ<sub>i −1</sub>(s, v) for all v ∈ V in O(E) time:

<a id="b24"></a>

1\. Compute the weights ŵ<sub>i</sub>(u, v) in O(E) time, as shown in part (d).

<a id="b25"></a>

2\. By part (e), δ̂<sub>i</sub>(s, v) ≤ |E|, so use part (a) to compute all δ̂<sub>i</sub>(s, v) in O(E) time.

<a id="b26"></a>

3\. Compute all δ<sub>i</sub>(s, v) from δ̂<sub>i</sub>(s, v) and δ<sub>i −1</sub>(s, v) as shown in part (e), in O(V) time.

<a id="b27"></a>

To compute all δ(s, v) in O(E lg W) time:

<a id="b28"></a>

1\. Compute δ<sub>1</sub>(s, v) for all v ∈ V. As shown in part (b), this takes O(E) time.

<a id="b29"></a>

2\. For each i = 2, 3, …, k, compute all δ<sub>i</sub>(s, v) from δ<sub>i −1</sub>(s, v) in O(E) time as shown above. This procedure computes δ(s, v) = δ<sub>k</sub>(s, v) in time

<a id="b30"></a>

O(Ek) = O(E lg W).
