# Solution to Exercise 23.2-4

Source page 344 · [中文](../zh/clrs-sup-3-s-23-2-4.md) · [目录](../目录.md)

[Question](clrs-23-2.md#b43)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

With the superscripts, the computation is

$$
\begin{aligned}d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}\,.\end{aligned}
$$

If, having dropped the superscripts, the procedure were to compute and store d<sub>ik</sub> or d<sub>kj</sub> before using these values to compute d<sub>ij</sub>, it might be computing one of the following:

<a id="b2"></a>

$$
\begin{aligned}d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k)}+d_{kj}^{(k-1)}\right\},\\ d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k)}\right\},\\ d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k)}+d_{kj}^{(k)}\right\}.\end{aligned}
$$

<a id="b3"></a><a id="b4"></a><a id="b5"></a><a id="b6"></a>

In any of these scenarios, the code computes the weight of a shortest path from i to j with all intermediate vertices in {1, 2, …, k}. If we use d<sup>(k)</sup><sub>ik</sub>, rather than d<sup>(k −1)</sup><sub>ik</sub>, in the computation, then we’re using a subpath from i to k with all intermediate vertices in {1, 2, …, k}. But k cannot be an <em>intermediate</em> vertex on a shortest path from i to k, since otherwise there would be a cycle on this shortest path. Thus, d<sup>(k)</sup><sub>ik</sub> = d<sup>(k −1)</sup><sub>ik</sub>. A similar argument applies to show that d<sup>(k)</sup><sub>kj</sub> = d<sup>(k −1)</sup><sub>kj</sub>. Hence, we can drop the superscripts in the computation.
