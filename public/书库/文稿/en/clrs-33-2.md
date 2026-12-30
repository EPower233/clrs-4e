# 33.2 Multiplicative-weights algorithms

Source pages 1308–1317 · [中文](../zh/clrs-33-2.md) · [目录](../目录.md)

<a id="b0"></a>

This section considers problems that require you to make a series of decisions. After each decision you receive feedback as to whether your decision was correct. We will study a class of algorithms that are called <strong><em>multiplicative-weights algorithms</em></strong>. This class of algorithms has a wide variety of applications, including game playing in economics, approximately solving linear-programming and multicommodity-flow problems, and various applications in online machine learning. We emphasize the online nature of the problem here: you have to make a sequence of decisions, but some of the information needed to make the <em>i</em>th decision appears only after you have already made the (<em>i</em> – 1)st decision. In this section, we look at one particular problem, known as “learning from experts,” and develop an example of a multiplicative-weights algorithm, called the weighted-majority algorithm.

<a id="b1"></a>

Suppose that a series of events will occur, and you want to make predictions about these events. For example, over a series of days, you want to predict whether it is going to rain. Or perhaps you want to predict whether the price of a stock will increase or decrease. One way to approach this problem is to assemble a group of “experts” and use their collective wisdom in order to make good predictions. Let’s denote the experts, <em>n</em> of them, by <em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, …, <em>E</em><sub><em>n</em></sub>, and let’s say that <em>T</em> events are going to take place. Each event has an outcome of either 0 or 1, with <em>o</em><sup>(<em>t</em>)</sup> denoting the outcome of the <em>t</em>th event. Before event <em>t</em>, each expert <em>E</em><sup>(<em>i</em>)</sup> makes a prediction q<sub>i</sub><sup>(t)</sup> ∈ {0, 1}. You, as the “learner,” then take the set of <em>n</em> expert predictions for event <em>t</em> and produce a single prediction <em>p</em><sup>(<em>t</em>)</sup> ∈ {0, 1} of your own. You base your prediction only on the predictions of the experts and anything you have learned about the experts from their previous predictions. You do not use any additional information about the event. Only after making your prediction do you ascertain the outcome <em>o</em><sup>(<em>t</em>)</sup> of event <em>t</em>. If your prediction <em>p</em><sup>(<em>t</em>)</sup> matches <em>o</em><sup>(<em>t</em>)</sup>, then you were correct; otherwise, you made a mistake. The goal is to minimize the total number <em>m</em> of mistakes, where m = ∑<sub>t=1</sub><sup>T</sup> |p<sup>(t)</sup> − o<sup>(t)</sup>|. You can also keep track of the number of mistakes each expert makes: expert <em>E</em><sub><em>i</em></sub> makes <em>m</em><sub><em>i</em></sub> mistakes, where m<sub>i</sub> = ∑<sub>t=1</sub><sup>T</sup> |q<sub>i</sub><sup>(t)</sup> − o<sup>(t)</sup>|.

<a id="b2"></a>

For example, suppose that you are following the price of a stock, and each day you decide whether to invest in it for just that day by buying it at the beginning of the day and selling it at the end of the day. If, on some day, you buy the stock and it goes up, then you made the correct decision, but if the stock goes down, then you made a mistake. Similarly, if on some day, you do not buy the stock and it goes down, then you made the correct decision, but if the stock goes up, then you made a mistake. Since you would like to make as few mistakes as possible, you use the advice of the experts to make your decisions.

<a id="b3"></a>

We’ll assume nothing about the movement of the stock. We’ll also assume nothing about the experts: the experts’ predictions could be correlated, they could be chosen to deceive you, or perhaps some are not really experts after all. What algorithm would you use?

<a id="b4"></a>

