# Solution to Problem 4-4

Source pages 95–99 · [中文](../zh/clrs-sup-2-s-4-4.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> T(n) = 5T(n/3) + n lg n. We have f(n) = n lg n and $n^{\log_{b}a}=n^{\log_{3}5}\approx$ n<sup>1.465</sup>. Since $n\lg n=O(n^{\log_{3}4-\epsilon})$ for any 0 &lt; ϵ ≤ 0.46, by case 1 of the master theorem, we have $T(n)=\Theta(n^{\log_{3}5})$.

<a id="b1"></a>

<strong><em>b.</em></strong> T(n) = 3T(n/3) + n/ lg n. If we were to draw the recursion tree, depth i of the tree would have 3<sup>i</sup> nodes. Each node at depth i incurs a cost of n/(3<sup>i</sup> lg(n/3<sup>i</sup>)), for a total cost at depth i of n/ lg(n/3<sup>i</sup>). Using equation (3.19), we have

<a id="b2"></a>

$$
\lg\left(\frac{n}{3^i}\right)=\frac{\log_3\left(\frac{n}{3^i}\right)}{\log_32}=\frac{\log_3 n-i}{\log_32}.
$$

<a id="b3"></a>

The number of leaves is $3^{\log_{3}n}=n$, each contributing Θ(1), for a total contribution from the leaves of Θ(n). Thus, the total cost of the recursion tree is

<a id="b4"></a>

$$
\begin{aligned}\Theta(n)+\sum_{i=0}^{\log_3 n-1}\frac{n}{\lg\left(\frac{n}{3^i}\right)}&=\Theta(n)+n\log_3 2\sum_{i=0}^{\log_3 n-1}\frac{1}{\log_3 n-i}\\&=\Theta(n)+n\log_3 2\sum_{j=1}^{\log_3 n}\frac1j\\&=\Theta(n)+n\log_3 2\cdot H_{\log_3 n}\end{aligned}
$$

> 校注　第一行深度 i 的代价应为 n/lg(n/3ⁱ)。令 h = log₃ n，换元 j = h − i 后，1/j 应从 j = 1 加到 h，得到 Hₕ。原式从 0 起算会出现零分母。本页已据此改排。

<a id="b5"></a>

$$
= \Theta (n) + n \log _{3} 2 \cdot  \Theta (\ln  \log _{3} n)
$$

<a id="b6"></a>

$$
= \Theta (n \lg  \lg  n).
$$

<a id="b7"></a>

<strong><em>c.</em></strong> $T(n)=8T(n/2)+n^3\sqrt{n}$. We have $f(n)=n^3\sqrt{n}=n^{7/2}$ and $n^{\log_{b}a}=$ $n^{\log_{2}8}=n^{3}$. Since n<sup>7/2</sup> = Ω(n<sup>3+ϵ</sup>) for ϵ = 1/2, we look at the regularity condition in case 3 of the master theorem. We have $af(n/b)=8(n/2)^3\sqrt{n/2}=$ $n^{7/2}/\sqrt{2}\le cn^{7/2}$ for $1/\sqrt{2}\le c<1$. Case 3 applies, and we have T(n) =

<a id="b8"></a>

$$
\Theta(n^3\sqrt{n}).
$$

<a id="b9"></a>

<strong><em>d.</em></strong> T(n) = 2T(n/2 − 2) + n/2. Subtracting 2 in the argument shouldn’t make much difference, and so this recurrence looks like T(n) = 2T(n/2) + Θ(n), which falls into case 2 of the master theorem with k = 0. Therefore, we guess that T(n) = Θ(n lg n). We’ll prove the upper and lower bounds separately.

<a id="b10"></a>

The upper bound is easy. We assume that T(n) monotonically increases, and so T(n) = 2T(n/2 − 2) + n/2 ≤ 2T(n/2) + n/2. We can use case 2 of the master theorem with k = 0 for the upper bound, getting T(n) = O(n lg n).

<a id="b11"></a>

For the lower bound, we use a substitution proof, which relies on the inequality n/2 − 2 ≥ n/4 for n ≥ 8. We assume that T(n) ≥ cn lg n for some positive constant c that we will choose. We have

<a id="b12"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&\ge2c\left(\frac{n}{2}-2\right)\lg\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&=cn\lg\left(\frac{n}{2}-2\right)-4c\lg\left(\frac{n}{2}-2\right)+\frac{n}{2}\\&\ge cn\lg\left(\frac{n}{4}\right)-4c\lg\left(\frac{n}{2}\right)+\frac{n}{2}\qquad\text{for }n\ge8\\&=cn\lg n-2cn-4c\lg n+4c+\frac{n}{2}\\&\ge cn\lg n\end{aligned}
$$

<a id="b13"></a>

if −2cn − 6c lg n + 4c + n/2 ≥ 0, which is equivalent to c ≤ n/(4n + 8 lg n − 4). Choosing c ≤ 1/10 satisfies this inequality.

<a id="b14"></a>

<strong><em>e.</em></strong> T(n) = 2T(n/2) + n/ lg n. This part is similar to part (b) and, in fact, a little simpler. If we were to draw the recursion tree, depth i of the tree would have 2<sup>i</sup> nodes. Each node at depth i incurs a cost of n/(2<sup>i</sup> lg(n/2<sup>i</sup>)), for a total cost at depth i of n/ lg(n/2<sup>i</sup>). The number of leaves is 2<sup>lg n</sup> = n, each contributing Θ(1), for a total contribution from the leaves of Θ(n). Thus, the total cost of the recursion tree is

<a id="b15"></a>

$$
\begin{aligned}\Theta(n)+\sum_{i=0}^{\lg n-1}\frac{n}{\lg\left(\frac{n}{2^i}\right)}&=\Theta(n)+n\sum_{i=0}^{\lg n-1}\frac{1}{\lg n-i}\\&=\Theta(n)+n\sum_{j=1}^{\lg n}\frac1j\\&=\Theta(n)+n\cdot H_{\lg n}\end{aligned}
$$

> 校注　令 h = lg n，分母 h − i 依次从 h 降到 1。第二行应将 1/j 从 j = 1 加到 h，得到 Hₕ，求和中没有 1/0。本页已据此改排。

<a id="b16"></a>

$$
= \Theta (n) + n \cdot  \Theta (\ln  \lg  n)
$$

<a id="b17"></a>

$$
= \Theta (n \lg  \lg  n).
$$

<a id="b18"></a>

We did a careful accounting in our recursion tree, but we can use this analysis as a guess that T(n) = Θ(n lg lg n). If we were to do a straight substitution proof, it would be rather involved. Instead, we will show by substitution that T(n) ≤ n(1 + H<sub>⌊lg n⌋</sub>) and T(n) ≥ n ⋅ H<sub>⌈lg n⌉</sub>, where H<sub>k</sub> is the kth harmonic number: H<sub>k</sub> = 1/1 + 1/2 + 1/3 + ⋯ + 1/k. We also define H<sub>0</sub> = 0. Since H<sub>k</sub> = Θ(lg k), we have that H<sub>⌊lg n⌋</sub> = Θ(lg ⌊lg n⌋) = Θ(lg lg n) and H<sub>⌈lg n⌉</sub> = Θ(lg ⌈lg n⌉) = Θ(lg lg n). Thus, we will have that T(n) = Θ(n lg lg n).

<a id="b19"></a>

The base case for the proof is for n = 1, and we use T(1) = 1. Here, lg n = 0, so that lg n = ⌊lg n⌋ = ⌈lg n⌉. Since H<sub>0</sub> = 0, we have T(1) = 1 ≤ 1(1 + H<sub>0</sub>)

<a id="b20"></a>

and T(1) = 1 ≥ 0 = 1 ⋅ H<sub>0</sub>.

<a id="b21"></a>

For the upper bound of T(n) ≤ n(1 + H<sub>⌊lg n⌋</sub>), we have

<a id="b22"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+\frac{n}{\lg n}\\&\le2\left(\left(\frac{n}{2}\right)\left(1+H_{\left\lfloor\lg\left(\frac{n}{2}\right)\right\rfloor}\right)\right)+\frac{n}{\lg n}\\&=n(1+H_{\lfloor\lg n-1\rfloor})+\frac{n}{\lg n}\\&=n\left(1+H_{\lfloor\lg n\rfloor-1}+\frac{1}{\lg n}\right)\\&\le n\left(1+H_{\lfloor\lg n\rfloor-1}+\frac{1}{\lfloor\lg n\rfloor}\right)\\&=n(1+H_{\lfloor\lg n\rfloor}),\end{aligned}
$$

<a id="b23"></a>

where the last line follows from the identity H<sub>k</sub> = H<sub>k −1</sub> + 1/k.

<a id="b24"></a>

The upper bound of T(n) ≥ n ⋅ H<sub>⌈lg n⌉</sub> is similar:

<a id="b25"></a>

$$
\begin{aligned}T(n)&=2T\left(\frac{n}{2}\right)+\frac{n}{\lg n}\\&\ge2\left(\left(\frac{n}{2}\right)\cdot H_{\left\lceil\lg\left(\frac{n}{2}\right)\right\rceil}\right)+\frac{n}{\lg n}\\&=n\cdot H_{\lceil\lg n-1\rceil}+\frac{n}{\lg n}\\&=n\cdot\left(H_{\lceil\lg n\rceil-1}+\frac{1}{\lg n}\right)\\&\ge n\cdot\left(H_{\lceil\lg n\rceil-1}+\frac{1}{\lceil\lg n\rceil}\right)\\&=n\cdot H_{\lceil\lg n\rceil}.\end{aligned}
$$

<a id="b26"></a>

Thus, T(n) = Θ(n lg lg n).

<a id="b27"></a>

<strong><em>f.</em></strong> T(n) = T(n/2) + T(n/4) + T(n/8) + n. Using the recursion tree shown below, we get a guess of T(n) = Θ(n).

<a id="b28"></a>

![Diagram from Solution to Problem 4-4](../../assets/supfig/c144.svg)

<a id="b29"></a>

We use the substitution method to prove that T(n) = O(n). Our inductive hypothesis is that T(n) ≤ cn for some constant c &gt; 0. We have

<a id="b30"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+T\left(\frac{n}{4}\right)+T\left(\frac{n}{8}\right)+n\\&\le \frac{cn}{2}+\frac{cn}{4}+\frac{cn}{8}+n\\&=\frac{7cn}{8}+n\\&=\left(1+\frac{7c}{8}\right)n\\&\le cn\qquad\text{if }c\ge8.\end{aligned}
$$

<a id="b31"></a>

Therefore, T(n) = O(n).

<a id="b32"></a>

Showing that T(n) = Ω(n) is easy:

<a id="b33"></a>

$$
T(n) = T\left(\frac{n}{2}\right) + T\left(\frac{n}{4}\right) + T\left(\frac{n}{8}\right) + n \ge n.
$$

<a id="b34"></a>

Since T(n) = O(n) and T(n) = Ω(n), we have that T(n) = Θ(n).

<a id="b35"></a>

In fact, T(n) = 8n is an exact solution, as we can see by substitution:

<a id="b36"></a>

$$
\begin{aligned}T(n)&=T\left(\frac{n}{2}\right)+T\left(\frac{n}{4}\right)+T\left(\frac{n}{8}\right)+n\\&=4n+2n+n+n\\&=8n.\end{aligned}
$$

<a id="b37"></a>

<strong><em>g.</em></strong> T(n) = T(n − 1) + 1/n. This recurrence corresponds to the harmonic series, so that T(n) = H<sub>n</sub>, where H<sub>n</sub> = 1/1 + 1/2 + 1/3 + ⋯ + 1/n. For the base case, we have T(1) = 1 = H<sub>1</sub>. For the inductive step, we assume that T(n − 1) = H<sub>n−1</sub>, and we have

<a id="b38"></a>

$$
\begin{aligned}T(n)&=T(n-1)+\frac{1}{n}\\&=H_{n-1}+\frac{1}{n}\\&=H_{n}.\end{aligned}
$$

<a id="b39"></a>

Since H<sub>n</sub> = Θ(lg n) by equation (A.9), we have that T(n) = Θ(lg n).

<a id="b40"></a>

<strong><em>h.</em></strong> T(n) = T(n − 1) + lg n. We guess that T(n) = Θ(n lg n). Observe that with base case of n = 1, we have $T(n)=\sum^{n}_{i=1}\lg i$. We’ll bound this summation from above and below to obtain bounds of O(n lg n) and Ω(n lg n).

<a id="b41"></a>

For the upper bound, we have

<a id="b42"></a>

$$
\begin{aligned}T(n)&=\sum_{i=1}^n\lg i\\&\le\sum_{i=1}^n\lg n\\&=n\lg n.\end{aligned}
$$

<a id="b43"></a>

To obtain a lower bound, we use just the upper half of the summation:

<a id="b44"></a>

$$
\begin{aligned}T(n)&=\sum_{i=1}^n\lg i\\&\ge\sum_{i=\left\lceil \frac{n}{2}\right\rceil}^n\lg i\\&\ge\left\lfloor \frac{n}{2}\right\rfloor\lg\left\lceil \frac{n}{2}\right\rceil\\&\ge\left(\frac{n}{2}-1\right)\lg\left(\frac{n}{2}\right)\\&=\left(\frac{n}{2}-1\right)\lg n-\left(\frac{n}{2}-1\right)\\&=\Omega(n\lg n).\end{aligned}
$$

<a id="b45"></a>

Since T(n) = O(n lg n) and T(n) = Ω(n lg n), we conclude that T(n) =

<a id="b46"></a>

$$
\Theta (n \lg  n) .
$$

<a id="b47"></a>

<strong><em>i.</em></strong> T(n) = T(n − 2) + 1/ lg n. The solution is T(n) = Θ(n/ lg n). To see why, expand out the sum:

<a id="b48"></a>

$$
\begin{aligned}T(n)&=T(n-2)+\frac1{\lg n}\\&=T(n-4)+\frac1{\lg(n-2)}+\frac1{\lg n}\\&=T(n-6)+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n}\end{aligned}
$$

