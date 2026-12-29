# Solution to Problem 11-2

Source pages 147–148 · [中文](../zh/clrs-sup-3-s-11-2.md) · [目录](../目录.md)

[Question](clrs-11-problems.md#b7)

<a id="b0"></a>

<strong><em>a.</em></strong> Store the n elements in an array. Preprocess by using an in-place sorting algorithm to sort the elements in the array. Either insertion sort or heapsort works for preprocessing. Then, `SEARCH` is just binary search, taking O(lg n) worst-case time.

<a id="b1"></a>

<strong><em>b.</em></strong> Recall that the average unsuccessful search time for independent uniform permutation hashing is no more than 1/(1 − α), where α = n/m is the load factor of the hash table. We require

<a id="b2"></a>

$$
\frac1{1-\frac{n}{m}}\le c\lg n
$$

<a id="b3"></a>

for some positive constant c, which is equivalent to

<a id="b4"></a>

$$
m\ge\frac{cn\lg n}{c\lg n-1}.
$$

<a id="b5"></a>

We now bound m − n from below by

<a id="b6"></a>

$$
\begin{aligned}m-n&\ge\frac{cn\lg n}{c\lg n-1}-n\\&=\frac{n}{c\lg n-1}\\&=\Omega\left(\frac{n}{\lg n}\right).\end{aligned}
$$
