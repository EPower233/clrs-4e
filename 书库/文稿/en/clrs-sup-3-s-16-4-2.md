# Solution to Exercise 16.4-2

Source page 244 · [中文](../zh/clrs-sup-3-s-16-4-2.md) · [目录](../目录.md)

[Question](clrs-16-4.md#b79)

<a id="b0"></a>

[Theorem 11.6](clrs-11-4.md#b35), [Corollary 11.7](clrs-11-4.md#b46), and [Theorem 11.8](clrs-11-4.md#b50) all require the load factor α to be less than 1. Otherwise, because the number of probes has a fraction 1/(1 − α), the number of probes for inserting and searching could be unbounded.

<a id="b1"></a>

One way to make the amortized cost per insertion (and per deletion) constant would be to double the table size when α exceeds 3/4, still halving the table size when α reduces below 1/4. Use the potential function

<a id="b2"></a>

$$
\Phi(T)=\begin{cases}3\left(T.\mathit{num}-\frac{T.\mathit{size}}{2}\right)&\text{if }\alpha(T)\ge\frac{1}{2},\\\frac{T.\mathit{size}}{2}-T.\mathit{num}&\text{if }\alpha(T)<\frac{1}{2}.\end{cases}
$$

<a id="b3"></a>

When the load factor increases from 1/2 to 3/4, the potential increases from 0 to 3T.size/4, which is enough to pay for copying all (3/4)T.size elements to a new table.

<a id="b4"></a>

Because some insertions require copying all the elements in the hash table, the expected value of the actual cost per insertion is not constant for every insertion.
