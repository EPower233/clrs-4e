# 30.3 快速傅里叶变换电路

原版第 1152–1157 页 · [English](../en/clrs-30-3.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-30-4.md#b0) · [手册](clrs-sup-2-l-30-4.md#b0)

参校 · 中文第 3 版 · 30.3 高效FFT实现 · 第 550 页

<a id="b0"></a>

FFT 在信号处理中的许多应用都要求极高的速度，因此常用硬件电路实现 FFT。FFT 的分治结构使电路能够采用并行结构，从而使电路的深度为 Θ(lg <em>n</em>)。这里，电路深度指任一输出与任何能到达该输出的输入之间的计算元件数的最大值。此外，FFT 电路的结构还有一些有趣的数学性质，这里不再深入讨论。

<a id="b1"></a>

### 蝶形运算

<a id="b2"></a>

注意，FFT 过程第 9～12 行的 <strong>for</strong> 循环每次迭代都要计算两次 ω<sub>n</sub><sup>k</sup> y<sub>k</sub><sup>odd</sup>，第 10 行和第 11 行各计算一次。好的优化编译器生成的代码只会对这个公共子表达式求值一次，并将结果存入一个临时变量。因此，第 10～11 行就相当于以下 3 行

<a id="b3"></a>

```
t = ω y_{k}^{odd}
y_{k} = y_{k}^{even} + t
y_{k+(n/2)} = y_{k}^{even} − t
```

<a id="b4"></a>

将旋转因子 ω = ω<sub>n</sub><sup>k</sup> 与 y<sub>k</sub><sup>odd</sup> 相乘，把乘积存入临时变量 <em>t</em>，再分别求 y<sub>k</sub><sup>even</sup> 与 <em>t</em> 的和与差，这一运算称为蝶形运算。[图 30.3](clrs-30-3.md#b5) 将它画成了一个电路，可以看出它的轮廓隐约像一只蝴蝶。（也可以称它为“领结”运算，只是少了几分生动。）

<a id="b5"></a>

![Figure 30.3 A circuit for a butterfly operation. (a) The two input values enter from th…](../../assets/credB2/fig-30-3.svg)

<a id="b6"></a>

<strong>[图 30.3](clrs-30-3.md#b5)</strong> 蝶形运算的电路。(a) 两个输入值从左侧进入，将旋转因子 ω<sub>n</sub><sup>k</sup> 与 y<sub>k</sub><sup>odd</sup> 相乘，在右侧输出和与差。(b) 蝶形运算的简化图示，后面绘制并行 FFT 电路时将采用这种画法。

<a id="b7"></a>

![Figure 30.4 The schema for the conquer and combine steps of an n-input, n-output FFT ci…](../../assets/credB2/fig-30-4.svg)

<a id="b8"></a>

<strong>[图 30.4](clrs-30-3.md#b7)</strong> 具有 <em>n</em> 个输入和 <em>n</em> 个输出的 FFT 电路 FFT<sub><em>n</em></sub> 的解决步骤和合并步骤的示意图，图中 <em>n</em> = 8。输入从左端进入，输出从右端送出。输入值先经过两个 FFT<sub><em>n</em>/2</sub> 电路，再由 <em>n</em>/2 个蝶形电路合并结果。只有从顶部和底部接入一个蝶形电路的导线才与它发生作用；穿过中间的导线既不影响该蝶形电路，其上的值也不会被该电路改变。

<a id="b9"></a>

### 递归电路结构

<a id="b10"></a>

FFT 过程遵循我们在[第 2.3.1 节](clrs-2-3.md#b2)首次见到的分治策略：

<a id="b11"></a>

分解：将含 <em>n</em> 个元素的输入向量分成两组，一组是下标为偶数的 <em>n</em>/2 个元素，另一组是下标为奇数的 <em>n</em>/2 个元素。

<a id="b12"></a>

解决：递归计算两个子问题的 DFT，每个子问题的规模均为 <em>n</em>/2。

<a id="b13"></a>

通过执行 <em>n</em>/2 次蝶形运算来合并。这些蝶形运算所用的旋转因子为 ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n/2−1</sup>。

<a id="b14"></a>

[图 30.4](clrs-30-3.md#b7) 的电路示意图按照这一模式中的求解与合并步骤，构造一个有 <em>n</em> 个输入和 <em>n</em> 个输出的 FFT 电路，记作 FFT<sub><em>n</em></sub>。每条线代表一条传送一个值的导线。输入从左侧进入，每条导线一个输入，输出从右侧送出。在求解步骤中，将输入送入两个 FFT<sub><em>n</em>/2</sub> 电路，这两个电路也以递归方式构造。为了合并结果，将两个 FFT<sub><em>n</em>/2</sub> 电路产生的值送入 <em>n</em>/2 个蝶形电路，所用的旋转因子为 ω<sub>n</sub><sup>0</sup>, ω<sub>n</sub><sup>1</sup>, …, ω<sub>n</sub><sup>n/2</sup> − 1。递归的基本情况是 <em>n</em> = 1，此时唯一的输出值等于唯一的输入值。因此，FFT<sub>1</sub> 电路不做任何运算，最小的非平凡 FFT 电路就是 FFT<sub>2</sub>，它只做一次蝶形运算，旋转因子为 ω<sub>2</sub><sup>0</sup> = 1。

<a id="b15"></a>

![Figure 30.5 The tree of input vectors to the recursive calls of the FFT procedure. The …](../../assets/credC3/fig-158.svg)

<a id="b16"></a>

<strong>[图 30.5](clrs-30-3.md#b15)</strong> FFT 过程各次递归调用的输入向量构成的树。初始调用时 <em>n</em> = 8。

<a id="b17"></a>

### 输入的重排

<a id="b18"></a>

分解步骤如何体现在电路设计中呢？我们来考察 FFT 过程各次递归调用的输入向量与原始输入向量之间的关系，以便电路在一开始就能模拟所有递归层次的分解步骤。[图 30.5](clrs-30-3.md#b15) 将执行一次 FFT 时各次递归调用的输入向量排列成树形结构，其中初始调用时 <em>n</em> = 8。过程的每次调用在树中对应一个结点，其标号是初始调用的输入元素，排列次序与它们在相应输入向量中的次序一致。每次调用 FFT 时，除非收到的向量只有一个元素，否则都会做两次递归调用。第一次调用对应左孩子，第二次调用对应右孩子。

<a id="b19"></a>

观察这棵树可以发现，若将初始向量 <em>a</em> 的元素按它们在叶结点中出现的顺序排列，就能自底向上而非自顶向下地跟踪 FFT 过程的执行。先将元素两两分组，对每一对元素用一次蝶形运算计算其 DFT，并用所得的 DFT 替换这对元素。此时向量中存放着 <em>n</em>/2 个二元素 DFT。接着，将这 <em>n</em>/2 个 DFT 两两分组，对每一对执行两次蝶形运算，算出它们所来自的 4 个向量元素的 DFT，用一个四元素 DFT 替换两个二元素 DFT。此时向量中存放着 <em>n</em>/4 个四元素 DFT。如此继续，直至向量中存放着两个 (<em>n</em>/2) 元素 DFT，再用 <em>n</em>/2 次蝶形运算将它们合并成最终的 <em>n</em> 元素 DFT。换句话说，可以先将初始向量 <em>a</em> 中的元素按[图 30.5](clrs-30-3.md#b15) 中叶结点的顺序重排，再直接输入按[图 30.4](clrs-30-3.md#b7) 的模式构造的电路。

<a id="b20"></a>

现在考虑对输入向量重新排列的置换。[图 30.5](clrs-30-3.md#b15) 中叶结点出现的次序是一种位逆序置换。也就是说，令 rev(<em>k</em>) 为将 <em>k</em> 的二进制表示的各位颠倒顺序后得到的 lg <em>n</em> 位整数，则向量元素 <em>a</em><sub><em>k</em></sub> 移至位置 rev(<em>k</em>)。例如，在[图 30.5](clrs-30-3.md#b15) 中，叶结点出现的顺序为 0, 4, 2, 6, 1, 5, 3, 7。该序列用二进制表示为 000, 100, 010, 110, 001, 101, 011, 111，它可以通过将序列 0, 1, 2, 3, 4, 6, 7（用二进制表示为 000, 001, 010, 011, 100, 101, 110, 111）中每个数的二进制位颠倒顺序得到。要看出一般情形下为何应按位逆序置换重排输入向量，可以注意到，在树的最顶层，最低位为 0 的下标进入左子树，最低位为 1 的下标进入右子树。在每一层剥去最低位，沿树向下重复这一过程，最后在叶结点处就得到了位逆序置换给出的顺序。

<a id="b21"></a>

### 完整的 FFT 电路

<a id="b22"></a>

[图 30.6](clrs-30-3.md#b27) 描绘了 <em>n</em> = 8 时的完整电路。电路首先对输入做位逆序置换，随后有 lg <em>n</em> 级，每级由 <em>n</em>/2 个并行执行的蝶形运算组成。假设每个蝶形电路的深度为常数，则整个电路的深度为 Θ(lg <em>n</em>)。FFT 过程的每一层递归中的各个蝶形运算互相独立，因而电路可以并行执行它们。图中的导线从左向右延伸，传送数值通过这 lg <em>n</em> 级。对于 <em>s</em> = 1, 2，…，lg <em>n</em>，第 <em>s</em> 级由 <em>n</em>/2<sup><em>s</em></sup> 组蝶形运算组成，每组有 2<sup><em>s</em>−1</sup> 个蝶形运算。第 <em>s</em> 级所用的旋转因子为 ω<sub>m</sub><sup>0</sup>, ω<sub>m</sub><sup>1</sup>, …, ω<sub>m</sub><sup>m/2−1</sup>，其中 <em>m</em> = 2<sup><em>s</em></sup>。

<a id="b23"></a>

### 练习

<a id="b24"></a>

<strong>30.3-1</strong> 给定输入向量 (0, 2, 3, −1, 4, 5, 7, 9)，给出[图 30.6](clrs-30-3.md#b27) 的 FFT 电路中各个蝶形电路的输入和输出导线上的值。

<a id="b25"></a>

<strong>30.3-2</strong> 考虑一个如[图 30.6](clrs-30-3.md#b27) 所示的 FFT<sub><em>n</em></sub> 电路，导线编号为 0, 1, … , <em>n</em>−1（导线 <em>j</em> 的输出为 <em>y</em><sub><em>j</em></sub>），各级的编号与图中相同。对 <em>s</em> = 1, 2, … , lg <em>n</em>，第 <em>s</em> 级由 <em>n</em>/2<sup><em>s</em></sup> 组蝶形电路组成。第 <em>s</em> 级第 <em>g</em> 组的第 <em>j</em> 个蝶形电路通过哪两条导线输入和输出？

<a id="b26"></a>

<strong>30.3-3</strong> 考虑范围 0 ≤ <em>k</em> &lt; 2<sup><em>b</em></sup> 内的一个 <em>b</em> 位整数 <em>k</em>。将 <em>k</em> 看作一个分量取自 {0, 1} 的 <em>b</em> 元向量，描述一个 <em>b</em> × <em>b</em> 矩阵 <em>M</em>，使得矩阵与向量的乘积 <em>Mk</em> 是 rev(<em>k</em>) 的二进制表示。

[答案](clrs-sup-3-s-30-3-3.md#b0) · [手册](clrs-sup-2-s-30-3-3.md#b0)

<a id="b27"></a>

![Figure 30.6 A full circuit that computes the FFT in parallel, here shown for n = 8 inpu…](../../assets/credB2/fig-30-6-zh.svg)

<a id="b28"></a>

<strong>[图 30.6](clrs-30-3.md#b27)</strong> 并行计算 FFT 的完整电路，图中输入个数为 <em>n</em> = 8。它有 lg <em>n</em> 级，每级由 <em>n</em>/2 个可以并行工作的蝶形电路组成。与[图 30.4](clrs-30-3.md#b7) 中一样，只有从顶部和底部接入一个蝶形电路的导线才与它发生作用。例如，第 2 级最上方的蝶形电路只通过导线 0 和 2 输入和输出（这两条导线的输出分别为 <em>y</em><sub>0</sub> 和 <em>y</em><sub>2</sub>）。该电路的深度为 Θ(lg <em>n</em>)，共执行 Θ(<em>n</em> lg <em>n</em>) 次蝶形运算。

<a id="b29"></a>

<strong>30.3-4</strong> 写出过程 BIT-REVERSE-PERMUTATION(<em>a</em>, <em>n</em>) 的伪代码，对长度为 <em>n</em> 的向量 <em>a</em> 原址执行位逆序置换。假设可以调用过程 BIT-REVERSE-OF(<em>k</em>, <em>b</em>)，它返回一个整数，等于将非负整数 <em>k</em> 的 <em>b</em> 位二进制表示逆序后得到的值，其中 0 ≤ <em>k</em> &lt; 2<sup><em>b</em></sup>。

[答案](clrs-sup-3-s-30-3-4.md#b0) · [手册](clrs-sup-2-s-30-3-4.md#b0)

<a id="b30"></a>

★ 30.3-5 假设某个给定的 FFT 电路中，执行蝶形运算的加法器有时会发生故障，一旦发生这种故障，无论输入是什么，输出总为 0。再假设恰好有一个加法器发生了故障，但你不知道是哪一个。说明如何通过向整个 FFT 电路提供输入并观察输出来找出故障加法器。你的方法效率如何？
