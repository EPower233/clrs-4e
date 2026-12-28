# C.2 Probability

Source pages 1522–1529 · [中文](../zh/clrs-c-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · C.2 概率 · 第 710 页

<a id="b0"></a>

Probability is an essential tool for the design and analysis of probabilistic and randomized algorithms. This section reviews basic probability theory.

<a id="b1"></a>

We define probability in terms of a <strong><em>sample space</em></strong> <em>S</em>, which is a set whose elements are called <strong><em>outcomes</em></strong> or <strong><em>elementary events</em></strong>. Think of each outcome as a possible result of an experiment. For the experiment of flipping two distinguishable coins, with each individual flip resulting in a head (H) or a tail (T), you can view the sample space <em>S</em> as consisting of the set of all possible 2-strings over {H, T}:

<a id="b2"></a>

$$
S = \{ HH,\allowbreak  HT,\allowbreak  TH,\allowbreak  TT\} .
$$

<a id="b3"></a>

An <strong><em>event</em></strong> is a subset[<sup>1</sup>](clrs-c-notes.md#b3) of the sample space <em>S</em>. For example, in the experiment of flipping two coins, the event of obtaining one head and one tail is {HT, TH}. The event <em>S</em> is called the <strong><em>certain event</em></strong>, and the event ∅ is called the <strong><em>null event</em></strong>. We say that two events <em>A</em> and <em>B</em> are <strong><em>mutually exclusive</em></strong> if <em>A</em> ∩ <em>B</em> = ∅. An outcome <em>s</em> also defines the event {<em>s</em>}, which we sometimes write as just <em>s</em>. By definition, all outcomes are mutually exclusive.

<a id="b4"></a>

### Axioms of probability

<a id="b5"></a>

A <strong><em>probability distribution</em></strong> Pr {} on a sample space <em>S</em> is a mapping from events of <em>S</em> to real numbers satisfying the following <strong><em>probability axioms</em></strong>:

<a id="b6"></a>

1\. Pr {<em>A</em>} ≥ 0 for any event <em>A</em>.

<a id="b7"></a>

$$
2. \Pr  \{ S\}  = 1.
$$

<a id="b8"></a>

3\. Pr {<em>A</em> ∪ <em>B</em>} = Pr {<em>A</em>} + Pr {<em>B</em>} for any two mutually exclusive events <em>A</em> and <em>B</em>. More generally, for any sequence of events <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, … (finite or countably infinite) that are pairwise mutually exclusive,

<a id="b9"></a>

$$
\Pr\left\{\bigcup_i A_i\right\}=\sum_i\Pr\{A_i\}.
$$

<a id="b10"></a>

We call Pr {<em>A</em>} the <strong><em>probability</em></strong> of the event <em>A</em>. Axiom 2 is simply a normalization requirement: there is really nothing fundamental about choosing 1 as the probability of the certain event, except that it is natural and convenient.

<a id="b11"></a>

Several results follow immediately from these axioms and basic set theory (see [Section B.1](clrs-b-1.md)). The null event ∅ has probability Pr {∅} = 0. If <em>A</em> ⊆ <em>B</em>, then Pr {<em>A</em>} ≤ Pr {<em>B</em>}. Using <em>Ā</em> to denote the event <em>S</em> − <em>A</em> (the <strong><em>complement</em></strong> of <em>A</em>), we have Pr {<em>Ā</em>} = 1 − Pr {<em>A</em>}. For any two events <em>A</em> and <em>B</em>,

<a id="b12"></a>

$$
\Pr \{ A ∪ B\}  = \Pr \{ A\}  + \Pr \{ B\}  - \Pr \{ A ∩ B\} \tag{C.14}
$$



$$
\le  \Pr \{ A\}  + \Pr \{ B\} .\tag{C.15}
$$

<a id="b13"></a>

In our coin-flipping example, suppose that each of the four outcomes has probability 1/4. Then the probability of getting at least one head is

<a id="b14"></a>

$$
\begin{aligned}\Pr  \{ HH,\allowbreak  HT,\allowbreak  TH\}  &= \Pr  \{ HH\}  + \Pr  \{ HT\}  + \Pr  \{ TH\}\\&= \frac{3}{4}.\end{aligned}
$$

<a id="b15"></a>

Another way to obtain the same result is to observe that since the probability of getting strictly less than one head is Pr {TT} = 1/4, the probability of getting at least one head is 1 − 1/4 = 3/4.

<a id="b16"></a>

### Discrete probability distributions

<a id="b17"></a>

A probability distribution is <strong><em>discrete</em></strong> if it is defined over a finite or countably infinite sample space. Let <em>S</em> be the sample space. Then for any event <em>A</em>,

<a id="b18"></a>

$$
\Pr\{A\}=\sum_{s\in A}\Pr\{s\},
$$

<a id="b19"></a>

since outcomes, specifically those in <em>A</em>, are mutually exclusive. If <em>S</em> is finite and every outcome <em>s</em> ∈ <em>S</em> has probability Pr {<em>s</em>} = 1/|<em>S</em>|, then we have the <strong><em>uniform probability distribution</em></strong> on <em>S</em>. In such a case the experiment is often described as “picking an element of <em>S</em> at random.”

<a id="b20"></a>

As an example, consider the process of flipping a <strong><em>fair coin</em></strong>, one for which the probability of obtaining a head is the same as the probability of obtaining a tail, that is, 1/2. Flipping the coin <em>n</em> times gives the uniform probability distribution defined on the sample space <em>S</em> = {H, T}<sup><em>n</em></sup>, a set of size 2<sup><em>n</em></sup>. We can represent each outcome in <em>S</em> as a string of length <em>n</em> over {H, T}, with each string occurring with probability 1/2<sup><em>n</em></sup>. The event <em>A</em> = {exactly <em>k</em> heads and exactly <em>n</em> − <em>k</em> tails occur} is a subset of <em>S</em> of size $|A|=\tbinom nk$, since $\tbinom nk$ strings of length <em>n</em> over {H, T} contain exactly <em>k</em>H’s. The probability of event <em>A</em> is thus $\Pr\{A\}=\tbinom nk/2^n$.

<a id="b21"></a>

### Continuous uniform probability distribution

<a id="b22"></a>

The continuous uniform probability distribution is an example of a probability distribution in which not all subsets of the sample space are considered to be events. The continuous uniform probability distribution is defined over a closed interval \[<em>a</em>, <em>b</em>\] of the reals, where <em>a</em> &lt; <em>b</em>. The intuition is that each point in the interval \[<em>a</em>, <em>b</em>\] should be “equally likely.” Because there are an uncountable number of points, however, if all points had the same finite, positive probability, axioms 2 and 3 would not be simultaneously satisfied. For this reason, we’d like to associate a probability only with <em>some</em> of the subsets of <em>S</em> in such a way that the axioms are satisfied for these events.

<a id="b23"></a>

For any closed interval \[<em>c</em>, <em>d</em>\], where <em>a</em> ≤ <em>c</em> ≤ <em>d</em> ≤ <em>b</em>, the <strong><em>continuous uniform probability distribution</em></strong> defines the probability of the event \[<em>c</em>, <em>d</em>\] to be

<a id="b24"></a>

$$
\Pr\{[c,d]\}=\frac{d-c}{b-a}.
$$

<a id="b25"></a>

Letting <em>c</em> = <em>d</em> gives that the probability of a single point is 0. Removing the endpoints \[<em>c</em>, <em>c</em>\] and \[<em>d</em>, <em>d</em>\] of an interval \[<em>c</em>, <em>d</em>\] results in the open interval (<em>c</em>, <em>d</em>). Since \[<em>c</em>, <em>d</em>\] = \[<em>c</em>, <em>c</em>\] ∪ (<em>c</em>, <em>d</em>) ∪ \[<em>d</em>, <em>d</em>\], axiom 3 gives Pr {\[<em>c</em>, <em>d</em>\]} = Pr {(<em>c</em>, <em>d</em>)}. Generally, the set of events for the continuous uniform probability distribution contains any subset of the sample space \[<em>a</em>, <em>b</em>\] that can be obtained by a finite or countable union of open and closed intervals, as well as certain more complicated sets.

<a id="b26"></a>

### Conditional probability and independence

<a id="b27"></a>

Sometimes you have some prior partial knowledge about the outcome of an experiment. For example, suppose that a friend has flipped two fair coins and has told you that at least one of the coins showed a head. What is the probability that both coins are heads? The information given eliminates the possibility of two tails. The three remaining outcomes are equally likely, and so you infer that each occurs with probability 1/3. Since only one of these outcomes shows two heads, the answer is 1/3.

<a id="b28"></a>

Conditional probability formalizes the notion of having prior partial knowledge of the outcome of an experiment. The <strong><em>conditional probability</em></strong> of an event <em>A</em> given that another event <em>B</em> occurs is defined to be

<a id="b29"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\cap B\}}{\Pr\{B\}}\tag{C.16}
$$

