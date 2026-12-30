# 32.3 String matching with finite automata

Source pages 1247–1257 · [中文](../zh/clrs-32-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-32-4.md#b0) · [Manual](clrs-sup-2-l-32-4.md#b0)

参校 · 中文第 3 版 · 32.3 利用有限自动机进行字符串匹配 · 第 597 页

<a id="b0"></a>

Many string-matching algorithms build a finite automaton—a simple machine for processing information—that scans the text string <em>T</em> for all occurrences of the pattern <em>P</em>. This section presents a method for building such an automaton. These string-matching automata are efficient: they examine each text character <em>exactly once</em>, taking constant time per text character. The matching time used—after preprocessing the pattern to build the automaton—is therefore Θ(<em>n</em>). The time to build the automaton, however, can be large if Σ is large. [Section 32.4](clrs-32-4.md) describes a clever way around this problem.

<a id="b1"></a>

We begin this section with the definition of a finite automaton. We then examine a special string-matching automaton and show how to use it to find occurrences of a pattern in a text. Finally, we’ll see how to construct the string-matching automaton for a given input pattern.

<a id="b2"></a>

### Finite automata

<a id="b3"></a>

A <strong><em>finite automaton</em></strong> <em>M</em>, illustrated in [Figure 32.5](clrs-32-3.md#b9), is a 5-tuple (<em>Q</em>, <em>q</em><sub>0</sub>, <em>A</em>, Σ, <em>δ</em>), where

<a id="b4"></a>

- <em>Q</em> is a finite set of <strong><em>states</em></strong>,

<a id="b5"></a>

- <em>q</em><sub>0</sub> ∈ <em>Q</em> is the <strong><em>start state</em></strong>,

<a id="b6"></a>

- <em>A</em> ⊆ <em>Q</em> is a distinguished set of <strong><em>accepting states</em></strong>,

<a id="b7"></a>

- Σ is a finite <strong><em>input alphabet</em></strong>,

<a id="b8"></a>

- <em>δ</em> is a function from <em>Q</em> × Σ into <em>Q</em>, called the <strong><em>transition function</em></strong> of <em>M</em>.

<a id="b9"></a>

<table><caption>(a) input</caption><thead><tr><th>state</th><th>a</th><th>b</th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td></tr><tr><td>1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td></tr></tbody></table>

![Automaton (b)](../../assets/credC3/fig-166.svg)

<a id="b10"></a>

<strong>[Figure 32.5](clrs-32-3.md#b9)</strong> A simple two-state finite automaton with state set <em>Q</em> = {0, 1}, start state <em>q</em><sub>0</sub> = 0, and input alphabet Σ = {`a`, `b`}. <strong>(a)</strong> A tabular representation of the transition function <em>δ</em>. <strong>(b)</strong> An equivalent state-transition diagram. State 1, in orange, is the only accepting state. Directed edges represent transitions. For example, the edge from state 1 to state 0 labeled b indicates that <em>δ</em>(1, `b`) = 0. This automaton accepts those strings that end in an odd number of a’s. More precisely, it accepts a string <em>x</em> if and only if <em>x</em> = <em>yz</em>, where <em>y</em> = <em>ϵ</em> or <em>y</em> ends with a b, and <em>z</em> = `a`<sup><em>k</em></sup>, where <em>k</em> is odd. For example, on input `abaaa`, including the start state, this automaton enters the sequence of states 〈0, 1, 0, 1, 0, 1〉, and so it accepts this input. For input `abbaa`, it enters the sequence of states 〈0, 1, 0, 0, 1, 0〉, and so it rejects this input.

<a id="b11"></a>

The finite automaton begins in state <em>q</em><sub>0</sub> and reads the characters of its input string one at a time. If the automaton is in state <em>q</em> and reads input character <em>a</em>, it moves (“makes a transition”) from state <em>q</em> to state <em>δ</em>(<em>q</em>, <em>a</em>). Whenever its current state <em>q</em> is a member of <em>A</em>, the machine <em>M</em> has <strong><em>accepted</em></strong> the string read so far. An input that is not accepted is <strong><em>rejected</em></strong>.

<a id="b12"></a>

A finite automaton <em>M</em> induces a function <em>ϕ</em>, called the <strong><em>final-state function</em></strong>, from Σ<sup>\*</sup> to <em>Q</em> such that <em>ϕ</em>(<em>w</em>) is the state <em>M</em> ends up in after reading the string <em>w</em>. Thus, <em>M</em> accepts a string <em>w</em> if and only if <em>ϕ</em>(<em>w</em>) ∈ <em>A</em>. We define the function <em>ϕ</em> recursively, using the transition function:

<a id="b13"></a>

$$
\begin{aligned}\phi(\epsilon)&=q_0\,,\\\phi(wa)&=\delta(\phi(w),a)\quad\text{for }w\in\Sigma^*,\ a\in\Sigma\,.\end{aligned}
$$

<a id="b14"></a>

### String-matching automata

<a id="b15"></a>

For a given pattern <em>P</em>, a preprocessing step constructs a string-matching automaton specific to <em>P</em>. The automaton then searches the text string for occurrences of <em>P</em>. [Figure 32.6](clrs-32-3.md#b18) illustrates the automaton for the pattern <em>P</em> = `ababaca`. From now on, let’s assume that <em>P</em> is fixed, and for brevity, we won’t bother to indicate the dependence upon <em>P</em> in our notation.

<a id="b16"></a>

In order to specify the string-matching automaton corresponding to a given pattern <em>P</em>\[1:<em>m</em>\], we first define an auxiliary function <em>σ</em>, called the <strong><em>suffix function</em></strong> corresponding to the pattern <em>P</em>. The function <em>σ</em> maps Σ<sup>\*</sup> to {0, 1, …, <em>m</em>} such that <em>σ</em>(<em>x</em>) is the length of the longest prefix of <em>P</em> that is also a suffix of <em>x</em>:

<a id="b17"></a>

$$
\sigma (x) = \max  \{ k : P[: k] ⊐ x\} .\tag{32.3}
$$

<a id="b18"></a>

![Automaton (a)](../../assets/credC3/fig-167.svg)

<table><caption>(b) input</caption><thead><tr><th>state</th><th>a</th><th>b</th><th>c</th><th><span>P</span></th></tr></thead><tbody><tr><td>0</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>b</td></tr><tr><td>2</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>3</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">4</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>b</td></tr><tr><td>4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>5</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">4</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">6</td><td>c</td></tr><tr><td>6</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td>a</td></tr><tr><td>7</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">1</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">2</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">0</td><td></td></tr></tbody></table>



<table><caption>(c)</caption><thead><tr><th><span>i</span></th><th>–</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th></tr></thead><tbody><tr><td><span>T[i]</span></td><td>–</td><td>a</td><td>b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">b</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">c</td><td style="background-color: rgb(215, 237, 251); color: rgb(20, 47, 68);">a</td><td>b</td><td>a</td></tr><tr><td>state <span>ϕ(T<sub>i</sub>)</span></td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>4</td><td>5</td><td>6</td><td style="background-color: rgb(255, 243, 199); color: rgb(70, 57, 30);">7</td><td>2</td><td>3</td></tr></tbody></table>

<a id="b19"></a>

<strong>[Figure 32.6](clrs-32-3.md#b18) (a)</strong> A state-transition diagram for the string-matching automaton that accepts all strings ending in the string `ababaca`. State 0 is the start state, and state 7 (in orange) is the only accepting state. The transition function <em>δ</em> is defined by equation (32.4), and a directed edge from state <em>i</em> to state <em>j</em> labeled <em>a</em> represents <em>δ</em>(<em>i</em>, <em>a</em>) = <em>j</em>. The right-going edges forming the “spine” of the automaton, shown in blue, correspond to successful matches between pattern and input characters. Except for the edges from state 7 to states 1 and 2, the left-going edges correspond to mismatches. Some edges corresponding to mismatches are omitted: by convention, if a state <em>i</em> has no outgoing edge labeled <em>a</em> for some <em>a</em> ∈ Σ, then <em>δ</em>(<em>i</em>, <em>a</em>) = 0. <strong>(b)</strong> The corresponding transition function <em>δ</em>, and the pattern string <em>P</em> = `ababaca`. The entries corresponding to successful matches between pattern and input characters are shown in blue. <strong>(c)</strong> The operation of the automaton on the text <em>T</em> = `abababacaba`. Under each text character <em>T</em>\[<em>i</em>\] appears the state <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]) that the automaton is in after processing the prefix <em>T</em>\[:<em>i</em>\]. The substring of the pattern that occurs in the text is highlighted in blue. The automaton finds this one occurrence of the pattern, ending in position 9.

<a id="b20"></a>

The suffix function <em>σ</em> is well defined since the empty string <em>P</em>\[:0\] = <em>ϵ</em> is a suffix of every string. As examples, for the pattern <em>P</em> = `ab`, we have <em>σ</em>(<em>ε</em>) = 0, <em>σ</em>(`ccaca`) = 1, and <em>σ</em>(`ccab`) = 2. For a pattern <em>P</em> of length <em>m</em>, we have <em>σ</em>(<em>x</em>) = <em>m</em> if and only if <em>P</em> ⊐ <em>x</em>. From the definition of the suffix function, <em>x</em> ⊐ <em>y</em> implies <em>σ</em>(<em>x</em>) ≤ <em>σ</em>(<em>y</em>) (see [Exercise 32.3-4](clrs-32-3.md#b62)).

<a id="b21"></a>

We are now ready to define the string-matching automaton that corresponds to a given pattern <em>P</em>\[1:<em>m</em>\]:

<a id="b22"></a>

- The state set <em>Q</em> is {0, 1, …, <em>m</em>}. The start state <em>q</em><sub>0</sub> is state 0, and state <em>m</em> is the only accepting state.

<a id="b23"></a>

- The transition function <em>δ</em> is defined, for any state <em>q</em> and character <em>a</em>, by

<a id="b24"></a>

$$
δ(q,\allowbreak  a) = \sigma (P[: q]a).\tag{32.4}
$$

<a id="b25"></a>

As the automaton consumes characters of the text <em>T</em>, it is trying to build a match of the pattern <em>P</em> against the most recently seen characters of <em>T</em>. At any time, the state number <em>q</em> gives the length of the longest prefix of <em>P</em> that matches the most recently seen text characters. Whenever the automaton reaches state <em>m</em>, the <em>m</em> most recently seen text characters match the first <em>m</em> characters of <em>P</em>. Since <em>P</em> has length <em>m</em>, reaching state <em>m</em> means that the <em>m</em> most recently seen text characters match the entire pattern, so that the automaton has found a match.

<a id="b26"></a>

With this intuition behind the design of the automaton, here is the reasoning behind defining <em>δ</em>(<em>q</em>, <em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>). Suppose that the automaton is in state <em>q</em> after reading the first <em>i</em> characters of the text, that is, <em>q</em> = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]). The intuitive idea then says that <em>q</em> also equals the length of the longest prefix of <em>P</em> that matches a suffix of <em>T</em>\[:<em>i</em>\] or, equivalently, that <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\]). Thus, since <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]) and <em>σ</em>(<em>T</em>\[:<em>i</em>\]) both equal <em>q</em>, we will see (in [Theorem 32.4](clrs-32-3.md#b46) on page 973) that the automaton maintains the following invariant:

<a id="b27"></a>

$$
\phi (T[: i]) = \sigma (T[: i]).\tag{32.5}
$$

<a id="b28"></a>

If the automaton is in state <em>q</em> and reads the next character <em>T</em>\[<em>i</em> + 1\] = <em>a</em>, then the transition should lead to the state corresponding to the longest prefix of <em>P</em> that is a suffix of <em>T</em>\[:<em>i</em>\]<em>a</em>. That state is <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>), and equation (32.5) gives <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>). Because <em>P</em>\[:<em>q</em>\] is the longest prefix of <em>P</em> that is a suffix of <em>T</em>\[:<em>i</em>\], the longest prefix of <em>P</em> that is a suffix of <em>T</em>\[:<em>i</em>\]<em>a</em> has length not only <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>), but also <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>), and so <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>). ([Lemma 32.3](clrs-32-3.md#b42) on page 972 will prove that <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>).) Thus, when the automaton is in state <em>q</em>, the transition function <em>δ</em> on character <em>a</em> should take the automaton to state <em>δ</em>(<em>q</em>, <em>a</em>) = <em>δ</em>(<em>ϕ</em>(<em>T</em>\[:<em>i</em>\]), <em>a</em>) = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>) (with the last equality following from equation (32.5)).

<a id="b29"></a>

There are two cases to consider, depending on whether the next character continues to match the pattern. In the first case, <em>a</em> = <em>P</em>\[<em>q</em> + 1\], so that the character <em>a</em> continues to match the pattern. In this case, because <em>δ</em>(<em>q</em>, <em>a</em>) = <em>q</em> + 1, the transition continues to go along the “spine” of the automaton (the blue edges in [Figure 32.6](clrs-32-3.md#b18)(a)). In the second case, <em>a</em> ≠ <em>P</em>\[<em>q</em> + 1\], so that <em>a</em> does not extend the match being built. In this case, we need to find the longest prefix of <em>P</em> that is also a suffix of <em>T</em>\[:<em>i</em>\]<em>a</em>, which will have length at most <em>q</em>. The preprocessing step matches the pattern against itself when creating the string-matching automaton, so that the transition function can quickly identify the longest such smaller prefix of <em>P</em>.

<a id="b30"></a>

Let’s look at an example. Consider state 5 in the string-matching automaton of [Figure 32.6](clrs-32-3.md#b18). In state 5, the five most recently read characters of <em>T</em> are `ababa`, the characters along the spine of the automaton that reach state 5. If the next character of <em>T</em> is `c`, then the most recently read characters of <em>T</em> are `ababac`, which is the prefix of <em>P</em> with length 6. The automaton should continue along the spine to state 6.

<a id="b31"></a>

This is the first case, in which the match continues, and <em>δ</em>(5, `c`) = 6. To illustrate the second case, suppose that in state 5, the next character of <em>T</em> is `b`, so the most recently read characters of <em>T</em> are `ababab`. Here, the longest prefix of <em>P</em> that matches the most recently read characters of <em>T</em>—that is, a suffix of the portion of <em>T</em> read so far—is `abab`, with length 4, so <em>δ</em>(5, `b`) = 4.

<a id="b32"></a>

To clarify the operation of a string-matching automaton, the simple and efficient procedure FINITE-AUTOMATON-MATCHER simulates the behavior of such an automaton (represented by its transition function <em>δ</em>) in finding occurrences of a pattern <em>P</em> of length <em>m</em> in an input text <em>T</em>\[1:<em>n</em>\]. As for any string-matching automaton for a pattern of length <em>m</em>, the state set <em>Q</em> is {0, 1, …, <em>m</em>}, the start state is 0, and the only accepting state is state <em>m</em>. From the simple loop structure of FINITE-AUTOMATON-MATCHER, you can see that its matching time on a text string of length <em>n</em> is Θ(<em>n</em>), assuming that each lookup of the transition function <em>δ</em> takes constant time. This matching time, however, does not include the preprocessing time required to compute the transition function. We address this problem later, after first proving that the procedure FINITE-AUTOMATON-MATCHER operates correctly.

<a id="b33"></a>

```
FINITE-AUTOMATON-MATCHER(T, δ, n, m)
1  q = 0
2  for i = 1 to n
3      q = δ(q, T[i])
4      if q == m
5          print “Pattern occurs with shift” i – m
```

<a id="b34"></a>

Let’s examine how the automaton operates on an input text <em>T</em>\[1:<em>n</em>\]. We will prove that the automaton is in state <em>σ</em>(<em>T</em>\[:<em>i</em>\]) after reading character <em>T</em>\[<em>i</em>\]. Since <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>m</em> if and only if <em>P</em> ⊐ <em>T</em>\[:<em>i</em>\], the machine is in the accepting state <em>m</em> if and only if it has just read the pattern <em>P</em>. We start with two lemmas about the suffix function <em>σ</em>.

<a id="b35"></a>

> <strong><em>Lemma 32.2 (Suffix-function inequality)</em></strong>

<a id="b36"></a>

For any string <em>x</em> and character <em>a</em>, we have <em>σ</em>(<em>xa</em>) ≤ <em>σ</em>(<em>x</em>) + 1.

<a id="b37"></a>

![Figure 32.7 An illustration for the proof of Lemma 32.2. The figure shows that r ≤ σ(x)…](../../assets/credC4/fig-32-7.svg)

<a id="b38"></a>

<strong>[Figure 32.7](clrs-32-3.md#b37)</strong> An illustration for the proof of [Lemma 32.2](clrs-32-3.md#b35). The figure shows that <em>r</em> ≤ <em>σ</em>(<em>x</em>) + 1, where <em>r</em> = <em>σ</em>(<em>xa</em>).

<a id="b39"></a>

![Figure 32.8 An illustration for the proof of Lemma 32.3. The figure shows that r = σ(P…](../../assets/credC4/fig-32-8.svg)

<a id="b40"></a>

<strong>[Figure 32.8](clrs-32-3.md#b39)</strong> An illustration for the proof of [Lemma 32.3](clrs-32-3.md#b42). The figure shows that <em>r</em> = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>), where <em>q</em> = <em>σ</em>(<em>x</em>) and <em>r</em> = <em>σ</em>(<em>xa</em>).

<a id="b41"></a>

<strong><em>Proof</em></strong> Referring to [Figure 32.7](clrs-32-3.md#b37), let <em>r</em> = <em>σ</em>(<em>xa</em>). If <em>r</em> = 0, then the conclusion <em>σ</em>(<em>xa</em>) = <em>r</em> ≤ <em>σ</em>(<em>x</em>)+1 is trivially satisfied since <em>σ</em>(<em>x</em>) is nonnegative. Now assume that <em>r</em> &gt; 0. Then, <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em>, by the definition of <em>σ</em>. Thus, <em>P</em>\[:<em>r</em> − 1\] ⊐ <em>x</em>, by dropping the <em>a</em> from both the end of <em>P</em>\[:<em>r</em>\] and the end of <em>xa</em>. Therefore, <em>r</em> – 1 ≤ <em>σ</em>(<em>x</em>), since <em>σ</em>(<em>x</em>) is the largest <em>k</em> such that <em>P</em>\[:<em>k</em>\] ⊐ <em>x</em>, and thus <em>σ</em>(<em>xa</em>) = <em>r</em> ≤ <em>σ</em>(<em>x</em>) + 1. ▪

<a id="b42"></a>

> <strong><em>Lemma 32.3 (Suffix-function recursion lemma)</em></strong>

<a id="b43"></a>

For any string <em>x</em> and character <em>a</em>, if <em>q</em> = <em>σ</em>(<em>x</em>), then <em>σ</em>(<em>xa</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>).

<a id="b44"></a>

<strong><em>Proof</em></strong> The definition of <em>σ</em> gives that <em>P</em>\[:<em>q</em>\] ⊐ <em>x</em>. As [Figure 32.8](clrs-32-3.md#b39) shows, we also have <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>. Let <em>r</em> = <em>σ</em>(<em>xa</em>). Then <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em> and, by [Lemma 32.2](clrs-32-3.md#b35), <em>r</em> ≤ <em>q</em> + 1. Thus, we have |<em>P</em>\[:<em>r</em>\]| = <em>r</em> ≤ <em>q</em> + 1 = |<em>P</em>\[:<em>q</em>\]<em>a</em>|. Since <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>, <em>P</em>\[:<em>r</em>\] ⊐ <em>xa</em>, and |<em>P</em>\[:<em>r</em>\]| ≤ |<em>P</em>\[:<em>q</em>\]<em>a</em>|, [Lemma 32.1](clrs-32.md#b14) on page 959 implies that <em>P</em>\[:<em>r</em>\] ⊐ <em>P</em>\[:<em>q</em>\]<em>a</em>. Therefore, <em>r</em> ≤ σ(<em>P</em>\[:<em>q</em>\]<em>a</em>), that is, <em>σ</em>(<em>xa</em>) ≤ <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>). But we also have <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>) ≤ <em>σ</em>(<em>xa</em>), since <em>P</em>\[:<em>q</em>\]<em>a</em> ⊐ <em>xa</em>. Thus, <em>σ</em>(<em>xa</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>). ▪

> 校注　原页在 r ≤ (P\[:q\]a) 处漏印了函数符号。对照紧接着的等价式，应读作 r ≤ σ(P\[:q\]a)。

<a id="b45"></a>

We are now ready to prove the main theorem characterizing the behavior of a string-matching automaton on a given input text. As noted above, this theorem shows that the automaton is merely keeping track, at each step, of the longest prefix of the pattern that is a suffix of what has been read so far. In other words, the automaton maintains the invariant (32.5).

<a id="b46"></a>

> <strong><em>Theorem 32.4</em></strong>

<a id="b47"></a>

If <em>ϕ</em> is the final-state function of a string-matching automaton for a given pattern <em>P</em> and <em>T</em>\[1:<em>n</em>\] is an input text for the automaton, then

<a id="b48"></a>

$$
\phi (T[:i]) = \sigma (T[:i])
$$

<a id="b49"></a>

$$
\text{for }i=0,1,\ldots,n\,.
$$

<a id="b50"></a>

<strong><em>Proof</em></strong> The proof is by induction on <em>i</em>. For <em>i</em> = 0, the theorem is trivially true, since <em>T</em>\[:0\] = <em>ε</em>. Thus, <em>ϕ</em>(<em>T</em>\[:0\]) = 0 = <em>σ</em>(<em>T</em>\[:0\]).

<a id="b51"></a>

Now assume that <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]) = <em>σ</em>(<em>T</em>\[:<em>i</em>\]). We will prove that <em>ϕ</em>(<em>T</em>\[:<em>i</em> + 1\]) = <em>σ</em>(<em>T</em>\[:<em>i</em> + 1\]). Let <em>q</em> denote <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]), so that <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\]), and let <em>a</em> denote <em>T</em>\[<em>i</em> + 1\]. Then,

<a id="b52"></a>

<em>ϕ</em>(<em>T</em>\[:<em>i</em> + 1\]) = <em>ϕ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) (by the definitions of <em>T</em>\[:<em>i</em> + 1\] and <em>a</em>) = <em>δ</em>(<em>ϕ</em>(<em>T</em>\[:<em>i</em>\]), <em>a</em>) (by the definition of <em>ϕ</em>) = <em>δ</em>(<em>q</em>, <em>a</em>) (by the definition of <em>q</em>) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>a</em>) (by the definition (32.4) of <em>δ</em>) = <em>σ</em>(<em>T</em>\[:<em>i</em>\]<em>a</em>) (by [Lemma 32.3](clrs-32-3.md#b42)) = σ(<em>T</em>\[:<em>i</em> + 1\]) (by the definition of <em>T</em>\[:<em>i</em> + 1\]). ▪

> 校注　推导的最后一行只印了括号内的串。结合上一行和代换关系，这里应读作 σ(T\[:i + 1\])。

<a id="b53"></a>

By [Theorem 32.4](clrs-32-3.md#b46), if the machine enters state <em>q</em> on line 3, then <em>q</em> is the largest value such that <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>i</em>\]. Thus, in line 4, <em>q</em> = <em>m</em> if and only if the machine has just read an occurrence of the pattern <em>P</em>. Therefore, FINITE-AUTOMATON-MATCHER operates correctly.

<a id="b54"></a>

### Computing the transition function

<a id="b55"></a>

The procedure [COMPUTE-TRANSITION-FUNCTION](clrs-32-3.md#b56) computes the transition function <em>δ</em> from a given pattern <em>P</em>\[1:<em>m</em>\]. It computes <em>δ</em>(<em>q</em>, <em>a</em>) in a straightforward manner according to its definition in equation (32.4). The nested loops beginning on lines 1 and 2 consider all states <em>q</em> and all characters <em>a</em>, and lines 3–6 set <em>δ</em>(<em>q</em>, <em>a</em>) to be the largest <em>k</em> such that <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]<em>a</em>. The code starts with the largest conceivable value of <em>k</em>, which is <em>q</em>+1, unless <em>q</em> = <em>m</em>, in which case <em>k</em> cannot be larger than <em>m</em>. It then decreases <em>k</em> until <em>P</em>\[:<em>k</em>\] is a suffix of <em>P</em>\[:<em>q</em>\]<em>a</em>, which must eventually occur, since <em>P</em>\[:0\] = <em>ε</em> is a suffix of every string.

<a id="b56"></a>

```
COMPUTE-TRANSITION-FUNCTION(P, Σ, m)
1  for q = 0 to m
2      for each character a ∈ Σ
3          k = min {m, q + 1}
4          while P[:k] is not a suffix of P[:q]a
5              k = k – 1
6          δ(q, a) = k
7  return δ
```

<a id="b57"></a>

The running time of COMPUTE-TRANSITION-FUNCTION is <em>O</em>(<em>m</em><sup>3</sup> |Σ|), because the outer loops contribute a factor of <em>m</em> |Σ|, the inner <strong>while</strong> loop can run at most <em>m</em> + 1 times, and the test for whether <em>P</em>\[:<em>k</em>\] is a suffix of <em>P</em>\[:<em>q</em>\]<em>a</em> on line 4 can require comparing up to <em>m</em> characters. Much faster procedures exist. By utilizing some cleverly computed information about the pattern <em>P</em> (see [Exercise 32.4-8](clrs-32-4.md#b78)), the time required to compute <em>δ</em> from <em>P</em> improves to <em>O</em>(<em>m</em> |Σ|). This improved procedure for computing <em>δ</em> provides a way to find all occurrences of a length-<em>m</em> pattern in a length-<em>n</em> text over an alphabet Σ with <em>O</em>(<em>m</em> |Σ|) preprocessing time and Θ(<em>n</em>) matching time.

<a id="b58"></a>

### Exercises

<a id="b59"></a>

<strong>32.3-1</strong> Draw a state-transition diagram for the string-matching automaton for the pattern <em>P</em> = `aabab` over the alphabet Σ = {`a`, `b`} and illustrate its operation on the text string <em>T</em> = `aaababaabaababaab`.

[Solution](clrs-sup-3-s-32-3-1.md#b0) · [Manual](clrs-sup-2-s-32-3-1.md#b0)

<a id="b60"></a>

<strong>32.3-2</strong> Draw a state-transition diagram for the string-matching automaton for the pattern <em>P</em> = `ababbabbababbababbabb` over the alphabet Σ = {`a`, `b`}.

[Solution](clrs-sup-3-s-32-3-2.md#b0) · [Manual](clrs-sup-2-s-32-3-2.md#b0)

<a id="b61"></a>

<strong>32.3-3</strong> A pattern <em>P</em> is <strong><em>nonoverlappable</em></strong> if <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\] implies <em>k</em> = 0 or <em>k</em> = <em>q</em>. Describe the state-transition diagram of the string-matching automaton for a nonoverlappable pattern.

[Solution](clrs-sup-3-s-32-3-3.md#b0) · [Manual](clrs-sup-2-s-32-3-3.md#b0)

<a id="b62"></a>

<strong>32.3-4</strong> Let <em>x</em> and <em>y</em> be prefixes of the pattern <em>P</em>. Prove that <em>x</em> ⊐ <em>y</em> implies <em>σ</em>(<em>x</em>) ≤ <em>σ</em>(<em>y</em>).

[Solution](clrs-sup-3-s-32-3-4.md#b0) · [Manual](clrs-sup-2-s-32-3-4.md#b0)

<a id="b63"></a>

<strong>★ 32.3-5</strong> Given two patterns <em>P</em> and <em>P</em>′, describe how to construct a finite automaton that determines all occurrences of <em>either</em> pattern. Try to minimize the number of states in your automaton.

[Solution](clrs-sup-3-s-32-3-5.md#b0) · [Manual](clrs-sup-2-s-32-3-5.md#b0)

<a id="b64"></a>

<strong>32.3-6</strong> Given a pattern <em>P</em> containing gap characters (see [Exercise 32.1-4](clrs-32-1.md#b13)), show how to build a finite automaton that can find an occurrence of <em>P</em> in a text <em>T</em> in <em>O</em>(<em>n</em>) matching time, where <em>n</em> = |<em>T</em>|.

[Solution](clrs-sup-3-s-32-3-6.md#b0) · [Manual](clrs-sup-2-s-32-3-6.md#b0)
