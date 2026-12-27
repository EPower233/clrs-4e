# 16.3 势能法

原版第 603–608 页 · [English](../en/clrs-16-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 17.3 势能法](../../references/clrs.pdf#page=276)

<a id="b0"></a>

在摊还分析中，记账法将预付的工作量表示为存放在数据结构中特定对象上的预存款。势能法则将其表示为“势能”，简称“势”，可以释放出来支付未来操作的代价。势能属于整个数据结构，并不专属于数据结构中的某个对象。

<a id="b1"></a>

势能法的工作原理如下。从初始数据结构 <em>D</em><sub>0</sub> 出发，执行一个由 <em>n</em> 次操作组成的序列。对于每个 <em>i</em> = 1, 2，…，<em>n</em>，设 <em>c</em><sub><em>i</em></sub> 为第 <em>i</em> 次操作的实际代价，<em>D</em><sub><em>i</em></sub> 为对数据结构 <em>D</em><sub><em>i</em>−1</sub> 执行第 <em>i</em> 次操作后得到的数据结构。势函数 Φ 将每个数据结构 <em>D</em><sub><em>i</em></sub> 映射到一个实数 Φ(<em>D</em><sub><em>i</em></sub>)，这个实数就是与 <em>D</em><sub><em>i</em></sub> 关联的势能。第 <em>i</em> 次操作相对于势函数 Φ 的摊还代价 <em>ĉ</em><sub><em>i</em></sub> 定义为

<a id="b2"></a>

ĉ<sub>i</sub> = c<sub>i</sub> + Φ(D<sub>i</sub>) − Φ(D<sub>i−1</sub>).  (16.2)

<a id="b3"></a>

因此，每次操作的摊还代价等于其实际代价加上该操作引起的势能变化量。由式 (16.2) 可知，<em>n</em> 次操作的总摊还代价为

<a id="b4"></a>

$$
\begin{aligned}\sum_{i=1}^n\widehat c_i&=\sum_{i=1}^n(c_i+\Phi(D_i)-\Phi(D_{i-1}))\\&=\sum_{i=1}^n c_i+\Phi(D_n)-\Phi(D_0)\,.\end{aligned}\tag{16.3}
$$

<a id="b5"></a>

由于各个 Φ(<em>D</em><sub><em>i</em></sub>) 项前后相消，第二个等式可由第 1143 页的式 (A.12) 得出。

<a id="b6"></a>

若能定义一个势函数 Φ 使 Φ(<em>D</em><sub><em>n</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>) 成立，那么总摊还代价 ∑<sub>i=1</sub><sup>n</sup> ĉ<sub>i</sub> 就给出了总实际代价 ∑<sub>i=1</sub><sup>n</sup> c<sub>i</sub> 的一个上界。在实践中，你未必知道可能会执行多少次操作。因此，若要求对所有 <em>i</em> 都有 Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>)，就能像记账法那样保证已经预付了费用。通常最简单的做法是直接把 Φ(<em>D</em><sub>0</sub>) 定为 0，再证明对所有 <em>i</em> 都有 Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0。（[练习 16.3-1](clrs-16-3.md#b36) 给出了处理 Φ(<em>D</em><sub>0</sub>) ≠ 0 情形的一种简便方法。）

<a id="b7"></a>

直观地说，如果第 <em>i</em> 次操作的势能差 Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) 为正，那么摊还代价 <em>ĉ</em><sub><em>i</em></sub> 意味着对第 <em>i</em> 次操作多收了费用，数据结构的势能随之增加。如果势能差为负，那么摊还代价意味着对第 <em>i</em> 次操作少收了费用，势能的减少量用于支付该操作的实际代价。

<a id="b8"></a>

式 (16.2) 和式 (16.3) 所定义的摊还代价取决于势函数 Φ 的选择。不同的势函数可能给出不同的摊还代价，但这些代价仍然可以是实际代价的上界。选择势函数时往往有多种取舍。哪种势函数最好，取决于你希望得到什么样的时间界。

<a id="b9"></a>

### 栈操作

<a id="b10"></a>

为了说明势能法，我们再次回到栈操作 PUSH、POP 和 MULTIPOP 的例子。把栈上的势函数 Φ 定义为栈中的对象数。初始空栈 <em>D</em><sub>0</sub> 的势能为 Φ(<em>D</em><sub>0</sub>) = 0。由于栈中对象数不可能为负，第 <em>i</em> 次操作后得到的栈 <em>D</em><sub><em>i</em></sub> 的势能非负，因而

<a id="b11"></a>

Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0<br>= Φ(<em>D</em><sub>0</sub>).

<a id="b12"></a>

因此，<em>n</em> 次操作相对于 Φ 的总摊还代价给出了实际代价的上界。

