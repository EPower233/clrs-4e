# Solution to Exercise 19.4-4

Source page 270 · [中文](../zh/clrs-sup-3-s-19-4-4.md) · [目录](../目录.md)

[Question](clrs-19-4.md#b122)

<a id="b0"></a>

Clearly, each `MAKE-SET` and `LINK` operation takes O(1) time. Because the rank of a node is an upper bound on its height, each find path has length O(lg n), which in turn implies that each `FIND-SET` takes O(lg n) time. Thus, any sequence of m `MAKE-SET`, `LINK`, and `FIND-SET` operations on n elements takes O(m lg n) time. It is easy to prove an analogue of [Lemma 19.7](clrs-19-4.md#b39) to show that if we convert a sequence of m′ `MAKE-SET`, `UNION`, and `FIND-SET` operations into a sequence of m `MAKE-SET`, `LINK`, and `FIND-SET` operations that take O(m lg n) time, then the sequence of m′ `MAKE-SET`, `UNION`, and `FIND-SET` operations takes O(m′ lg n) time.
