# 4.4 The recursion-tree method for solving recurrences

Source pages 144–153 · [中文](../zh/clrs-4-4.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 4.4 用递归树方法求解递归式 · 第 64 页

<a id="b0"></a>

Although you can use the substitution method to prove that a solution to a recurrence is correct, you might have trouble coming up with a good guess. Drawing out a recursion tree, as we did in our analysis of the merge-sort recurrence in [Section 2.3.2](clrs-2-3.md#b25), can help. In a <strong><em>recursion tree</em></strong>, each node represents the cost of a single subproblem somewhere in the set of recursive function invocations. You typically sum the costs within each level of the tree to obtain the per-level costs, and then you sum all the per-level costs to determine the total cost of all levels of the recursion. Sometimes, however, adding up the total cost takes more creativity.

<a id="b1"></a>

A recursion tree is best used to generate intuition for a good guess, which you can then verify by the substitution method. If you are meticulous when drawing out a recursion tree and summing the costs, however, you can use a recursion tree as a direct proof of a solution to a recurrence. But if you use it only to generate a good guess, you can often tolerate a small amount of “sloppiness,” which can simplify the math. When you verify your guess with the substitution method later on, your math should be precise. This section demonstrates how you can use recursion trees to solve recurrences, generate good guesses, and gain intuition for recurrences.

<a id="b2"></a>

### An illustrative example

<a id="b3"></a>

Let’s see how a recursion tree can provide a good guess for an upper-bound solution to the recurrence

<a id="b4"></a>

$$
T(n) = 3T\left(\frac{n}{4}\right) + \Theta (n^{2}).\tag{4.13}
$$

<a id="b5"></a>

[Figure 4.1](clrs-4-4.md#b7) shows how to derive the recursion tree for <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>cn</em><sup>2</sup>, where the constant <em>c</em> &gt; 0 is the upper-bound constant in the Θ(<em>n</em><sup>2</sup>) term. Part (a) of the figure shows <em>T</em> (<em>n</em>), which part (b) expands into an equivalent tree representing the recurrence. The <em>cn</em><sup>2</sup> term at the root represents the cost at the top level of recursion, and the three subtrees of the root represent the costs incurred by the subproblems of size <em>n</em>/4. Part

<a id="b6"></a>

(c) shows this process carried one step further by expanding each node with cost <em>T</em> (<em>n</em>/4) from part (b). The cost for each of the three children of the root is <em>c</em>(<em>n</em>/4)<sup>2</sup>. We continue expanding each node in the tree by breaking it into its constituent parts as determined by the recurrence.

<a id="b7"></a>

![Figure 4.1 Constructing a recursion tree for the recurrence T (n) = 3T (n/4) + cn2. Par…](../../assets/credA/i2768.svg)

<a id="b8"></a>

<strong>[Figure 4.1](clrs-4-4.md#b7)</strong> Constructing a recursion tree for the recurrence <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4) + <em>cn</em><sup>2</sup>. Part <strong>(a)</strong> shows <em>T</em> (<em>n</em>), which progressively expands in <strong>(b)–(d)</strong> to form the recursion tree. The fully expanded tree in <strong>(d)</strong> has height log<sub>4</sub> <em>n</em>.

<a id="b9"></a>

Because subproblem sizes decrease by a factor of 4 every time we go down one level, the recursion must eventually bottom out in a base case where <em>n</em> &lt; <em>n</em><sub>0</sub>. By convention, the base case is <em>T</em> (<em>n</em>) = Θ(1) for <em>n</em> &lt; <em>n</em><sub>0</sub>, where <em>n</em><sub>0</sub> &gt; 0 is any threshold constant sufficiently large that the recurrence is well defined. For the purpose of intuition, however, let’s simplify the math a little. Let’s assume that <em>n</em> is an exact power of 4 and that the base case is <em>T</em> (1) = Θ(1). As it turns out, these assumptions don’t affect the asymptotic solution.

<a id="b10"></a>

What’s the height of the recursion tree? The subproblem size for a node at depth <em>i</em> is <em>n</em>/4<sup><em>i</em></sup>. As we descend the tree from the root, the subproblem size hits <em>n</em> = 1 when <em>n</em>/4<sup><em>i</em></sup> = 1 or, equivalently, when <em>i</em> = log<sub>4</sub> <em>n</em>. Thus, the tree has internal nodes at depths 0, 1, 2, … , log<sub>4</sub> <em>n</em> – 1 and leaves at depth log<sub>4</sub> <em>n</em>.

<a id="b11"></a>

Part (d) of [Figure 4.1](clrs-4-4.md#b7) shows the cost at each level of the tree. Each level has three times as many nodes as the level above, and so the number of nodes at depth <em>i</em> is 3<sup><em>i</em></sup>. Because subproblem sizes reduce by a factor of 4 for each level further from the root, each internal node at depth <em>i</em> = 0, 1, 2, … , log<sub>4</sub> <em>n</em> – 1 has a cost of <em>c</em>(<em>n</em>/4<sup><em>i</em></sup>)<sup>2</sup>. Multiplying, we see that the total cost of all nodes at a given depth <em>i</em> is 3<sup><em>i</em></sup><em>c</em>(<em>n</em>/4<sup><em>i</em></sup>)<sup>2</sup> = (3/16)<sup><em>i</em></sup><em>cn</em><sup>2</sup>. The bottom level, at depth log<sub>4</sub> <em>n</em>, contains 3<sup>log<sub>4</sub> n</sup> = n<sup>log<sub>4</sub> 3</sup> leaves (using equation (3.21) on page 66). Each leaf contributes Θ(1), leading to a total leaf cost of Θ(n<sup>log<sub>4</sub> 3</sup>).

<a id="b12"></a>

Now we add up the costs over all levels to determine the cost for the entire tree:

<a id="b13"></a>

$$
\begin{aligned}T(n)&=cn^2+\frac3{16}cn^2+\left(\frac3{16}\right)^2cn^2+\cdots+\left(\frac3{16}\right)^{\log_4 n}cn^2+\Theta(n^{\log_4 3})\\&=\sum_{i=0}^{\log_4 n}\left(\frac3{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&<\sum_{i=0}^{\infty}\left(\frac3{16}\right)^i cn^2+\Theta(n^{\log_4 3})\\&=\frac{1}{1-\left(\frac{3}{16}\right)}cn^2+\Theta(n^{\log_4 3})\qquad\text{(by equation (A.7) on page 1142)}\\&=\frac{16}{13}cn^2+\Theta(n^{\log_4 3})\\&=O(n^2)\qquad(\Theta(n^{\log_4 3})=O(n^{0.8})=O(n^2))\,.\end{aligned}
$$

<a id="b14"></a>

We’ve derived the guess of <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>) for the original recurrence. In this example, the coefficients of <em>cn</em><sup>2</sup> form a decreasing geometric series. By equation (A.7), the sum of these coefficients is bounded from above by the constant 16/13. Since the root’s contribution to the total cost is <em>cn</em><sup>2</sup>, the cost of the root dominates the total cost of the tree.

<a id="b15"></a>

In fact, if <em>O</em>(<em>n</em><sup>2</sup>) is indeed an upper bound for the recurrence (as we’ll verify in a moment), then it must be a tight bound. Why? The first recursive call contributes a cost of Θ(<em>n</em><sup>2</sup>), and so Ω(<em>n</em><sup>2</sup>) must be a lower bound for the recurrence.

<a id="b16"></a>

Let’s now use the substitution method to verify that our guess is correct, namely, that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup>2</sup>) is an upper bound for the recurrence <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em>/4)+Θ(<em>n</em><sup>2</sup>). We want to show that <em>T</em> (<em>n</em>) ≤ <em>dn</em><sup>2</sup> for some constant <em>d</em> &gt; 0. Using the same constant <em>c</em> &gt; 0 as before, we have

<a id="b17"></a>

$$
\begin{aligned}T (n) &\le 3T \left(\frac{n}{4}\right) + cn^{2}\\&\le 3d\left(\frac{n}{4}\right)^{2} + cn^{2}\\&= {\frac3{16}dn^2+cn^2}\end{aligned}
$$

<a id="b18"></a>

$$
\le  dn^{2},\allowbreak
$$

<a id="b19"></a>

where the last step holds if we choose <em>d</em> ≥ (16/13)<em>c</em>.

<a id="b20"></a>

For the base case of the induction, let <em>n</em><sub>0</sub> &gt; 0 be a sufficiently large threshold constant that the recurrence is well defined when <em>T</em> (<em>n</em>) = Θ(1) for <em>n</em> &lt; <em>n</em><sub>0</sub>. We can pick <em>d</em> large enough that <em>d</em> dominates the constant hidden by the Θ, in which case <em>dn</em><sup>2</sup> ≥ <em>d</em> ≥ <em>T</em> (<em>n</em>) for 1 ≤ <em>n</em> &lt; <em>n</em><sub>0</sub>, completing the proof of the base case.

<a id="b21"></a>

The substitution proof we just saw involves two named constants, <em>c</em> and <em>d</em>. We named <em>c</em> and used it to stand for the upper-bound constant hidden and guaranteed to exist by the Θ-notation. We cannot pick <em>c</em> arbitrarily—it’s given to us—although, for any such <em>c</em>, any constant <em>c</em><sup>′</sup> ≥ <em>c</em> also suffices. We also named <em>d</em>, but we were free to choose any value for it that fit our needs. In this example, the value of <em>d</em> happened to depend on the value of <em>c</em>, which is fine, since <em>d</em> is constant if <em>c</em> is constant.

<a id="b22"></a>

### An irregular example

<a id="b23"></a>

Let’s find an asymptotic upper bound for another, more irregular, example. [Figure 4.2](clrs-4-4.md#b27) shows the recursion tree for the recurrence

<a id="b24"></a>

$$
T(n) = T\left(\frac{n}{3}\right) + T\left(\frac{2n}{3}\right) + \Theta (n).\tag{4.14}
$$

<a id="b25"></a>

This recursion tree is unbalanced, with different root-to-leaf paths having different lengths. Going left at any node produces a subproblem of one-third the size, and going right produces a subproblem of two-thirds the size.

<a id="b26"></a>

Let <em>n</em><sub>0</sub> &gt; 0 be the implicit threshold constant such that <em>T</em>(<em>n</em>) = Θ(1) for 0 &lt; <em>n</em> &lt; <em>n</em><sub>0</sub>, and let <em>c</em> represent the upper-bound constant hidden by the Θ(<em>n</em>) term for <em>n</em> ≥ <em>n</em><sub>0</sub>. There are actually two <em>n</em><sub>0</sub> constants here—one for the threshold in the recurrence, and the other for the threshold in the Θ-notation, so we’ll let <em>n</em><sub>0</sub> be the larger of the two constants.

<a id="b27"></a>

![Figure 4.2 A recursion tree for the recurrence T (n) = T (n/3) + T (2n/3) + cn.](../../assets/clrs/i2784.jpg)

<a id="b28"></a>

<strong>[Figure 4.2](clrs-4-4.md#b27)</strong> A recursion tree for the recurrence <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/3) + <em>T</em> (2<em>n</em>/3) + <em>cn</em>.

<a id="b29"></a>

The height of the tree runs down the right edge of the tree, corresponding to subproblems of sizes <em>n</em>, (2/3)<em>n</em>, (4/9)<em>n</em>, … , Θ(1) with costs bounded by <em>cn</em>, <em>c</em>(2<em>n</em>/3), <em>c</em>(4<em>n</em>/9), … , Θ(1), respectively. We hit the rightmost leaf when (2/3)<sup><em>h</em></sup><em>n</em> &lt; <em>n</em><sub>0</sub> ≤ (2/3)<sup><em>h</em>–1</sup><em>n</em>, which happens when <em>h</em> = ⌊log<sub>3/2</sub>(<em>n</em>/<em>n</em><sub>0</sub>)⌋ + 1 since, applying the floor bounds in equation (3.2) on page 64 with <em>x</em> = log<sub>3/2</sub> (<em>n</em>/<em>n</em><sub>0</sub>), we have (2/3)<sup><em>h</em></sup><em>n</em> = (2/3)<sup>⌊<em>x</em>⌋+1</sup><em>n</em> &lt; (2/3)<sup><em>x</em></sup><em>n</em> = (<em>n</em><sub>0</sub>/<em>n</em>)<em>n</em> = <em>n</em><sub>0</sub> and (2/3)<sup><em>h</em>–1</sup><em>n</em> = (2/3)<sup>⌊<em>x</em>⌋</sup><em>n</em> &gt; (2/3)<sup><em>x</em></sup><em>n</em> = (<em>n</em><sub>0</sub>/<em>n</em>)<em>n</em> = <em>n</em><sub>0</sub>. Thus, the height of the tree is <em>h</em> = Θ(lg <em>n</em>).

<a id="b30"></a>

We’re now in a position to understand the upper bound. Let’s postpone dealing with the leaves for a moment. Summing the costs of internal nodes across each level, we have at most <em>cn</em> per level times the Θ(lg <em>n</em>) tree height for a total cost of <em>O</em>(<em>n</em> lg <em>n</em>) for all internal nodes.

<a id="b31"></a>

It remains to deal with the leaves of the recursion tree, which represent base cases, each costing Θ(1). How many leaves are there? It’s tempting to upper-bound their number by the number of leaves in a complete binary tree of height <em>h</em> = ⌊log<sub>3/2</sub>(<em>n</em>/<em>n</em><sub>0</sub>)⌋ + 1, since the recursion tree is contained within such a complete binary tree. But this approach turns out to give us a poor bound. The complete binary tree has 1 node at the root, 2 nodes at depth 1, and generally 2<sup><em>k</em></sup> nodes at depth <em>k</em>. Since the height is <em>h</em> = ⌊log<sub>3/2</sub> <em>n</em>⌋ + 1, there are 2<sup>h</sup> = 2<sup>⌊log<sub>3/2</sub> n⌋+1</sup> ≤ 2n<sup>log<sub>3/2</sub> 2</sup> leaves in the complete binary tree, which is an upper bound on the number of leaves in the recursion tree. Because the cost of each leaf is Θ(1), this analysis says that the total cost of all leaves in the recursion tree is O(n<sup>log<sub>3/2</sub> 2</sup>) = O(n<sup>1.71</sup>), which is an asymptotically greater bound than the <em>O</em>(<em>n</em> lg <em>n</em>) cost of all internal nodes. In fact, as we’re about to see, this bound is not tight. The cost of all leaves in the recursion tree is <em>O</em>(<em>n</em>)—asymptotically <em>less</em> than <em>O</em>(<em>n</em> lg <em>n</em>). In other words, the cost of the internal nodes dominates the cost of the leaves, not vice versa.

<a id="b32"></a>

Rather than analyzing the leaves, we could quit right now and prove by substitution that <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>). This approach works (see [Exercise 4.4-3](clrs-4-4.md#b47)), but it’s instructive to understand how many leaves this recursion tree has. You may see recurrences for which the cost of leaves dominates the cost of internal nodes, and then you’ll be in better shape if you’ve had some experience analyzing the number of leaves.

<a id="b33"></a>

To figure out how many leaves there really are, let’s write a recurrence <em>L</em>(<em>n</em>) for the number of leaves in the recursion tree for <em>T</em> (<em>n</em>). Since all the leaves in <em>T</em> (<em>n</em>) belong either to the left subtree or the right subtree of the root, we have

<a id="b34"></a>

$$
L(n)=\begin{cases}1&\text{if }n<n_0\,,\\L\left(\frac{n}{3}\right)+L\left(\frac{2n}{3}\right)&\text{if }n\ge n_0\,.\end{cases}\tag{4.15}
$$

<a id="b35"></a>

This recurrence is similar to recurrence (4.14), but it’s missing the Θ(<em>n</em>) term, and it contains an explicit base case. Because this recurrence omits the Θ(<em>n</em>) term, it is much easier to solve. Let’s apply the substitution method to show that it has solution <em>L</em>(<em>n</em>) = <em>O</em>(<em>n</em>). Using the inductive hypothesis <em>L</em>(<em>n</em>) ≤ <em>dn</em> for some constant <em>d</em> &gt; 0, and assuming that the inductive hypothesis holds for all values less than <em>n</em>, we have

<a id="b36"></a>

$$
\begin{aligned}L(n) &= L\left(\frac{n}{3}\right) + L\left(\frac{2n}{3}\right)\\&\le \frac{dn}{3} + 2\frac{(dn)}{3}\\&\le  dn,\allowbreak\end{aligned}
$$

<a id="b37"></a>

which holds for any <em>d</em> &gt; 0. We can now choose <em>d</em> large enough to handle the base case <em>L</em>(<em>n</em>) = 1 for 0 &lt; <em>n</em> &lt; <em>n</em><sub>0</sub>, for which <em>d</em> = 1 suffices, thereby completing the substitution method for the upper bound on leaves. ([Exercise 4.4-2](clrs-4-4.md#b46) asks you to prove that <em>L</em>(<em>n</em>) = Θ(<em>n</em>).)

<a id="b38"></a>

Returning to recurrence (4.14) for <em>T</em> (<em>n</em>), it now becomes apparent that the total cost of leaves over all levels must be <em>L</em>(<em>n</em>) · Θ(1) = Θ(<em>n</em>). Since we have derived the bound of <em>O</em>(<em>n</em> lg <em>n</em>) on the cost of the internal nodes, it follows that the solution to recurrence (4.14) is <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>) + Θ(<em>n</em>) = <em>O</em>(<em>n</em> lg <em>n</em>). ([Exercise 4.4-3](clrs-4-4.md#b47) asks you to prove that <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).)

<a id="b39"></a>

It’s wise to verify any bound obtained with a recursion tree by using the substitution method, especially if you’ve made simplifying assumptions. But another strategy altogether is to use more-powerful mathematics, typically in the form of the master method in the next section (which unfortunately doesn’t apply to recurrence (4.14)) or the Akra-Bazzi method (which does, but requires calculus). Even if you use a powerful method, a recursion tree can improve your intuition for what’s going on beneath the heavy math.

<a id="b40"></a>

### Exercises

<a id="b41"></a>

<strong>4.4-1</strong> For each of the following recurrences, sketch its recursion tree, and guess a good asymptotic upper bound on its solution. Then use the substitution method to verify your answer.

[答案](clrs-sup-3-s-4-4-1.md#b0) · [手册](clrs-sup-2-s-4-4-1.md#b0)

<a id="b42"></a>

<strong><em>a.</em></strong> <em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/2) + <em>n</em><sup>3</sup>.

<a id="b43"></a>

<strong><em>b.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/3) + <em>n</em>.

<a id="b44"></a>

<strong><em>c.</em></strong> <em>T</em> (<em>n</em>) = 4<em>T</em> (<em>n</em>/2) + <em>n</em>.

<a id="b45"></a>

<strong><em>d.</em></strong> <em>T</em> (<em>n</em>) = 3<em>T</em> (<em>n</em> – 1) + 1.

<a id="b46"></a>

<strong>4.4-2</strong> Use the substitution method to prove that recurrence (4.15) has the asymptotic lower bound <em>L</em>(<em>n</em>) = Ω(<em>n</em>). Conclude that <em>L</em>(<em>n</em>) = Θ(<em>n</em>).

[答案](clrs-sup-3-s-4-4-2.md#b0) · [手册](clrs-sup-2-s-4-4-2.md#b0)

<a id="b47"></a>

<strong>4.4-3</strong> Use the substitution method to prove that recurrence (4.14) has the solution <em>T</em> (<em>n</em>) = Ω(<em>n</em> lg <em>n</em>). Conclude that <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>).

[答案](clrs-sup-3-s-4-4-3.md#b0) · [手册](clrs-sup-2-s-4-4-3.md#b0)

<a id="b48"></a>

<strong>4.4-4</strong> Use a recursion tree to justify a good guess for the solution to the recurrence <em>T</em> (<em>n</em>) = <em>T</em> (<em>αn</em>)+<em>T</em> ((1–<em>α</em>)<em>n</em>)+Θ(<em>n</em>), where <em>α</em> is a constant in the range 0 &lt; <em>α</em> &lt; 1.

[答案](clrs-sup-3-s-4-4-4.md#b0) · [手册](clrs-sup-2-s-4-4-4.md#b0)
