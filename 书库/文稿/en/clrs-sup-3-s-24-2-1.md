# Solution to Exercise 24.2-1

Source page 356 · [中文](../zh/clrs-sup-3-s-24-2-1.md) · [目录](../目录.md)

[Question](clrs-24-2.md#b136)

<a id="b0"></a>

#### Lemma

<a id="b1"></a>

1\. If v ∉ V<sub>l</sub>(u), then f(u, v) = 0.

<a id="b2"></a>

2\. If v ∉ V<sub>e</sub>(u), then f(v, u) = 0.

<a id="b3"></a>

3\. If v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u), then f′(u, v) = 0.

<a id="b4"></a>

4\. If v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u), then f′(v, u) = 0.

<a id="b5"></a>

#### Proof

<a id="b6"></a>

1\. Let v ∉ V<sub>l</sub>(u) be some vertex. From the definition of V<sub>l</sub>(u), there is no edge in G from u to v. Thus, f(u, v) = 0.

<a id="b7"></a>

2\. Let v ∉ V<sub>e</sub>(u) be some vertex. From the definition of V<sub>e</sub>(u), there is no edge in G from v to u. Thus, f(v, u) = 0.

<a id="b8"></a>

3\. Let v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u) be some vertex. From the definition of V<sub>l</sub>(u) and V<sub>e</sub>(u), neither (u, v) nor (v, u) exists. Therefore, the third condition of the definition of residual capacity (equation (24.2)) applies, and c<sub>f</sub>(u, v) = 0. Thus,

<a id="b9"></a>

$$
f'(u,\allowbreak  v) = 0 .
$$

<a id="b10"></a>

4\. Let v ∉ V<sub>l</sub>(u) ∪ V<sub>e</sub>(u) be some vertex. By equation (24.2), we have that c<sub>f</sub>(v, u) = 0 and thus f′(v, u) = 0. (lemma) ∎

<a id="b11"></a>

We conclude that the summations in equation (24.6) equal the summations in equation (24.5).