Before designing an algorithm for this problem, we need to consider what is a fair way to evaluate our algorithm. It is reasonable to expect that our algorithm performs better when the expert predictions are better, and that it performs worse when the expert predictions are worse. The goal of the algorithm is to limit the number of mistakes you make to be close to the number of mistakes that the best of the experts makes. At first, this goal might seem impossible, because you do not know until the end which expert is best. We’ll see, however, that by taking the advice provided by all the experts into account, you can achieve this goal. More formally, we use the notion of “regret,” which compares our algorithm to the performance of the best expert (in hindsight) over all. Letting <em>m</em><sup>\*</sup> = min {<em>m</em><sub><em>i</em></sub> : 1 ≤ <em>i</em> ≤ <em>n</em>} denote the number of mistakes made by the best expert, the <strong><em>regret</em></strong> is <em>m</em> – <em>m</em><sup>\*</sup>. The goal is to design an algorithm with low regret. (Regret can be negative, although it typically isn’t, since it is rare that you do better than the best expert.)

<a id="b5"></a>

As a warm-up, let’s consider the case in which one of the experts makes a correct prediction each time. Even without knowing who that expert is, you can still achieve good results.

<a id="b6"></a>

> <strong><em>Lemma 33.3</em></strong>

<a id="b7"></a>

Suppose that out of <em>n</em> experts, there is one who always makes the correct prediction for all <em>T</em> events. Then there is an algorithm that makes at most ⌈lg <em>n</em>⌉ mistakes.

<a id="b8"></a>

<strong><em>Proof</em></strong> The algorithm maintains a set <em>S</em> consisting of experts who have not yet made a mistake. Initially, <em>S</em> contains all <em>n</em> experts. The algorithm’s prediction is always the majority vote of the predictions of the experts remaining in set <em>S</em>. In case of a tie, the algorithm makes any prediction. After each outcome is learned, set <em>S</em> is updated to remove all the experts who made an incorrect prediction about that outcome.

<a id="b9"></a>

We now analyze the algorithm. The expert who always makes the correct prediction will always be in set <em>S</em>. Every time the algorithm makes a mistake, at least half of the experts who were still in <em>S</em> also make a mistake, and these experts are removed from <em>S</em>. If <em>S</em>′ is the set of experts remaining after removing those who made a mistake, we have that |<em>S</em>′| ≤ |<em>S</em>|/2. The size of <em>S</em> can be halved at most ⌈lg <em>n</em>⌉ times until |<em>S</em>| = 1. From this point on, we know that the algorithm never makes a mistake, since the set <em>S</em> consists only of the one expert who never makes a mistake. Therefore, overall the algorithm makes at most ⌈lg <em>n</em>⌉ mistakes. ▪

<a id="b10"></a>