<a id="b30"></a>

whenever Pr {<em>B</em>} ≠ 0. (Read “Pr {<em>A</em> | <em>B</em>}” as “the probability of <em>A</em> given <em>B</em>.”) The idea behind equation (C.16) is that since we are given that event <em>B</em> occurs, the event that <em>A</em> also occurs is <em>A</em> ∩ <em>B</em>. That is, <em>A</em> ∩ <em>B</em> is the set of outcomes in which both <em>A</em> and <em>B</em> occur. Because the outcome is one of the elementary events in <em>B</em>, we normalize the probabilities of all the elementary events in <em>B</em> by dividing them by Pr {<em>B</em>}, so that they sum to 1. The conditional probability of <em>A</em> given <em>B</em> is, therefore, the ratio of the probability of event <em>A</em> ∩ <em>B</em> to the probability of event <em>B</em>. In the example above, <em>A</em> is the event that both coins are heads, and <em>B</em> is the event that at least one coin is a head. Thus, Pr {<em>A</em> | <em>B</em>} = (1/4)/(3/4) = 1/3.

<a id="b31"></a>

Two events are <strong><em>independent</em></strong> if

<a id="b32"></a>

$$
\Pr \{ A ∩ B\}  = \Pr \{ A\}  \Pr \{ B\} ,\allowbreak \tag{C.17}
$$

