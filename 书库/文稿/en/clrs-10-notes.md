# Chapter notes

原版第 367 页 · [中文](../zh/clrs-10-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Aho, Hopcroft, and Ullman [\[6\]](clrs-bibliography.md#b5) and Knuth [\[259\]](clrs-bibliography-251.md#b8) are excellent references for elementary data structures. Many other texts cover both basic data structures and their implementation in a particular programming language. Examples of these types of textbooks include Goodrich and Tamassia [\[196\]](clrs-bibliography-151.md#b45), Main [\[311\]](clrs-bibliography-301.md#b10), Shaffer [\[406\]](clrs-bibliography-401.md#b5), and Weiss \[452, 453, 454\]. The book by Gonnet and Baeza-Yates [\[193\]](clrs-bibliography-151.md#b42) provides experimental data on the performance of many data-structure operations.

<a id="b1"></a>

The origin of stacks and queues as data structures in computer science is unclear, since corresponding notions already existed in mathematics and paper-based business practices before the introduction of digital computers. Knuth [\[259\]](clrs-bibliography-251.md#b8) cites A. M. Turing for the development of stacks for subroutine linkage in 1947.

<a id="b2"></a>

Pointer-based data structures also seem to be a folk invention. According to Knuth, pointers were apparently used in early computers with drum memories. The A-1 language developed by G. M. Hopper in 1951 represented algebraic formulas as binary trees. Knuth credits the IPL-II language, developed in 1956 by A. Newell, J. C. Shaw, and H. A. Simon, for recognizing the importance and promoting the use of pointers. Their IPL-III language, developed in 1957, included explicit stack operations.

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=364) Because we have defined a mergeable heap to support MINIMUM and EXTRACT-MIN, we can also refer to it as a <strong><em>mergeable min-heap</em></strong>. Alternatively, if it supports MAXIMUM and EXTRACT-MAX, it is a <strong><em>mergeable max-heap</em></strong>.
