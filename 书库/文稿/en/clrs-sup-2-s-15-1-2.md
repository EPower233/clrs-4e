# Solution to Exercise 15.1-2

Source pages 398–399 · [中文](../zh/clrs-sup-2-s-15-1-2.md) · [目录](../目录.md)

[Question](clrs-15-1.md#b42)

<a id="b0"></a>

The proposed approach—selecting the last activity to start that is compatible with all previously selected activities—is really the greedy algorithm but starting from the end rather than the beginning.

<a id="b1"></a>

Another way to look at it is as follows. We are given a set S = {a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub>} of activities, where a<sub>i</sub> = \[s<sub>i</sub>, f<sub>i</sub>), and we propose to find an optimal solution by selecting the last activity to start that is compatible with all previously selected activities. Instead, let us create a set S′ = {a′<sub>1</sub>, a′<sub>2</sub>, …, a′<sub>n</sub>}, where a′<sub>i</sub> = \[f<sub>i</sub>, s<sub>i</sub>). That is, a′<sub>i</sub> is a<sub>i</sub> in reverse. Clearly, a subset of $\{a_{i_{1}},a_{i_{2}},\ldots,a_{i_{k}}\}\subseteq S$ is mutually compatible if and only if the corresponding subset $\left\{a'_{i_1},a'_{i_2},\ldots,a'_{i_k}\right\}\subseteq S'$ is also mutually compatible. Thus, an optimal solution for S maps directly to an optimal solution for S′ and vice versa.

<a id="b2"></a>

The proposed approach of selecting the last activity to start that is compatible with all previously selected activities, when run on S, gives the same answer as the greedy algorithm from the text—selecting the first activity to finish that is compatible with all previously selected activities—when run on S′. The solution that the proposed approach finds for S corresponds to the solution that the text’s greedy algorithm finds for S′, and so it is optimal.