<a id="b49"></a>

$$
\vdots
$$

<a id="b50"></a>

$$
=T(2)+\frac1{\lg4}+\cdots+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n}
$$

<a id="b51"></a>

$$
=\frac1{\lg2}+\frac1{\lg4}+\cdots+\frac1{\lg(n-4)}+\frac1{\lg(n-2)}+\frac1{\lg n},
$$

<a id="b52"></a>

where the summation on the last line has n/2 terms.

<a id="b53"></a>

The lower bound of Ω(n/ lg n) is easily seen. The smallest term is 1/ lg n, and there are n/2 terms. Thus, the sum is at least n/(2 lg n) = Ω(n/ lg n).

<a id="b54"></a>

For the upper bound, break the summation into the first $\sqrt{n}/2$ terms and the last $(n-\sqrt{n})/2$ terms. Of the first $\sqrt{n}/2$ terms, the largest is the first one, 1/ lg 2 = 1, and so the first $\sqrt{n}/2$ terms sum to at most $\sqrt{n}/2$. Each of the last $(n-\sqrt{n})/2$ terms is at most $1/\lg\sqrt{n}=2/\lg n$, and so the last $(n-\sqrt{n})/2$ terms sum to at most

<a id="b55"></a>

$$
\frac{n-\sqrt{n}}2\cdot\frac{2}{\lg n}=\frac{n-\sqrt{n}}{\lg n}.
$$

