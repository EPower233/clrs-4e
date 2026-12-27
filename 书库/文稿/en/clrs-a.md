# A Summations

原版第 1469 页 · [中文](../zh/clrs-a.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 附录A 求和](../../references/clrs.pdf#page=686)

<a id="b0"></a>

When an algorithm contains an iterative control construct such as a <strong>while</strong> or <strong>for</strong> loop, you can express its running time as the sum of the times spent on each execution of the body of the loop. For example, [Section 2.2](clrs-2-2.md) argued that the <em>i</em> th iteration of insertion sort took time proportional to <em>i</em> in the worst case. Adding up the time spent on each iteration produced the summation (or series) ∑<sub>i=2</sub><sup>n</sup> i. Evaluating this summation resulted in a bound of Θ(<em>n</em><sup>2</sup>) on the worst-case running time of the algorithm. This example illustrates why you should know how to manipulate and bound summations.

<a id="b1"></a>

[Section A.1](clrs-a-1.md) lists several basic formulas involving summations. [Section A.2](clrs-a-2.md) offers useful techniques for bounding summations. The formulas in [Section A.1](clrs-a-1.md) appear without proof, though proofs for some of them appear in [Section A.2](clrs-a-2.md) to illustrate the methods of that section. You can find most of the other proofs in any calculus text.