<a id="b33"></a>

which is equivalent, if Pr {<em>B</em>} ≠ 0, to the condition

<a id="b34"></a>

$$
\Pr  \{ A | B\}  = \Pr  \{ A\} .
$$

<a id="b35"></a>

For example, suppose that you flip two fair coins and that the outcomes are independent. Then the probability of two heads is (1/2)(1/2) = 1/4. Now suppose that one event is that the first coin comes up heads and the other event is that the coins come up differently. Each of these events occurs with probability 1/2, and the probability that both events occur is 1/4. Thus, according to the definition of independence, the events are independent—even though you might think that both events depend on the first coin. Finally, suppose that the coins are welded together so that they both fall heads or both fall tails and that the two possibilities are equally likely. Then the probability that each coin comes up heads is 1/2, but the probability that they both come up heads is 1/2 ≠ (1/2)(1/2). Consequently, the event that one comes up heads and the event that the other comes up heads are not independent.

<a id="b36"></a>

A collection <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, … , <em>A</em><sub><em>n</em></sub> of events is said to be <strong><em>pairwise independent</em></strong> if

<a id="b37"></a>

$$
\Pr  \{ A_{i} ∩ A_{j} \}  = \Pr  \{ A_{i}\}  \Pr  \{ A_{j}\}
$$

<a id="b38"></a>

for all 1 ≤ <em>i</em> &lt; <em>j</em> ≤ <em>n</em>. We say that the events of the collection are <strong><em>(mutually) independent</em></strong> if every <em>k</em>-subset A<sub>i<sub>1</sub></sub>, A<sub>i<sub>2</sub></sub>, …, A<sub>i<sub>k</sub></sub> of the collection, where 2 ≤ <em>k</em> ≤ <em>n</em> and 1 ≤ <em>i</em><sub>1</sub> &lt; <em>i</em><sub>2</sub> &lt; ⋯ &lt; <em>i</em><sub><em>k</em></sub> ≤ <em>n</em>, satisfies

<a id="b39"></a>

