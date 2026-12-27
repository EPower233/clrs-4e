# Chapter notes

原版第 1023–1024 页 · [中文](../zh/clrs-26-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Parallel computers and algorithmic models for parallel programming have been around in various forms for years. Prior editions of this book included material on sorting networks and the PRAM (Parallel Random-Access Machine) model. The data-parallel model \[58, 217\] is another popular algorithmic programming model, which features operations on vectors and matrices as primitives. The notion of sequential consistency is due to Lamport [\[275\]](clrs-bibliography-251.md#b24).

<a id="b1"></a>

Graham [\[197\]](clrs-bibliography-151.md#b46) and Brent [\[71\]](clrs-bibliography-51.md#b20) showed that there exist schedulers achieving the bound of [Theorem 26.1](clrs-26-1.md#b55). Eager, Zahorjan, and Lazowska [\[129\]](clrs-bibliography-101.md#b28) showed that any greedy scheduler achieves this bound and proposed the methodology of using work and span (although not by those names) to analyze parallel algorithms. Blelloch [\[57\]](clrs-bibliography-51.md#b6) developed an algorithmic programming model based on work and span (which he called “depth”) for data-parallel programming. Blumofe and Leiserson [\[63\]](clrs-bibliography-51.md#b12) gave a distributed scheduling algorithm for task-parallel computations based on randomized “work-stealing” and showed that it achieves the bound <em>E</em>\[<em>T</em><sub><em>P</em></sub>\] ≤ <em>T</em><sub>1</sub>/<em>P</em> + <em>O</em>(<em>T</em><sub>∞</sub>). Arora, Blumofe, and Plaxton [\[20\]](clrs-bibliography.md#b19) and Blelloch, Gibbons, and Matias [\[61\]](clrs-bibliography-51.md#b10) also provided provably good algorithms for scheduling task-parallel computations. The recent literature contains many algorithms and strategies for scheduling parallel programs.

<a id="b2"></a>

The parallel pseudocode and programming model were influenced by Cilk \[290, 291, 383, 396\]. The open-source project OpenCilk (www.opencilk.org) provides Cilk programming as an extension to the C and C++ programming languages. All of the parallel algorithms in this chapter can be coded straightforwardly in Cilk.

<a id="b3"></a>

Concerns about nondeterministic parallel programs were expressed by Lee [\[281\]](clrs-bibliography-251.md#b30) and Bocchino, Adve, Adve, and Snir [\[64\]](clrs-bibliography-51.md#b13). The algorithms literature contains many algorithmic strategies (see, for example, \[60, 85, 118, 140, 160, 282, 283, 412, 461\]) for detecting races and extending the fork-join model to avoid or safely embrace various kinds of nondeterminism. Blelloch, Fineman, Gibbons, and Shun [\[59\]](clrs-bibliography-51.md#b8) showed that deterministic parallel algorithms can often be as fast as, or even faster than, their nondeterministic counterparts.

<a id="b4"></a>

Several of the parallel algorithms in this chapter appeared in unpublished lecture notes by C. E. Leiserson and H. Prokop and were originally implemented in Cilk. The parallel merge-sorting algorithm was inspired by an algorithm due to Akl [\[12\]](clrs-bibliography.md#b11).

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=975) In mathematics, a projection is an idempotent function, that is, a function <em>f</em> such that <em>f</em> ○ <em>f</em> = <em>f</em>. In this case, the function <em>f</em> maps the set 𝒫 of fork-join programs to the set 𝒫<sub><em>S</em></sub> ⊂ 𝒫 of serial programs, which are themselves fork-join programs with no parallelism. For a fork-join program <em>x</em> ∈ 𝒫, since we have <em>f</em> (<em>f</em> (<em>x</em>)) = <em>f</em> (<em>x</em>), the serial projection, as we have defined it, is indeed a mathematical projection.

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=976) Also called a <strong><em>computation dag</em></strong> in the literature.
