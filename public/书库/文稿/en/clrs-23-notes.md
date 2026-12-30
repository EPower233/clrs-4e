# Chapter notes

Source pages 866–868 · [中文](../zh/clrs-23-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Lawler [\[276\]](clrs-bibliography-251.md#b25) has a good discussion of the all-pairs shortest-paths problem. He attributes the matrix-multiplication algorithm to the folklore. The Floyd-Warshall algorithm is due to Floyd [\[144\]](clrs-bibliography-101.md#b43), who based it on a theorem of Warshall [\[450\]](clrs-bibliography-401.md#b49) that describes how to compute the transitive closure of boolean matrices. Johnson’s algorithm is taken from [\[238\]](clrs-bibliography-201.md#b37).

<a id="b1"></a>

Several researchers have given improved algorithms for computing shortest paths via matrix multiplication. Fredman [\[153\]](clrs-bibliography-151.md#b2) shows how to solve the all-pairs shortest paths problem using <em>O</em>(<em>V</em><sup>5/2</sup>) comparisons between sums of edge weights and obtains an algorithm that runs in $O\!\left(V^3\left(\frac{\lg\lg V}{\lg V}\right)^{1/3}\right)$ time, which is slightly better than the running time of the Floyd-Warshall algorithm. This bound has been improved several times, and the fastest algorithm is now by Williams [\[457\]](clrs-bibliography-451.md#b6), with a running time of O(V<sup>3</sup>/2<sup>Ω(lg<sup>1/2</sup> V)</sup>).

> 校注　第四版英文底本把指数 1/3 排在一个斜杠右上方，括号缺失。参照第三版中译本第 25 章注记（第 413 页），这里将指数作用于整个对数之比。

<a id="b2"></a>

Another line of research demonstrates how to apply algorithms for fast matrix multiplication (see the chapter notes for [Chapter 4](clrs-4.md)) to the all-pairs shortest paths problem. Let <em>O</em>(<em>n</em><sup>ω</sup>) be the running time of the fastest algorithm for multiplying two <em>n</em> × <em>n</em> matrices. Galil and Margalit \[170, 171\] and Seidel [\[403\]](clrs-bibliography-401.md#b2) designed algorithms that solve the all-pairs shortest paths problem in undirected, unweighted graphs in (<em>V</em><sup>ω</sup><em>p</em>(<em>V</em>)) time, where <em>p</em>(<em>n</em>) denotes a particular function that is polylogarithmically bounded in <em>n</em>. In dense graphs, these algorithms are faster than the <em>O</em>(<em>VE</em>) time needed to perform |<em>V</em>| breadth-first searches. Several researchers have extended these results to give algorithms for solving the all-pairs shortest paths problem in undirected graphs in which the edge weights are integers in the range {1, 2, … , <em>W</em>}. The asymptotically fastest such algorithm, by Shoshan and Zwick [\[410\]](clrs-bibliography-401.md#b9), runs in <em>O</em>(<em>W V</em><sup>ω</sup><em>p</em>(<em>V W</em>)) time. In directed graphs, the best algorithm to date is due to Zwick [\[467\]](clrs-bibliography-451.md#b16) and runs in $\widetilde{O}\bigl(W^{1/(4-\omega)}\allowbreak V^{2+1/(4-\omega)}\bigr)$ time.

<a id="b3"></a>

Karger, Koller, and Phillips [\[244\]](clrs-bibliography-201.md#b43) and independently McGeoch [\[320\]](clrs-bibliography-301.md#b19) have given a time bound that depends on <em>E</em><sup>\*</sup>, the set of edges in <em>E</em> that participate in some shortest path. Given a graph with nonnegative edge weights, their algorithms run in <em>O</em>(<em>VE</em><sup>\*</sup> + <em>V</em><sup>2</sup> lg <em>V</em>) time and improve upon running Dijkstra’s algorithm |<em>V</em>| times when |<em>E</em><sup>\*</sup>| = <em>o</em>(<em>E</em>). Pettie [\[355\]](clrs-bibliography-351.md#b4) uses an approach based on component hierarchies to achieve a running time of <em>O</em>(<em>VE</em> + <em>V</em><sup>2</sup> lg lg <em>V</em>), and the same running time is also achieved by Hagerup [\[205\]](clrs-bibliography-201.md#b4).

<a id="b4"></a>

Baswana, Hariharan, and Sen [\[37\]](clrs-bibliography.md#b36) examined decremental algorithms, which allow a sequence of intermixed edge deletions and queries, for maintaining all-pairs shortest paths and transitive-closure information. When a path exists, their randomized transitive-closure algorithm can fail to report it with probability 1/<em>n</em><sup><em>c</em></sup> for an arbitrary <em>c</em> &gt; 0.

<a id="b5"></a>

The query times are <em>O</em>(1) with high probability. For transitive closure, the amortized time for each update is <em>O</em>(<em>V</em><sup>4/3</sup> lg<sup>1/3</sup><em>V</em>). By comparison, [Problem 23-1](clrs-23-problems.md#b0), in which edges are inserted, asks for an incremental algorithm. For all-pairs shortest paths, the update times depend on the queries. For queries just giving the shortest-path weights, the amortized time per update is <em>O</em>(<em>V</em><sup>3</sup>/<em>E</em> lg<sup>2</sup><em>V</em>). To report the actual shortest path, the amortized update time is min {O(V<sup>3/2</sup>√(lg V)), O(V<sup>3</sup>/E lg<sup>2</sup> V)}. Demetrescu and Italiano [\[111\]](clrs-bibliography-101.md#b10) showed how to handle update and query operations when edges are both inserted and deleted, as long as the range of edge weights is bounded.

<a id="b6"></a>

Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4) defined an algebraic structure known as a “closed semiring,” which serves as a general framework for solving path problems in directed graphs. Both the Floyd-Warshall algorithm and the transitive-closure algorithm from [Section 23.2](clrs-23-2.md) are instantiations of an all-pairs algorithm based on closed semirings. Maggs and Plotkin [\[309\]](clrs-bibliography-301.md#b8) showed how to find minimum spanning trees using a closed semiring.

<a id="b7"></a>

> [<sup>1</sup>](clrs-23.md#b0) According to a report cited by U.S. Department of Transportation Federal Highway Administration, “a reasonable ‘rule of thumb’ is one signalized intersection per 1,000 population.”

<a id="b8"></a>

> [<sup>2</sup>](clrs-23-1.md#b25) An algebraic <strong><em>semiring</em></strong> contains operations ⊕, which is commutative with identity <em>I</em><sub>⊕</sub>, and ⊕, with identity <em>I</em><sub>⊕</sub>, where ⊕ distributes over ⊕ on both the left and right, and where <em>I</em><sub>⊕</sub>⊕<em>x</em> = <em>x</em>⊕<em>I</em><sub>⊕</sub> = <em>I</em><sub>⊕</sub> for all <em>x</em>. Standard matrix multiplication, as in MATRIX-MULTIPLY, uses the semiring with + for ⊕, ⊕ for ⊕, 0 for <em>I</em><sub>⊕</sub>, and 1 for <em>I</em><sub>⊕</sub>. The procedure EXTEND-SHORTEST-PATHS uses another semiring, known as the <strong><em>tropical semiring</em></strong>, with min for ⊕, + for ⊕, ∞ for <em>I</em><sub>⊕</sub>, and 0 for <em>I</em><sub>⊕</sub>.

> 校注　原页将两种运算都印成了 ⊕。若分别记作 ⊕ 和 ⊗，则 ⊗ 对 ⊕ 满足左右分配律，且 ⊕ 的单位元 e 满足 e ⊗ x = x ⊗ e = e。标准矩阵乘法的两种运算分别是 + 和 ×，单位元分别为 0 和 1。热带半环的两种运算分别是 min 和 +，单位元分别为 ∞ 和 0。
