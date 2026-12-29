# Solution to Exercise 11.3-5

Source pages 145–146 · [中文](../zh/clrs-sup-3-s-11-3-5.md) · [目录](../目录.md)

[Question](clrs-11-3.md#b108)

<a id="b0"></a>

Let q = |Q| and u = |U |. We start by showing that the total number of collisions is minimized by a hash function that maps u/q elements of U to each of the q values in Q. For a given hash function, let u<sub>j</sub> be the number of elements that map to j ∈ Q. We have $u=\sum_{j\in Q}u_{j}$. We also have that the number of collisions for a given value of j ∈ Q is $\binom{u_j}{2}=u_j(u_j-1)/2$.

<a id="b1"></a>

#### Lemma

<a id="b2"></a>

The total number of collisions is minimized when u<sub>j</sub> = u/q for each j ∈ Q.

<a id="b3"></a>

<strong><em>Proof</em></strong> If u<sub>j</sub> ≤ u/q, let us call j <strong><em>underloaded</em></strong>, and if u<sub>j</sub> ≥ u/q, let us call j <strong><em>overloaded</em></strong>. Consider an unbalanced situation in which u<sub>j</sub> ≠ u/q for at least one value j ∈ Q. We can think of converting a balanced situation in which all u<sub>j</sub> equal u/q into the unbalanced situation by repeatedly moving an element that maps to an underloaded value to map instead to an overloaded value. (If you think of the values of Q as representing buckets, we are repeatedly moving elements from buckets containing at most u/q elements to buckets containing at least u/q elements.)

<a id="b4"></a>

We now show that each such move increases the number of collisions, so that all the moves together must increase the number of collisions. Suppose that we move an element from an underloaded value j to an overloaded value k, and we leave all other elements alone. Because j is underloaded and k is overloaded, u<sub>j</sub> ≤ u/q ≤ u<sub>k</sub>. Considering just the collisions for values j and k, we have u<sub>j</sub>(u<sub>j</sub> − 1)/2 + u<sub>k</sub>(u<sub>k</sub> − 1)/2 collisions before the move and (u<sub>j</sub> − 1)(u<sub>j</sub> − 2)/2 + (u<sub>k</sub> + 1)u<sub>k</sub>/2 collisions afterward. We wish to show that u<sub>j</sub>(u<sub>j</sub> − 1)/2 + u<sub>k</sub>(u<sub>k</sub> − 1)/2 &lt; (u<sub>j</sub> − 1)(u<sub>j</sub> − 2)/2 + (u<sub>k</sub> + 1)u<sub>k</sub>/2. We have the following sequence of equivalent inequalities:

<a id="b5"></a>

$$
\begin{aligned}u_j&<u_k+1\\ 2u_j&<2u_k+2\\ -u_k&<u_k-2u_j+2\\ u_j^2-u_j+u_k^2-u_k&<u_j^2-3u_j+2+u_k^2+u_k\\ u_j(u_j-1)+u_k(u_k-1)&<(u_j-1)(u_j-2)+(u_k+1)u_k\\ \frac{u_j(u_j-1)}{2}+\frac{u_k(u_k-1)}{2}&<\frac{(u_j-1)(u_j-2)}{2}+\frac{(u_k+1)u_k}{2}.\end{aligned}
$$

<a id="b6"></a>

Thus, each move increases the number of collisions. We conclude that the number of collisions is minimized when u<sub>j</sub> = u/q for each j ∈ Q. ∎

<a id="b7"></a>

By the above lemma, for any hash function, the total number of collisions must be at least q(u/q)(u/q − 1)/2. The number of pairs of distinct elements is $\binom{u}{2}=$ u(u − 1)/2. Thus, the number of collisions per pair of distinct elements must be at least

<a id="b8"></a>

$$
\begin{aligned}\frac{\frac{q\left(\frac{u}{q}\right)\left(\frac{u}{q}-1\right)}{2}}{\frac{u(u-1)}{2}}&=\frac{\frac{u}{q}-1}{u-1}\\&>\frac{\frac{u}{q}-1}{u}\\&=\frac{1}{q}-\frac{1}{u}.\end{aligned}
$$

<a id="b9"></a>

Thus, the bound ϵ on the probability of a collision for any pair of distinct elements can be no less than 1/q − 1/u = 1/ |Q| − 1/ |U |.
