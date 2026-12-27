# Chapter notes

原版第 1058–1059 页 · [中文](../zh/clrs-27-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Online algorithms are widely used in many domains. Some good overviews include the textbook by Borodin and El-Yaniv [\[68\]](clrs-bibliography-51.md#b17), the collection of surveys edited by Fiat and Woeginger [\[142\]](clrs-bibliography-101.md#b41), and the survey by Albers [\[14\]](clrs-bibliography.md#b13).

<a id="b1"></a>

The move-to-front heuristic from [Section 27.2](clrs-27-2.md) was analyzed by Sleator and Tarjan \[416, 417\] as part of their early work on amortized analysis. This rule works quite well in practice.

<a id="b2"></a>

Competitive analysis of online caching also originated with Sleator and Tarjan [\[417\]](clrs-bibliography-401.md#b16). The randomized marking algorithm was proposed and analyzed by Fiat et al. [\[141\]](clrs-bibliography-101.md#b40). Young [\[464\]](clrs-bibliography-451.md#b13) surveys online caching and paging algorithms, and Buchbinder and Naor [\[76\]](clrs-bibliography-51.md#b25) survey primal-dual online algorithms.

<a id="b3"></a>

Specific types of online algorithms are described using other names. <strong><em>Dynamic graph algorithms</em></strong> are online algorithms on graphs, where at each step a vertex or edge undergoes modification. Typically a vertex or edge is either inserted or deleted, or some associated property, such as edge weight, changes. Some graph problems need to be solved again after each change to the graph, and a good dynamic graph algorithm will not need to solve from scratch. For example, edges are inserted and deleted, and after each change to the graph, the minimum spanning tree is recomputed. [Exercise 21.2-8](clrs-21-2.md#b37) asks such a question. Similar questions can be asked for other graph algorithms, such as shortest paths, connectivity, or matching. The first paper in this field is credited to Even and Shiloach [\[138\]](clrs-bibliography-101.md#b37), who study how to maintain a shortest-path tree as edges are being deleted from a graph. Since then hundreds of papers have been published. Demetrescu et al. [\[110\]](clrs-bibliography-101.md#b9) survey early developments in dynamic graph algorithms.

<a id="b4"></a>

For massive data sets, the input data might be too large to store. <strong><em>Streaming algorithms</em></strong> model this situation by requiring the memory used by an algorithm to be significantly smaller than the input size. For example, you may have a graph with <em>n</em> vertices and <em>m</em> edges with <em>m</em> ≫ <em>n</em>, but the memory allowed may be only <em>O</em>(<em>n</em>). Or you may have <em>n</em> numbers, but the memory allowed may only be <em>O</em>(lg <em>n</em>) or O(√n). A streaming algorithm is measured by the number of passes made over the data in addition to the running time of the algorithm. McGregor [\[322\]](clrs-bibliography-301.md#b21) surveys streaming algorithms for graphs and Muthukrishnan [\[341\]](clrs-bibliography-301.md#b40) surveys general streaming algorithms.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1032) The path-compression heuristic in [Section 19.3](clrs-19-3.md) resembles MOVE-TO-FRONT, although it would be more accurately expressed as “move-to-next-to-front.” Unlike MOVE-TO-FRONT in a doubly linked list, path compression can relocate multiple elements to become “next-to-front.”

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1055) This book is heavy. We do not recommend that you carry it on a long hike.

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1056) In case you’re wondering what this problem has to do with cows, some papers about it frame the problem as a cow looking for a field in which to graze.
