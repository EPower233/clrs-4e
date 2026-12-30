# Solution to Exercise 25.2-2

Source pages 658–659 · [中文](../zh/clrs-sup-2-s-25-2-2.md) · [目录](../目录.md)

[Question](clrs-25-2.md#b57)

<a id="b0"></a>

Yes, it is possible to have an unstable matching with two men and two women. Suppose that the women are Mary and Nancy and that the men are Otto and Paul, with the following preferences:

<a id="b1"></a>

Mary: Otto, Paul Nancy: Paul, Otto

<a id="b2"></a>

Otto: Mary, Nancy Paul: Nancy, Mary

<a id="b3"></a>

Then the following matching is unstable:

<a id="b4"></a>

Mary and Paul Nancy and Otto

<a id="b5"></a>

Both pairs are blocking: Mary prefers Otto to Paul, Paul prefers Nancy to Mary, Nancy prefers Paul to Otto, and Otto prefers Mary to Nancy.
