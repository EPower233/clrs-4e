# Solution to Exercise 32.1-2

Source page 397 · [中文](../zh/clrs-sup-3-s-32-1-2.md) · [目录](../目录.md)

[Question](clrs-32-1.md#b9)

<a id="b0"></a>

As soon as a position j is found such that P\[j\] ≠ T\[s + j\], set s = s + j + 1. Since we assume that all characters in P are unique, the character P\[1\] does not occur within T\[s + 2: s + j\]. The next possible location in T where P\[1\] could occur is T\[s + j + 1\].

<a id="b1"></a>

The running time becomes O(n) because each character in T is examined at most once.