<a id="b13"></a>

现在来计算各种栈操作的摊还代价。如果第 <em>i</em> 次操作是对一个含 <em>s</em> 个对象的栈执行 PUSH 操作，那么势能差为

<a id="b14"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) = (<em>s</em> + 1) − <em>s</em><br>= 1.

<a id="b15"></a>

根据式 (16.2)，这次 PUSH 操作的摊还代价为

<a id="b16"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>= 1 + 1<br>= 2.

<a id="b17"></a>

假设第 <em>i</em> 次操作是对含 <em>s</em> 个对象的栈执行 MULTIPOP(<em>S</em>, <em>k</em>)，使 <em>k</em>′ = min {<em>s</em>, <em>k</em>} 个对象弹出栈。该操作的实际代价为 <em>k</em>′，势能差为

<a id="b18"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) = −<em>k</em>′.

<a id="b19"></a>

因此，MULTIPOP 操作的摊还代价为

<a id="b20"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>= <em>k</em>′ − <em>k</em>′<br>= 0.

<a id="b21"></a>

类似地，一次普通 POP 操作的摊还代价为 0。

<a id="b22"></a>

三种操作的摊还代价均为 <em>O</em>(1)，因此由 <em>n</em> 次操作组成的序列的总摊还代价为 <em>O</em>(<em>n</em>)。由于 Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>)，<em>n</em> 次操作的总摊还代价是总实际代价的上界。因此，<em>n</em> 次操作的最坏情况代价为 <em>O</em>(<em>n</em>)。

<a id="b23"></a>

### 二进制计数器递增

<a id="b24"></a>

再举一个应用势能法的例子。我们重新考察 <em>k</em> 位二进制计数器的加 1 操作。这一次，把第 <em>i</em> 次 INCREMENT 操作后计数器的势能定义为第 <em>i</em> 次操作后计数器中值为 1 的位数，记为 <em>b</em><sub><em>i</em></sub>。

<a id="b25"></a>

一次 INCREMENT 操作的摊还代价可按如下方式计算。假设第 <em>i</em> 次 INCREMENT 操作将 <em>t</em><sub><em>i</em></sub> 位重置为 0。该操作的实际代价 <em>c</em><sub><em>i</em></sub> 因而至多为 <em>t</em><sub><em>i</em></sub> + 1，因为除了重置 <em>t</em><sub><em>i</em></sub> 位之外，它至多将一位置为 1。如果 <em>b</em><sub><em>i</em></sub> = 0，那么第 <em>i</em> 次操作已将全部 <em>k</em> 位重置为 0，因而 <em>b</em><sub><em>i</em>−1</sub> = <em>t</em><sub><em>i</em></sub> = <em>k</em>。如果 <em>b</em><sub><em>i</em></sub> <em>&gt;</em> 0，那么 <em>b</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em>−1</sub> −<em>t</em><sub><em>i</em></sub> +1。无论哪种情况，都有 <em>b</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>i</em>−1</sub> − <em>t</em><sub><em>i</em></sub> + 1，势能差为

<a id="b26"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) ≤ (<em>b</em><sub><em>i</em>−1</sub> − <em>t</em><sub><em>i</em></sub> + 1) − <em>b</em><sub><em>i</em>−1</sub><br>= 1 − <em>t</em><sub><em>i</em></sub>.

<a id="b27"></a>

因此，摊还代价为

<a id="b28"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>≤ (<em>t</em><sub><em>i</em></sub> + 1) + (1 − <em>t</em><sub><em>i</em></sub>)<br>= 2.

<a id="b29"></a>

如果计数器的初值为 0，则 Φ(<em>D</em><sub>0</sub>) = 0。由于对所有 <em>i</em> 都有 Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0，连续 <em>n</em> 次 INCREMENT 操作的总摊还代价是总实际代价的上界，因此 <em>n</em> 次 INCREMENT 操作的最坏情况代价为 <em>O</em>(<em>n</em>)。

<a id="b30"></a>

即使计数器不是从 0 开始计数，势能法也能为分析计数器提供一种简单巧妙的方法。计数器起初有 <em>b</em><sub>0</sub> 个 1 位，经过 <em>n</em> 次 INCREMENT 操作后有 <em>b</em><sub><em>n</em></sub> 个 1 位，其中 0 ≤ <em>b</em><sub>0</sub>, <em>b</em><sub><em>n</em></sub> ≤ <em>k</em>。将式 (16.3) 改写为

<a id="b31"></a>

$$
\sum_{i=1}^n c_i=\sum_{i=1}^n\widehat c_i-\Phi(D_n)+\Phi(D_0)\,.
$$

<a id="b32"></a>

