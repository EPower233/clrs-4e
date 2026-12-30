# Solution to Exercise 30.1-4

Source page 394 · [中文](../zh/clrs-sup-3-s-30-1-4.md) · [目录](../目录.md)

[Question](clrs-30-1.md#b61)

<a id="b0"></a>

Assume for sake of contradiction that we have a set S of n − 1 point-value pairs that specify a unique polynomial of degree-bound n.

<a id="b1"></a>

By [Theorem 30.1](clrs-30-1.md#b14), S specifies a unique polynomial A(x) of degree-bound n − 1.

<a id="b2"></a>

Choose a point x′ not equal to the x value in any of the n − 1 point-value pairs in S. Let y′ = A(x′), and S′ = S ∪ {(x′, y′)}. By [Theorem 30.1](clrs-30-1.md#b14), S′ specifies a unique polynomial A′(x) of degree-bound n.

<a id="b3"></a>

Now, choose y′′ ≠ y′. Let S′′ = S ∪ {(x′, y′′)}. Again, by [Theorem 30.1](clrs-30-1.md#b14), S′′ specifies a unique polynomial A′′(x) of degree-bound n.

<a id="b4"></a>

We have A(x′) = A′(x′) ≠ A′′(x′). Therefore, the n − 1 point-value pairs in S fail to specify a unique polynomial of degree-bound n.