$$
\Pr \{ A_{i_{1}} ∩ A_{i_{2}} ∩ \cdots  ∩ A_{i_{k}}\}  = \Pr \{ A_{i_{1}}\}  \Pr \{ A_{i_{2}}\}  \cdots  \Pr \{ A_{i_{k}}\} .
$$

<a id="b40"></a>

For example, suppose that you flip two fair coins. Let <em>A</em><sub>1</sub> be the event that the first coin is heads, let <em>A</em><sub>2</sub> be the event that the second coin is heads, and let <em>A</em><sub>3</sub> be the event that the two coins are different. Then,

<a id="b41"></a>

$$
\Pr \{ A_{1}\} = \frac{1}{2},
$$



$$
\Pr \{ A_{2}\} = \frac{1}{2},
$$



$$
\Pr \{ A_{3}\} = \frac{1}{2},
$$



$$
\Pr \{ A_{1} ∩ A_{2}\} = \frac{1}{4},
$$



$$
\Pr \{ A_{1} ∩ A_{3}\} = \frac{1}{4},
$$



$$
\Pr \{ A_{2} ∩ A_{3}\} = \frac{1}{4},
$$



$$
\Pr  \{ A_{1} ∩ A_{2} ∩ A_{3}\}  = 0.
$$

<a id="b42"></a>

Since for 1 ≤ <em>i</em> &lt; <em>j</em> ≤ 3, we have Pr {<em>A</em><sub><em>i</em></sub> ∩ <em>A</em><sub><em>j</em></sub> } = Pr {<em>A</em><sub><em>i</em></sub>} Pr {<em>A</em><sub><em>j</em></sub>} = 1/4, the events <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, and <em>A</em><sub>3</sub> are pairwise independent. The events are not mutually independent, however, because Pr {<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>} = 0 and Pr {<em>A</em><sub>1</sub>} Pr {<em>A</em><sub>2</sub>} Pr {<em>A</em><sub>3</sub>} = 1/8 ≠ 0.

<a id="b43"></a>

### Bayes’s theorem

<a id="b44"></a>

From the definition (C.16) of conditional probability and the commutative law <em>A</em> ∩ <em>B</em> = <em>B</em> ∩ <em>A</em>, it follows that for two events <em>A</em> and <em>B</em>, each with nonzero probability,

<a id="b45"></a>

$$
\Pr \{ A ∩ B\}  = \Pr \{ B\}  \Pr \{ A | B\} \tag{C.18}
$$



$$
= \Pr \{ A\}  \Pr \{ B | A\} .
$$

<a id="b46"></a>

Solving for Pr {<em>A</em> | <em>B</em>}, we obtain

<a id="b47"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{B\}},\tag{C.19}
$$

<a id="b48"></a>

which is known as <strong><em>Bayes’s theorem</em></strong>. The denominator Pr {<em>B</em>} is a normalizing constant, which we can reformulate as follows. Since <em>B</em> = (<em>B</em> ∩ <em>A</em>) ∪ (<em>B</em> ∩ <em>Ā</em>), and since <em>B</em> ∩ <em>A</em> and <em>B</em> ∩ <em>Ā</em> are mutually exclusive events,

<a id="b49"></a>

$$
\begin{aligned}\Pr  \{ B\}  &= \Pr  \{ B ∩ A\}  + \Pr  \{ B ∩ Ā\}\\&= \Pr  \{ A\}  \Pr  \{ B | A\}  + \Pr  \{ Ā\}  \Pr  \{ B | Ā\} .\end{aligned}
$$

<a id="b50"></a>

Substituting into equation (C.19) produces an equivalent form of Bayes’s theorem:

<a id="b51"></a>

$$
\Pr\{A\mid B\}=\frac{\Pr\{A\}\Pr\{B\mid A\}}{\Pr\{A\}\Pr\{B\mid A\}+\Pr\{\overline A\}\Pr\{B\mid\overline A\}}.\tag{C.20}
$$

<a id="b52"></a>

Bayes’s theorem can simplify the computing of conditional probabilities. For example, suppose that you have a fair coin and a biased coin that always comes up heads. Run an experiment consisting of three independent events: choose one of the two coins at random, flip that coin once, and then flip it again. Suppose that the coin you have chosen comes up heads both times. What is the probability that it’s the biased coin?

<a id="b53"></a>