[Exercise 33.2-1](clrs-33-2.md#b58) asks you to generalize this result to the case when there is no expert who makes perfect predictions and show that, for any set of experts, there is an algorithm that makes at most <em>m</em><sup>\*</sup> ⌈lg <em>n</em>⌉ mistakes. The generalized algorithm begins in the same way. The set <em>S</em> might become empty at some point, however. If that ever happens, reset <em>S</em> to contain all the experts and continue the algorithm.

<a id="b11"></a>

You can substantially improve your prediction ability by not just tracking which experts have not made any mistakes, or have not made any mistakes recently, to a more nuanced evaluation of the quality of each expert. The key idea is to use the feedback you receive to update your evaluation of how much trust to put in each expert. As the experts make predictions, you observe whether they were correct and decrease your confidence in the experts who make more mistakes. In this way, you can learn over time which experts are more reliable and which are less reliable, and weight their predictions accordlingly. The change in weights is accomplished via multiplication, hence the term “multiplicative weights.”

<a id="b12"></a>

The algorithm appears in the procedure [WEIGHTED-MAJORITY](clrs-33-2.md#b14), which takes a set <em>E</em> = {<em>E</em><sub>1</sub>, <em>E</em><sub>2</sub>, …, <em>E</em><sub><em>n</em></sub>} of experts, a number <em>T</em> of events, the number <em>n</em> of experts, and a parameter 0 &lt; <em>γ</em> ≤ 1/2 that controls how the weights change. The algorithm maintains weights w<sub>i</sub><sup>(t)</sup> for <em>i</em> = 1, 2, …, <em>n</em> and <em>t</em> = 1, 2, …, <em>T</em>, where 0 &lt; w<sub>i</sub><sup>(t)</sup> ≤ 1. The <strong>for</strong> loop of lines 1–2 sets the initial weights w<sub>i</sub><sup>(1)</sup> to 1, capturing the idea that with no knowledge, you trust each expert equally. Each iteration of the main <strong>for</strong> loop of lines 3–18 does the following for an event <em>t</em> = 1, 2, …, <em>T</em>. Each expert <em>E</em><sub><em>i</em></sub> makes a prediction for event <em>t</em> in line 4. Lines 5–8 compute <em>upweight</em><sup>(<em>t</em>)</sup>, the sum of the weights of the experts who predict 1 for event <em>t</em>, and <em>downweight</em><sup>(<em>t</em>)</sup>, the sum of the weights of the experts who predict 0 for the event. Lines 9–11 decide the algorithm’s prediction <em>p</em><sup>(<em>t</em>)</sup> for event <em>t</em> based on whichever weighted sum is larger (breaking ties in favor of deciding 1). The outcome of event <em>t</em> is revealed in line 12. Finally, lines 14–17 decrease the weights of the experts who made an incorrect prediction for event <em>t</em> by multiplying their weights by 1 – <em>γ</em>, leaving alone the weights of the experts who correctly predicted the event’s outcome. Thus, the fewer mistakes each expert makes, the higher that expert’s weight.

<a id="b13"></a>

The WEIGHTED-MAJORITY procedure doesn’t do much worse than any expert. In particular, it doesn’t do much worse than the best expert. To quantify this claim, let <em>m</em><sup>(<em>t</em>)</sup> be the number of mistakes made by the procedure through event <em>t</em>, and let m<sub>i</sub><sup>(t)</sup> be the number of mistakes made by expert <em>E</em><sub><em>i</em></sub> through event <em>t</em>. The following theorem is the key.

<a id="b14"></a>

```
WEIGHTED-MAJORITY(E, T, n, γ)
 1  for i = 1 to n
 2      w_{i}^{(1)} = 1   // trust each expert equally
 3  for t = 1 to T
 4      each expert E_{i} ∈ E makes a prediction q_{i}^{(t)}
 5      U = {E_{i} : q_{i}^{(t)} = 1}   // experts who predicted 1
 6      upweight^{(t)} = ∑_{i:Ei∈U} w_{i}^{(t)}   // sum of weights of who predicted 1
 7      D = {E_{i} : q_{i}^{(t)} = 0}   // experts who predicted 0
 8      downweight^{(t)} = ∑_{i:Ei∈D} w_{i}^{(t)}   // sum of weights of who predicted 0
 9      if upweight^{(t)} ≥ downweight^{(t)}
10          p^{(t)} = 1   // algorithm predicts 1
11      else p^{(t)} = 0   // algorithm predicts 0
12      outcome o^{(t)} is revealed
13      // If p^{(t)} ≠ o^{(t)}, the algorithm made a mistake.
14      for i = 1 to n
15          if q_{i}^{(t)} ≠ o^{(t)}   // if expert E^{(i)} made a mistake …
16              w_{i}^{(t+1)} = (1 − γ)w_{i}^{(t)}   // … then decrease that expert’s weight
17          else w_{i}^{(t+1)} = w_{i}^{(t)}
18      return p^{(t)}
```

<a id="b15"></a>

> <strong><em>Theorem 33.4</em></strong>

<a id="b16"></a>

When running WEIGHTED-MAJORITY, we have, for every expert <em>E</em><sub><em>i</em></sub> and every event <em>T</em>′ ≤ <em>T</em>,

<a id="b17"></a>

$$
m^{(T')}\le2(1+\gamma)m_i^{(T')}+\frac{2\ln n}{\gamma}.\tag{33.5}
$$

<a id="b18"></a>

<strong><em>Proof</em></strong> Every time an expert <em>E</em><sub><em>i</em></sub> makes a mistake, its weight, which is initially 1, is multiplied by 1 – <em>γ</em>, and so we have

<a id="b19"></a>

$$
w_{i}^{(t)} = (1 - \gamma )^{m_{i}^{(t)}}\tag{33.6}
$$

<a id="b20"></a>

$$
\text{for }t=1,2,\ldots,T\,.
$$

<a id="b21"></a>

We use a potential function W(t) = ∑<sub>i=1</sub><sup>n</sup> w<sub>i</sub><sup>(t)</sup>, summing the weights for all <em>n</em> experts after iteration <em>t</em> of the <strong>for</strong> loop of lines 3–18. Initially, we have <em>W</em>(0) = <em>n</em> since all <em>n</em> weights start out with the value 1. Because each expert belongs to either the set <em>U</em> or the set <em>D</em> (defined in lines 5 and 7 of WEIGHTED-MAJORITY), we always have <em>W</em>(<em>t</em>) = <em>upweight</em><sup>(<em>t</em>)</sup> + <em>downweight</em><sup>(<em>t</em>)</sup> after each execution of line 8.

<a id="b22"></a>

Consider an iteration <em>t</em> in which the algorithm makes a mistake in its prediction, which means that either the algorithm predicts 1 and the outcome is 0 or the algorithm predicts 0 and the outcome is 1. Without loss of generality, assume that the algorithm predicts 1 and the outcome is 0. The algorithm predicted 1 because <em>upweight</em><sup>(<em>t</em>)</sup> ≥ <em>downweight</em><sup>(<em>t</em>)</sup> in line 9, which implies that

<a id="b23"></a>

$$
\mathrm{upweight}^{(t)} \ge \frac{W(t)}{2}.\tag{33.7}
$$

<a id="b24"></a>

Each expert in <em>U</em> then has its weight multiplied by 1 – <em>γ</em>, and each expert in <em>D</em> has its weight unchanged. Thus, we have

<a id="b25"></a>

$$
\begin{aligned}W(t+1)&=\mathit{upweight}^{(t)}(1-\gamma)+\mathit{downweight}^{(t)}\\&=\mathit{upweight}^{(t)}+\mathit{downweight}^{(t)}-\gamma\cdot\mathit{upweight}^{(t)}\\&=W(t)-\gamma\cdot\mathit{upweight}^{(t)}\\&\le W(t)-\gamma\frac{W(t)}2\qquad\text{(by inequality (33.7))}\\&=W(t)\left(1-\frac{\gamma}{2}\right).\end{aligned}
$$

<a id="b26"></a>

Therefore, for every iteration <em>t</em> in which the algorithm makes a mistake, we have

<a id="b27"></a>

$$
W(t + 1) \le \left(1 - \frac{\gamma}{2}\right)W(t).\tag{33.8}
$$

<a id="b28"></a>

In an iteration where the algorithm does not make a mistake, some of the weights decrease and some remain unchanged, so that we have

<a id="b29"></a>

$$
W(t + 1) \le  W(t).\tag{33.9}
$$

<a id="b30"></a>

Since there are <em>m</em><sup>(<em>T</em>′)</sup> mistakes made through iteration <em>T</em>′, and <em>W</em>(1) = <em>n</em>, we can repeatedly apply inequality (33.8) to iterations where the algorithm makes a mistake and inequality (33.9) to iterations where the algorithm does not make a mistake, obtaining

<a id="b31"></a>

$$
W(T') \le n\left(1 - \frac{\gamma}{2}\right)^{m^{(T')}}.\tag{33.10}
$$

