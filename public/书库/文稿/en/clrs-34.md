# 34 NP-Completeness

Source pages 1343–1350 · [中文](../zh/clrs-34.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 第34章 NP完全性 · 第 630 页

<a id="b0"></a>

Almost all the algorithms we have studied thus far have been <strong><em>polynomial-time algorithms</em></strong>: on inputs of size <em>n</em>, their worst-case running time is <em>O</em>(<em>n</em><sup><em>k</em></sup>) for some constant <em>k</em>. You might wonder whether <em>all</em> problems can be solved in polynomial time. The answer is no. For example, there are problems, such as Turing’s famous “Halting Problem,” that cannot be solved by any computer, no matter how long you’re willing to wait for an answer.[<sup>1</sup>](clrs-34-notes.md#b3) There are also problems that can be solved, but not in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time for any constant <em>k</em>. Generally, we think of problems that are solvable by polynomial-time algorithms as being tractable, or “easy,” and problems that require superpolynomial time as being intractable, or “hard.”

<a id="b1"></a>

The subject of this chapter, however, is an interesting class of problems, called the “NP-complete” problems, whose status is unknown. No polynomial-time algorithm has yet been discovered for an NP-complete problem, nor has anyone yet been able to prove that no polynomial-time algorithm can exist for any one of them. This so-called P ≠ NP question has been one of the deepest, most perplexing open research problems in theoretical computer science since it was first posed in 1971.

<a id="b2"></a>

Several NP-complete problems are particularly tantalizing because they seem on the surface to be similar to problems that we know how to solve in polynomial time. In each of the following pairs of problems, one is solvable in polynomial time and the other is NP-complete, but the difference between the problems appears to be slight:

<a id="b3"></a>

<strong>Shortest versus longest simple paths:</strong> In [Chapter 22](clrs-22.md), we saw that even with negative edge weights, we can find <em>shortest</em> paths from a single source in a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) in <em>O</em>(<em>VE</em>) time. Finding a <em>longest</em> simple path between two vertices is difficult, however. Merely determining whether a graph contains a simple path with at least a given number of edges is NP-complete.

<a id="b4"></a>

<strong>Euler tour versus hamiltonian cycle:</strong> An <strong><em>Euler tour</em></strong> of a strongly connected, directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is a cycle that traverses each <em>edge</em> of <em>G</em> exactly once, although it is allowed to visit each vertex more than once. [Problem 20-3](clrs-20-problems.md#b20) on page 583 asks you to show how to determine whether a strongly connected, directed graph has an Euler tour and, if it does, the order of the edges in the Euler tour, all in <em>O</em>(<em>E</em>) time. A <strong><em>hamiltonian cycle</em></strong> of a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) is a simple cycle that contains each <em>vertex</em> in <em>V</em>. Determining whether a directed graph has a hamiltonian cycle is NP-complete. (Later in this chapter, we’ll prove that determining whether an <em>undirected</em> graph has a hamiltonian cycle is NP-complete.)

<a id="b5"></a>

<strong>2-CNF satisfiability versus 3-CNF satisfiability:</strong> Boolean formulas contain binary variables whose values are 0 or 1; boolean connectives such as ∧ (AND), ∨ (OR), and ¬ (NOT); and parentheses. A boolean formula is <strong><em>satisfiable</em></strong> if there exists some assignment of the values 0 and 1 to its variables that causes it to evaluate to 1. We’ll define terms more formally later in this chapter, but informally, a boolean formula is in <strong><em>k-conjunctive normal form</em></strong>, or <em>k</em>-CNF if it is the AND of clauses of ORs of exactly <em>k</em> variables or their negations. For example, the boolean formula (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub>) ∧ (¬<em>x</em><sub>1</sub> ∨ <em>x</em><sub>3</sub>) ∧ (¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>) is in 2-CNF (with satisfying assignment <em>x</em><sub>1</sub> = 1, <em>x</em><sub>2</sub> = 0, and <em>x</em><sub>3</sub> = 1). Although there is a polynomial-time algorithm to determine whether a 2-CNF formula is satisfiable, we’ll see later in this chapter that determining whether a 3-CNF formula is satisfiable is NP-complete.

<a id="b6"></a>

### NP-completeness and the classes P and NP

<a id="b7"></a>

Throughout this chapter, we refer to three classes of problems: P, NP, and NPC, the latter class being the NP-complete problems. We describe them informally here, with formal definitions to appear later on.

<a id="b8"></a>

The class P consists of those problems that are solvable in polynomial time. More specifically, they are problems that can be solved in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time for some constant <em>k</em>, where <em>n</em> is the size of the input to the problem. Most of the problems examined in previous chapters belong to P.

<a id="b9"></a>

The class NP consists of those problems that are “verifiable” in polynomial time. What do we mean by a problem being verifiable? If you were somehow given a “certificate” of a solution, then you could verify that the certificate is correct in time polynomial in the size of the input to the problem. For example, in the hamiltonian-cycle problem, given a directed graph <em>G</em> = (<em>V</em>, <em>E</em>), a certificate would be a sequence 〈<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>, …, <em>v</em><sub>|<em>V</em>|</sub>〉 of |<em>V</em>| vertices. You could check in polynomial time that the sequence contains each of the |<em>V</em>| vertices exactly once, that (<em>v</em><sub><em>i</em></sub>, <em>v</em><sub><em>i</em>+1</sub>) ∈ <em>E</em> for <em>i</em> = 1, 2, 3, …, |<em>V</em>| − 1, and that (<em>v</em><sub>|<em>V</em>|</sub>, <em>v</em><sub>1</sub>) ∈ <em>E</em>. As another example, for 3-CNF satisfiability, a certificate could be an assignment of values to variables. You could check in polynomial time that this assignment satisfies the boolean formula.

<a id="b10"></a>

Any problem in P also belongs to NP, since if a problem belongs to P then it is solvable in polynomial time without even being supplied a certificate. We’ll formalize this notion later in this chapter, but for now you can believe that P ⊆ NP. The famous open question is whether P is a proper subset of NP.

<a id="b11"></a>

Informally, a problem belongs to the class NPC—and we call it <strong><em>NP-complete</em></strong>—if it belongs to NP and is as “hard” as any problem in NP. We’ll formally define what it means to be as hard as any problem in NP later in this chapter. In the meantime, we state without proof that if <em>any</em> NP-complete problem can be solved in polynomial time, then <em>every</em> problem in NP has a polynomial-time algorithm. Most theoretical computer scientists believe that the NP-complete problems are intractable, since given the wide range of NP-complete problems that have been studied to date—without anyone having discovered a polynomial-time solution to any of them—it would be truly astounding if all of them could be solved in polynomial time. Yet, given the effort devoted thus far to proving that NP-complete problems are intractable—without a conclusive outcome—we cannot rule out the possibility that the NP-complete problems could turn out to be solvable in polynomial time.

<a id="b12"></a>

To become a good algorithm designer, you must understand the rudiments of the theory of NP-completeness. If you can establish a problem as NP-complete, you provide good evidence for its intractability. As an engineer, you would then do better to spend your time developing an approximation algorithm (see [Chapter 35](clrs-35.md)) or solving a tractable special case, rather than searching for a fast algorithm that solves the problem exactly. Moreover, many natural and interesting problems that on the surface seem no harder than sorting, graph searching, or network flow are in fact NP-complete. Therefore, you should become familiar with this remarkable class of problems.

<a id="b13"></a>

### Overview of showing problems to be NP-complete

<a id="b14"></a>

The techniques used to show that a particular problem is NP-complete differ fundamentally from the techniques used throughout most of this book to design and analyze algorithms. If you can demonstrate that a problem is NP-complete, you are making a statement about how hard it is (or at least how hard we think it is), rather than about how easy it is. If you prove a problem NP-complete, you are saying that searching for efficient algorithm is likely to be a fruitless endeavor. In this way, NP-completeness proofs bear some similarity to the proof in [Section 8.1](clrs-8-1.md) of an Ω(<em>n</em> lg <em>n</em>)-time lower bound for any comparison sort algorithm, although the specific techniques used for showing NP-completeness differ from the decision-tree method used in [Section 8.1](clrs-8-1.md).

<a id="b15"></a>

We rely on three key concepts in showing a problem to be NP-complete:

<a id="b16"></a>

### <em>Decision problems versus optimization problems</em>

<a id="b17"></a>

Many problems of interest are <strong><em>optimization problems</em></strong>, in which each feasible (i.e., “legal”) solution has an associated value, and the goal is to find a feasible solution with the best value. For example, in a problem that we call SHORTEST-PATH, the input is an undirected graph <em>G</em> and vertices <em>u</em> and <em>v</em>, and the goal is to find a path from <em>u</em> to <em>v</em> that uses the fewest edges. In other words, SHORTEST-PATH is the single-pair shortest-path problem in an unweighted, undirected graph. NP-completeness applies directly not to optimization problems, however, but to <strong><em>decision problems</em></strong>, in which the answer is simply “yes” or “no” (or, more formally, “1” or “0”).

<a id="b18"></a>

Although NP-complete problems are confined to the realm of decision problems, there is usually a way to cast a given optimization problem as a related decision problem by imposing a bound on the value to be optimized. For example, a decision problem related to SHORTEST-PATH is PATH: given an undirected graph <em>G</em>, vertices <em>u</em> and <em>v</em>, and an integer <em>k</em>, does a path exist from <em>u</em> to <em>v</em> consisting of at most <em>k</em> edges?

<a id="b19"></a>

The relationship between an optimization problem and its related decision problem works in your favor when you try to show that the optimization problem is “hard.” That is because the decision problem is in a sense “easier,” or at least “no harder.” As a specific example, you can solve PATH by solving SHORTEST-PATH and then comparing the number of edges in the shortest path found to the value of the decision-problem parameter <em>k</em>. In other words, if an optimization problem is easy, its related decision problem is easy as well. Stated in a way that has more relevance to NP-completeness, if you can provide evidence that a decision problem is hard, you also provide evidence that its related optimization problem is hard. Thus, even though it restricts attention to decision problems, the theory of NP-completeness often has implications for optimization problems as well.

<a id="b20"></a>

### <em>Reductions</em>

<a id="b21"></a>

The above notion of showing that one problem is no harder or no easier than another applies even when both problems are decision problems. Almost every NP-completeness proof takes advantage of this idea, as follows. Consider a decision problem <em>A</em>, which you would like to solve in polynomial time. We call the input to a particular problem an <strong><em>instance</em></strong> of that problem. For example, in PATH, an instance is a particular graph <em>G</em>, particular vertices <em>u</em> and <em>v</em> of <em>G</em>, and a particular integer <em>k</em>. Now suppose that you already know how to solve a different decision problem <em>B</em> in polynomial time. Finally, suppose that you have a procedure that transforms any instance <em>α</em> of <em>A</em> into some instance <em>β</em> of <em>B</em> with the following characteristics:

<a id="b22"></a>

<table><tbody><tr><td rowspan="2">instance α<br>of A →</td><td rowspan="2">polynomial-time<br>reduction algorithm</td><td rowspan="2">instance β<br>of B →</td><td rowspan="2">polynomial-time<br>algorithm to decide B</td><td>↗ yes →</td><td>yes</td></tr><tr><td>↘ no →</td><td>no</td></tr><tr><td></td><th scope="row" colspan="4">polynomial-time algorithm to decide A</th><td></td></tr></tbody></table>

<a id="b23"></a>

<strong>[Figure 34.1](clrs-34.md#b22)</strong> How to use a polynomial-time reduction algorithm to solve a decision problem <em>A</em> in polynomial time, given a polynomial-time decision algorithm for another problem <em>B</em>. In polynomial time, transform an instance <em>α</em> of <em>A</em> into an instance <em>β</em> of <em>B</em>, solve <em>B</em> in polynomial time, and use the answer for <em>β</em> as the answer for <em>α</em>.

<a id="b24"></a>

- The transformation takes polynomial time.

<a id="b25"></a>

- The answers are the same. That is, the answer for <em>α</em> is “yes” if and only if the answer for <em>β</em> is also “yes.”

<a id="b26"></a>

We call such a procedure a polynomial-time <strong><em>reduction algorithm</em></strong> and, as [Figure 34.1](clrs-34.md#b22) shows, it provides us a way to solve problem <em>A</em> in polynomial time:

<a id="b27"></a>

1\. Given an instance <em>α</em> of problem <em>A</em>, use a polynomial-time reduction algorithm to transform it to an instance <em>β</em> of problem <em>B</em>.

<a id="b28"></a>

2\. Run the polynomial-time decision algorithm for <em>B</em> on the instance <em>β</em>.

<a id="b29"></a>

3\. Use the answer for <em>β</em> as the answer for <em>α</em>.

<a id="b30"></a>

As long as each of these steps takes polynomial time, all three together do also, and so you have a way to decide on <em>α</em> in polynomial time. In other words, by “reducing” solving problem <em>A</em> to solving problem <em>B</em>, you use the “easiness” of <em>B</em> to prove the “easiness” of <em>A</em>.

<a id="b31"></a>

Recalling that NP-completeness is about showing how hard a problem is rather than how easy it is, you use polynomial-time reductions in the opposite way to show that a problem is NP-complete. Let’s take the idea a step further and show how you can use polynomial-time reductions to show that no polynomial-time algorithm can exist for a particular problem <em>B</em>. Suppose that you have a decision problem <em>A</em> for which you already know that no polynomial-time algorithm can exist. (Ignore for the moment how to find such a problem <em>A</em>.) Suppose further that you have a polynomial-time reduction transforming instances of <em>A</em> to instances of <em>B</em>. Now you can use a simple proof by contradiction to show that no polynomial-time algorithm can exist for <em>B</em>. Suppose otherwise, that is, suppose that <em>B</em> has a polynomial-time algorithm. Then, using the method shown in [Figure 34.1](clrs-34.md#b22), you would have a way to solve problem <em>A</em> in polynomial time, which contradicts the assumption that there is no polynomial-time algorithm for <em>A</em>.

<a id="b32"></a>

To prove that a problem <em>B</em> is NP-complete, the methodology is similar. Although you cannot assume that there is absolutely no polynomial-time algorithm for problem <em>A</em>, you prove that problem <em>B</em> is NP-complete on the assumption that problem <em>A</em> is also NP-complete.

<a id="b33"></a>

### <em>A first NP-complete problem</em>

<a id="b34"></a>

Because the technique of reduction relies on having a problem already known to be NP-complete in order to prove a different problem NP-complete, there must be some “first” NP-complete problem. We’ll use the circuit-satisfiability problem, in which the input is a boolean combinational circuit composed of AND, OR, and NOT gates, and the question is whether there exists some set of boolean inputs to this circuit that causes its output to be 1. [Section 34.3](clrs-34-3.md) will prove that this first problem is NP-complete.

<a id="b35"></a>

### Chapter outline

<a id="b36"></a>

This chapter studies the aspects of NP-completeness that bear most directly on the analysis of algorithms. [Section 34.1](clrs-34-1.md) formalizes the notion of “problem” and defines the complexity class P of polynomial-time solvable decision problems. We’ll also see how these notions fit into the framework of formal-language theory. [Section 34.2](clrs-34-2.md) defines the class NP of decision problems whose solutions are verifiable in polynomial time. It also formally poses the P ≠ NP question.

<a id="b37"></a>

[Section 34.3](clrs-34-3.md) shows how to relate problems via polynomial-time “reductions.” It defines NP-completeness and sketches a proof that the circuit-satisfiability problem is NP-complete. With one problem proven NP-complete, [Section 34.4](clrs-34-4.md) demonstrates how to prove other problems to be NP-complete much more simply by the methodology of reductions. To illustrate this methodology, the section shows that two formula-satisfiability problems are NP-complete. [Section 34.5](clrs-34-5.md) proves a variety of other problems to be NP-complete by using reductions. You will probably find several of these reductions to be quite creative, because they convert a problem in one domain to a problem in a completely different domain.
