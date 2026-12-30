# 练习 2.3-3 解答

原版第 14–15 页 · [English](../en/clrs-sup-3-s-2-3-3.md) · [目录](../目录.md)

[原题](clrs-2-3.md#b55)

<a id="b0"></a>

> <strong>循环不变式：</strong> 在第 12–18 行的 <strong>while</strong> 循环每次迭代开始时，子数组 A\[p: k − 1\] 按排好的顺序存放着 L\[0: n<sub>L</sub> − 1\] 和 R\[0: n<sub>R</sub> − 1\] 中最小的 i + j 个元素。此外，L\[i\] 和 R\[j\] 分别是各自数组中尚未复制回 A 的最小元素。

<a id="b1"></a>

必须证明，在第 12–18 行的 <strong>while</strong> 循环第一次迭代之前，循环不变式成立，每次迭代都保持这一不变式，循环会终止，并且在循环终止时，这一不变式为证明正确性提供了一条有用的性质。实际上，为了证明 `MERGE` 过程正确运行，我们还将考察第 20–23 行和第 24–27 行的两个 <strong>while</strong> 循环。

<a id="b2"></a>

<strong>初始化：</strong> 在第一次迭代之前，k = p，因而子数组 A\[p: k − 1\] 为空。由于 i = j = 0，这个空子数组包含了 L 和 R 中最小的 i + j = 0 个元素，且 L\[i\] 和 R\[j\] 分别是各自数组中尚未复制回 A 的最小元素。

<a id="b3"></a>

<strong>保持：</strong> 为了说明每次迭代都保持循环不变式，先假设 L\[i\] ≤ R\[j\]。此时 L\[i\] 是尚未复制回 A 的最小元素。由于 A\[p: k − 1\] 包含最小的 i + j 个元素，第 14 行将 L\[i\] 复制到 A\[k\] 之后，子数组 A\[p: k\] 就会包含最小的 i + j + 1 个元素。第 15 行把 i 加 1，第 18 行把 k 加 1，使循环不变式在下一次迭代开始时重新成立。若 L\[i\] &gt; R\[j\]，则第 16–18 行执行相应的操作来保持循环不变式。

<a id="b4"></a>

<strong>终止：</strong> 循环每迭代一次，都会将 i 或 j 加 1。最终，要么 i ≥ n<sub>L</sub>，即 L 中的所有元素都已复制回 A，要么 j ≥ n<sub>R</sub>，即 R 中的所有元素都已复制回 A。根据循环不变式，循环终止时，子数组 A\[p: k − 1\] 按排好的顺序存放着 L\[0: n<sub>L</sub> −1\] 和 R\[0: n<sub>R</sub> −1\] 中最小的 i + j 个元素。子数组 A\[p: r\] 共有 r − p + 1 个位置，其中最后 r − p + 1 −(i + j) 个位置尚未填入复制回来的元素。

<a id="b5"></a>

假设循环因 i ≥ n<sub>L</sub> 而终止。那么第 20–23 行的 <strong>while</strong> 循环迭代 0 次，第 24–27 行的 <strong>while</strong> 循环则将 R 中剩余的 n<sub>R</sub> − j 个元素复制到 A\[p: r\] 最右边的 n<sub>R</sub> − j 个位置。R 的这些元素必是 L 和 R 中最大的 n<sub>R</sub> − j 个值。因此只需证明从 R 复制回 A\[p: r\] 的元素个数正确，即 r − p + 1 −(i + j) = n<sub>R</sub> − j。为此，我们利用两个事实。首先，由于 A\[p: r\] 的位置总数等于数组 L 和 R 的大小之和，有 r − p + 1 = n<sub>L</sub> + n<sub>R</sub>，即 n<sub>L</sub> = r − p + 1 − n<sub>R</sub>。其次，由于 i ≥ n<sub>L</sub>，而第 12–18 行的 <strong>while</strong> 循环每次迭代至多将 i 增加 1，所以该循环终止时必有 i = n<sub>L</sub>。于是得到

<a id="b6"></a>

$$
\begin{aligned}r-p+1-(i+j)&=r-p+1-n_{L}-j\\&=r-p+1-(r-p+1-n_{R})-j\\&=n_{R}-j.\end{aligned}
$$

<a id="b7"></a>

若循环因 j ≥ n<sub>R</sub> 而终止，则可以证明，L 中剩余的 n<sub>L</sub> − i 个元素是 L 和 R 中最大的值，第 20–23 行的 <strong>while</strong> 循环把它们复制到 A\[p: r\] 的最后 r − p + 1 −(i + j) 个位置。无论哪种情况，我们都证明了 `MERGE` 过程能正确地合并两个已排序的子数组 A\[p: q\] 和 A\[q + 1: r\]。
