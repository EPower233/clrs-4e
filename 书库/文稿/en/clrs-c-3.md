# C.3 Discrete random variables

Source pages 1529–1536 · [中文](../zh/clrs-c-3.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.3 离散随机变量 · 第 714 页

<a id="b0"></a>

A <strong><em>(discrete) random variable</em></strong> <em>X</em> is a function from a finite or countably infinite sample space <em>S</em> to the real numbers. It associates a real number with each possible outcome of an experiment, which allows us to work with the probability distribution induced on the resulting set of numbers. Random variables can also be defined for uncountably infinite sample spaces, but they raise technical issues that are unnecessary to address for our purposes. Therefore we’ll assume that random variables are discrete.

<a id="b1"></a>

For a random variable <em>X</em> and a real number <em>x</em>, we define the event <em>X</em> = <em>x</em> to be {<em>s</em> ∈ <em>S</em> : <em>X</em>(<em>s</em>) = <em>x</em>}, and thus

<a id="b2"></a>

$$
\Pr\{X=x\}=\sum_{s\in S:X(s)=x}\Pr\{s\}.
$$

<a id="b3"></a>

The function

<a id="b4"></a>

$$
f(x) = \Pr  \{ X = x\}
$$

<a id="b5"></a>

is the <strong><em>probability density function</em></strong> of the random variable <em>X</em>. From the probability axioms, Pr {<em>X</em> = <em>x</em>} ≥ 0 and ∑<sub><em>x</em></sub> Pr {<em>X</em> = <em>x</em>} = 1.

<a id="b6"></a>

As an example, consider the experiment of rolling a pair of ordinary, 6-sided dice. There are 36 possible outcomes in the sample space. Assume that the probability distribution is uniform, so that each outcome <em>s</em> ∈ <em>S</em> is equally likely: Pr {<em>s</em>} = 1/36. Define the random variable <em>X</em> to be the <em>maximum</em> of the two values showing on the dice. We have Pr {<em>X</em> = 3} = 5/36, since <em>X</em> assigns a value of 3 to 5 of the 36 possible outcomes, namely, (1, 3), (2, 3), (3, 3), (3, 2), and (3, 1).

<a id="b7"></a>

We can define several random variables on the same sample space. If <em>X</em> and <em>Y</em> are random variables, the function

<a id="b8"></a>

$$
f(x,y)=\Pr\{X=x\ \text{and}\ Y=y\}
$$

<a id="b9"></a>

is the <strong><em>joint probability density function</em></strong> of <em>X</em> and <em>Y</em>. For a fixed value <em>y</em>,

<a id="b10"></a>

$$
\Pr\{Y=y\}=\sum_x\Pr\{X=x\text{ and }Y=y\},
$$

<a id="b11"></a>

and similarly, for a fixed value <em>x</em>,

<a id="b12"></a>

$$
\Pr\{X=x\}=\sum_y\Pr\{X=x\text{ and }Y=y\}.
$$

<a id="b13"></a>

Using the definition (C.16) of conditional probability on page 1187, we have

<a id="b14"></a>

$$
\Pr\{X=x\mid Y=y\}=\frac{\Pr\{X=x\text{ and }Y=y\}}{\Pr\{Y=y\}}.
$$

<a id="b15"></a>

We define two random variables <em>X</em> and <em>Y</em> to be <strong><em>independent</em></strong> if for all <em>x</em> and <em>y</em>, the events <em>X</em> = <em>x</em> and <em>Y</em> = <em>y</em> are independent or, equivalently, if for all <em>x</em> and <em>y</em>, we have Pr {<em>X</em> = <em>x</em> and <em>Y</em> = <em>y</em>} = Pr {<em>X</em> = <em>x</em>} Pr {<em>Y</em> = <em>y</em>}.

<a id="b16"></a>

Given a set of random variables defined over the same sample space, we can define new random variables as sums, products, or other functions of the original variables.

<a id="b17"></a>

### Expected value of a random variable

<a id="b18"></a>

The simplest, and often the most useful, summary of the distribution of a random variable is the “average” of the values it takes on. The <strong><em>expected value</em></strong> (or, synonymously, <strong><em>expectation</em></strong> or <strong><em>mean</em></strong>) of a discrete random variable <em>X</em> is

<a id="b19"></a>

<math displaystyle="true"><mi mathvariant="normal">E</mi><mo stretchy="false" lspace="0" rspace="0">[</mo><mi>X</mi><mo stretchy="false" lspace="0" rspace="0">]</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mi>x</mi></munder><mi>x</mi><mo>·</mo><mi mathvariant="normal">Pr</mi><mo stretchy="false" lspace="0" rspace="0">{</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo stretchy="false" lspace="0" rspace="0">}</mo><mo>,</mo></math>(C.23)

<a id="b20"></a>

which is well defined if the sum is finite or converges absolutely. Sometimes the expectation of <em>X</em> is denoted by <em>μ</em><sub><em>X</em></sub> or, when the random variable is apparent from context, simply by <em>μ</em>.

<a id="b21"></a>

Consider a game in which you flip two fair coins. You earn $3 for each head but lose $2 for each tail. The expected value of the random variable <em>X</em> representing your earnings is

<a id="b22"></a>

$$
\begin{aligned}E[X] &= 6 \cdot  \Pr  \{ 2 H's\}  + 1 \cdot  \Pr  \{ 1 H,\allowbreak  1 T\}  - 4 \cdot  \Pr  \{ 2 T's\}\\&= 6 \cdot \left(\frac{1}{4}\right) + 1 \cdot \left(\frac{1}{2}\right) - 4 \cdot \left(\frac{1}{4}\right)\\&= 1.\end{aligned}
$$

<a id="b23"></a>

<strong><em>Linearity of expectation</em></strong> says that the expectation of the sum of two random variables is the sum of their expectations, that is,

<a id="b24"></a>

$$
E[X + Y] = E[X] + E[Y],\allowbreak \tag{C.24}
$$

<a id="b25"></a>

whenever E\[<em>X</em>\] and E\[<em>Y</em>\] are defined. Linearity of expectation applies to a broad range of situations, holding even when <em>X</em> and <em>Y</em> are not independent. It also extends to finite and absolutely convergent summations of expectations. Linearity of expectation is the key property that enables us to perform probabilistic analyses by using indicator random variables (see [Section 5.2](clrs-5-2.md)).

<a id="b26"></a>

If <em>X</em> is any random variable, any function <em>g</em>(<em>x</em>) defines a new random variable <em>g</em>(<em>X</em>). If the expectation of <em>g</em>(<em>X</em>) is defined, then

<a id="b27"></a>

$$
\mathrm E\,[g(X)]=\sum_x g(x)\cdot\Pr\{X=x\}.
$$

<a id="b28"></a>

Letting <em>g</em>(<em>x</em>) = <em>ax</em>, we have for any constant <em>a</em>,

<a id="b29"></a>

$$
E[aX] = a E[X].\tag{C.25}
$$

<a id="b30"></a>

Consequently, expectations are linear: for any two random variables <em>X</em> and <em>Y</em> and any constant <em>a</em>,

<a id="b31"></a>

$$
E[aX + Y] = a E[X] + E[Y].\tag{C.26}
$$

<a id="b32"></a>

When two random variables <em>X</em> and <em>Y</em> are independent and each has a defined expectation,

<a id="b33"></a>

$$
\begin{aligned}\mathrm E\,[XY]&=\sum_x\sum_y xy\cdot\Pr\{X=x\text{ and }Y=y\}\\&=\sum_x\sum_y xy\cdot\Pr\{X=x\}\Pr\{Y=y\}&&\text{(by independence of }X\text{ and }Y\text{)}\\&=\left(\sum_x x\cdot\Pr\{X=x\}\right)\left(\sum_y y\cdot\Pr\{Y=y\}\right)\\&=\mathrm E\,[X]\,\mathrm E\,[Y]&&\text{(by equation (C.23))}.\end{aligned}
$$

<a id="b34"></a>

In general, when <em>n</em> random variables <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>, … , <em>X</em><sub><em>n</em></sub> are mutually independent,

<a id="b35"></a>

$$
E[X_{1}X_{2} \cdots  X_{n}] = E[X_{1}] E[X_{2}] \cdots  E[X_{n}].\tag{C.27}
$$

<a id="b36"></a>

When a random variable <em>X</em> takes on values from the set of natural numbers ℕ = {0, 1, 2, …}, we have a nice formula for its expectation:

<a id="b37"></a>

$$
\begin{aligned}\mathrm E\,[X]&=\sum_{i=0}^\infty i\cdot\Pr\{X=i\}\\&=\sum_{i=0}^\infty i\cdot(\Pr\{X\ge i\}-\Pr\{X\ge i+1\})\\&=\sum_{i=1}^\infty\Pr\{X\ge i\},\end{aligned}\tag{C.28}
$$

<a id="b38"></a>

since each term Pr {<em>X</em> ≥ <em>i</em>} is added in <em>i</em> times and subtracted out <em>i</em> − 1 times (except Pr {<em>X</em> ≥ 0}, which is added in 0 times and not subtracted out at all).

<a id="b39"></a>

A function <em>f</em>(<em>x</em>) is <strong><em>convex</em></strong> if

<a id="b40"></a>

$$
f(\lambda x + (1 - \lambda )y) \le  \lambda f(x) + (1 - \lambda ) f(y)\tag{C.29}
$$

<a id="b41"></a>

for all <em>x</em> and <em>y</em> and for all 0 ≤ <em>λ</em> ≤ 1. <strong><em>Jensen’s inequality</em></strong> says that when a convex function <em>f</em>(<em>x</em>) is applied to a random variable <em>X</em>,

<a id="b42"></a>

$$
E[f(X)] \ge  f(E[X]),\allowbreak \tag{C.30}
$$

<a id="b43"></a>

provided that the expectations exist and are finite.

<a id="b44"></a>

### Variance and standard deviation

<a id="b45"></a>

The expected value of a random variable does not express how “spread out” the variable’s values are. For example, consider random variables <em>X</em> and <em>Y</em> for which Pr {<em>X</em> = 1/4} = Pr {<em>X</em> = 3/4} = 1/2 and Pr {<em>Y</em> = 0} = Pr {<em>Y</em> = 1} = 1/2. Then both E\[<em>X</em>\] and E\[<em>Y</em>\] are 1/2, yet the actual values taken on by <em>Y</em> are further from the mean than the actual values taken on by <em>X</em>.

<a id="b46"></a>

The notion of variance mathematically expresses how far from the mean a random variable’s values are likely to be. The <strong><em>variance</em></strong> of a random variable <em>X</em> with mean E\[<em>X</em>\] is

<a id="b47"></a>

$$
\mathrm{Var}[X] = E[(X - E[X])^{2}]
$$



$$
= E[X^{2} - 2X E[X] + E^{2}[X]]
$$



$$
= E[X^{2}] - 2 E[X E[X]] + E^{2}[X]
$$



$$
= E[X^{2}] - 2 E^{2}[X] + E^{2}[X]
$$



$$
= E[X^{2}] - E^{2}[X].\tag{C.31}
$$

<a id="b48"></a>

To justify the equation E\[E<sup>2</sup>\[<em>X</em>\]\] = E<sup>2</sup>\[<em>X</em>\], note that because E\[<em>X</em>\] is a real number and not a random variable, so is E<sup>2</sup>\[<em>X</em>\]. The equation E\[<em>X</em>E\[<em>X</em>\]\] = E<sup>2</sup>\[<em>X</em>\] follows from equation (C.25), with <em>a</em> = E\[<em>X</em>\]. Rewriting equation (C.31) yields an expression for the expectation of the square of a random variable:

<a id="b49"></a>

$$
E[X^{2}] = \mathrm{Var}[X] + E^{2}[X].\tag{C.32}
$$

<a id="b50"></a>

The variance of a random variable <em>X</em> and the variance of <em>aX</em> are related (see [Exercise C.3-10](clrs-c-3.md#b70)): Var\[<em>aX</em>\] = <em>a</em><sup>2</sup>Var\[<em>X</em>\].

<a id="b51"></a>

When <em>X</em> and <em>Y</em> are independent random variables,

<a id="b52"></a>

$$
\operatorname{Var}[X+Y]=\operatorname{Var}[X]+\operatorname{Var}[Y].
$$

<a id="b53"></a>

In general, if <em>n</em> random variables <em>X</em><sub>1</sub>, <em>X</em><sub>2</sub>, … , <em>X</em><sub><em>n</em></sub> are pairwise independent, then

<a id="b54"></a>

$$
\operatorname{Var}\left[\sum_{i=1}^n X_i\right]=\sum_{i=1}^n\operatorname{Var}[X_i].\tag{C.33}
$$

<a id="b55"></a>

The <strong><em>standard deviation</em></strong> of a random variable <em>X</em> is the nonnegative square root of the variance of <em>X</em>. The standard deviation of a random variable <em>X</em> is sometimes denoted <em>σ</em><sub><em>X</em></sub> or simply <em>σ</em> when the random variable <em>X</em> is understood from context. With this notation, the variance of <em>X</em> is denoted <em>σ</em><sup>2</sup>.

<a id="b56"></a>

### Exercises

<a id="b57"></a>

<strong>C.3-1</strong> You roll two ordinary, 6-sided dice. What is the expectation of the sum of the two values showing? What is the expectation of the maximum of the two values showing?

<a id="b58"></a>

<strong>C.3-2</strong> An array <em>A</em>\[1 : <em>n</em>\] contains <em>n</em> distinct numbers that are randomly ordered, with each permutation of the <em>n</em> numbers being equally likely. What is the expectation of the index of the maximum element in the array? What is the expectation of the index of the minimum element in the array?

<a id="b59"></a>

<strong>C.3-3</strong> A carnival game consists of three dice in a cage. A player can bet a dollar on any of the numbers 1 through 6. The cage is shaken, and the payoff is as follows. If the player’s number doesn’t appear on any of the dice, the player loses the dollar. Otherwise, if the player’s number appears on exactly <em>k</em> of the three dice, for <em>k</em> = 1, 2, 3, the player keeps the dollar and wins <em>k</em> more dollars. What is the expected gain from playing the carnival game once?

<a id="b60"></a>

<strong>C.3-4</strong> Argue that if <em>X</em> and <em>Y</em> are nonnegative random variables, then

<a id="b61"></a>

$$
E[\max  \{ X,\allowbreak  Y\} ] \le  E[X] + E[Y].
$$

<a id="b62"></a>

<strong>★ C.3-5</strong> Let <em>X</em> and <em>Y</em> be independent random variables. Prove that <em>f</em>(<em>X</em>) and <em>g</em>(<em>Y</em>) are independent for any choice of functions <em>f</em> and <em>g</em>.

<a id="b63"></a>

<strong>★ C.3-6</strong> Let <em>X</em> be a nonnegative random variable, and suppose that E\[<em>X</em>\] is well defined. Prove <strong><em>Markov’s inequality</em></strong>:

<a id="b64"></a>

$$
\Pr \{ X \ge t\} \le \frac{E[X]}{t}\tag{C.34}
$$

<a id="b65"></a>

for all <em>t</em> &gt; 0.

<a id="b66"></a>

<strong>★ C.3-7</strong> Let <em>S</em> be a sample space, and let <em>X</em> and <em>X</em>′ be random variables such that <em>X</em>(<em>s</em>) ≥ <em>X</em>′(<em>s</em>) for all <em>s</em> ∈ <em>S</em>. Prove that for any real constant <em>t</em>,

<a id="b67"></a>

$$
\Pr  \{ X \ge  t\}  \ge  \Pr  \{ X' \ge  t\} .
$$

<a id="b68"></a>

<strong>C.3-8</strong> Which is larger: the expectation of the square of a random variable, or the square of its expectation?

<a id="b69"></a>

<strong>C.3-9</strong> Show that for any random variable <em>X</em> that takes on only the values 0 and 1, we have Var\[<em>X</em>\] = E\[<em>X</em>\] E \[1 − <em>X</em>\].

<a id="b70"></a>

<strong>C.3-10</strong> Prove that Var\[<em>aX</em>\] = <em>a</em><sup>2</sup>Var\[<em>X</em>\] from the definition (C.31) of variance.
