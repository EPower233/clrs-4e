# Solution to Exercise 15.2-6

Source pages 225–226 · [中文](../zh/clrs-sup-3-s-15-2-6.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b39)

<a id="b0"></a>

Use a linear-time median algorithm to calculate the median m of the v<sub>i</sub>/w<sub>i</sub> ratios. Next, partition the items into three sets: G = {i: v<sub>i</sub>/w<sub>i</sub> &gt; m}, E = {i: v<sub>i</sub>/w<sub>i</sub> = m}, and L = {i: v<sub>i</sub>/w<sub>i</sub> &lt; m}; this step takes linear time. Compute $W_{G}=\sum_{i\in G}w_{i}$ and $W_{E}=\sum_{i\in E}w_{i}$, the total weight of the items in sets G and E, respectively.

<a id="b1"></a>

- If W<sub>G</sub> &gt; W, then do not yet take any items in set G, and instead recurse on the set of items G and knapsack capacity W.

<a id="b2"></a>

- Otherwise, if W<sub>G</sub> + W<sub>E</sub> ≥ W, then take all items in set G, and take as much of the items in set E as will fit in the remaining capacity W − W<sub>G</sub>.

<a id="b3"></a>

- Otherwise, W<sub>G</sub> + W<sub>E</sub> &lt; W. In this case, take all the items in sets G and E, and then recurse on the set of items L and knapsack capacity W − W<sub>G</sub> − W<sub>E</sub>.

<a id="b4"></a>

To analyze this algorithm, note that each recursive call takes linear time, exclusive of the time for a recursive call that it may make. When there is a recursive call, there is just one, and it’s for a problem of at most half the size. Thus, the running time is given by the recurrence T(n) ≤ T(n/2) + Θ(n), whose solution is T(n) = O(n).
