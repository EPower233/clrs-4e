# Solution to Exercise 13.3-4

Source page 169 · [中文](../zh/clrs-sup-3-s-13-3-4.md) · [目录](../目录.md)

[Question](clrs-13-3.md#b52)

<a id="b0"></a>

Colors are set to red only in cases 1 and 3, and in both situations, it is z.p.p that is reddened. If z.p.p is the sentinel, then z.p is the root. By part (b) of the loop invariant and line 1 of `RB-INSERT-FIXUP`, if z.p is the root, then the loop terminates. The only subtlety is in case 2, which sets z = z.p before case 3 recolors z.p.p red. Because case 2 rotates before case 3 recolors, the identity of z.p.p is the same before and after case 2, so there’s no problem.
