# Chapter 7 overview

Source page 152 · [中文](../zh/clrs-sup-2-l-7-1.md) · [目录](../目录.md)

[Textbook](clrs-7.md#b0)

<a id="b0"></a>

> \[The treatment in the second and later editions differs from that of the first edition. We use a different partitioning method—known as “Lomuto partitioning”—in the second and third editions, rather than the “Hoare partitioning” used in the first edition. Using Lomuto partitioning helps simplify the analysis, which uses indicator random variables in the second edition.\]

<a id="b1"></a>

### Quicksort

<a id="b2"></a>

- Worst-case running time is Θ(n<sup>2</sup>).

<a id="b3"></a>

- Randomized version has expected running time Θ(n lg n), assuming that all elements to be sorted are distinct.

<a id="b4"></a>

- Constants hidden in Θ(n lg n) are small.

<a id="b5"></a>

- Sorts in place.
