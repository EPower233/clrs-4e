# Solution to Exercise 32.3-6

Source page 402 · [中文](../zh/clrs-sup-3-s-32-3-6.md) · [目录](../目录.md)

[Question](clrs-32-3.md#b64)

<a id="b0"></a>

As in the solution to [Exercise 32.1-4](clrs-32-1.md#b13), decompose the pattern P as $P_1\diamond P_2\allowbreak\diamond P_3\diamond\ldots\diamond P_k$. Look for the first occurrence of P<sub>1</sub> in the text. If found, start looking for the first occurrence of P<sub>2</sub> after the end of the first occurrence of P<sub>1</sub>. If P<sub>2</sub> is found, start looking for the first occurrence of P<sub>3</sub> after the end of the first occurrence of P<sub>2</sub>, and so on.

<a id="b1"></a>

The way to do so with finite automata is to create k finite automata, M<sub>1</sub>, M<sub>2</sub>, …, M<sub>k</sub>, where M<sub>j</sub> is for subpattern P<sub>j</sub>. Let M<sub>j</sub> have states $q_{j,0},q_{j,1},\ldots,q_{j,l_{j}}$, where l<sub>j</sub> is the length of P<sub>j</sub>. For j = 1, 2, …, k − 1 and each character a ∈ Σ, add a transition $\delta(q_{j,l_{j}},a)=\delta(q_{j+1,0},a)$, so that after matching on P<sub>j</sub> in M<sub>j</sub>, the automaton goes to the state in M<sub>j +1</sub> that M<sub>j +1</sub> would go to upon seeing the next character. The only state in which the entire pattern has been found is $q_{k,l_{k}}$, the last state in the last automaton.
