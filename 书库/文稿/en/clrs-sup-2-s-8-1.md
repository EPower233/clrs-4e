# Solution to Problem 8-1

Source pages 184–186 · [中文](../zh/clrs-sup-2-s-8-1.md) · [目录](../目录.md)

[Question](clrs-8-problems.md#b0)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong><em>a.</em></strong> For a comparison algorithm A to sort, no two input permutations can reach the same leaf of the decision tree, so that there must be at least n! leaves reached in T<sub>A</sub>, one for each possible input permutation. Since A is a deterministic algorithm, it must always reach the same leaf when given a particular permutation as input, so at most n! leaves are reached (one for each permutation). Therefore exactly n! leaves are reached, one for each input permutation.

<a id="b2"></a>

These n! leaves will each have probability 1/n!, since each of the n! possible permutations is the input with the probability 1/n!. Any remaining leaves will have probability 0, since they are not reached for any input.

<a id="b3"></a>

Without loss of generality, we can assume for the rest of this problem that paths leading only to 0-probability leaves aren’t in the tree, since they cannot affect the running time of the sort. That is, we can assume that T<sub>A</sub> consists of only the n! leaves labeled 1/n! and their ancestors.

<a id="b4"></a>

<strong><em>b.</em></strong> If k &gt; 1, then the root of T is not a leaf. All of T’s leaves must be leaves in LT and RT. Since every leaf at depth h in LT or RT has depth h + 1 in T, D(T) must be the sum of D(LT), D(RT), and k, the total number of leaves. To prove this last assertion, let d<sub>T</sub>(x) = depth of node x in tree T. Then,

<a id="b5"></a>

$$
\begin{aligned}D(T)&=\sum_{x\in\mathrm{leaves}(T)}d_T(x)\\ &=\sum_{x\in\mathrm{leaves}(LT)}d_T(x)+\sum_{x\in\mathrm{leaves}(RT)}d_T(x)\\ &=\sum_{x\in\mathrm{leaves}(LT)}(d_{LT}(x)+1)+\sum_{x\in\mathrm{leaves}(RT)}(d_{RT}(x)+1)\\ &=\sum_{x\in\mathrm{leaves}(LT)}d_{LT}(x)+\sum_{x\in\mathrm{leaves}(RT)}d_{RT}(x)+\sum_{x\in\mathrm{leaves}(T)}1\\ &=D(LT)+D(RT)+k.\end{aligned}
$$

<a id="b6"></a>

<strong><em>c.</em></strong> To show that d(k) = min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1}, we will show separately that d(k) ≤ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1} and

<a id="b7"></a>

$$
d(k) \ge  \min  \{ d(i) + d(k - i) + k: 1 \le  i \le  k - 1\} .
$$

<a id="b8"></a>

