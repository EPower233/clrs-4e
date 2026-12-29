# Solution to Exercise 19.2-6

Source page 266 · [中文](../zh/clrs-sup-3-s-19-2-6.md) · [目录](../目录.md)

[Question](clrs-19-2.md#b24)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let’s call the two lists A and B, and suppose that the representative of the new list will be the representative of A. Rather than appending B to the end of A, instead splice B into A right after the first element of A. We have to traverse B to update pointers to the set object anyway, so we can just make the last element of B point to the second element of A.
