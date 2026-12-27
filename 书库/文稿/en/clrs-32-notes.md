# Chapter notes

原版第 1291–1292 页 · [中文](../zh/clrs-32-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The relation of string matching to the theory of finite automata is discussed by Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4). The Knuth-Morris-Pratt algorithm [\[267\]](clrs-bibliography-251.md#b16) was invented independently by Knuth and Pratt and by Morris, but they published their work jointly. Matiyasevich [\[317\]](clrs-bibliography-301.md#b16) earlier discovered a similar algorithm, which applied only to an alphabet with two characters and was specified for a Turing machine with a two-dimensional tape. Reingold, Urban, and Gries [\[377\]](clrs-bibliography-351.md#b26) give an alternative treatment of the Knuth-Morris-Pratt algorithm. The Rabin-Karp algorithm was proposed by Karp and Rabin [\[250\]](clrs-bibliography-201.md#b49). Galil and Seiferas [\[173\]](clrs-bibliography-151.md#b22) give an interesting deterministic linear-time string-matching algorithm that uses only <em>O</em>(1) space beyond that required to store the pattern and text.

<a id="b1"></a>

The suffix-array algorithm in [Section 32.5](clrs-32-5.md) is by Manber and Myers [\[312\]](clrs-bibliography-301.md#b11), who first proposed the notion of suffix arrays. The linear-time algorithm to compute the longest common prefix array presented here is by Kasai et al. [\[252\]](clrs-bibliography-251.md#b1). [Problem 32-2](clrs-32-problems.md#b6) is based on the DC3 algorithm by Kärkkäinen, Sanders, and Burkhardt [\[245\]](clrs-bibliography-201.md#b44). For a survey of suffix-array algorithms, see the article by Puglisi, Smyth, and Turpin [\[370\]](clrs-bibliography-351.md#b19). To learn more about the Burrows-Wheeler transform from [Problem 32-3](clrs-32-problems.md#b40), see the articles by Burrows and Wheeler [\[78\]](clrs-bibliography-51.md#b27) and Manzini [\[314\]](clrs-bibliography-301.md#b13).

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1235) For suffix arrays, the preprocessing time of <em>O</em>(<em>n</em> lg <em>n</em>) comes from the algorithm presented in [Section 32.5](clrs-32-5.md). It can be reduced to Θ(<em>n</em>) by using the algorithm in [Problem 32-2](clrs-32-problems.md#b6). The factor <em>k</em> in the matching time denotes the number of occurrences of the pattern in the text.

<a id="b3"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1241) We write Θ(<em>n</em> – <em>m</em> + 1) instead of Θ(<em>n</em> – <em>m</em>) because <em>s</em> takes on <em>n</em> − <em>m</em> + 1 different values. The “+1” is significant in an asymptotic sense because when <em>m</em> = <em>n</em>, computing the lone <em>t</em><sub><em>s</em></sub> value takes Θ(1) time, not Θ(0) time.

<a id="b4"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1271) Informally, lexicographic order is “alphabetical order” in the underlying character set. A more precise definition of lexicographic order appears in [Problem 12-2](clrs-12-problems.md#b7) on page 327.

<a id="b5"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1277) Why keep saying “length at most”? Because for a given value of <em>l</em>, a substring of length <em>l</em> starting at position <em>i</em> is <em>T</em>\[<em>i</em>:<em>i</em> + <em>l</em> – 1\]. If <em>i</em> + <em>l</em> − 1 &gt; <em>n</em>, then the substring cuts off at the end of the text.
