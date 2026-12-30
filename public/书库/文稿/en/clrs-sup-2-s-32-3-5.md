# Solution to Exercise 32.3-5

Source pages 712–713 · [中文](../zh/clrs-sup-2-s-32-3-5.md) · [目录](../目录.md)

[Question](clrs-32-3.md#b63)

<a id="b0"></a>

> \[This solution refers more deeply to automata theory than the textbook does.\]

<a id="b1"></a>

First, create finite automata M and M′ for patterns P and P′, with start states q<sub>0</sub> and q′<sub>0</sub>, respectively. Next, create a new start state q<sup>∗</sup>, and add transitions δ(q<sup>∗</sup>, ε) = q<sub>0</sub> and δ(q<sup>∗</sup>, ε) = q′<sub>0</sub>. We now have a nondeterministic finite automaton. Use the algorithm that converts a nondeterministic finite automaton to a (deterministic) finite automaton, and then use the Myhill-Nerode theorem to minimize the number of states.