Bayes’s theorem solves this problem. Let <em>A</em> be the event that you choose the biased coin, and let <em>B</em> be the event that the chosen coin comes up heads both times. We wish to determine Pr {<em>A</em> | <em>B</em>}, knowing that Pr {<em>A</em>} = 1/2, Pr {<em>B</em> | <em>A</em>} = 1, Pr {<em>Ā</em>} = 1/2, and Pr {<em>B</em> | <em>Ā</em> = 1/4. Thus we have

> 校注　原页的最后一个条件概率漏了右花括号。选中公平硬币时，两次都出现正面的概率应写为 Pr {B | Ā} = 1/4。

<a id="b54"></a>

$$
\begin{aligned}\Pr\{A\mid B\}&=\frac{\left(\frac{1}{2}\right)\cdot1}{\left(\frac{1}{2}\right)\cdot1+\left(\frac{1}{2}\right)\cdot\left(\frac{1}{4}\right)}\\&=\frac{4}{5}.\end{aligned}
$$

<a id="b55"></a>

### Exercises

<a id="b56"></a>

<strong>C.2-1</strong> Professor Rosencrantz flips a fair coin twice. Professor Guildenstern flips a fair coin once. What is the probability that Professor Rosencrantz obtains strictly more heads than Professor Guildenstern?

<a id="b57"></a>

<strong>C.2-2</strong> Prove <strong><em>Boole’s inequality</em></strong>: For any finite or countably infinite sequence of events <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, …,

<a id="b58"></a>

$$
\Pr \{ A_{1} ∪ A_{2} ∪ \cdots \}  \le  \Pr \{ A_{1}\}  + \Pr \{ A_{2}\}  + \cdots .\tag{C.21}
$$

<a id="b59"></a>

<strong>C.2-3</strong> You shuffle a deck of 10 cards, each bearing a distinct number from 1 to 10, in order to mix the cards thoroughly. You then remove three cards, one at a time, from the deck. What is the probability that the three cards you select are in sorted (increasing) order?

<a id="b60"></a>

<strong>C.2-4</strong> Prove that

<a id="b61"></a>

$$
\Pr  \{ A | B\}  + \Pr  \{ Ā | B\}  = 1.
$$

<a id="b62"></a>

<strong>C.2-5</strong> Prove that for any collection of events <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, … , <em>A</em><sub><em>n</em></sub>,

<a id="b63"></a>

$$
\begin{aligned}\Pr\{A_1\cap A_2\cap\cdots\cap A_n\}&=\Pr\{A_1\}\cdot\Pr\{A_2\mid A_1\}\cdot\Pr\{A_3\mid A_1\cap A_2\}\cdots\\&\quad\Pr\{A_n\mid A_1\cap A_2\cap\cdots\cap A_{n-1}\}.\end{aligned}\tag{C.22}
$$

<a id="b64"></a>

<strong>★ C.2-6</strong> Show how to construct a set of <em>n</em> events that are pairwise independent but such that no subset of <em>k</em> &gt; 2 of them is mutually independent.

<a id="b65"></a>

<strong>★ C.2-7</strong> Two events <em>A</em> and <em>B</em> are <strong><em>conditionally independent</em></strong>, given <em>C</em>, if

<a id="b66"></a>

$$
\Pr  \{ A ∩ B | C\}  = \Pr  \{ A | C\}  \cdot  \Pr  \{ B | C\} .
$$

<a id="b67"></a>

Give a simple but nontrivial example of two events that are not independent but are conditionally independent given a third event.

<a id="b68"></a>

<strong>★ C.2-8</strong> Professor Gore teaches a music class on rhythm in which three students—Jeff, Tim, and Carmine—are in danger of failing. Professor Gore tells the three that one of them will pass the course and the other two will fail. Carmine asks Professor Gore privately which of Jeff and Tim will fail, arguing that since he already knows at least one of them will fail, the professor won’t be revealing any information about Carmine’s outcome. In a breach of privacy law, Professor Gore tells Carmine that Jeff will fail. Carmine feels somewhat relieved now, figuring that either he or Tim will pass, so that his probability of passing is now 1/2. Is Carmine correct, or is his chance of passing still 1/3? Explain.
