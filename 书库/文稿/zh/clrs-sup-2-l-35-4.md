# 集合覆盖问题

原版第 724–726 页 · [English](../en/clrs-sup-2-l-35-4.md) · [目录](../目录.md)

[教材](clrs-35-3.md#b0)

<a id="b0"></a>

<strong>输入：</strong> 有限集合 X 和 X 的一个子集族 𝓕，使得 X 中的每个元素都至少属于 𝓕 中的一个子集：$X=\bigcup_{S\in\mathcal{F}}S$。

<a id="b1"></a>

<strong>输出：</strong> 𝓒 ⊆ 𝓕，其中 𝓒 覆盖 X。

<a id="b2"></a>

（若 $U\subseteq\bigcup_{S\in\mathcal{C}}S$，则称子族 𝓒 ⊆ 𝓕 覆盖集合 U。）

<a id="b3"></a>

要使 |𝓒|，即 𝓒 中的集合个数，尽可能小。

<a id="b4"></a>

思路：

<a id="b5"></a>

- 对应的判定问题是 NP 完全的顶点覆盖问题的推广，因而是 NP 难的。

<a id="b6"></a>

- 顶点覆盖问题的近似算法在这里不适用，需要另一种方法。

<a id="b7"></a>

- 我们的方法具有对数级的近似比：随着问题实例规模增大，近似解的规模相对于最优解的规模也会增大。这种方法仍然很有用。

<a id="b8"></a>

### 贪心近似算法

<a id="b9"></a>

算法描述：

<a id="b10"></a>

- 第 i 次迭代后，集合 U<sub>i</sub> 包含剩余的未覆盖元素。初始时，U<sub>0</sub> = X，即包含所有元素。集合 𝓒 存放正在构造的覆盖。

<a id="b11"></a>

- 每次选取一个能覆盖最多未覆盖元素的子集 S。若有多个这样的子集，任选其一。重复这一过程，直到所有元素都被覆盖。

<a id="b12"></a>

- 选定 S 后，从 U<sub>i</sub> 中去掉 S 的元素，得到 U<sub>i +1</sub>。将 S 加入 𝓒。

<a id="b13"></a>

- 当算法返回 𝓒 时，集合 𝓒 中存放的是 𝓕 的一个覆盖 X 的子族。

<a id="b14"></a>

```
GREEDY-SET-COVER(X, 𝓕)
  U₀ = X
  𝓒 = ∅
  i = 0
  while U_{i} ≠ ∅
    select S ∈ 𝓕 that maximizes |S ∩ U_{i}|
    U_{i +1} = U_{i} − S
    𝓒 = 𝓒 ∪ {S}
    i = i + 1
  return 𝓒
```

<a id="b15"></a>

<strong>while</strong> 循环的迭代次数上界为 min {|X|, |𝓕 |} = O(|X| + |F |)，而且很容易使循环体在 O(|X| ⋅ |𝓕 |) 时间内运行完毕，因此一个简单实现的运行时间为 O(|X| ⋅ |𝓕 | ⋅ (|X| + |𝓕 |))。

<a id="b16"></a>

例：下图展示了集合覆盖问题的一个实例 (X, 𝓕)。X 是由 12 个黑点组成的集合，𝓕 = {S<sub>1</sub>, S<sub>2</sub>, S<sub>3</sub>, S<sub>4</sub>, S<sub>5</sub>, S<sub>6</sub>}。

<a id="b17"></a>

![Diagram from Set-covering problem](../../assets/supfig/c137.svg)

<a id="b18"></a>

`GREEDY-SET-COVER` 先选 S<sub>1</sub>，再选 S<sub>4</sub>，接着选 S<sub>5</sub>，最后选 S<sub>3</sub> 或 S<sub>6</sub>。

<a id="b19"></a>

一个规模最小的集合覆盖为 𝓒 = {S<sub>3</sub>, S<sub>4</sub>, S<sub>5</sub>}。

<a id="b20"></a>

> ［下列定理及其证明是第 4 版新增的。］

<a id="b21"></a>

#### 定理

<a id="b22"></a>

`GREEDY-SET-COVER` 是一个多项式时间 O(lg X) 近似算法。

<a id="b23"></a>

证明　已经说明该算法的运行时间为 O(|X| ⋅ |𝓕 | ⋅ (|X| + |𝓕 |))，这是输入规模的多项式。

<a id="b24"></a>

还需证明近似比的界。

<a id="b25"></a>

- 设 𝓒<sup>∗</sup> 为实例 (X, 𝓕) 的一个最优集合覆盖，令 k = |𝓒<sup>∗</sup>|。

<a id="b26"></a>

- 𝓒<sup>∗</sup> 也是算法执行过程中产生的每个子集 U<sub>i</sub> 的集合覆盖。⇒ 任意 U<sub>i</sub> 都可以用 k 个集合覆盖。⇒ 实例 (U<sub>i</sub>, 𝓕) 的最优集合覆盖的规模 ≤ k。

<a id="b27"></a>

- 若实例 (U<sub>i</sub>, 𝓕) 的最优集合覆盖的规模 ≤ k，则 𝓒 中至少有一个集合能新覆盖至少 |U<sub>i</sub>| /k 个元素。⇒ 每次迭代中选取的集合 S 所新覆盖的元素个数必定 ≥ |U<sub>i</sub>| /k。

<a id="b28"></a>

- 构造 U<sub>i +1</sub> 时会将这些元素移除，因此

<a id="b29"></a>

$$
\begin{aligned}|U_{i+1}|&\le |U_{i}|-\frac{|U_{i}|}{k}\\&=U_{i}\left(1-\frac{1}{k}\right).\end{aligned}
$$

<a id="b30"></a>

- 反复使用这个不等式可得

<a id="b31"></a>

$$
\begin{aligned}&|U_{0}|=X,\\&|U_{1}|\le |U_{0}|\left(1-\frac{1}{k}\right),\\&|U_{2}|\le |U_{1}|\left(1-\frac{1}{k}\right)\le |U_{0}|\left(1-\frac{1}{k}\right)^{2}.\end{aligned}
$$

<a id="b32"></a>

一般地：

<a id="b33"></a>

$$
|U_{i}| \le |U_{0}|\left(1 - \frac{1}{k}\right)^{i} = |X|\left(1 - \frac{1}{k}\right)^{i}.
$$

<a id="b34"></a>

- 当 |U<sub>i</sub>| = 0 时，算法停止。

<a id="b35"></a>

$$
⇒ |U_{i}| < 1
$$

<a id="b36"></a>

⇒ 迭代次数的一个上界是满足 |U<sub>i</sub>| &lt; 1 的最小 i。

<a id="b37"></a>

- 由不等式 (3.14)，对于任意实数 x，都有 1 + x ≤ e<sup>x</sup>。令 x = −1/k ⇒ 1 − 1/k ≤ e <sup>−1/k</sup> ⇒ (1 − 1/k)<sup>k</sup> ≤ (e <sup>−1/k</sup>)<sup>k</sup> = e <sup>−1</sup>。

<a id="b38"></a>

- 将迭代次数 i 写成 ck 的形式，其中 c ≥ 0。希望找到 c，使得 |X|(1 − 1/k)<sup>ck</sup> ≤ |X| e <sup>−c</sup> &lt; 1。

<a id="b39"></a>

- 两边都乘以 e<sup>c</sup>，再对两边取自然对数，得 c &gt; ln |X|。⇒ c 可以取任意满足 &gt; ln |X| 的整数。

<a id="b40"></a>

- 取 c = ⌈ln |X|⌉ + 1。

<a id="b41"></a>

- i = ck 是迭代次数的上界，而迭代次数等于 |𝓒|。又有 k = |𝓒<sup>∗</sup>|。因此，|𝓒| ≤ i = ck = c |𝓒<sup>∗</sup>| = |𝓒<sup>∗</sup>|(⌈ln |X|⌉ + 1)。

<a id="b42"></a>

$$
⇒ |𝓒| = |𝓒^{∗}| O(\lg  X) .  \blacksquare
$$
