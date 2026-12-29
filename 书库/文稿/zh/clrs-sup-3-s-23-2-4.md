# 练习 23.2-4 解答

原版第 344 页 · [English](../en/clrs-sup-3-s-23-2-4.md) · [目录](../目录.md)

[原题](clrs-23-2.md#b43)

<a id="b0"></a>

> 本解答也已公开发布

<a id="b1"></a>

保留上标时，计算式为

$$
\begin{aligned}d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k-1)}\right\}\,.\end{aligned}
$$

去掉上标后，若过程在用 d<sub>ik</sub> 或 d<sub>kj</sub> 计算 d<sub>ij</sub> 之前就已经计算并存储了这些值，则它可能计算的是以下各式之一。

<a id="b2"></a>

$$
\begin{aligned}d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k)}+d_{kj}^{(k-1)}\right\},\\ d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k-1)}+d_{kj}^{(k)}\right\},\\ d_{ij}^{(k)}&=\min\left\{d_{ij}^{(k-1)},d_{ik}^{(k)}+d_{kj}^{(k)}\right\}.\end{aligned}
$$

<a id="b3"></a><a id="b4"></a><a id="b5"></a><a id="b6"></a>

在上述任一种情况下，代码算出的都是从 i 到 j、且所有中间顶点都在 {1, 2, …, k} 中的一条最短路径的权重。若计算时使用 d<sup>(k)</sup><sub>ik</sub> 来代替 d<sup>(k −1)</sup><sub>ik</sub>，那么用到的是一条从 i 到 k、所有中间顶点都在 {1, 2, …, k} 中的子路径。但是 k 不可能是从 i 到 k 的一条最短路径上的中间顶点，否则这条最短路径上就会出现环。因此，d<sup>(k)</sup><sub>ik</sub> = d<sup>(k −1)</sup><sub>ik</sub>。类似地，可以证明 d<sup>(k)</sup><sub>kj</sub> = d<sup>(k −1)</sup><sub>kj</sub>。所以，在计算中可以省去上标。