- We show that d(k) ≤ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1} by showing that d(k) ≤ d(i)+d(k −i)+k for i = 1, 2, …, k −1. By [Exercise B.5-4](clrs-b-5.md#b49), there are full binary trees with i leaves for any i from 1 to k − 1. Therefore, we can create decision trees LT with i leaves and RT with k − i leaves such that D(LT) = d(i) and D(RT) = d(k − i). Construct T such that LT and RT are the left and right subtrees of T’s root, respectively. Then

<a id="b9"></a>

$$
d(k)
$$

<a id="b10"></a>

$$
\le D(T)
$$

(by definition of d as minimum D(T) value)

<a id="b11"></a>

$$
=D(LT)+D(RT)+k
$$

(by part (b))

<a id="b12"></a>

$$
=d(i)+d(k-i)+k
$$

(by choice of LT and RT).

<a id="b13"></a>

- We show that d(k) ≥ min {d(i) + d(k − i) + k: 1 ≤ i ≤ k − 1} by showing that d(k) ≥ d(i) + d(k − i) + k, for some i in {1, 2, …, k − 1}. Take the tree T with k leaves such that D(T) = d(k), let LT and RT be T’s left and right subtree, respectively, and let i be the number of leaves in LT. Then k − i is the number of leaves in RT and

<a id="b14"></a>

$$
d(k)
$$

<a id="b15"></a>

$$
=D(T)
$$

(by choice of T)

<a id="b16"></a>

$$
=D(LT)+D(RT)+k
$$

(by part (b))

<a id="b17"></a>

$$
\ge d(i)+d(k-i)+k
$$

(by definition of d as minimum D(T) value).

<a id="b18"></a>

Neither i nor k − i can be 0 (and hence 1 ≤ i ≤ k − 1), since if one of these were 0, either LT or RT would contain all k leaves of T. The root of T would have only one child, so that T would not be a full binary tree and hence not a decision tree.

<a id="b19"></a>

<strong><em>d.</em></strong> Let f<sub>k</sub>(i) = i lg i + (k − i) lg(k − i). To find the value of i that minimizes f<sub>k</sub>, find the i for which the derivative of f<sub>k</sub> with respect to i is 0:

<a id="b20"></a>

$$
\begin{aligned}f'_k(i)&=\frac{d}{di}\left(\frac{i\ln i+(k-i)\ln(k-i)}{\ln 2}\right)\\&=\frac{\ln i+1-\ln(k-i)-1}{\ln 2}\\&=\frac{\ln i-\ln(k-i)}{\ln 2}\end{aligned}
$$

<a id="b21"></a>

is 0 at i = k/2. To verify that this is indeed a minimum (not a maximum), check that the second derivative of f<sub>k</sub> is positive at i = k/2:

<a id="b22"></a>

$$
\begin{aligned}f_k''(i)&=\frac d{di}\left(\frac{\ln i-\ln(k-i)}{\ln 2}\right)\\ &=\frac1{\ln 2}\left(\frac1i+\frac1{k-i}\right).\\[4pt] f_k''\left(\frac{k}{2}\right)&=\frac1{\ln 2}\left(\frac2k+\frac2k\right)\\ &=\frac1{\ln 2}\cdot\frac4k\end{aligned}
$$

<a id="b23"></a>

$$
>0
$$

(since k &gt; 1) .

<a id="b24"></a>

Now we use substitution to prove d(k) = Ω(kb lg k). The base case of the induction is satisfied because d(1) ≥ 0 = c ⋅ 1 ⋅ lg 1 for any constant c. For the inductive step, assume that d(i) ≥ ci lg i for 1 ≤ i ≤ k − 1, where c is some constant to be determined:

<a id="b25"></a>

$$
\begin{aligned}d(k)&=\min\{d(i)+d(k-i)+k:1\le i\le k-1\}\\ &\ge\min\{c(i\lg i+(k-i)\lg(k-i))+k:1\le i\le k-1\}\\ &=c\left(\frac k2\lg\frac k2+\left(k-\frac k2\right)\lg\left(k-\frac k2\right)\right)+k\\ &=ck\lg\left(\frac k2\right)+k\\ &=c(k\lg k-k)+k\end{aligned}
$$

<a id="b26"></a>

$$
\begin{aligned}&=ck\lg k+(k-ck)\\&\ge ck\lg k\quad\text{if }c\le1,\end{aligned}
$$

<a id="b27"></a>

and so d(k) = Ω(k lg k).

<a id="b28"></a>

<strong><em>e.</em></strong> Using the result of part (d) and the fact that T<sub>A</sub> (as modified in our solution to part (a)) has n! leaves, we can conclude that

<a id="b29"></a>

$$
D(T_{A}) \ge  d(n!) = \Omega (n! \lg (n!)).
$$

<a id="b30"></a>

D(T<sub>A</sub>) is the sum of the decision-tree path lengths for sorting all input permutations, and the path lengths are proportional to the run time. Since the n! permutations have equal probability 1/n!, the expected time to sort n random elements (one input permutation) is the total time for all permutations divided by n!:

<a id="b31"></a>

$$
\frac{\Omega(n!\lg(n!))}{n!}=\Omega(\lg(n!))=\Omega(n\lg n).
$$

<a id="b32"></a>

<strong><em>f.</em></strong> We will show how to modify a randomized decision tree (algorithm) to define a deterministic decision tree (algorithm) that is at least as good as the randomized one in terms of the average number of comparisons.

<a id="b33"></a>

At each randomized node, pick the child with the smallest subtree (the subtree with the smallest average number of comparisons on a path to a leaf). Delete all the other children of the randomized node and splice out the randomized node itself.

<a id="b34"></a>

The deterministic algorithm corresponding to this modified tree still works, because the randomized algorithm worked no matter which path was taken from each randomized node.

<a id="b35"></a>

The average number of comparisons for the modified algorithm is no larger than the average number for the original randomized tree, since we discarded the higher-average subtrees in each case. In particular, each time we splice out a randomized node, we leave the overall average less than or equal to what it was, because

<a id="b36"></a>

- the same set of input permutations reaches the modified subtree as before, but those inputs are handled in less than or equal to average time than before, and

<a id="b37"></a>

- the rest of the tree is unmodified.

<a id="b38"></a>

The randomized algorithm thus takes at least as much time on average as the corresponding deterministic one. (We’ve shown that the average-case running time for a deterministic comparison sort is Ω(n lg n), hence the expected time for a randomized comparison sort is also Ω(n lg n).)
