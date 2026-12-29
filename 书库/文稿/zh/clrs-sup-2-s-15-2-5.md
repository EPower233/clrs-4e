# 练习 15.2-5 解答

原版第 404–405 页 · [English](../en/clrs-sup-2-s-15-2-5.md) · [目录](../目录.md)

[原题](clrs-15-2.md#b38)

<a id="b0"></a>

一个简单的贪心算法即可解决这个问题。下面的过程以实数轴上的点集 P = {x<sub>1</sub>, x<sub>2</sub>, …, x<sub>n</sub>} 为输入，返回集合 S，它是能覆盖 P 中所有点且区间数最少的单位长度闭区间集合。由于 P 是集合，假设各 x<sub>i</sub> 值互不相同。

<a id="b1"></a>

```
FIND-UNIT-INTERVALS(P)
  sort the set P so that x₁ < x₂ < ⋯ < x_{n}
  S = ∅
  i = 1
  while i ≤ n // 按顺序考察各点
    create a unit interval z = [z′, z′′], where z′ = x_{i} and z′′ = x_{i} + 1
    S = S ∪ {z}
    i = i + 1
    while i ≤ n and x_{i} ≤ z′′ // 查看 z 还包含哪些点
      i = i + 1
  return S
```

<a id="b2"></a>

为证明该算法返回最优的单位区间集合，需要证明最优子结构和贪心选择性质。

<a id="b3"></a>

用通常的剪切粘贴论证法可以证明最优子结构。把子问题定义为覆盖点 x<sub>i</sub>, x<sub>i +1</sub>, …, x<sub>j</sub>，这些点在排序后是连续的，于是原问题就是覆盖 x<sub>1</sub>, …, x<sub>n</sub>。假设某个最优选择是一个覆盖 k 个点 x<sub>r</sub>, x<sub>r +1</sub>, …, x<sub>r +k</sub> 的区间。这样就剩下两个子问题 x<sub>i</sub>, …, x<sub>r −1</sub> 和 x<sub>r +k +1</sub>, …, x<sub>j</sub>。最优子结构意味着，问题 x<sub>i</sub>, …, x<sub>j</sub> 的最优解包含这两个子问题的最优解。若子问题 x<sub>i</sub>, …, x<sub>j</sub> 的最优解包含子问题 x<sub>i</sub>, …, x<sub>r −1</sub> 的一个使用 m 个单位长度区间的解，而子问题 x<sub>i</sub>, …, x<sub>r −1</sub> 有一个使用 m′ &lt; m 个区间的最优解，那么在子问题 x<sub>i</sub>, …, x<sub>j</sub> 的最优解中换用含 m′ 个区间的解，就能得到一个使用更少区间的解。对子问题 x<sub>r +k +1</sub>, …, x<sub>j</sub> 可以做类似的论证。

<a id="b4"></a>

为证明贪心选择性质，只考虑点 x<sub>i</sub>, …, x<sub>n</sub> 对应的子问题。要证明区间 z = \[x<sub>i</sub>, x<sub>i</sub> + 1\] 包含在某个最优解中。最优区间集合 S′ 必须覆盖 x<sub>i</sub>，因此 S′ 中必有一个区间 y = \[y′, y′′\] 使得 y′ ≤ x<sub>i</sub> ≤ y′′。若 y′ = x<sub>i</sub>，则 y = z，证明完毕。否则，令 S = S′ − {y} ∪ {z}。集合 S 中的区间数与 S′ 中的相同，而且 x<sub>i</sub>, …, x<sub>n</sub> 中落在 y 内的任何点也都落在 z 内，所以 S 覆盖 x<sub>i</sub>, …, x<sub>n</sub> 中的所有点。因此，S 是最优的。

<a id="b5"></a>

运行时间为 O(n lg n)，主要取决于对这些点排序所需的时间。两层嵌套的 <strong>while</strong> 循环对每个点只考察一次。
