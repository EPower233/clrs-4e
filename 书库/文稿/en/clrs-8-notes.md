# Chapter notes

原版第 310–311 页 · [中文](../zh/clrs-8-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The decision-tree model for studying comparison sorts was introduced by Ford and Johnson [\[150\]](clrs-bibliography-101.md#b49). Knuth’s comprehensive treatise on sorting [\[261\]](clrs-bibliography-251.md#b10) covers many variations on the sorting problem, including the information-theoretic lower bound on the complexity of sorting given here. Ben-Or [\[46\]](clrs-bibliography.md#b45) studied lower bounds for sorting using generalizations of the decision-tree model.

<a id="b1"></a>

Knuth credits H. H. Seward with inventing counting sort in 1954, as well as with the idea of combining counting sort with radix sort. Radix sorting starting with the least significant digit appears to be a folk algorithm widely used by operators of mechanical card-sorting machines. According to Knuth, the first published reference to the method is a 1929 document by L. J. Comrie describing punched-card equipment. Bucket sorting has been in use since 1956, when the basic idea was proposed by Isaac and Singleton [\[235\]](clrs-bibliography-201.md#b34).

<a id="b2"></a>

Munro and Raman [\[338\]](clrs-bibliography-301.md#b37) give a stable sorting algorithm that performs <em>O</em>(<em>n</em><sup>1+<em>ϵ</em></sup>) comparisons in the worst case, where 0 &lt; <em>ϵ</em> ≤ 1 is any fixed constant. Although any of the <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithms make fewer comparisons, the algorithm by Munro and Raman moves data only <em>O</em>(<em>n</em>) times and operates in place.

<a id="b3"></a>

The case of sorting <em>n</em> <em>b</em>-bit integers in <em>o</em>(<em>n</em> lg <em>n</em>) time has been considered by many researchers. Several positive results have been obtained, each under slightly different assumptions about the model of computation and the restrictions placed on the algorithm. All the results assume that the computer memory is divided into addressable <em>b</em>-bit words. Fredman and Willard [\[157\]](clrs-bibliography-151.md#b6) introduced the fusion tree data structure and used it to sort <em>n</em> integers in <em>O</em>(<em>n</em> lg <em>n</em>/lg lg <em>n</em>) time. This bound was later improved to O(n√(lg n)) time by Andersson [\[17\]](clrs-bibliography.md#b16). These algorithms require the use of multiplication and several precomputed constants. Andersson, Hagerup, Nilsson, and Raman [\[18\]](clrs-bibliography.md#b17) have shown how to sort <em>n</em> integers in <em>O</em>(<em>n</em> lg lg <em>n</em>) time without using multiplication, but their method requires storage that can be unbounded in terms of <em>n</em>. Using multiplicative hashing, we can reduce the storage needed to <em>O</em>(<em>n</em>), but then the <em>O</em>(<em>n</em> lg lg <em>n</em>) worst-case bound on the running time becomes an expected-time bound. Generalizing the exponential search trees of Andersson [\[17\]](clrs-bibliography.md#b16), Thorup [\[434\]](clrs-bibliography-401.md#b33) gave an <em>O</em>(<em>n</em>(lg lg <em>n</em>)<sup>2</sup>)-time sorting algorithm that does not use multiplication or randomization, and it uses linear space. Combining these techniques with some new ideas, Han [\[207\]](clrs-bibliography-201.md#b6) improved the bound for sorting to <em>O</em>(<em>n</em> lg lg <em>n</em> lg lg lg <em>n</em>) time. Although these algorithms are important theoretical breakthroughs, they are all fairly complicated and at the present time seem unlikely to compete with existing sorting algorithms in practice.

<a id="b4"></a>

The columnsort algorithm in [Problem 8-7](clrs-8-problems.md#b45) is by Leighton [\[286\]](clrs-bibliography-251.md#b35).

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=295) The choice of <em>r</em> = ⌊lg <em>n</em>⌋ assumes that <em>n</em> &gt; 1. If <em>n</em> ≤ 1, there is nothing to sort.
