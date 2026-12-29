# Solution to Exercise 23.1-5

Source pages 338–339 · [中文](../zh/clrs-sup-3-s-23-1-5.md) · [目录](../目录.md)

[Question](clrs-23-1.md#b53)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

The all-pairs shortest-paths algorithm in [Section 23.1](clrs-23-1.md) computes

<a id="b2"></a>

$$
L^{(n-1)} = W^{n-1} = L^{(0)} \cdot  W^{n-1},\allowbreak
$$

<a id="b3"></a>

where l<sup>(n−1)</sup><sub>ij</sub> = δ(i, j) and L<sup>(0)</sup> is the identity matrix. That is, the entry in the ith row and j th column of the matrix “product” is the shortest-path distance from vertex i to vertex j, and row i of the product is the solution to the single-source shortest-paths problem for vertex i.

<a id="b4"></a>

Notice that in a matrix “product” C = A ⋅ B, the ith row of C is the ith row of A “multiplied” by B. Since all we want is the ith row of C, we never need more than the ith row of A.

<a id="b5"></a>

Thus the solution to the single-source shortest-paths from vertex i is L<sup>(0)</sup><sub>i</sub> ⋅ W<sup>n−1</sup>,

<a id="b6"></a>

where L<sup>(0)</sup><sub>i</sub> is the ith row of L<sup>(0)</sup>—a vector whose ith entry is 0 and whose other entries are ∞.

<a id="b7"></a>

Doing the above “multiplications” starting from the left is essentially the same as the `BELLMAN-FORD` algorithm. The vector corresponds to the d values in `BELLMAN-FORD`—the shortest-path estimates from the source to each vertex.

<a id="b8"></a>

- The vector is initially 0 for the source and ∞ for all other vertices, the same as the values set up for d by `INITIALIZE-SINGLE-SOURCE`.

<a id="b9"></a>

- Each “multiplication” of the current vector by W relaxes all edges just as `BELLMAN-FORD` does. That is, a distance estimate in the row, say the distance to v, is updated to a smaller estimate, if any, formed by adding some w(u, v) to the current estimate of the distance to u.

<a id="b10"></a>

- The relaxation/multiplication is done n − 1 times.
