# 思考题

原版第 413–416 页 · [English](../en/clrs-11-problems.md) · [目录](../目录.md)

<a id="b0"></a>

11-1 散列中最长探查序列的长度界

[答案](clrs-sup-3-s-11-1.md#b0) · [手册](clrs-sup-2-s-11-1.md#b0)

<a id="b1"></a>

假设用一个大小为 <em>m</em> 的开放寻址散列表存储 <em>n</em> ≤ <em>m</em>/2 个元素。

<a id="b2"></a>

a. 假设采用独立均匀置换散列，证明对于 <em>i</em> = 1, 2，…，<em>n</em>，第 <em>i</em> 次插入所需的探查次数严格大于 <em>p</em> 的概率至多为 2<sup>−<em>p</em></sup>。

<a id="b3"></a>

b. 证明对于 <em>i</em> = 1, 2，…，<em>n</em>，第 <em>i</em> 次插入所需的探查次数超过 2 lg <em>n</em> 的概率为 <em>O</em>(1/<em>n</em><sup>2</sup>)。

<a id="b4"></a>

令随机变量 <em>X</em><sub><em>i</em></sub> 表示第 <em>i</em> 次插入所需的探查次数。在 (b) 中，你已经证明了 Pr{<em>X</em><sub><em>i</em></sub> &gt; 2 lg <em>n</em>} = <em>O</em>(1/<em>n</em><sup>2</sup>)。令随机变量 <em>X</em> = max {<em>X</em><sub><em>i</em></sub> : 1 ≤ <em>i</em> ≤ <em>n</em>} 表示这 <em>n</em> 次插入中单次插入所需的最大探查次数。

<a id="b5"></a>

c. 证明 Pr{<em>X</em> &gt; 2 lg <em>n</em>} = <em>O</em>(1/<em>n</em>)。

<a id="b6"></a>

d. 证明最长探查序列的期望长度 E\[<em>X</em>\] 为 <em>O</em>(lg <em>n</em>)。

<a id="b7"></a>

11-2 在静态集合中查找

[答案](clrs-sup-3-s-11-2.md#b0) · [手册](clrs-sup-2-s-11-2.md#b0)

<a id="b8"></a>

现要求你实现一个可查找的集合，集合中有 <em>n</em> 个元素，键均为数值。这个集合是静态的（没有 INSERT 或 DELETE 操作），唯一需要支持的操作是 SEARCH。你可以花任意长的时间预处理这 <em>n</em> 个元素，以便快速执行 SEARCH 操作。

<a id="b9"></a>

a. 说明如何在最坏情况下用 <em>O</em>(lg <em>n</em>) 时间实现 SEARCH，且除了存储集合元素本身所需的空间外，不使用任何额外的存储空间。

<a id="b10"></a>

b. 考虑用含有 <em>m</em> 个槽的开放寻址散列表来实现这个集合，并假设采用独立均匀置换散列。要使一次不成功的 SEARCH 操作的平均性能至少达到 (a) 中给出的界，所需的额外存储空间 <em>m</em> − <em>n</em> 最少是多少？答案应是用 <em>n</em> 表示的 <em>m</em> − <em>n</em> 的渐近界。

<a id="b11"></a>

11-3 链接法中每个槽所含键数的界

[答案](clrs-sup-3-s-11-3.md#b0) · [手册](clrs-sup-2-s-11-3.md#b0)

<a id="b12"></a>

给定一个有 <em>n</em> 个槽的散列表，用链接法解决冲突。假设向表中插入 <em>n</em> 个键，每个键散列到各个槽的可能性相同。令 <em>M</em> 表示所有键都插入后各槽所含键数的最大值。你的任务是证明 <em>M</em> 的期望值 E\[<em>M</em>\] 有一个 <em>O</em>(lg <em>n</em> / lg lg <em>n</em>) 的上界。

<a id="b13"></a>

a. 论证恰有 <em>k</em> 个键散列到某个指定槽的概率 <em>Q</em><sub><em>k</em></sub> 为

<a id="b14"></a>

$$
Q_k=\left(\frac1n\right)^k\left(1-\frac1n\right)^{n-k}\binom nk\,,
$$

<a id="b15"></a>

b. 令 <em>P</em><sub><em>k</em></sub> 表示 <em>M</em> = <em>k</em> 的概率，即所含键数最多的槽含有 <em>k</em> 个键的概率。证明 <em>P</em><sub><em>k</em></sub> ≤ <em>nQ</em><sub><em>k</em></sub>。

<a id="b16"></a>

c. 证明 <em>Q</em><sub><em>k</em></sub> &lt; <em>e</em><sup><em>k</em></sup>/<em>k</em><sup><em>k</em></sup>。提示　使用斯特林近似公式，即第 67 页的式 (3.25)。

<a id="b17"></a>

d. 证明存在常数 <em>c</em> &gt; 1，使得当 <em>k</em><sub>0</sub> = <em>c</em> lg <em>n</em> / lg lg <em>n</em> 时有 Q<sub>k<sub>0</sub></sub> &lt; 1/n<sup>3</sup>。由此得出，当 <em>k</em> ≥ <em>k</em><sub>0</sub> = <em>c</em> lg <em>n</em> / lg lg <em>n</em> 时有 <em>P</em><sub><em>k</em></sub> &lt; 1/<em>n</em><sup>2</sup>。

<a id="b18"></a>

e. 论证

<a id="b19"></a>

$$
\mathrm E[M]\le\Pr\left\{M>\frac{c\lg n}{\lg\lg n}\right\}\cdot n+\Pr\left\{M\le\frac{c\lg n}{\lg\lg n}\right\}\cdot\frac{c\lg n}{\lg\lg n}\,.
$$

<a id="b20"></a>

由此得出 E\[<em>M</em>\] = <em>O</em>(lg <em>n</em> / lg lg <em>n</em>)。

<a id="b21"></a>

11-4 散列与认证

<a id="b22"></a>

设 ℋ 是一个散列函数族，其中每个散列函数 <em>h</em> ∈ ℋ 都将键全域 <em>U</em> 映射到 {0, 1, …, <em>m</em> − 1}。

<a id="b23"></a>

a. 证明如果散列函数族 ℋ 是 2 重独立的，则它是全域的。

<a id="b24"></a>

b. 假设全域 <em>U</em> 是由取值来自 ℤ<sub><em>p</em></sub> = {0, 1, …, <em>p</em> − 1} 的所有 <em>n</em> 元组构成的集合，其中 <em>p</em> 为素数。考虑元素 <em>x</em> = 〈<em>x</em><sub>0</sub>, <em>x</em><sub>1</sub>, …, <em>x</em><sub><em>n</em>−1</sub>〉 ∈ <em>U</em>。对于任意 <em>n</em> 元组 <em>a</em> = 〈<em>a</em><sub>0</sub>, <em>a</em><sub>1</sub>, …, <em>a</em><sub><em>n</em>−1</sub>〉 ∈ <em>U</em>，定义散列函数 <em>h</em><sub><em>a</em></sub> 如下

<a id="b25"></a>

$$
h_a(x)=\left(\sum_{j=0}^{n-1}a_j x_j\right)\bmod p\,.
$$

<a id="b26"></a>

令 ℋ = {<em>h</em><sub><em>a</em></sub> : <em>a</em> ∈ <em>U</em>}。证明 ℋ 是全域的，但不是 2 重独立的。（提示　找到一个键，使 ℋ 中所有散列函数对它都产生相同的值。）

<a id="b27"></a>

c. 假设对 (b) 中的 ℋ 稍作修改。对于任意 <em>a</em> ∈ <em>U</em> 和任意 <em>b</em> ∈ ℤ<sub><em>p</em></sub>，定义

<a id="b28"></a>

$$
h'_{ab}(x)=\left(\sum_{j=0}^{n-1}a_j x_j+b\right)\bmod p
$$

<a id="b29"></a>

并令 ℋ′ = {h′<sub>ab</sub> : a ∈ U and b ∈ ℤ<sub>p</sub>}。论证 ℋ′ 是 2 重独立的。（提示　考虑两个固定的 <em>n</em> 元组 <em>x</em> ∈ <em>U</em> 和 <em>y</em> ∈ <em>U</em>，其中对某个 <em>i</em> 有 <em>x</em><sub><em>i</em></sub> ≠ <em>y</em><sub><em>i</em></sub>。当 <em>a</em><sub><em>i</em></sub> 和 <em>b</em> 遍历 ℤ<sub><em>p</em></sub> 时，h′<sub>ab</sub>(x) 和 h′<sub>ab</sub>(y) 将如何变化？）

<a id="b30"></a>

d. Alice 和 Bob 秘密约定使用一个来自 2 重独立散列函数族 ℋ 的散列函数 <em>h</em>。每个 <em>h</em> ∈ ℋ 都将键全域 <em>U</em> 映射到 ℤ<sub><em>p</em></sub>，其中 <em>p</em> 为素数。随后，Alice 通过互联网向 Bob 发送一条消息 <em>m</em>，其中 <em>m</em> ∈ <em>U</em>。为使 Bob 能验证这条消息的真实性，她还发送一个认证标签 <em>t</em> = <em>h</em>(<em>m</em>)，Bob 则检查收到的数对 (<em>m</em>, <em>t</em>) 是否确实满足 <em>t</em> = <em>h</em>(<em>m</em>)。假设对手在传输途中截获了 (<em>m</em>, <em>t</em>)，试图用另一个数对 (<em>m</em>′, <em>t</em>′) 替换数对 (<em>m</em>, <em>t</em>) 来欺骗 Bob。论证无论对手的计算能力有多强，即使知道所用的散列函数族 ℋ，对手成功骗取 Bob 接受 (<em>m</em>′, <em>t</em>′) 的概率也至多为 1/<em>p</em>。
