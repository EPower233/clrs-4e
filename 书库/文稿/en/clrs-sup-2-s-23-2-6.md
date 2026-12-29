# Solution to Exercise 23.2-6

Source page 594 · [中文](../zh/clrs-sup-2-s-23-2-6.md) · [目录](../目录.md)

[Question](clrs-23-2.md#b48)

<a id="b0"></a>

Here are two ways to detect negative-weight cycles:

<a id="b1"></a><a id="b2"></a>

1\. Check the main-diagonal entries of the result matrix for a negative value. There is a negative weight cycle if and only if d<sup>(n)</sup><sub>ii</sub> &lt; 0 for some vertex i:

<a id="b3"></a>

- d<sup>(n)</sup><sub>ii</sub> is a path weight from i to itself; so if it is negative, there is a path from i to itself (i.e., a cycle), with negative weight.

<a id="b4"></a>

- If there is a negative-weight cycle, consider the one with the fewest vertices.

<a id="b5"></a>

- If it has just one vertex, then some w<sub>ii</sub> &lt; 0, so that d<sub>ii</sub> starts out negative, and since d values are never increased, it is also negative when the algorithm terminates.

<a id="b6"></a><a id="b7"></a><a id="b8"></a>

- If it has at least two vertices, let k be the highest-numbered vertex in the cycle, and let i be some other vertex in the cycle. d<sup>(k −1)</sup><sub>ik</sub> and d<sup>(k −1)</sup><sub>ki</sub> have correct shortest-path weights, because they are not based on negative-weight cycles. (Neither d<sup>(k −1)</sup><sub>ik</sub> nor d<sup>(k −1)</sup><sub>ki</sub> can include k as an intermediate vertex, and i and k are on the negative-weight cycle with the fewest vertices.) Since i ⇝ k ⇝ i is a negative-weight cycle, the sum of those two weights is negative, so that d<sup>(k)</sup><sub>ii</sub> will be set to a negative value. Since d values are never increased, it is also negative when the algorithm terminates.

<a id="b9"></a><a id="b10"></a>

In fact, it suffices to check whether d<sup>(n−1)</sup><sub>ii</sub> &lt; 0 for some vertex i. Here’s why. A negative-weight cycle containing vertex i either contains vertex n or it does not. If it does not, then clearly d<sup>(n−1)</sup><sub>ii</sub> &lt; 0. If the negative-weight cycle contains vertex n, then consider d<sup>(n−1)</sup><sub>nn</sub>. This value must be negative, since the cycle, starting and ending at vertex n, does not include vertex n as an intermediate vertex.

<a id="b11"></a>

2\. Alternatively, you could just run the normal `FLOYD-WARSHALL` algorithm one extra iteration to see if any of the d values change. If there are negative cycles, then some shortest-path cost will be cheaper. If there are no such cycles, then no d values will change because the algorithm gives the correct shortest paths.
