# Solution to Exercise 13.1-6

Source page 165 · [中文](../zh/clrs-sup-3-s-13-1-6.md) · [目录](../目录.md)

[Question](clrs-13-1.md#b29)

<a id="b0"></a>

First, we answer for the smallest number of internal nodes in a red-black tree with black-height k. Such a red-black tree contains only black nodes and k levels of internal nodes. The total number of internal nodes is then 2<sup>k +1</sup> − 1.

> 校注　由本段所说的 k 层内部结点，最小数目为 1 + 2 + ⋯ + 2^(k − 1) = 2^k − 1。原页末式的指数多加了 1。

<a id="b1"></a>

A red-black tree with black-height k and the largest number of internal nodes would have black nodes at even depths and red nodes at odd depths. With black-height k, there are k depths with black nodes and also k depths with red nodes, making the total number of internal nodes 2<sup>2k +1</sup> − 1.

> 校注　内部结点中，黑结点和红结点各占 k 层，共 2k 层。最大内部结点数为 2^(2k) − 1，原页末式的指数多加了 1。
