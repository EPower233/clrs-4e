# Solution to Exercise 14.3-3

Source page 353 · [中文](../zh/clrs-sup-2-s-14-3-3.md) · [目录](../目录.md)

[Question](clrs-14-3.md#b65)

<a id="b0"></a>

Yes, this problem exhibits optimal substructure.

<a id="b1"></a>

Since the subproblems are independent, a cut-and-paste argument works. Suppose that we have a parenthesization P of a sequence of matrices A<sub>1</sub>, …, A<sub>j</sub> that maximizes the number of scalar multiplications. Split the sequence between any two matrices A<sub>k</sub> and A<sub>k +1</sub>. If this problem did not exhibit optimal substructure, there could be a parenthesization A<sub>1</sub>, …, A<sub>k</sub> with even more scalar multiplications. We could then replace the parenthesization of A<sub>1</sub>, …, A<sub>k</sub> in P to achieve an even greater number of scalar multiplications, contradicting our assumption.