由于 Φ(<em>D</em><sub>0</sub>) = <em>b</em><sub>0</sub>, Φ(<em>D</em><sub><em>n</em></sub>) = <em>b</em><sub><em>n</em></sub>，且对所有 1 ≤ <em>i</em> ≤ <em>n</em> 都有 <em>ĉ</em><sub><em>i</em></sub> ≤ 2，<em>n</em> 次 INCREMENT 操作的总实际代价为

<a id="b33"></a>

$$
\begin{aligned}\sum_{i=1}^n c_i&\le\sum_{i=1}^n2-b_n+b_0\\&=2n-b_n+b_0\,.\end{aligned}
$$

<a id="b34"></a>

特别地，由 <em>b</em><sub>0</sub> ≤ <em>k</em> 可知，只要 <em>k</em> = <em>O</em>(<em>n</em>)，总实际代价就为 <em>O</em>(<em>n</em>)。换句话说，无论计数器的初值是多少，只要 INCREMENT 操作的执行次数满足 <em>n</em> = Ω(<em>k</em>)，总实际代价就是 <em>O</em>(<em>n</em>)。

<a id="b35"></a>

### 练习

<a id="b36"></a>

<strong>16.3-1</strong> 假设有一个势函数 Φ，对所有 <em>i</em> 都满足 Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>)，但 Φ(<em>D</em><sub>0</sub>) ≠ 0。证明存在一个势函数 Φ′，对所有 <em>i</em> ≥ 1 都满足 Φ′(<em>D</em><sub>0</sub>) = 0, Φ′(<em>D</em><sub><em>i</em></sub>) ≥ 0，且使用 Φ′ 得到的摊还代价与使用 Φ 得到的摊还代价相同。

[答案](clrs-sup-3-s-16-3-1.md#b0) · [手册](clrs-sup-2-s-16-3-1.md#b0)

<a id="b37"></a>

<strong>16.3-2</strong> 用势能法重新分析[练习 16.1-3](clrs-16-1.md#b27)。

[答案](clrs-sup-3-s-16-3-2.md#b0) · [手册](clrs-sup-2-s-16-3-2.md#b0)

<a id="b38"></a>

<strong>16.3-3</strong> 考虑一个支持 INSERT 和 EXTRACT-MIN 指令的普通二叉最小堆。当堆中有 <em>n</em> 项时，每个操作的最坏情况运行时间为 <em>O</em>(lg <em>n</em>)。给出一个势函数 Φ，使 INSERT 的摊还代价为 <em>O</em>(lg <em>n</em>)，EXTRACT-MIN 的摊还代价为 <em>O</em>(1)，并证明你的势函数确实能给出这些摊还时间界。注意，分析中的 <em>n</em> 是堆中当前的项数，而你并不知道堆中可能存储的最大项数的上界。

[答案](clrs-sup-3-s-16-3-3.md#b0) · [手册](clrs-sup-2-s-16-3-3.md#b0)

<a id="b39"></a>

<strong>16.3-4</strong> 假设栈中最初有 <em>s</em><sub>0</sub> 个对象，最后有 <em>s</em><sub><em>n</em></sub> 个对象，那么执行共 <em>n</em> 次 PUSH、POP 和 MULTIPOP 栈操作的总代价是多少？

[答案](clrs-sup-3-s-16-3-4.md#b0) · [手册](clrs-sup-2-s-16-3-4.md#b0)

<a id="b40"></a>

<strong>16.3-5</strong> 说明如何用两个普通栈实现一个队列（[练习 10.1-7](clrs-10-1.md#b43)），使每次 ENQUEUE 和每次 DEQUEUE 操作的摊还代价都为 <em>O</em>(1)。

[答案](clrs-sup-3-s-16-3-5.md#b0) · [手册](clrs-sup-2-s-16-3-5.md#b0)

<a id="b41"></a>

<strong>16.3-6</strong> 设计一个数据结构，为允许出现重复值的动态整数多重集 <em>S</em> 提供以下两种操作。

[答案](clrs-sup-3-s-16-3-6.md#b0) · [手册](clrs-sup-2-s-16-3-6.md#b0)

<a id="b42"></a>

INSERT(<em>S</em>, <em>x</em>) 将 <em>x</em> 插入 <em>S</em>。

<a id="b43"></a>

DELETE-LARGER-HALF(<em>S</em>) 从 <em>S</em> 中删除最大的 ⌈|<em>S</em>|/2⌉ 个元素。

<a id="b44"></a>

说明如何实现这一数据结构，使得由 <em>m</em> 次 INSERT 和 DELETE-LARGER-HALF 操作组成的任意序列都能在 <em>O</em>(<em>m</em>) 时间内执行完毕。你的实现还应包括一种在 <em>O</em>(|<em>S</em>|) 时间内输出 <em>S</em> 中所有元素的方法。
