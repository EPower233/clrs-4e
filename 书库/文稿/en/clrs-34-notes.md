# Chapter notes

原版第 1420–1422 页 · [中文](../zh/clrs-34-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The book by Garey and Johnson [\[176\]](clrs-bibliography-151.md#b25) provides a wonderful guide to NP-completeness, discussing the theory at length and providing a catalogue of many problems that were known to be NP-complete in 1979. The proof of [Theorem 34.13](clrs-34-5.md#b44) is adapted from their book, and the list of NP-complete problem domains at the beginning of [Section 34.5](clrs-34-5.md) is drawn from their table of contents. Johnson wrote a series of 23 columns in the <em>Journal of Algorithms</em> between 1981 and 1992 reporting new developments in NP-completeness. Fortnow’s book [\[152\]](clrs-bibliography-151.md#b1) gives a history of NP-completeness, along with societal implications. Hopcroft, Motwani, and Ullman [\[225\]](clrs-bibliography-201.md#b24), Lewis and Papadimitriou [\[299\]](clrs-bibliography-251.md#b48), Papadimitriou [\[352\]](clrs-bibliography-351.md#b1), and Sipser [\[413\]](clrs-bibliography-401.md#b12) have good treatments of NP-completeness in the context of complexity theory. NP-completeness and several reductions also appear in books by Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4), Dasgupta, Papadimitriou, and Vazirani [\[107\]](clrs-bibliography-101.md#b6), Johnsonbaugh and Schaefer [\[239\]](clrs-bibliography-201.md#b38), and Kleinberg and Tardos [\[257\]](clrs-bibliography-251.md#b6). The book by Hromkovič [\[229\]](clrs-bibliography-201.md#b28) studies various methods for solving hard problems.

<a id="b1"></a>

The class P was introduced in 1964 by Cobham [\[96\]](clrs-bibliography-51.md#b45) and, independently, in 1965 by Edmonds [\[130\]](clrs-bibliography-101.md#b29), who also introduced the class NP and conjectured that P ≠ NP. The notion of NP-completeness was proposed in 1971 by Cook [\[100\]](clrs-bibliography-51.md#b49), who gave the first NP-completeness proofs for formula satisfiability and 3-CNF satisfiability. Levin [\[297\]](clrs-bibliography-251.md#b46) independently discovered the notion, giving an NP-completeness proof for a tiling problem. Karp [\[248\]](clrs-bibliography-201.md#b47) introduced the methodology of reductions in 1972 and demonstrated the rich variety of NP-complete problems. Karp’s paper included the original NP-completeness proofs of the clique, vertex-cover, and hamiltonian-cycle problems. Since then, thousands of problems have been proven to be NP-complete by many researchers.

<a id="b2"></a>

Work in complexity theory has shed light on the complexity of computing approximate solutions. This work gives a new definition of NP using “probabilistically checkable proofs.” This new definition implies that for problems such as clique, vertex cover, the traveling-salesperson problem with the triangle inequality, and many others, computing good approximate solutions (see [Chapter 35](clrs-35.md)) is NP-hard and hence no easier than computing optimal solutions. An introduction to this area can be found in Arora’s thesis [\[21\]](clrs-bibliography.md#b20), a chapter by Arora and Lund in Hochbaum [\[221\]](clrs-bibliography-201.md#b20), a survey article by Arora [\[22\]](clrs-bibliography.md#b21), a book edited by Mayr, Prömel, and Steger [\[319\]](clrs-bibliography-301.md#b18), a survey article by Johnson [\[237\]](clrs-bibliography-201.md#b36), and a chapter in the textbook by Arora and Barak [\[24\]](clrs-bibliography.md#b23).

<a id="b3"></a>

> [<sup>1</sup>](../../original/0.pdf#page=1343) For the Halting Problem and other unsolvable problems, there are proofs that no algorithm can exist that, for every input, eventually produces the correct answer. A procedure attempting to solve an unsolvable problem might always produce an answer but is sometimes incorrect, or all the answers it produces might be correct but for some inputs it never produces an answer.

<a id="b4"></a>

> [<sup>2</sup>](../../original/0.pdf#page=1351) See the books by Hopcroft and Ullman \[[228](../../original/0.pdf#page=1585)\], Lewis and Papadimitriou \[[299](../../original/0.pdf#page=1589)\], or Sipser \[[413](../../original/0.pdf#page=1595)\] for a thorough treatment of the Turing-machine model.

<a id="b5"></a>

> [<sup>3</sup>](../../original/0.pdf#page=1352) The codomain of <em>e</em> need not be <em>binary</em> strings: any set of strings over a finite alphabet having at least two symbols will do.

<a id="b6"></a>

> [<sup>4</sup>](../../original/0.pdf#page=1352) We assume that the algorithm’s output is separate from its input. Because it takes at least one time step to produce each bit of the output and the algorithm takes <em>O</em>(<em>T</em> (<em>n</em>)) time steps, the size of the output is <em>O</em>(<em>T</em> (<em>n</em>)).

<a id="b7"></a>

> [<sup>5</sup>](../../original/0.pdf#page=1353) The notation {0, 1}<sup>\*</sup> denotes the set of all strings composed of symbols from the set {0, 1}.

<a id="b8"></a>

> [<sup>6</sup>](../../original/0.pdf#page=1354) Technically, we also require the functions <em>f</em><sub>12</sub> and <em>f</em><sub>21</sub> to “map noninstances to noninstances.” A <strong><em>noninstance</em></strong> of an encoding <em>e</em> is a string <em>x</em> ∈ {0, 1}<sup>\*</sup> such that there is no instance <em>i</em> for which <em>e</em>(<em>i</em>) = <em>x</em>. We require that <em>f</em><sub>12</sub>(<em>x</em>) = <em>y</em> for every noninstance <em>x</em> of encoding <em>e</em><sub>1</sub>, where <em>y</em> is some noninstance of <em>e</em><sub>2</sub>, and that <em>f</em><sub>21</sub>(<em>x</em>′) = <em>y</em>′ for every noninstance <em>x</em>′ of <em>e</em><sub>2</sub>, where <em>y</em>′ is some noninstance of <em>e</em><sub>1</sub>.

<a id="b9"></a>

> [<sup>7</sup>](../../original/0.pdf#page=1358) For more on complexity classes, see the seminal paper by Hartmanis and Stearns \[[210](../../original/0.pdf#page=1584)\].

<a id="b10"></a>

> [<sup>8</sup>](../../original/0.pdf#page=1360) In a letter dated 17 October 1856 to his friend John T. Graves, Hamilton \[[206](../../original/0.pdf#page=1584), p. 624\] wrote, “I have found that some young persons have been much amused by trying a new mathematical game which the Icosion furnishes, one person sticking five pins in any five consecutive points … and the other player then aiming to insert, which by the theory in this letter can always be done, fifteen other pins, in cyclical succession, so as to cover all the other points, and to end in immediate proximity to the pin wherewith his antagonist had begun.”

<a id="b11"></a>

> [<sup>9</sup>](../../original/0.pdf#page=1363) The name “NP” stands for “nondeterministic polynomial time.” The class NP was originally studied in the context of nondeterminism, but this book uses the somewhat simpler yet equivalent notion of verification. Hopcroft and Ullman \[[228](../../original/0.pdf#page=1585)\] give a good presentation of NP-completeness in terms of nondeterministic models of computation.

<a id="b12"></a>

> [<sup>10</sup>](../../original/0.pdf#page=1374) On the other hand, if the size of the circuit <em>C</em> is Θ(2<sup><em>k</em></sup>), then an algorithm whose running time is <em>O</em>(2<sup><em>k</em></sup>) has a running time that is polynomial in the circuit size. Even if P ≠ NP, this situation would not contradict the NP-completeness of the problem. The existence of a polynomial-time algorithm for a special case does not imply that there is a polynomial-time algorithm for all cases.

<a id="b13"></a>

> [<sup>11</sup>](../../original/0.pdf#page=1402) Technically, a cycle is defined as a sequence of vertices rather than edges (see [Section B.4](clrs-b-4.md)). In the interest of clarity, we abuse notation here and define the hamiltonian cycle by its edges.

<a id="b14"></a>

> [<sup>12</sup>](../../original/0.pdf#page=1409) In fact, any base <em>b</em> ≥ 7 works. The instance at the beginning of this subsection is the set <em>S</em> and target <em>t</em> in [Figure 34.19](clrs-34-5.md#b103) interpreted in base 7, with <em>S</em> listed in sorted order.
