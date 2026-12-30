# Chapter notes

Source pages 117–118 · [中文](../zh/clrs-3-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Knuth [\[259\]](clrs-bibliography-251.md#b8) traces the origin of the <em>O</em>-notation to a number-theory text by P. Bachmann in 1892. The <em>o</em>-notation was invented by E. Landau in 1909 for his discussion of the distribution of prime numbers. The Ω and Θ notations were advocated by Knuth [\[265\]](clrs-bibliography-251.md#b14) to correct the popular, but technically sloppy, practice in the literature of using <em>O</em>-notation for both upper and lower bounds. As noted earlier in this chapter, many people continue to use the <em>O</em>-notation where the Θ-notation is more technically precise. The soft-oh notation Õ in [Problem 3-6](clrs-3-problems.md#b39) was introduced by Babai, Luks, and Seress [\[31\]](clrs-bibliography.md#b30), although it was originally written as <em>O</em>\~. Some authors now define Õ(g(n)) as ignoring factors that are logarithmic in <em>g</em>(<em>n</em>), rather than in <em>n</em>. With this definition, we can say that n2<sup>n</sup> = Õ(2<sup>n</sup>), but with the definition in [Problem 3-6](clrs-3-problems.md#b39), this statement is not true. Further discussion of the history and development of asymptotic notations appears in works by Knuth \[259, 265\] and Brassard and Bratley [\[70\]](clrs-bibliography-51.md#b19).

<a id="b1"></a>

Not all authors define the asymptotic notations in the same way, although the various definitions agree in most common situations. Some of the alternative definitions encompass functions that are not asymptotically nonnegative, as long as their absolute values are appropriately bounded.

<a id="b2"></a>

Equation [(3.29)](clrs-3-3.md#b72) is due to Robbins [\[381\]](clrs-bibliography-351.md#b30). Other properties of elementary mathematical functions can be found in any good mathematical reference, such as Abramowitz and Stegun [\[1\]](clrs-bibliography.md#b0) or Zwillinger [\[468\]](clrs-bibliography-451.md#b17), or in a calculus book, such as Apostol [\[19\]](clrs-bibliography.md#b18) or Thomas et al. [\[433\]](clrs-bibliography-401.md#b32). Knuth [\[259\]](clrs-bibliography-251.md#b8) and Graham, Knuth, and Patashnik [\[199\]](clrs-bibliography-151.md#b48) contain a wealth of material on discrete mathematics as used in computer science.

<a id="b3"></a>

> [<sup>1</sup>](clrs-3-2.md#b6) Within set notation, a colon means “such that.”
