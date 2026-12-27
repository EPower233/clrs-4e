# Chapter notes

原版第 283 页 · [中文](../zh/clrs-7-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Quicksort was invented by Hoare [\[219\]](clrs-bibliography-201.md#b18), and his version of PARTITION appears in [Problem 7-1](clrs-7-problems.md#b0). Bentley \[51, p. 117\] attributes the PARTITION procedure given in [Section 7.1](clrs-7-1.md) to N. Lomuto. The analysis in [Section 7.4](clrs-7-4.md) based on an analysis due to Motwani and Raghavan [\[336\]](clrs-bibliography-301.md#b35). Sedgewick [\[401\]](clrs-bibliography-401.md#b0) and Bentley [\[51\]](clrs-bibliography-51.md#b0) provide good references on the details of implementation and how they matter.

<a id="b1"></a>

McIlroy [\[323\]](clrs-bibliography-301.md#b22) shows how to engineer a “killer adversary” that produces an array on which virtually any implementation of quicksort takes Θ(<em>n</em><sup>2</sup>) time.

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=255) You can enforce the assumption that the values in an array <em>A</em> are distinct at the cost of Θ(<em>n</em>) additional space and only constant overhead in running time by converting each input value <em>A</em>\[<em>i</em>\] to an ordered pair (<em>A</em>\[<em>i</em>\], <em>i</em>) with (<em>A</em>\[<em>i</em>\], <em>i</em>) &lt; (<em>A</em>\[<em>j</em>\], <em>j</em>) if <em>A</em>\[<em>i</em>\] &lt; <em>A</em>\[<em>j</em>\] or if <em>A</em>\[<em>i</em>\] = <em>A</em>\[<em>j</em>\] and <em>i</em> &lt; <em>j</em>. There are also more practical variants of quicksort that work well when elements are not distinct.
