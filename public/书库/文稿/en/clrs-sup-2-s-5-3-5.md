# Solution to Exercise 5.3-5

Source pages 120–121 · [中文](../zh/clrs-sup-2-s-5-3-5.md) · [目录](../目录.md)

[Question](clrs-5-3.md#b38)

<a id="b0"></a>

First, we show that the set S returned by `RANDOM-SAMPLE` contains m elements. Each iteration of the <strong>for</strong> loop adds exactly one element into S. The number of iterations is n − (n − m + 1) + 1 = m, and so |S| = m at completion.

<a id="b1"></a>

Because the elements of set S are chosen independently of each other, it suffices to show that each of the n values appears in S with probability m/n. We use an inductive proof. The inductive hypothesis is that after an iteration of the <strong>for</strong> loop for a specific value of k, the set S contains |S| = k − (n − m) elements, each appearing with probability |S| /k. During the first iteration, i is equally likely to be any integer in {1, 2, …, k} and is added to S, which is initially empty; therefore the inductive hypothesis holds after the first iteration.

> 校注　这里的独立性断言不成立。样本大小固定为 m 时，元素的入选事件一般不独立。下文证明了各元素入选概率都为 m/n，这一点本身不足以证明题目要求的所有 m 元子集等可能。

<a id="b2"></a>

For the inductive step, denote by S′ the set S after the iteration for k − 1. By the inductive hypothesis, |S′| = |S| − 1 = k − 1 − (n − m), and each value in {1, 2, …, k − 1} appears with probability |S′| /(k − 1). For the iteration with value k, we consider separately the probabilities that S contains j &lt; k and that S contains k. Let R<sub>j</sub> be the event that the call `RANDOM`(1, k) returns j, so that

<a id="b3"></a>

$$
\Pr \{ R_{j}\} = \frac{1}{k} .
$$

<a id="b4"></a>

For j &lt; k, the event that j ∈ S is the union of two disjoint events:

<a id="b5"></a>

- j ∈ S′, and

<a id="b6"></a>

- j ∉ S′ and R<sub>j</sub> (these events are independent),

<a id="b7"></a>

Thus,

<a id="b8"></a>

Pr {j ∈ S} = Pr {j ∈ S′} + Pr {j ∉ S′ and R<sub>j</sub>} (the events are disjoint) $=\frac{|S'|}{k-1}+\left(1-\frac{|S'|}{k-1}\right)\cdot\frac{1}{k}$ (by the inductive hypothesis)

<a id="b9"></a>

$$
\begin{aligned}&=\frac{|S|-1}{k-1}+\left(\frac{k-1}{k-1}-\frac{|S|-1}{k-1}\right)\cdot\frac1k\\&=\frac{|S|-1}{k-1}\cdot\frac{k}{k}+\frac{k-|S|}{k-1}\cdot\frac1k\\&=\frac{(|S|-1)k+(k-|S|)}{(k-1)k}\\&=\frac{|S|k-k+k-|S|}{(k-1)k}\\&=\frac{|S|(k-1)}{(k-1)k}\\&=\frac{|S|}{k}.\end{aligned}
$$

<a id="b10"></a>

The event that k ∈ S is also the union of two disjoint events:

<a id="b11"></a>

- R<sub>k</sub>, and

<a id="b12"></a>

- R<sub>j</sub> and j ∈ S′ for some j &lt; k (these events are independent).

<a id="b13"></a>

Thus,

<a id="b14"></a>

$$
\Pr  \{ k \in  S\}
$$

<a id="b15"></a>

$$
=\Pr\{R_k\}+\Pr\{R_j\text{ and }j\in S'\text{ for some }j<k\}
$$

(the events are disjoint)

$$
=\frac1k+\left(1-\frac1k\right)\cdot\frac{|S'|}{k-1}
$$

(by the inductive hypothesis)

<a id="b16"></a>

$$
\begin{aligned}&=\frac1k+\frac{k-1}{k}\cdot\frac{|S'|}{k-1}\\&=\frac1k\cdot\frac{k-1}{k-1}+\frac{k-1}{k}\cdot\frac{|S|-1}{k-1}\\&=\frac{k-1+k|S|-k-|S|+1}{k(k-1)}\\&=\frac{k|S|-|S|}{k(k-1)}\\&=\frac{|S|(k-1)}{k(k-1)}\\&=\frac{|S|}{k}.\end{aligned}
$$

<a id="b17"></a>

Therefore, after the last iteration, in which k = n, each of the n values appears in S with probability |S| /n = m/n.
