# Solution to Exercise 5.2-5

Source pages 116–117 · [中文](../zh/clrs-sup-2-s-5-2-5.md) · [目录](../目录.md)

[Question](clrs-5-2.md#b44)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Another way to think of the hat-check problem is that we want to determine the expected number of fixed points in a random permutation. (A <strong><em>fixed point</em></strong> of a permutation π is a value i for which π(i) = i.) We could enumerate all n! permutations, count the total number of fixed points, and divide by n! to determine the average number of fixed points per permutation. This would be a painstaking process, and the answer would turn out to be 1. We can use indicator random variables, however, to arrive at the same answer much more easily.

<a id="b2"></a>

Define a random variable X that equals the number of customers that get back their own hat, so that we want to compute E \[X\].

<a id="b3"></a>

For i = 1, 2, …, n, define the indicator random variable X<sub>i</sub> = I {customer i gets back his own hat}.

<a id="b4"></a>

Then X = X<sub>1</sub> + X<sub>2</sub> + ⋯ + X<sub>n</sub>.

<a id="b5"></a>

Since the ordering of hats is random, each customer has a probability of 1/n of getting back their own hat. In other words, Pr {X<sub>i</sub> = 1} = 1/n, which, by [Lemma 5.1](clrs-5-2.md#b7), implies that E \[X<sub>i</sub>\] = 1/n.

<a id="b6"></a>

Thus,

<a id="b7"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^n X_i\right]\\&=\sum_{i=1}^n\mathrm E[X_i]\qquad\text{(linearity of expectation)}\\&=\sum_{i=1}^n\frac{1}{n}\end{aligned}
$$

<a id="b8"></a>

$$
= 1,\allowbreak
$$

<a id="b9"></a>

and so we expect that exactly 1 customer gets back their own hat.

<a id="b10"></a>

Note that this is a situation in which the indicator random variables are <em>not</em> independent. For example, if n = 2 and X<sub>1</sub> = 1, then X<sub>2</sub> must also equal 1. Conversely, if n = 2 and X<sub>1</sub> = 0, then X<sub>2</sub> must also equal 0. Despite the dependence, Pr {X<sub>i</sub> = 1} = 1/n for all i, and linearity of expectation holds. Thus, we can use the technique of indicator random variables even in the presence of dependence.
