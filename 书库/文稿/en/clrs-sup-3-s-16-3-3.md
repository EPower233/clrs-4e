# Solution to Exercise 16.3-3

Source pages 240–242 · [中文](../zh/clrs-sup-3-s-16-3-3.md) · [目录](../目录.md)

[Question](clrs-16-3.md#b38)

<a id="b0"></a>

Let D<sub>i</sub> be the heap after the ith operation, and let D<sub>i</sub> consist of n<sub>i</sub> elements. Also, let k be a constant such that each `INSERT` or `EXTRACT-MIN` operation takes at most k ln n time, where n = max(n<sub>i −1</sub>, n<sub>i</sub>). (We don’t want to worry about taking the log of 0, and at least one of n<sub>i −1</sub> and n<sub>i</sub> is at least 1. We’ll see later why we use the natural log.)

<a id="b1"></a>

Define

<a id="b2"></a>

$$
\Phi(D_i)=\begin{cases}0&\text{if }n_i=0,\\k\,n_i\ln n_i&\text{if }n_i>0.\end{cases}
$$

<a id="b3"></a>

This function exhibits the characteristics we like in a potential function: if we start with an empty heap, then Φ(D<sub>0</sub>) = 0, and we always maintain that Φ(D<sub>i</sub>) ≥ 0.

<a id="b4"></a>

Before proving that we achieve the desired amortized times, we show that if n ≥ 2, then $n\ln\frac{n}{n-1}\le2$. We have

<a id="b5"></a>

$$
\begin{aligned}n\ln\frac n{n-1}&=n\ln\left(1+\frac1{n-1}\right)\\ &=\ln\left(1+\frac1{n-1}\right)^n\\ &\le\ln\left(e^{\frac1{n-1}}\right)^n\qquad\text{(since }1+x\le e^x\text{ for all real }x\text{)}\\ &=\ln e^{\frac n{n-1}}\\ &=\frac n{n-1}\\ &\le2,\end{aligned}
$$

<a id="b6"></a>

assuming that n ≥ 2. (The equation $\ln e^{\frac{n}{n-1}}=\frac{n}{n-1}$ is why we use the natural log.)

<a id="b7"></a>

If the ith operation is an `INSERT`, then n<sub>i</sub> = n<sub>i −1</sub> + 1. If the ith operation inserts into an empty heap, then n<sub>i</sub> = 1, n<sub>i −1</sub> = 0, and the amortized cost is

<a id="b8"></a><a id="b9"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k\ln1+k\cdot1\ln1-0\\&= 0.\end{aligned}
$$

<a id="b10"></a>

If the ith operation inserts into a nonempty heap, then n<sub>i</sub> = n<sub>i −1</sub> + 1 ≥ 2, and the amortized cost is

<a id="b11"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &\le k\ln n_i+kn_i\ln n_i-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_i+kn_i\ln n_i-k(n_i-1)\ln(n_i-1)\\ &=k\ln n_i+kn_i\ln n_i-kn_i\ln(n_i-1)+k\ln(n_i-1)\\ &<2k\ln n_i+kn_i\ln\frac{n_i}{n_i-1}\end{aligned}
$$

<a id="b12"></a>

$$
\le2k\ln n_i+2k
$$

(since n<sub>i</sub> ≥ 2)

<a id="b13"></a>

$$
= O(\lg  n_{i}).
$$

<a id="b14"></a>

If the ith operation is an `EXTRACT-MIN`, then n<sub>i</sub> = n<sub>i −1</sub> − 1. If the ith operation extracts the one and only heap item, then n<sub>i</sub> = 0, n<sub>i −1</sub> = 1, and the amortized cost is

<a id="b15"></a><a id="b16"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Phi(D_{i})-\Phi(D_{i-1})\\&\le k\ln1+0-k\cdot1\ln1\\&= 0.\end{aligned}
$$

<a id="b17"></a>

If the ith operation extracts from a heap with more than one item, then n<sub>i</sub> = n<sub>i −1</sub> − 1 and n<sub>i −1</sub> ≥ 2, and the amortized cost is

<a id="b18"></a>

$$
\begin{aligned}\widehat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\ &\le k\ln n_{i-1}+kn_i\ln n_i-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_{i-1}+k(n_{i-1}-1)\ln(n_{i-1}-1)-kn_{i-1}\ln n_{i-1}\\ &=k\ln n_{i-1}+kn_{i-1}\ln(n_{i-1}-1)-k\ln(n_{i-1}-1)-kn_{i-1}\ln n_{i-1}\\ &=k\ln\frac{n_{i-1}}{n_{i-1}-1}+kn_{i-1}\ln\frac{n_{i-1}-1}{n_{i-1}}\\ &<k\ln\frac{n_{i-1}}{n_{i-1}-1}+kn_{i-1}\ln 1\\ &=k\ln\frac{n_{i-1}}{n_{i-1}-1}\end{aligned}
$$

<a id="b19"></a>

$$
\le k\ln2
$$

(since n<sub>i −1</sub> ≥ 2)

<a id="b20"></a>

$$
= O(1).
$$

<a id="b21"></a>

A slightly different potential function—which may be easier to work with—is as follows. For each node x in the heap, let d<sub>i</sub>(x) be the depth of x in D<sub>i</sub>. Define

<a id="b22"></a>

$$
\begin{aligned}\Phi(D_i)&=\sum_{x\in D_i}k(d_i(x)+1)\\&=k\left(n_i+\sum_{x\in D_i}d_i(x)\right),\end{aligned}
$$

<a id="b23"></a>

where k is defined as before.

<a id="b24"></a>

Initially, the heap has no items, which means that the sum is over an empty set, and so Φ(D<sub>0</sub>) = 0. We always have Φ(D<sub>i</sub>) ≥ 0, as required.

<a id="b25"></a>

Observe that after an `INSERT`, the sum changes only by an amount equal to the depth of the new last node of the heap, which is ⌊lg n<sub>i</sub>⌋. Thus, the change in potential due to an `INSERT` is k(1 + ⌊lg n<sub>i</sub>⌋), and so the amortized cost is

<a id="b26"></a>

$$
O(\lg  n_{i}) + O(\lg  n_{i}) = O(\lg  n_{i}) = O(\lg  n) .
$$

<a id="b27"></a>

After an `EXTRACT-MIN`, the sum changes by the negative of the depth of the old last node in the heap, and so the potential <em>decreases</em> by k(1 + ⌊lg n<sub>i −1</sub>⌋). The amortized cost is at most k lg n<sub>i −1</sub> − k(1 + ⌊lg n<sub>i −1</sub>⌋) = O(1).
