# Solution to Exercise 3.1-3

Source page 56 · [中文](../zh/clrs-sup-2-s-3-1-3.md) · [目录](../目录.md)

[Question](clrs-3-1.md#b25)

<a id="b0"></a>

The constant α must be any constant fraction in the range 0 &lt; α &lt; 1/2.

<a id="b1"></a>

The lower-bound argument for insertion sort goes as follows. The αn largest values must pass through the middle (1 − 2α)n positions, requiring at least αn ⋅ (1 − 2α)n = (α − 2α<sup>2</sup>)n<sup>2</sup> executions of line 6. This function is Ω(n<sup>2</sup>) because α − 2α<sup>2</sup> is a positive constant. It is constant because α is a constant, and it is positive because α &lt; 1/2 implies 1 − 2α &gt; 0, and multiplying both sides by α gives α − 2α<sup>2</sup> &gt; 0.

<a id="b2"></a>

To determine the value of α that maximizes the number of times that the αn largest values must pass through the middle 1 − 2α array positions, find the value of α that maximizes α − 2α<sup>2</sup>. The derivative of this expression with respect to α is 1 − 4α. Setting this derivative to 0 and solving for α gives α = 1/4.
