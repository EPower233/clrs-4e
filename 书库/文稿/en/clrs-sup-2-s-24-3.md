# Solution to Problem 24-3

Source pages 627–629 · [中文](../zh/clrs-sup-2-s-24-3.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>a.</em></strong> Assume for the sake of contradiction that C<sub>k</sub> ∉ T for some C<sub>k</sub> ∈ R<sub>i</sub>. Since C<sub>k</sub> ∉ T, we must have C<sub>k</sub> ∈ S. On the other hand, we have J<sub>i</sub> ∈ T. Thus, the edge (C<sub>k</sub>, J<sub>i</sub>) crosses the cut (S, T). But c(C<sub>k</sub>, J<sub>i</sub>) = ∞ by construction, which contradicts the assumption that (S, T) is a <em>finite</em>-capacity cut.

<a id="b1"></a>

<strong><em>b.</em></strong> Let us define a <strong><em>project-plan</em></strong> as a set of jobs to accept and experts to hire. Let P be a project-plan. We assume that P has two attributes. The attribute P.J denotes the set of accepted jobs, and P.E denotes the set of hired experts.

<a id="b2"></a>

A <strong><em>valid</em></strong> project-plan is one in which all experts that are required by the accepted jobs are hired. Specifically, let P be a valid project plan. If J<sub>i</sub> ∈ P.J, then C<sub>k</sub> ∈ P.E for each C<sub>k</sub> ∈ R<sub>i</sub>. Note that Professor Fieri might decide to hire more experts than those that are actually required.

<a id="b3"></a>

We define the <strong><em>revenue</em></strong> of a project-plan as the total profit from the accepted jobs minus the total cost of the hired experts. The problem asks us to find a valid project plan with maximum revenue.

<a id="b4"></a>

We start by proving the following lemma, which establishes the relationship between the capacity of a cut in flow network G and the revenue of a valid project-plan.

<a id="b5"></a>

#### Lemma (Min-cut max-revenue)

<a id="b6"></a>

There exists a finite-capacity cut (S, T) of G with capacity c(S, T) if and only if there exists a valid project-plan with net revenue $\left(\sum_{J_i\in J}p_i\right)-c(S,T)$.

<a id="b7"></a>

<strong><em>Proof</em></strong> Let (S, T) be a finite-capacity cut of G with capacity c(S, T). We prove one direction of the lemma by constructing the required project-plan.

<a id="b8"></a>

Construct the project-plan P by including J<sub>i</sub> in P.J if and only if J<sub>i</sub> ∈ T and including C<sub>k</sub> in P.E if and only if C<sub>k</sub> ∈ T. From part (a), P is a valid project-plan, since, for every J<sub>i</sub> ∈ P.J, we have C<sub>k</sub> ∈ P.E for each C<sub>k</sub> ∈ R<sub>i</sub>.

<a id="b9"></a>

Since the capacity of the cut is finite, there cannot be any edges of the form (C<sub>k</sub>, J<sub>i</sub>) crossing the cut, where C<sub>k</sub> ∈ S and J<sub>i</sub> ∈ T. All edges going from a vertex in S to a vertex in T must be either of the form (s, C<sub>k</sub>) or of the form (J<sub>i</sub>, t). Let E<sub>C</sub> be the set of edges of the form (s, C<sub>k</sub>) that cross the cut, and let E<sub>J</sub> be the set of edges of the form (J<sub>i</sub>, t) that cross the cut, so that

<a id="b10"></a>

$$
c(S,T)=\sum_{(s,C_{k})\in E_{C}}c(s,C_{k})+\sum_{(J_{i},t)\in E_{J}}c(J_{i},t).
$$

<a id="b11"></a>

Consider edges of the form (s, C<sub>k</sub>). We have

<a id="b12"></a>

(s, C<sub>k</sub>) ∈ E<sub>C</sub> if and only if C<sub>k</sub> ∈ T

<a id="b13"></a>

if and only if C<sub>k</sub> ∈ P.E.

<a id="b14"></a>

By construction, c(s, C<sub>k</sub>) = e<sub>k</sub>. Taking summations over E<sub>C</sub> and over P.E, we obtain

<a id="b15"></a>

$$
\sum_{(s,C_{k})\in E_{C}}c(s,C_{k})=\sum_{C_{k}\in P.\mathit{E}}e_{k}.
$$

<a id="b16"></a>

Similarly, consider edges of the form (J<sub>i</sub>, t). We have

<a id="b17"></a>

(J<sub>i</sub>, t) ∈ E<sub>J</sub> if and only if J<sub>i</sub> ∈ S

<a id="b18"></a>

if and only if J<sub>i</sub> ∉ T

<a id="b19"></a>

if and only if J<sub>i</sub> ∉ P.J.

<a id="b20"></a>

By construction, c(J<sub>i</sub>, t) = p<sub>i</sub>. Taking summations over E<sub>J</sub> and over P.J, we obtain

<a id="b21"></a>

$$
\sum_{(J_{i},t)\in E_{J}}c(J_{i},t)=\sum_{J_{i}\notin P.\mathit{J}}p_{i}.
$$

<a id="b22"></a>

Let v be the net revenue of P. Then, we have

<a id="b23"></a>

$$
\begin{aligned}v&=\sum_{J_i\in P.J}p_i-\sum_{C_k\in P.E}e_k\\ &=\left(\sum_{J_i\in J}p_i-\sum_{J_i\notin P.J}p_i\right)-\sum_{C_k\in P.E}e_k\\ &=\sum_{J_i\in J}p_i-\left(\sum_{J_i\notin P.J}p_i+\sum_{C_k\in P.E}e_k\right)\\ &=\sum_{J_i\in J}p_i-\left(\sum_{(J_i,t)\in E_J}c(J_i,t)+\sum_{(s,C_k)\in E_C}c(s,C_k)\right)\\ &=\left(\sum_{J_i\in J}p_i\right)-c(S,T).\end{aligned}
$$

<a id="b24"></a>

Now, we prove the other direction of the lemma by constructing the required cut from a valid project-plan.

<a id="b25"></a>

Construct the cut (S, T) as follows. For every J<sub>i</sub> ∈ P.J, let J<sub>i</sub> ∈ T. For every C<sub>k</sub> ∈ P.E, let C<sub>k</sub> ∈ T.

<a id="b26"></a>

First, we prove that the cut (S, T) is a finite-capacity cut. Since edges of the form (C<sub>k</sub>, J<sub>i</sub>) are the only infinite-capacity edges, it suffices to prove that there are no edges (C<sub>k</sub>, J<sub>i</sub>) such that C<sub>k</sub> ∈ S and J<sub>i</sub> ∈ T.

<a id="b27"></a>

For the purpose of contradiction, assume there is an edge (C<sub>k</sub>, J<sub>i</sub>) such that C<sub>k</sub> ∈ S and J<sub>i</sub> ∈ T. By our constuction, we must have J<sub>i</sub> ∈ P.J and C<sub>k</sub> ∉ P.E. But since the edge (C<sub>k</sub>, J<sub>i</sub>) exists, we have C<sub>k</sub> ∈ R<sub>i</sub>. Since P is a valid project-plan, we derive the contradiction that C<sub>k</sub> must have been in P.E.

<a id="b28"></a>

From here on, the analysis is the same as the previous direction. In particular, the last equation from the previous analysis holds: the net revenue v equals

<a id="b29"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><mo stretchy="false" lspace="0" rspace="0">(</mo><msub><mo>∑</mo><mrow><msub><mi>J</mi><mi>i</mi></msub><mo>∈</mo><mi>J</mi></mrow></msub><msub><mi>p</mi><mi>i</mi></msub><mo stretchy="false" lspace="0" rspace="0">)</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">−</mo><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>.</mo></math><math style="font-family:Cambria Math,math;font-size:1em"><mo>■</mo></math>

<a id="b30"></a>

We conclude that the problem of finding a maximum-revenue project-plan reduces to the problem of finding a minimum cut in G. Let (S, T) be a minimum cut. From the lemma, the maximum net revenue is given by

<a id="b31"></a>

$$
\left(\sum_{J_i\in J}p_i\right)-c(S,T).
$$

<a id="b32"></a>

<strong><em>c.</em></strong> Construct the flow network G as shown in the problem statement. Obtain a minimum cut (S, T) by running any of the maximum-flow algorithms (say, Edmonds-Karp). Construct the project plan P as follows: add J<sub>i</sub> to P.J if and only if J<sub>i</sub> ∈ T. Add C<sub>k</sub> to P.E if and only if C<sub>k</sub> ∈ T.

<a id="b33"></a>

First, we note that the number of vertices in G is |V | = m + n + 2, and the number of edges in G is |E| = r + m + n. Constructing G and recovering the project-plan from the minimum cut are clearly linear-time operations. The running time of our algorithm is thus asymptotically the same as the running time of the algorithm used to find the minimum cut. If we use Edmonds-Karp to find the minimum cut, the running time is O(VE<sup>2</sup>). Assuming that |R<sub>i</sub>| ≥ 1 for i = 1, …, m gives r ≥ m, and the running time is O((r + n)<sup>3</sup>).
