# 思考题 22-4 解答

原版第 575–576 页 · [English](../en/clrs-sup-2-s-22-4.md) · [目录](../目录.md)

<a id="b0"></a>

a. 由于所有权重均非负，可以使用 Dijkstra 算法。用数组 Q\[0: |E| + 1\] 实现优先队列，其中 Q\[i\] 是由满足 v.d = i 的顶点 v 组成的链表。对于 v ≠ s，将 v.d 的初值从 ∞ 改为 |E| + 1，使所有顶点在 Q 中都有存放的位置。（任何满足 v.d &gt; δ(s, v) 的初值都可以，因为 v.d 会不断减小，直至达到 δ(s, v)。）

<a id="b1"></a>

|V | 次 `EXTRACT-MINs` 总共可在 O(E) 时间内完成，在松弛过程中减小一个 d 值只需 O(1) 时间，因此总运行时间

<a id="b2"></a>

为 O(E)。

<a id="b3"></a>

- 当 v.d 减小时，只需将 v 插入 Q\[v.d\] 中的链表的表头。

<a id="b4"></a>

- `EXTRACT-MIN` 移除 Q 中第一个非空槽内的链表的表头。为避免每次执行 `EXTRACT-MIN` 时扫描整个 Q，记录使 Q\[j\] 非空的最小下标 j。关键在于，当松弛边 (u, v) 使 v.d 减小时，v.d 仍至少为 u.d，因此它在 Q 中绝不会移到原先最小元素 u 所在的槽之前。这样，`EXTRACT-MIN` 就可以始终按下标递增的顺序扫描数组，所有 `EXTRACT-MIN` 操作总共只需 O(E) 时间。

<a id="b5"></a>

b. 对所有 (u, v) ∈ E，都有 w<sub>1</sub>(u, v) ∈ {0, 1}，因此 δ<sub>1</sub>(s, v) ≤ |V | − 1 ≤ |E|。利用 (a) 问即可得到 O(E) 的时间界。

<a id="b6"></a>

c. 要证明 w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) 或 w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) + 1，注意 w<sub>i</sub>(u, v) 的 i 个二进制位是由 w<sub>i −1</sub>(u, v) 的 i − 1 个二进制位后面再接一位组成的。若该最低位为 0，则 w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v)；若为 1，则

<a id="b7"></a>

w<sub>i</sub>(u, v) = 2w<sub>i −1</sub>(u, v) + 1.

<a id="b8"></a>

注意最短路径的以下两个性质：

<a id="b9"></a>

1\. 若将所有边的权重都乘以因子 c，则所有最短路径的权重也都乘以 c。

<a id="b10"></a>

2\. 若每条边的权重至多增加 c，则每条最短路径的权重至多增加 c(|V | − 1)，因为每条最短路径都至多有 |V | − 1 条边。

<a id="b11"></a>

w<sub>i</sub>(u, v) 的最小可能值为 2w<sub>i −1</sub>(u, v)，因此由第一条性质，δ<sub>i</sub>(s, v) 的最小可能值为 2δ<sub>i −1</sub>(s, v)。

<a id="b12"></a>

w<sub>i</sub>(u, v) 的最大可能值为 2w<sub>i −1</sub>(u, v) + 1。因此，结合上述两条性质可得，δ<sub>i</sub>(s, v) 的最大可能值为

<a id="b13"></a>

2δ<sub>i −1</sub>(s, v) + |V | − 1.

<a id="b14"></a>

d. 我们有

<a id="b15"></a>

$$
\begin{aligned}\widehat w_i(u,v)&=w_i(u,v)+2\delta_{i-1}(s,u)-2\delta_{i-1}(s,v)\\ &\ge2w_{i-1}(u,v)+2\delta_{i-1}(s,u)-2\delta_{i-1}(s,v)\end{aligned}
$$

<a id="b16"></a>

≥ 0.

<a id="b17"></a>

第二行由 (c) 问得到，第三行由[引理 22.10](clrs-22-5.md#b3) 得到，即 δ<sub>i −1</sub>(s, v) ≤ δ<sub>i −1</sub>(s, u) + w<sub>i −1</sub>(u, v)。

<a id="b18"></a>

e. 注意，对于任意路径 p: u ⇝ v，计算 ŵ<sub>i</sub>(p) 时，路径上每个中间顶点 t 对应的各项 δ<sub>i −1</sub>(s, t) 都会相互抵消。因此，

<a id="b19"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><msub><mover accent="true"><mi>w</mi><mo>^</mo></mover><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>p</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>=</mo><msub><mi>w</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>p</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">+</mo><mn>2</mn><msub><mi>δ</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">−</mo><mn>2</mn><msub><mi>δ</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow></msub><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math>

<a id="b20"></a>

（这一关系将在[引理 23.1](clrs-23-3.md#b7) 证明中的式（23.11）里详细推导。）各 δ<sub>i −1</sub> 项只取决于 u、v 和 s，与路径 p 无关。因此，在 u 和 v 之间，按 w<sub>i</sub> 计算权重最小的路径与按 ŵ<sub>i</sub> 计算权重最小的路径完全相同。令 u = s，得到

<a id="b21"></a>

$$
\begin{aligned}\hat{\delta}_{i}(s,v)&=\delta_{i}(s,v)+2\delta_{i-1}(s,s)-2\delta_{i-1}(s,v)\\&=\delta_{i}(s,v)-2\delta_{i-1}(s,v).\end{aligned}
$$

<a id="b22"></a>

将这一结果改写为 δ<sub>i</sub>(s, v) =δ̂<sub>i</sub>(s, v) + 2δ<sub>i −1</sub>(s, v)，并与 (c) 问得到的 δ<sub>i</sub>(s, v) ≤ 2δ<sub>i −1</sub>(s, v) + |V | − 1 相结合，即得 δ̂<sub>i</sub>(s, v) ≤ |V | − 1 ≤ |E|。

<a id="b23"></a>

f. 要在 O(E) 时间内对所有 v ∈ V 由 δ<sub>i −1</sub>(s, v) 计算 δ<sub>i</sub>(s, v)，做法如下：

<a id="b24"></a>

1\. 按 (d) 问的方法，在 O(E) 时间内计算权重 ŵ<sub>i</sub>(u, v)。

<a id="b25"></a>

2\. 由 (e) 问，δ̂<sub>i</sub>(s, v) ≤ |E|，因此可用 (a) 问的方法在 O(E) 时间内算出所有 δ̂<sub>i</sub>(s, v)。

<a id="b26"></a>

3\. 按 (e) 问的方法，在 O(V) 时间内由 δ̂<sub>i</sub>(s, v) 和 δ<sub>i −1</sub>(s, v) 算出所有 δ<sub>i</sub>(s, v)。

<a id="b27"></a>

要在 O(E lg W) 时间内算出所有 δ(s, v)，做法如下：

<a id="b28"></a>

1\. 对所有 v ∈ V 计算 δ<sub>1</sub>(s, v)。如 (b) 问所示，这需要 O(E) 时间。

<a id="b29"></a>

2\. 对每个 i = 2, 3, …, k，按上述方法在 O(E) 时间内由 δ<sub>i −1</sub>(s, v) 算出所有 δ<sub>i</sub>(s, v)。该过程算出 δ(s, v) = δ<sub>k</sub>(s, v) 所需的时间为

<a id="b30"></a>

O(Ek) = O(E lg W).
