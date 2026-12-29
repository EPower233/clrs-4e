# Solution to Exercise 13.4-2

Source page 170 · [中文](../zh/clrs-sup-3-s-13-4-2.md) · [目录](../目录.md)

[Question](clrs-13-4.md#b42)

<a id="b0"></a>

The <strong>while</strong> loop of `RB-DELETE-FIXUP` terminates in one of two cases. Either x = T.root, in which case the root’s color is set to black on the last line of the procedure, or x.color = `RED`, in which case the procedure did not climb all the way to the root, so that the root’s color is still black.
