# Problems

Source pages 1552–1555 · [中文](../zh/clrs-c-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>C-1 The Monty Hall problem</em></strong>

<a id="b1"></a>

Imagine that you are a contestant in the 1960s game show <em>Let’s Make a Deal</em>, hosted by emcee Monty Hall. A valuable prize is hidden behind one of three doors and comparatively worthless prizes behind the other two doors. You will win the valuable prize, typically an automobile or other expensive product, if you select the correct door. After you have picked one door, but before the door has been opened, Monty, who knows which door hides the automobile, directs his assistant Carol Merrill to open one of the other doors, revealing a goat (not a valuable prize). He asks whether you would like to stick with your current choice or to switch to the other closed door. What should you do to maximize your chances of winning the automobile and not the other goat?

<a id="b2"></a>

The answer to this question—stick or switch?—has been heavily debated, in part because the problem setup is ambiguous. We’ll explore different subtle assumptions.

<a id="b3"></a>

<strong><em>a.</em></strong> Suppose that your first pick is random, with probability 1/3 of choosing the right door. Moreover, you know that Monty always gives every contestant (and will give you) the opportunity to switch. Prove that it is better to switch than stick. What is your probability of winning the automobile?

<a id="b4"></a>

This answer is the one typically given, even though the original statement of the problem rarely mentions the assumption that Monty <em>always</em> offers the contestant the opportunity to switch. But, as the remainder of this problem will elucidate, your best strategy may be different if this unstated assumption does not hold. In fact, in the real game show, after a contestant picked a door, Monty sometimes simply asked Carol to open the door that the contestant had chosen.

<a id="b5"></a>

Let’s model the interactions between you and Monty as a probabilistic experiment, where you both employ randomized strategies. Specifically, after you pick a door, Monty offers you the opportunity to switch with probability <em>p</em><sub>right</sub> if you picked the right door and with probability <em>p</em><sub>wrong</sub> if you picked the wrong door. Given the opportunity to switch, you randomly choose to switch with probability <em>p</em><sub>switch</sub>. For example, if Monty always offers you the opportunity to switch, then his strategy is given by <em>p</em><sub>right</sub> = <em>p</em><sub>wrong</sub> = 1. If you always switch, then your strategy is given by <em>p</em><sub>switch</sub> = 1.

<a id="b6"></a>

The game can now be viewed as an experiment consisting of five steps:

<a id="b7"></a>

1\. You pick a door at random, choosing the automobile (right) with probability 1/3 or a goat (wrong) with probability 2/3.

<a id="b8"></a>

2\. Carol opens one of the two closed doors, revealing a goat.

<a id="b9"></a>

3\. Monty offers you the opportunity to switch with probability <em>p</em><sub>right</sub> if your choice is right and with probability <em>p</em><sub>wrong</sub> if your choice is wrong.

<a id="b10"></a>

4\. If Monty makes you an offer in step 3, you switch with probability <em>p</em><sub>switch</sub>.

<a id="b11"></a>

5\. Carol opens the door you’ve chosen, revealing either an automobile (you win) or a goat (you lose).

<a id="b12"></a>

Let’s now analyze this game and understand how the choices of <em>p</em><sub>right</sub>, <em>p</em><sub>wrong</sub>, and <em>p</em><sub>switch</sub> influence the probability of winning.

<a id="b13"></a>

<strong><em>b.</em></strong> What are the six outcomes in the sample space for this game? Which outcomes correspond to you winning the automobile? What are the probabilities in terms of <em>p</em><sub>right</sub>, <em>p</em><sub>wrong</sub>, and <em>p</em><sub>switch</sub> of each outcome? Organize your answers into a table.

<a id="b14"></a>

<strong><em>c.</em></strong> Use the results of your table (or other means) to prove that the probability of winning the automobile is

<a id="b15"></a>

$$
\frac13(2p_{\mathrm{wrong}}p_{\mathrm{switch}}-p_{\mathrm{right}}p_{\mathrm{switch}}+1).
$$

<a id="b16"></a>

Suppose that Monty knows the probability <em>p</em><sub>switch</sub> that you switch, and his goal is to minimize your chance of winning.

<a id="b17"></a>

<strong><em>d.</em></strong> If <em>p</em><sub>switch</sub> &gt; 0 (you switch with a positive probability), what is Monty’s best strategy, that is, his best choice for <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>?

<a id="b18"></a>

<strong><em>e.</em></strong> If <em>p</em><sub>switch</sub> = 0 (you always stick), argue that all of Monty’s possible strategies are optimal for him.

<a id="b19"></a>

Suppose that now Monty’s strategy is fixed, with particular values for <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>.

<a id="b20"></a>

<strong><em>f.</em></strong> If you know <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>, what is your best strategy for choosing your probability <em>p</em><sub>switch</sub> of switching as a function of <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>?

<a id="b21"></a>

<strong><em>g.</em></strong> If you don’t know <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>, what choice of <em>p</em><sub>switch</sub> maximizes the minimum probability of winning over all the choices of <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub>?

<a id="b22"></a>

Let’s return to the original problem as stated, where Monty has given you the option of switching, but you have no knowledge of Monty’s possible motivations or strategies.

<a id="b23"></a>

<strong><em>h.</em></strong> Argue that the conditional probability of winning the automobile given that Monty offers you the opportunity to switch is

<a id="b24"></a>

$$
\frac{p_{\mathrm{right}}-p_{\mathrm{right}}p_{\mathrm{switch}}+2p_{\mathrm{wrong}}p_{\mathrm{switch}}}{p_{\mathrm{right}}+2p_{\mathrm{wrong}}}.\tag{C.52}
$$

<a id="b25"></a>

Explain why <em>p</em><sub>right</sub> + 2<em>p</em><sub>wrong</sub> ≠ 0.

<a id="b26"></a>

<strong><em>i.</em></strong> What is the value of expression (C.52) when <em>p</em><sub>switch</sub> = 1/2? Show that choosing <em>p</em><sub>switch</sub> &lt; 1/2 or <em>p</em><sub>switch</sub> &gt; 1/2 allows Monty to select values for <em>p</em><sub>right</sub> and <em>p</em><sub>wrong</sub> that yield a lower value for expression (C.52) than choosing <em>p</em><sub>switch</sub> = 1/2.

<a id="b27"></a>

<strong><em>j.</em></strong> Suppose that you don’t know Monty’s strategy. Explain why choosing to switch with probability 1/2 is a good strategy for the original problem as stated. Summarize what you have learned overall from this problem.

<a id="b28"></a>

<strong><em>C-2 Balls and bins</em></strong>

<a id="b29"></a>

This problem investigates the effect of various assumptions on the number of ways of placing <em>n</em> balls into <em>b</em> distinct bins.

<a id="b30"></a>

<strong><em>a.</em></strong> Suppose that the <em>n</em> balls are distinct and that their order within a bin does not matter. Argue that the number of ways of placing the balls in the bins is <em>b</em><sup><em>n</em></sup>.

<a id="b31"></a>

<strong><em>b.</em></strong> Suppose that the balls are distinct and that the balls in each bin are ordered. Prove that there are exactly (<em>b</em> + <em>n</em> − 1)!/(<em>b</em> − 1)! ways to place the balls in the bins. (<em>Hint:</em> Consider the number of ways of arranging <em>n</em> distinct balls and <em>b</em> − 1 indistinguishable sticks in a row.)

<a id="b32"></a>

<strong><em>c.</em></strong> Suppose that the balls are identical, and hence their order within a bin does not matter. Show that the number of ways of placing the balls in the bins is $\tbinom{b+n-1}n$. (<em>Hint:</em> Of the arrangements in part (b), how many are repeated if the balls are made identical?)

<a id="b33"></a>

<strong><em>d.</em></strong> Suppose that the balls are identical and that no bin may contain more than one ball, so that <em>n</em> ≤ <em>b</em>. Show that the number of ways of placing the balls is $\tbinom bn$.

<a id="b34"></a>

<strong><em>e.</em></strong> Suppose that the balls are identical and that no bin may be left empty. Assuming that <em>n</em> ≥ <em>b</em>, show that the number of ways of placing the balls is $\tbinom{n-1}{b-1}$.
