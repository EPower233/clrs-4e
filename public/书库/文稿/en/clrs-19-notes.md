# Chapter notes

Source pages 713–714 · [中文](../zh/clrs-19-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Many of the important results for disjoint-set data structures are due at least in part to R. E. Tarjan. Using aggregate analysis, Tarjan \[427, 429\] gave the first tight upper bound in terms of the very slowly growing inverse α̂(m, n) of Ackermann’s function. (The function <em>A</em><sub><em>k</em></sub>(<em>j</em>) given in [Section 19.4](clrs-19-4.md) is similar to Ackermann’s function, and the function <em>α</em>(<em>n</em>) is similar to α̂(m, n). Both <em>α</em>(<em>n</em>) and α̂(m, n) are at most 4 for all conceivable values of <em>m</em> and <em>n</em>.) An upper bound of <em>O</em>(<em>m</em> lg\* <em>n</em>) was proven earlier by Hopcroft and Ullman \[5, 227\]. The treatment in [Section 19.4](clrs-19-4.md) is adapted from a later analysis by Tarjan [\[431\]](clrs-bibliography-401.md#b30), which is based on an analysis by Kozen [\[270\]](clrs-bibliography-251.md#b19). Harfst and Reingold [\[209\]](clrs-bibliography-201.md#b8) give a potential-based version of Tarjan’s earlier bound.

<a id="b1"></a>

Tarjan and van Leeuwen [\[432\]](clrs-bibliography-401.md#b31) discuss variants on the path-compression heuristic, including “one-pass methods,” which sometimes offer better constant factors in their performance than do two-pass methods. As with Tarjan’s earlier analyses of the basic path-compression heuristic, the analyses by Tarjan and van Leeuwen are aggregate. Harfst and Reingold [\[209\]](clrs-bibliography-201.md#b8) later showed how to make a small change to the potential function to adapt their path-compression analysis to these one-pass variants. Goel et al. [\[182\]](clrs-bibliography-151.md#b31) prove that linking disjoint-set trees randomly yields the same asymptotic running time as union by rank. Gabow and Tarjan [\[166\]](clrs-bibliography-151.md#b15) show that in certain applications, the disjoint-set operations can be made to run in <em>O</em>(<em>m</em>) time.

<a id="b2"></a>

Tarjan [\[428\]](clrs-bibliography-401.md#b27) showed that a lower bound of Ω(m α̂(m, n)) time is required for operations on any disjoint-set data structure satisfying certain technical conditions. This lower bound was later generalized by Fredman and Saks [\[155\]](clrs-bibliography-151.md#b4), who showed that in the worst case, Ω(m α̂(m, n)) (lg <em>n</em>)-bit words of memory must be accessed.