<a id="b32"></a>

Because the function <em>W</em> is the sum of the weights and all weights are positive, its value exceeds any single weight. Therefore, using equation (33.6) we have, for any expert <em>E</em><sub><em>i</em></sub> and for any iteration <em>T</em>′ ≤ <em>T</em>,

<a id="b33"></a>

$$
W(T') \ge  w_{i}^{(T')} = (1 - \gamma )^{m_{i}^{(T')}}.\tag{33.11}
$$

<a id="b34"></a>

Combining inequalities (33.10) and (33.11) gives

<a id="b35"></a>

$$
(1 - \gamma )^{m_{i}^{(T')}} \le n\left(1 - \frac{\gamma}{2}\right)^{m^{(T')}}.
$$

<a id="b36"></a>

Taking the natural logarithm of both sides yields

<a id="b37"></a>

$$
m_{i}^{(T')} \ln (1 - \gamma ) \le m^{(T')} \ln \left(1 - \frac{\gamma}{2}\right) + \ln n.\tag{33.12}
$$

<a id="b38"></a>

We now use the Taylor series expansion to derive upper and lower bounds on the logarithmic factors in inequality (33.12). The Taylor series for ln(1+<em>x</em>) is given in equation (3.22) on page 67. Substituting −<em>x</em> for <em>x</em>, we have that for 0 &lt; <em>x</em> ≤ 1/2,

<a id="b39"></a>

$$
\ln(1-x)=-x-\frac{x^2}2-\frac{x^3}3-\frac{x^4}4-\cdots.\tag{33.13}
$$

<a id="b40"></a>

Since each term on the right-hand side is negative, we can drop all terms except the first and obtain an upper bound of ln(1 – <em>x</em>) ≤ −<em>x</em>. Since 0 &lt; <em>γ</em> ≤ 1/2, we have

<a id="b41"></a>

$$
\ln \left(1 - \frac{\gamma}{2}\right) \le -\frac{\gamma}{2}.\tag{33.14}
$$

<a id="b42"></a>

For the lower bound, [Exercise 33.2-2](clrs-33-2.md#b59) asks you to show that ln(1 – <em>x</em>) ≥ −<em>x</em> − <em>x</em><sup>2</sup> when 0 &lt; <em>x</em> ≤ 1/2, so that

<a id="b43"></a>

$$
-\gamma  - \gamma ^{2} \le  \ln (1 - \gamma ).\tag{33.15}
$$

<a id="b44"></a>

Thus, we have

<a id="b45"></a>

$$
\begin{aligned}m_i^{(T')}(-\gamma-\gamma^2)&\le m_i^{(T')}\ln(1-\gamma)&&\text{(by inequality (33.15))}\\&\le m^{(T')}\ln\left(1-\frac{\gamma}{2}\right)+\ln n&&\text{(by inequality (33.12))}\\&\le m^{(T')}\left(-\frac{\gamma}{2}\right)+\ln n&&\text{(by inequality (33.14))},\end{aligned}
$$

<a id="b46"></a>

so that

<a id="b47"></a>

$$
m_{i}^{(T')}(-\gamma - \gamma ^{2}) \le m^{(T')}\left(-\frac{\gamma}{2}\right) + \ln n.\tag{33.16}
$$

<a id="b48"></a>

Subtracting ln <em>n</em> from both sides of inequality (33.16) and then multiplying both sides by −2/<em>γ</em> yields m<sup>(T′)</sup> ≤ 2(1 + γ)m<sub>i</sub><sup>(T′)</sup> + (2 ln n)/γ, thus proving the theorem. ▪

<a id="b49"></a>

[Theorem 33.4](clrs-33-2.md#b15) applies to any expert and any event <em>T</em>′ ≤ <em>T</em>. In particular, we can compare against the best expert after all events have occurred, producing the following corollary.

<a id="b50"></a>

> <strong><em>Corollary 33.5</em></strong>

<a id="b51"></a>

At the end of procedure WEIGHTED-MAJORITY, we have

<a id="b52"></a>

$$
m^{(T)}\le2(1+\gamma)m^*+\frac{2\ln n}{\gamma}.\tag{33.17}
$$

▪

<a id="b53"></a>

Let’s explore this bound. Assuming that √(ln n/m<sup>\*</sup>) ≤ 1/2, we can choose γ = √(ln n/m<sup>\*</sup>) and plug into inequality (33.17) to obtain

<a id="b54"></a>

$$
\begin{aligned}m^{(T)}&\le2\left(1+\sqrt{\frac{\ln n}{m^*}}\right)m^*+\frac{2\ln n}{\sqrt{\frac{\ln n}{m^*}}}\\&=2m^*+2\sqrt{m^*\ln n}+2\sqrt{m^*\ln n}\\&=2m^*+4\sqrt{m^*\ln n},\end{aligned}
$$

<a id="b55"></a>

and so the number of errors is at most twice the number of errors made by the best expert plus a term that is often slower growing than <em>m</em><sup>\*</sup>. [Exercise 33.2-4](clrs-33-2.md#b61) shows that you can decrease the bound on the number of errors by a factor of 2 by using randomization, which leads to much stronger bounds. In particular, the upper bound on regret (<em>m</em> – <em>m</em><sup>\*</sup>) is reduced from (1 + 2<em>γ</em>)<em>m</em><sup>\*</sup> + (2 ln <em>n</em>)/<em>γ</em> to an expected value of <em>ϵm</em><sup>\*</sup> + (ln <em>n</em>)/<em>ϵ</em>, where both <em>γ</em> and <em>ϵ</em> are at most 1/2. Numerically, we can see that if<em>γ</em> = 1/2, WEIGHTED-MAJORITY makes at most 3 times the number of errors as the best expert, plus 4 ln <em>n</em> errors. As another example, suppose that <em>T</em> = 1000 predictions are being made by <em>n</em> = 20 experts, and the best expert is correct 95% of the time, making 50 errors. Then WEIGHTED-MAJORITY makes at most 100(1+<em>γ</em>)+2 ln 20/<em>γ</em> errors. By choosing <em>γ</em> = 1/4, WEIGHTED-MAJORITY makes at most 149 errors, or a success rate of at least 85%.

<a id="b56"></a>

Multiplicative weights methods typically refer to a broader class of algorithms that includes WEIGHTED-MAJORITY. The outcomes and predictions need not be only 0 or 1, but can be real numbers, and there can be a loss associated with a particular outcome and prediction. The weights can be updated by a multiplicative factor that depends on the loss, and the algorithm can, given a set of weights, treat them as a distribution on experts and use them to choose an expert to follow in each event. Even in these more general settings, bounds similar to [Theorem 33.4](clrs-33-2.md#b15) hold.

<a id="b57"></a>

### Exercises

<a id="b58"></a>

<strong>33.2-1</strong> The proof of [Lemma 33.3](clrs-33-2.md#b6) assumes that some expert never makes a mistake. It is possible to generalize the algorithm and analysis to remove this assumption. The new algorithm begins in the same way. The set <em>S</em> might become empty at some point, however. If that ever happens, reset <em>S</em> to contain all the experts and continue the algorithm. Show that the number of mistakes that this algorithm makes is at most <em>m</em><sup>\*</sup> ⌈lg <em>n</em>⌉.

<a id="b59"></a>

<strong>33.2-2</strong> Show that ln(1 – <em>x</em>) ≥ −<em>x</em> – <em>x</em><sup>2</sup> when 0 &lt; <em>x</em> ≤ 1/2. (<em>Hint:</em> Start with equation (33.13), group all the terms after the first three, and use equation (A.7) on page 1142.)

<a id="b60"></a>

<strong>33.2-3</strong> Consider a randomized variant of the algorithm given in the proof of [Lemma 33.3](clrs-33-2.md#b6), in which some expert never makes a mistake. At each step, choose an expert <em>E</em><sub><em>i</em></sub> uniformly at random from the set <em>S</em> and then make the same predication as <em>E</em><sub><em>i</em></sub>. Show that the expected number of mistakes made by this algorithm is ⌈lg <em>n</em>⌉.

<a id="b61"></a>

<strong>33.2-4</strong> Consider a randomized version of WEIGHTED-MAJORITY. The algorithm is the same, except for the prediction step, which interprets the weights as a probability distribution over the experts and chooses an expert <em>E</em><sub><em>i</em></sub> according to that distribution. It then chooses its prediction to be the same as the prediction made by expert <em>E</em><sub><em>i</em></sub>. Show that, for any 0 &lt; <em>ϵ</em> &lt; 1/2, the expected number of mistakes made by this algorithm is at most (1 + <em>ϵ</em>)<em>m</em><sup>\*</sup> + (ln <em>n</em>)/<em>ϵ</em>.