<a id="b56"></a>

Therefore, the sum of all n/2 terms is at most

<a id="b57"></a>

$$
\frac{\sqrt{n}}2+\frac{n-\sqrt{n}}{\lg n}.
$$

<a id="b58"></a>

The $(n-\sqrt{n})/\lg n$ term dominates for n ≥ 4, and the sum is O(n/ lg n).

<a id="b59"></a>

<strong><em>j.</em></strong> $T(n)=\sqrt{n}T(\sqrt{n})+n$. If we draw the recursion tree, we see that at depth 0, there is one node with a cost of n; at depth 1, there are n<sup>1/2</sup> nodes, each with a cost of n<sup>1/2</sup>, for total cost of n at depth 1; at depth 2, there are n<sup>1/2</sup> ⋅ n<sup>1/4</sup> = n<sup>3/4</sup> nodes, each with a cost of n<sup>1/4</sup>, for total cost of n at depth 2; at depth 3, there are n<sup>3/4</sup> ⋅ n<sup>1/8</sup> = n<sup>7/8</sup> nodes, each with a cost of n<sup>1/8</sup>, for total cost of n at depth 3;

<a id="b60"></a>

and so on. In general, at depth i, there are $n^{1-1/2^{i}}$ nodes, each with a cost of

<a id="b61"></a>

$n^{1/2^{i}}$, for a total cost of n at each level. Because the subproblem sizes decrease by a square root for each increase in the depth, the recursion tree has lg lg n levels. Therefore, we guess that T(n) = Θ(n lg lg n). In fact, this recurrence has the exact solution T(n) = n lg lg n, which we show by substitution:

<a id="b62"></a>

$$
T(n)=\sqrt{n}T(\sqrt{n})+n
$$

<a id="b63"></a>

$$
=\sqrt{n}(\sqrt{n}\lg\lg\sqrt{n})+n
$$

<a id="b64"></a>

$$
= n \lg \lg n^{\frac{1}{2}} + n
$$

<a id="b65"></a>

$$
= n \lg \left(\left(\frac{1}{2}\right) \lg n\right) + n
$$

<a id="b66"></a>

$$
= n\left(\lg \left(\frac{1}{2}\right) + \lg \lg n\right) + n
$$

<a id="b67"></a>

$$
= -n + n \lg  \lg  n + n
$$

<a id="b68"></a>

$$
= n \lg  \lg  n.
$$
