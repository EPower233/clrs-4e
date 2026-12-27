# Chapter notes

原版第 627–628 页 · [中文](../zh/clrs-16-notes.md) · [目录](../目录.md)

<a id="b0"></a>

Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4) used aggregate analysis to determine the running time of operations on a disjoint-set forest. We’ll analyze this data structure using the potential method in [Chapter 19](clrs-19.md). Tarjan [\[430\]](clrs-bibliography-401.md#b29) surveys the accounting and potential methods of amortized analysis and presents several applications. He attributes the accounting method to several authors, including M. R. Brown, R. E. Tarjan, S. Huddleston, and K. Mehlhorn. He attributes the potential method to D. D. Sleator. The term “amortized” is due to D. D. Sleator and R. E. Tarjan.

<a id="b1"></a>

Potential functions are also useful for proving lower bounds for certain types of problems. For each configuration of the problem, define a potential function that maps the configuration to a real number. Then determine the potential Φ<sub>init</sub> of the initial configuration, the potential Φ<sub>final</sub> of the final configuration, and the maximum change in potential ΔΦ<sub>max</sub> due to any step. The number of steps must therefore be at least | Φ<sub>final</sub> − Φ<sub>init</sub>| / | ΔΦ<sub>max</sub>|. Examples of potential functions to prove lower bounds in I/O complexity appear in works by Cormen, Sundquist, and Wisniewski [\[105\]](clrs-bibliography-101.md#b4), Floyd [\[146\]](clrs-bibliography-101.md#b45), and Aggarwal and Vitter [\[3\]](clrs-bibliography.md#b2). Krumme, Cybenko, and Venkataraman [\[271\]](clrs-bibliography-251.md#b20) applied potential functions to prove lower bounds on <strong><em>gossiping</em></strong>: communicating a unique item from each vertex in a graph to every other vertex.

<a id="b2"></a>

> [<sup>1</sup>](../../original/0.pdf#page=609) In some situations, such as an open-address hash table, it’s better to consider a table to be full if its load factor equals some constant strictly less than 1. (See [Exercise 16.4-2](clrs-16-4.md#b79).)
