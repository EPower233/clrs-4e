# 练习 15.2-1 解答

原版第 222 页 · [English](../en/clrs-sup-3-s-15-2-1.md) · [目录](../目录.md)

[原题](clrs-15-2.md#b33)

<a id="b0"></a>

为证明分数背包问题具有贪心选择性质，假设某次选择没有采用贪心选择。设此时的贪心选择是每磅价值为 v<sub>m</sub>/w<sub>m</sub> 的物品 m，实际选取的却是 p 磅物品 q，其中 v<sub>q</sub>/w<sub>q</sub> &lt; v<sub>m</sub>/w<sub>m</sub>。设可以用来替换物品 q 的物品 m 的重量为 r = min {p, w<sub>m</sub>}。这样，所取物品的价值减少 rv<sub>q</sub>/w<sub>q</sub>，又增加 rv<sub>m</sub>/w<sub>m</sub>。由于 v<sub>q</sub>/w<sub>q</sub> &lt; v<sub>m</sub>/w<sub>m</sub>，有 rv<sub>q</sub>/w<sub>q</sub> &lt; rv<sub>m</sub>/w<sub>m</sub>，所以总价值增加。
