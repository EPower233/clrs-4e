# Solution to Exercise 13.4-5

Source page 170 · [中文](../zh/clrs-sup-3-s-13-4-5.md) · [目录](../目录.md)

[Question](clrs-13-4.md#b45)

<a id="b0"></a>

As pointed out in the text, the node x passed to `RB-DELETE-FIXUP` could be the sentinel T.nil, which is why line 16 of `RB-DELETE` sets x.p = y even though x is y’s right child. Therefore, every line of `RB-DELETE-FIXUP` that accesses x or x.p could access T.nil. No lines in `RB-DELETE-FIXUP` modify the attributes of x, and so no lines in `RB-DELETE-FIXUP` modify T.nil.
