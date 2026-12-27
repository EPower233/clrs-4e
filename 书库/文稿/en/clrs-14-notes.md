# Chapter notes

原版第 549–551 页 · [中文](../zh/clrs-14-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Bellman [\[44\]](clrs-bibliography.md#b43) began the systematic study of dynamic programming in 1955, publishing a book about it in 1957. The word “programming,” both here and in linear programming, refers to using a tabular solution method. Although optimization techniques incorporating elements of dynamic programming were known earlier, Bellman provided the area with a solid mathematical basis.

<a id="b1"></a>

Galil and Park [\[172\]](clrs-bibliography-151.md#b21) classify dynamic-programming algorithms according to the size of the table and the number of other table entries each entry depends on. They call a dynamic-programming algorithm <em>tD</em>/<em>eD</em> if its table size is <em>O</em>(<em>n</em><sup><em>t</em></sup>) and each entry depends on <em>O</em>(<em>n</em><sup><em>e</em></sup>) other entries. For example, the matrix-chain multiplication algorithm in [Section 14.2](clrs-14-2.md) is 2<em>D</em>/1<em>D</em>, and the longest-common-subsequence algorithm in [Section 14.4](clrs-14-4.md) is 2<em>D</em>/0<em>D</em>.

<a id="b2"></a>

The MATRIX-CHAIN-ORDER algorithm on page 378 is by Muraoka and Kuck [\[339\]](clrs-bibliography-301.md#b38). Hu and Shing \[230, 231\] give an <em>O</em>(<em>n</em> lg <em>n</em>)-time algorithm for the matrix-chain multiplication problem.

<a id="b3"></a>

The <em>O</em>(<em>mn</em>)-time algorithm for the longest-common-subsequence problem appears to be a folk algorithm. Knuth [\[95\]](clrs-bibliography-51.md#b44) posed the question of whether subquadratic algorithms for the LCS problem exist. Masek and Paterson [\[316\]](clrs-bibliography-301.md#b15) answered this question in the affirmative by giving an algorithm that runs in <em>O</em>(<em>mn</em>/lg <em>n</em>) time, where <em>n</em> ≤ <em>m</em> and the sequences are drawn from a set of bounded size. For the special case in which no element appears more than once in an input sequence, Szymanski [\[425\]](clrs-bibliography-401.md#b24) shows how to solve the problem in <em>O</em>((<em>n</em> + <em>m</em>) lg(<em>n</em> + <em>m</em>)) time. Many of these results extend to the problem of computing string edit distances ([Problem 14-5](clrs-14-problems.md#b14)).

<a id="b4"></a>

An early paper on variable-length binary encodings by Gilbert and Moore [\[181\]](clrs-bibliography-151.md#b30), which had applications to constructing optimal binary search trees for the case in which all probabilities <em>p</em><sub><em>i</em></sub> are 0, contains an <em>O</em>(<em>n</em><sup>3</sup>)-time algorithm. Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4) present the algorithm from [Section 14.5](clrs-14-5.md). Splay trees [\[418\]](clrs-bibliography-401.md#b17), which modify the tree in response to the search queries, come within a constant factor of the optimal bounds without being initialized with the frequencies. [Exercise 14.5-4](clrs-14-5.md#b49) is due to Knuth [\[264\]](clrs-bibliography-251.md#b13). Hu and Tucker [\[232\]](clrs-bibliography-201.md#b31) devised an algorithm for the case in which all probabilities <em>p</em><sub><em>i</em></sub> are 0 that uses <em>O</em>(<em>n</em><sup>2</sup>) time and <em>O</em>(<em>n</em>) space. Subsequently, Knuth [\[261\]](clrs-bibliography-251.md#b10) reduced the time to <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b5"></a>

[Problem 14-8](clrs-14-problems.md#b42) is due to Avidan and Shamir [\[30\]](clrs-bibliography.md#b29), who have posted on the web a wonderful video illustrating this image-compression technique.

<a id="b6"></a>

> [<sup>1</sup>](../../original/0.pdf#page=483) If pieces are required to be cut in order of monotonically increasing size, there are fewer ways to consider. For <em>n</em> = 4, only 5 such ways are possible: parts (a), (b), (c), (e), and (h) in [Figure 14.2](clrs-14-1.md#b8). The number of ways is called the [<strong><em>partition function</em></strong>](../../original/0.pdf#page=483), which is approximately equal to $e^{\pi\sqrt{2n/3}}/4n\sqrt3$. This quantity is less than 2<sup><em>n</em>−1</sup>, but still much greater than any polynomial in <em>n</em>. We won’t pursue this line of inquiry further, however.

<a id="b7"></a>

> [<sup>2</sup>](../../original/0.pdf#page=488) The technical term “memoization” is not a misspelling of “memorization.” The word “memoization” comes from “memo,” since the technique consists of recording a value to be looked up later.

<a id="b8"></a>

> [<sup>3</sup>](../../original/0.pdf#page=495) None of the three methods from [Sections 4.1](clrs-4-1.md) and [Section 4.2](clrs-4-2.md) can be used directly, because they apply only to square matrices.

<a id="b9"></a>

> [<sup>4</sup>](../../original/0.pdf#page=501) The $\binom n2$ term counts all pairs in which <em>i</em> &lt; <em>j</em>. Because <em>i</em> and <em>j</em> may be equal, we need to add in the <em>n</em> term.

<a id="b10"></a>

> [<sup>5</sup>](../../original/0.pdf#page=510) We use the term “unweighted” to distinguish this problem from that of finding shortest paths with weighted edges, which we shall see in Chapters 22 and [23](../../original/0.pdf#page=838). You can use the breadth-first search technique of [Chapter 20](clrs-20.md) to solve the unweighted problem.

<a id="b11"></a>

> [<sup>6</sup>](../../original/0.pdf#page=513) It may seem strange that dynamic programming relies on subproblems being both independent and overlapping. Although these requirements may sound contradictory, they describe two different notions, rather than two points on the same axis. Two subproblems of the same problem are independent if they do not share resources. Two subproblems are overlapping if they are really the same subproblem that occurs as a subproblem of different problems.

<a id="b12"></a>

> [<sup>7</sup>](../../original/0.pdf#page=517) This approach presupposes that you know the set of all possible subproblem parameters and that you have established the relationship between table positions and subproblems. Another, more general, approach is to memoize by using hashing with the subproblem parameters as keys.

<a id="b13"></a>

> [<sup>8</sup>](../../original/0.pdf#page=529) If the subject of the text is ancient Rome, you might want <em>naumachia</em> to appear near the root.

<a id="b14"></a>

> [<sup>9</sup>](../../original/0.pdf#page=529) Yes, <em>naumachia</em> has a Latvian counterpart: <em>nomačija</em>.

<a id="b15"></a>

> [<sup>10</sup>](../../original/0.pdf#page=548) Although there are nine positions on a baseball team, <em>N</em> is not necessarily equal to 9 because some general managers have particular ways of thinking about positions. For example, a general manager might consider right-handed pitchers and left-handed pitchers to be separate “positions,” as well as starting pitchers, long relief pitchers (relief pitchers who can pitch several innings), and short relief pitchers (relief pitchers who normally pitch at most only one inning).

<a id="b16"></a>

> [<sup>11</sup>](../../original/0.pdf#page=549) <strong><em>Sabermetrics</em></strong> is the application of statistical analysis to baseball records. It provides several ways to compare the relative values of individual players.
