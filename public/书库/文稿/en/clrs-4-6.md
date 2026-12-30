# ★ 4.6 Proof of the continuous master theorem

Source pages 160–170 · [中文](../zh/clrs-4-6.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 4.6 证明主定理 · 第 69 页

<a id="b0"></a>

Proving the master theorem ([Theorem 4.1](clrs-4-5.md#b8)) in its full generality, especially dealing with the knotty technical issue of floors and ceilings, is beyond the scope of this book. This section, however, states and proves a variant of the master theorem, called the <strong><em>continuous master theorem</em></strong>[<sup>1</sup>](clrs-4-notes.md#b7) in which the master recurrence (4.17) is defined over sufficiently large positive real numbers. The proof of this version, uncomplicated by floors and ceilings, contains the main ideas needed to understand how master recurrences behave. [Section 4.7](clrs-4-7.md) discusses floors and ceilings in divide-and-conquer recurrences at greater length, presenting sufficient conditions for them not to affect the asymptotic solutions.

<a id="b1"></a>

Of course, since you need not understand the proof of the master theorem in order to apply the master method, you may choose to skip this section. But if you wish to study more-advanced algorithms beyond the scope of this textbook, you may appreciate a better understanding of the underlying mathematics, which the proof of the continuous master theorem provides.

<a id="b2"></a>

Although we usually assume that recurrences are algorithmic and don’t require an explicit statement of a base case, we must be much more careful for proofs that justify the practice. The lemmas and theorem in this section explicitly state the base cases, because the inductive proofs require mathematical grounding. It is common in the world of mathematics to be extraordinarily careful proving theorems that justify acting more casually in practice.

<a id="b3"></a>

The proof of the continuous master theorem involves two lemmas. [Lemma 4.2](clrs-4-6.md#b6) uses a slightly simplified master recurrence with a threshold constant of <em>n</em><sub>0</sub> = 1, rather than the more general <em>n</em><sub>0</sub> &gt; 0 threshold constant implied by the unstated base case. The lemma employs a recursion tree to reduce the solution of the simplified master recurrence to that of evaluating a summation. [Lemma 4.3](clrs-4-6.md#b22) then provides asymptotic bounds for the summation, mirroring the three cases of the master theorem. Finally, the continuous master theorem itself ([Theorem 4.4](clrs-4-6.md#b41)) gives asymptotic bounds for master recurrences, while generalizing to an arbitrary threshold constant <em>n</em><sub>0</sub> &gt; 0 as implied by the unstated base case.

<a id="b4"></a>

Some of the proofs use the properties described in [Problem 3-5](clrs-3-problems.md#b26) on pages 72–73 to combine and simplify complicated asymptotic expressions. Although [Problem 3-5](clrs-3-problems.md#b26) addresses only Θ-notation, the properties enumerated there can be extended to <em>O</em>-notation and Ω-notation as well.

<a id="b5"></a>

Here’s the first lemma.

<a id="b6"></a>

> <strong><em>Lemma 4.2</em></strong>

<a id="b7"></a>

Let <em>a</em> &gt; 0 and <em>b</em> &gt; 1 be constants, and let <em>f</em> (<em>n</em>) be a function defined over real numbers <em>n</em> ≥ 1. Then the recurrence

<a id="b8"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{if }0\le n<1\,,\\aT\left(\frac{n}{b}\right)+f(n)&\text{if }n\ge1\end{cases}
$$

<a id="b9"></a>

has solution

<a id="b10"></a>

$$
T(n)=\Theta(n^{\log_b a})+\sum_{j=0}^{\lfloor\log_b n\rfloor}a^jf\left(\frac{n}{b^j}\right)\,.\tag{4.18}
$$

<a id="b11"></a>

<strong><em>Proof</em></strong> Consider the recursion tree in [Figure 4.3](clrs-4-6.md#b15). Let’s look first at its internal nodes. The root of the tree has cost <em>f</em> (<em>n</em>), and it has <em>a</em> children, each with cost <em>f</em> (<em>n</em>/<em>b</em>). (It is convenient to think of <em>a</em> as being an integer, especially when visualizing the recursion tree, but the mathematics does not require it.) Each of these children has <em>a</em> children, making <em>a</em><sup>2</sup> nodes at depth 2, and each of the <em>a</em> children has cost <em>f</em> (<em>n</em>/<em>b</em><sup>2</sup>). In general, there are <em>a</em><sup><em>j</em></sup> nodes at depth <em>j</em>, and each node has cost <em>f</em> (<em>n</em>/<em>b</em><sup><em>j</em></sup>).

<a id="b12"></a>

Now, let’s move on to understanding the leaves. The tree grows downward until <em>n</em>/<em>b</em><sup><em>j</em></sup> becomes less than 1. Thus, the tree has height ⌊log<sub><em>b</em></sub> <em>n</em>⌋ + 1, because n/b<sup>⌊log<sub>b</sub> n⌋</sup> ≥ n/b<sup>log<sub>b</sub> n</sup> = 1 and n/b<sup>⌊log<sub>b</sub> n⌋+1</sup> &lt; n/b<sup>log<sub>b</sub> n</sup> = 1. Since, as we have observed, the number of nodes at depth <em>j</em> is <em>a</em><sup><em>j</em></sup> and all the leaves are at depth ⌊log<sub><em>b</em></sub> <em>n</em>⌋ + 1, the tree contains a<sup>⌊log<sub>b</sub> n⌋+1</sup> leaves. Using the identity (3.21) on page 66, we have a<sup>⌊log<sub>b</sub> n⌋+1</sup> ≤ a<sup>log<sub>b</sub> n+1</sup> = an<sup>log<sub>b</sub> a</sup> = O(n<sup>log<sub>b</sub> a</sup>), since <em>a</em> is constant, and a<sup>⌊log<sub>b</sub> n⌋+1</sup> ≥ a<sup>log<sub>b</sub> n</sup> = n<sup>log<sub>b</sub> a</sup> = Ω(n<sup>log<sub>b</sub> a</sup>). Consequently, the total number of leaves is Θ(n<sup>log<sub>b</sub> a</sup>)—asymptotically, the watershed function.

<a id="b13"></a>

We are now in a position to derive equation (4.18) by summing the costs of the nodes at each depth in the tree, as shown in the figure. The first term in the equation is the total costs of the leaves. Since each leaf is at depth ⌊log<sub><em>b</em></sub><em>n</em>⌋ + 1 and n/b<sup>⌊log<sub>b</sub> n⌋+1</sup> &lt; 1, the base case of the recurrence gives the cost of a leaf: $\Theta(1)$. Hence the cost of all Θ(n<sup>log<sub>b</sub> a</sup>) leaves is Θ(n<sup>log<sub>b</sub> a</sup>) · Θ(1) = Θ(n<sup>log<sub>b</sub> a</sup>) by [Problem 3-5](clrs-3-problems.md#b26)(d). The second term in equation (4.18) is the cost of the internal nodes, which, in the underlying divide-and-conquer algorithm, represents the costs of dividing problems into subproblems and then recombining the subproblems. Since the cost for all the internal nodes at depth <em>j</em> is <em>a</em><sup><em>j</em></sup> <em>f</em> (<em>n</em>/<em>b</em><sup><em>j</em></sup>), the total cost of all internal nodes is

> 校注　原页将单个叶结点的代价印成了 Θ(n^(log\_b a))。根据引理 4.2 的基本情形和图 4.3，单个叶结点的代价是 Θ(1)，全部叶结点的总代价才是 Θ(n^(log\_b a))。本页已据此改排。

<a id="b14"></a>

$$
\sum_{j=0}^{\lfloor\log_b n\rfloor}a^jf\!\left(\frac{n}{b^j}\right)\,.
$$

▪

<a id="b15"></a>

![Figure 4.3 The recursion tree generated by T (n) = aT (n/b) + f (n). The tree is a comp…](../../assets/credC1/fig-4-3-en.svg)

<a id="b16"></a>

<strong>[Figure 4.3](clrs-4-6.md#b15)</strong> The recursion tree generated by <em>T</em> (<em>n</em>) = <em>aT</em> (<em>n</em>/<em>b</em>) + <em>f</em> (<em>n</em>). The tree is a complete <em>a</em>-ary tree with a<sup>⌊log<sub>b</sub> n⌋+1</sup> leaves and height ⌊log<sub><em>b</em></sub> <em>n</em>⌋ + 1. The cost of the nodes at each depth is shown at the right, and their sum is given in equation (4.18).

<a id="b17"></a>

As we’ll see, the three cases of the master theorem depend on the distribution of the total cost across levels of the recursion tree:

<a id="b18"></a>

<strong>Case 1:</strong> The costs increase geometrically from the root to the leaves, growing by a constant factor with each level.

<a id="b19"></a>

<strong>Case 2:</strong> The costs depend on the value of <em>k</em> in the theorem. With <em>k</em> = 0, the costs are equal for each level; with <em>k</em> = 1, the costs grow linearly from the root to the leaves; with <em>k</em> = 2, the growth is quadratic; and in general, the costs grow polynomially in <em>k</em>.

<a id="b20"></a>

<strong>Case 3:</strong> The costs decrease geometrically from the root to the leaves, shrinking by a constant factor with each level.

<a id="b21"></a>

The summation in equation (4.18) describes the cost of the dividing and combining steps in the underlying divide-and-conquer algorithm. The next lemma provides asymptotic bounds on the summation’s growth.

<a id="b22"></a>

> <strong><em>Lemma 4.3</em></strong>

<a id="b23"></a>

Let <em>a</em> &gt; 0 and <em>b</em> &gt; 1 be constants, and let <em>f</em> (<em>n</em>) be a function defined over real numbers <em>n</em> ≥ 1. Then the asymptotic behavior of the function

<a id="b24"></a>

$$
g(n)=\sum_{j=0}^{\lfloor\log_b n\rfloor}a^jf\left(\frac{n}{b^j}\right)\,,\tag{4.19}
$$

<a id="b25"></a>

defined for <em>n</em> ≥ 1, can be characterized as follows:

<a id="b26"></a>

1\. If there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>), then g(n) = O(n<sup>log<sub>b</sub> a</sup>).

<a id="b27"></a>

2\. If there exists a constant <em>k</em> ≥ 0 such that f(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n), then g(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n).

<a id="b28"></a>

3\. If there exists a constant <em>c</em> in the range 0 &lt; <em>c</em> &lt; 1 such that 0 &lt; <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) for all <em>n</em> ≥ 1, then <em>g</em>(<em>n</em>) = Θ(<em>f</em> (<em>n</em>)).

<a id="b29"></a>

<strong><em>Proof</em></strong> For case 1, we have f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>), which implies that f(n/b<sup>j</sup>) = O((n/b<sup>j</sup>)<sup>log<sub>b</sub> a−ϵ</sup>). Substituting into equation (4.19) yields

<a id="b30"></a>

$$
\begin{aligned}g(n)&=\sum_{j=0}^{\lfloor\log_b n\rfloor} a^j O\left(\left(\frac{n}{b^j}\right)^{\log_b a-\epsilon}\right)\\&=O\left(\sum_{j=0}^{\lfloor\log_b n\rfloor} a^j\left(\frac{n}{b^j}\right)^{\log_b a-\epsilon}\right)&&\text{(by Problem 3-5(c), repeatedly)}\\&=O\left(n^{\log_b a-\epsilon}\sum_{j=0}^{\lfloor\log_b n\rfloor}\left(\frac{ab^\epsilon}{b^{\log_b a}}\right)^j\right)\\&=O\left(n^{\log_b a-\epsilon}\sum_{j=0}^{\lfloor\log_b n\rfloor}(b^\epsilon)^j\right)&&\text{(by equation (3.17) on page 66)}\\&=O\left(n^{\log_b a-\epsilon}\left(\frac{b^{\epsilon(\lfloor\log_b n\rfloor+1)}-1}{b^\epsilon-1}\right)\right)&&\text{(by equation (A.6) on page 1142)}\,,\end{aligned}
$$

<a id="b31"></a>

the last series being geometric. Since <em>b</em> and <em>ϵ</em> are constants, the <em>b</em><sup><em>ϵ</em></sup> – 1 denominator doesn’t affect the asymptotic growth of <em>g</em>(<em>n</em>), and neither does the –1 in the numerator. Since b<sup>ϵ(⌊log<sub>b</sub> n⌋+1)</sup> ≤ (b<sup>log<sub>b</sub> n+1</sup>)<sup>ϵ</sup> = b<sup>ϵ</sup>n<sup>ϵ</sup> = O(n<sup>ϵ</sup>), we obtain g(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup> · O(n<sup>ϵ</sup>)) = O(n<sup>log<sub>b</sub> a</sup>), thereby proving case 1.

<a id="b32"></a>

Case 2 assumes that f(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n), from which we can conclude that

$$
\begin{aligned}f\!\left(\frac{n}{b^j}\right)&=\Theta\!\left(\left(\frac{n}{b^j}\right)^{\log_b a}\lg^k\!\left(\frac{n}{b^j}\right)\right)\,.\end{aligned}
$$

 Substituting into equation (4.19) and repeatedly applying [Problem 3-5](clrs-3-problems.md#b26)(c) yields

<a id="b33"></a>

$$
\begin{aligned}g(n)&=\Theta\left(\sum_{j=0}^{\lfloor\log_b n\rfloor} a^j\left(\frac{n}{b^j}\right)^{\log_b a}\lg^k\left(\frac{n}{b^j}\right)\right)\\&=\Theta\left(n^{\log_b a}\sum_{j=0}^{\lfloor\log_b n\rfloor}\frac{a^j}{b^{j\log_b a}}\lg^k\left(\frac{n}{b^j}\right)\right)\\&=\Theta\left(n^{\log_b a}\sum_{j=0}^{\lfloor\log_b n\rfloor}\lg^k\left(\frac{n}{b^j}\right)\right)\\&=\Theta\left(n^{\log_b a}\sum_{j=0}^{\lfloor\log_b n\rfloor}\left(\frac{\log_b\left(\frac{n}{b^j}\right)}{\log_b2}\right)^k\right)&&\text{(by equation (3.19) on page 66)}\\&=\Theta\left(n^{\log_b a}\sum_{j=0}^{\lfloor\log_b n\rfloor}\left(\frac{\log_b n-j}{\log_b2}\right)^k\right)&&\begin{array}{l}\text{(by equations (3.17), (3.18),}\\\text{ and (3.20))}\end{array}\\&=\Theta\left(\frac{n^{\log_b a}}{\log_b^k2}\sum_{j=0}^{\lfloor\log_b n\rfloor}(\log_b n-j)^k\right)\\&=\Theta\left(n^{\log_b a}\sum_{j=0}^{\lfloor\log_b n\rfloor}(\log_b n-j)^k\right)&& (b>1\text{ and }k\text{ are constants})\,.\end{aligned}
$$

<a id="b34"></a>

The summation within the Θ-notation can be bounded from above as follows:

<a id="b35"></a>

$$
\begin{aligned}\sum_{j=0}^{\lfloor\log_b n\rfloor}(\log_b n-j)^k&\le \sum_{j=0}^{\lfloor\log_b n\rfloor}(\lfloor\log_b n\rfloor+1-j)^k\\&=\sum_{j=1}^{\lfloor\log_b n\rfloor+1}j^k&&\text{(reindexing—pages 1143–1144)}\\&=O((\lfloor\log_b n\rfloor+1)^{k+1})&&\text{(by Exercise A.1-5 on page 1144)}\\&=O(\log_b^{k+1}n)&&\text{(by Exercise 3.3-3 on page 70)}\,.\end{aligned}
$$

<a id="b36"></a>

[Exercise 4.6-1](clrs-4-6.md#b74) asks you to show that the summation can similarly be bounded from below by Ω(log<sub>b</sub><sup>k+1</sup> n). Since we have tight upper and lower bounds, the summation is Θ(log<sub>b</sub><sup>k+1</sup> n), from which we can conclude that g(n) = Θ(n<sup>log<sub>b</sub> a</sup> log<sub>b</sub><sup>k+1</sup> n), thereby completing the proof of case 2.

<a id="b37"></a>

For case 3, observe that <em>f</em> (<em>n</em>) appears in the definition (4.19) of <em>g</em>(<em>n</em>) (when <em>j</em> = 0) and that all terms of <em>g</em>(<em>n</em>) are positive. Therefore, we must have <em>g</em>(<em>n</em>) = Ω(<em>f</em> (<em>n</em>)), and it only remains to prove that <em>g</em>(<em>n</em>) = <em>O</em>(<em>f</em> (<em>n</em>)). Performing <em>j</em> iterations of the inequality <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) yields <em>a</em><sup><em>j</em></sup> <em>f</em> (<em>n</em>/<em>b</em><sup><em>j</em></sup>) ≤ <em>c</em><sup><em>j</em></sup> <em>f</em> (<em>n</em>). Substituting into equation (4.19), we obtain

<a id="b38"></a>

$$
\begin{aligned}g(n)&=\sum_{j=0}^{\lfloor\log_b n\rfloor} a^jf\left(\frac{n}{b^j}\right)\\&\le \sum_{j=0}^{\lfloor\log_b n\rfloor} c^jf(n)\\&\le f(n)\sum_{j=0}^{\infty}c^j\\&=f(n)\left(\frac{1}{1-c}\right)&&\text{(by equation (A.7) on page 1142 since }|c|<1)\\&=O(f(n))\,.\end{aligned}
$$

<a id="b39"></a>

Thus, we can conclude that <em>g</em>(<em>n</em>) = Θ(<em>f</em> (<em>n</em>)). With case 3 proved, the entire proof of the lemma is complete. ▪

<a id="b40"></a>

We can now state and prove the continuous master theorem.

<a id="b41"></a>

> <strong><em>Theorem 4.4 (Continuous master theorem)</em></strong>

<a id="b42"></a>

Let <em>a</em> &gt; 0 and <em>b</em> &gt; 1 be constants, and let <em>f</em> (<em>n</em>) be a driving function that is defined and nonnegative on all sufficiently large reals. Define the algorithmic recurrence <em>T</em> (<em>n</em>) on the positive real numbers by

<a id="b43"></a>

$$
T (n) = aT \left(\frac{n}{b}\right) + f (n).
$$

<a id="b44"></a>

Then the asymptotic behavior of <em>T</em> (<em>n</em>) can be characterized as follows:

<a id="b45"></a>

1\. If there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>), then T(n) = Θ(n<sup>log<sub>b</sub> a</sup>).

<a id="b46"></a>

2\. If there exists a constant <em>k</em> ≥ 0 such that $f(n)=\Theta(n^{\log_b a}\allowbreak\lg^k n)$, then $T(n)=\Theta(n^{\log_b a}\allowbreak\lg^{k+1} n)$.

> 校注　原页的条件重复了情况 1 的公式，结论也只印到 T(n) =。按下文情况 2 的证明，若存在常数 k ≥ 0 使 f(n) = Θ(n^(log\_b a) · lg^k n)，则 T(n) = Θ(n^(log\_b a) · lg^(k+1) n)。本页已据此改排。

<a id="b47"></a>

3\. If there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>), and if <em>f</em> (<em>n</em>) additionally satisfies the regularity condition <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) for some constant <em>c</em> &lt; 1 and all sufficiently large <em>n</em>, then <em>T</em> (<em>n</em>) = Θ(<em>f</em> (<em>n</em>)).

<a id="b48"></a>

<strong><em>Proof</em></strong> The idea is to bound the summation (4.18) from [Lemma 4.2](clrs-4-6.md#b6) by applying [Lemma 4.3](clrs-4-6.md#b22). But we must account for [Lemma 4.2](clrs-4-6.md#b6) using a base case for 0 &lt; <em>n</em> &lt; 1, whereas this theorem uses an implicit base case for 0 &lt; <em>n</em> &lt; <em>n</em><sub>0</sub>, where <em>n</em><sub>0</sub> &gt; 0 is an arbitrary threshold constant. Since the recurrence is algorithmic, we can assume that <em>f</em> (<em>n</em>) is defined for <em>n</em> ≥ <em>n</em><sub>0</sub>.

<a id="b49"></a>

For <em>n</em> &gt; 0, let us define two auxiliary functions <em>T</em><sup>′</sup>(<em>n</em>) = <em>T</em> (<em>n</em><sub>0</sub> <em>n</em>) and <em>f</em> <sup>′</sup>(<em>n</em>) = <em>f</em> (<em>n</em><sub>0</sub> <em>n</em>). We have

<a id="b50"></a>

$$
\begin{aligned}T'(n)&=T(n_0n)\\&=\begin{cases}\Theta(1)&\text{if }n_0n<n_0\,,\\aT\left(\frac{n_0n}{b}\right)+f(n_0n)&\text{if }n_0n\ge n_0\end{cases}\\&=\begin{cases}\Theta(1)&\text{if }n<1\,,\\aT'\left(\frac{n}{b}\right)+f'(n)&\text{if }n\ge 1\,.\end{cases}\end{aligned}\tag{4.20}
$$

<a id="b51"></a>

We have obtained a recurrence for <em>T</em> <sup>′</sup>(<em>n</em>) that satisfies the conditions of [Lemma 4.2](clrs-4-6.md#b6), and by that lemma, the solution is

<a id="b52"></a>

$$
T'(n)=\Theta(n^{\log_b a})+\sum_{j=0}^{\lfloor\log_b n\rfloor} a^jf'\left(\frac{n}{b^j}\right)\,.\tag{4.21}
$$

<a id="b53"></a>

To solve <em>T</em> <sup>′</sup>(<em>n</em>), we first need to bound <em>f</em> <sup>′</sup>(<em>n</em>). Let’s examine the individual cases in the theorem.

<a id="b54"></a>

The condition for case 1 is f(n) = O(n<sup>log<sub>b</sub> a−ϵ</sup>) for some constant <em>ϵ</em> &gt; 0. We have

<a id="b55"></a>

$$
\begin{aligned}f'(n)&=f(n_0n)\\&=O((n_0n)^{\log_b a-\epsilon})\\&=O(n^{\log_b a-\epsilon})\,,\end{aligned}
$$

<a id="b56"></a>

since <em>a</em>, <em>b</em>, <em>n</em><sub>0</sub>, and <em>ϵ</em> are all constant. The function <em>f</em> <sup>′</sup>(<em>n</em>) satisfies the conditions of case 1 of [Lemma 4.3](clrs-4-6.md#b22), and the summation in equation (4.18) of [Lemma 4.2](clrs-4-6.md#b6) evaluates to O(n<sup>log<sub>b</sub> a</sup>). Because <em>a</em>, <em>b</em> and <em>n</em><sub>0</sub> are all constants, we have

<a id="b57"></a>

$$
\begin{aligned}T(n)&=T'\left(\frac{n}{n_0}\right)\\&=\Theta\left(\left(\frac{n}{n_0}\right)^{\log_b a}\right)+O\left(\left(\frac{n}{n_0}\right)^{\log_b a}\right)\\&=\Theta(n^{\log_b a})+O(n^{\log_b a})\\&=\Theta(n^{\log_b a})&&\text{(by Problem 3-5(b))}\,,\end{aligned}
$$

<a id="b58"></a>

thereby completing case 1 of the theorem.

<a id="b59"></a>

The condition for case 2 is f(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k</sup> n) for some constant <em>k</em> ≥ 0.

<a id="b60"></a>

We have

<a id="b61"></a>

$$
\begin{aligned}f'(n)&=f(n_0n)\\&=\Theta((n_0n)^{\log_b a}\lg^k(n_0n))\\&=\Theta(n^{\log_b a}\lg^k n)&&\text{(by eliminating the constant terms)}\,.\end{aligned}
$$

<a id="b62"></a>

Similar to the proof of case 1, the function <em>f</em><sup>′</sup>(<em>n</em>) satisfies the conditions of case 2 of [Lemma 4.3](clrs-4-6.md#b22). The summation in equation (4.18) of [Lemma 4.2](clrs-4-6.md#b6) is therefore Θ(n<sup>log<sub>b</sub> a</sup> lg<sup>k+1</sup> n), which implies that

<a id="b63"></a>

$$
\begin{aligned}T(n)&=T'\left(\frac{n}{n_0}\right)\\&=\Theta\left(\left(\frac{n}{n_0}\right)^{\log_b a}\right)+\Theta\left(\left(\frac{n}{n_0}\right)^{\log_b a}\lg^{k+1}\left(\frac{n}{n_0}\right)\right)\\&=\Theta(n^{\log_b a})+\Theta(n^{\log_b a}\lg^{k+1}n)\\&=\Theta(n^{\log_b a}\lg^{k+1}n)&&\text{(by Problem 3-5(c))}\,,\end{aligned}
$$

<a id="b64"></a>

which proves case 2 of the theorem.

<a id="b65"></a>

Finally, the condition for case 3 is f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>) for some constant <em>ϵ</em> &gt; 0 and <em>f</em> (<em>n</em>) additionally satisfies the regularity condition <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) for all <em>n</em> ≥ <em>n</em><sub>0</sub> and some constants <em>c</em> &lt; 1 and <em>n</em><sub>0</sub> &gt; 1. The first part of case 3 is like case 1:

<a id="b66"></a>

$$
\begin{aligned}f'(n)&=f(n_0n)\\&=\Omega((n_0n)^{\log_b a+\epsilon})\\&=\Omega(n^{\log_b a+\epsilon})\,.\end{aligned}
$$

<a id="b67"></a>

Using the definition of <em>f</em> <sup>′</sup>(<em>n</em>) and the fact that <em>n</em><sub>0</sub> <em>n</em> ≥ <em>n</em><sub>0</sub> for all <em>n</em> ≥ 1, we have for <em>n</em> ≥ 1 that

<a id="b68"></a>

$$
\begin{aligned}af'\left(\frac{n}{b}\right)&=af\left(\frac{n_0 n}{b}\right)\\&\le cf(n_0 n)\\&=cf'(n)\,.\end{aligned}
$$

<a id="b69"></a>

Thus <em>f</em> <sup>′</sup>(<em>n</em>) satisfies the requirements for case 3 of [Lemma 4.3](clrs-4-6.md#b22), and the summation in equation (4.18) of [Lemma 4.2](clrs-4-6.md#b6) evaluates to Θ(<em>f</em> <sup>′</sup>(<em>n</em>)), yielding

<a id="b70"></a>

$$
\begin{aligned}T(n)&=T'\left(\frac{n}{n_0}\right)\\&=\Theta\left(\left(\frac{n}{n_0}\right)^{\log_b a}\right)+\Theta\left(f'\left(\frac{n}{n_0}\right)\right)\end{aligned}
$$

<a id="b71"></a>

$$
\begin{aligned}{}&=\Theta\left(f'\left(\frac{n}{n_0}\right)\right)\\&=\Theta(f(n))\,,\end{aligned}
$$

<a id="b72"></a>

which completes the proof of case 3 of the theorem and thus the whole theorem. ▪

<a id="b73"></a>

### Exercises

<a id="b74"></a>

<strong>4.6-1</strong> Show that ∑<sub>j=0</sub><sup>⌊log<sub>b</sub> n⌋</sup> (log<sub>b</sub> n − j)<sup>k</sup> = Ω(log<sub>b</sub><sup>k+1</sup> n).

<a id="b75"></a>

<strong>★ 4.6-2</strong> Show that case 3 of the master theorem is overstated (which is also why case 3 of [Lemma 4.3](clrs-4-6.md#b22) does not require that f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>) in the sense that the regularity condition <em>af</em> (<em>n</em>/<em>b</em>) ≤ <em>cf</em> (<em>n</em>) for some constant <em>c</em> &lt; 1 implies that there exists a constant <em>ϵ</em> &gt; 0 such that f(n) = Ω(n<sup>log<sub>b</sub> a+ϵ</sup>).

<a id="b76"></a>

<strong>★ 4.6-3</strong> For f(n) = Θ(n<sup>log<sub>b</sub> a</sup>/lg n), prove that the summation in equation (4.19) has solution g(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg lg n).

<a id="b77"></a>

Conclude that a master recurrence <em>T</em>(<em>n</em>) using <em>f</em> (<em>n</em>) as its driving function has solution T(n) = Θ(n<sup>log<sub>b</sub> a</sup> lg lg n).
