# 34.2 Polynomial-time verification

Source pages 1360–1366 · [中文](../zh/clrs-34-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 34.2 多项式时间的验证 · 第 637 页

<a id="b0"></a>

Now, let’s look at algorithms that verify membership in languages. For example, suppose that for a given instance 〈<em>G, u, v, k</em>〉 of the decision problem PATH, you are also given a path <em>p</em> from <em>u</em> to <em>v</em>. You can check whether <em>p</em> is a path in <em>G</em> and whether the length of <em>p</em> is at most <em>k</em>, and if so, you can view <em>p</em> as a “certificate” that the instance indeed belongs to PATH. For the decision problem PATH, this certificate doesn’t seem to buy much. After all, PATH belongs to P—in fact, you can solve PATH in linear time—and so verifying membership from a given certificate takes as long as solving the problem from scratch. Instead, let’s examine a problem for which we know of no polynomial-time decision algorithm and yet, given a certificate, verification is easy.

<a id="b1"></a>

### Hamiltonian cycles

<a id="b2"></a>

The problem of finding a hamiltonian cycle in an undirected graph has been studied for over a hundred years. Formally, a <strong><em>hamiltonian cycle</em></strong> of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) is a simple cycle that contains each vertex in <em>V</em>. A graph that contains a hamiltonian cycle is said to be <strong><em>hamiltonian</em></strong>, and otherwise, it is <strong><em>nonhamiltonian</em></strong>. The name honors W. R. Hamilton, who described a mathematical game on the dodecahedron ([Figure 34.2](clrs-34-2.md#b6)(a)) in which one player sticks five pins in any five consecutive vertices and the other player must complete the path to form a cycle containing all the vertices.[<sup>8</sup>](clrs-34-notes.md#b10) The dodecahedron is hamiltonian, and [Figure 34.2](clrs-34-2.md#b6)(a) shows one hamiltonian cycle. Not all graphs are hamiltonian, however. For example, [Figure 34.2](clrs-34-2.md#b6)(b) shows a bipartite graph with an odd number of vertices. [Exercise 34.2-2](clrs-34-2.md#b26) asks you to show that all such graphs are nonhamiltonian.

<a id="b3"></a>

Here is how to define the <strong><em>hamiltonian-cycle problem</em></strong>, “Does a graph <em>G</em> have a hamiltonian cycle?” as a formal language:

<a id="b4"></a>

HAM-CYCLE = {〈<em>G</em>〉 : <em>G</em> is a hamiltonian graph}.

<a id="b5"></a>

How might an algorithm decide the language HAM-CYCLE? Given a problem instance 〈<em>G</em>〉, one possible decision algorithm lists all permutations of the vertices of <em>G</em> and then checks each permutation to see whether it is a hamiltonian cycle. What is the running time of this algorithm? It depends on the encoding of the graph <em>G</em>. Let’s say that <em>G</em> is encoded as its adjacency matrix. If the adjacency matrix contains <em>n</em> entries, so that the length of the encoding of <em>G</em> equals <em>n</em>, then the number <em>m</em> of vertices in the graph is Ω(√n). There are <em>m</em>! possible permutations of the vertices, and therefore the running time is Ω(m!) = Ω((√n)!) = Ω(2<sup>√n</sup>), which is not <em>O</em>(<em>n</em><sup><em>k</em></sup>) for any constant <em>k</em>. Thus, this naive algorithm does not run in polynomial time. In fact, the hamiltonian-cycle problem is NP-complete, as we’ll prove in [Section 34.5](clrs-34-5.md).

<a id="b6"></a>

![Figure 34.2 (a) A graph representing the vertices, edges, and faces of a dodecahedron, …](../../assets/clrs/i19522.jpg)

<a id="b7"></a>

<strong>[Figure 34.2](clrs-34-2.md#b6) (a)</strong> A graph representing the vertices, edges, and faces of a dodecahedron, with a hamiltonian cycle shown by edges highlighted in blue. <strong>(b)</strong> A bipartite graph with an odd number of vertices. Any such graph is nonhamiltonian.

<a id="b8"></a>

### Verification algorithms

<a id="b9"></a>

Consider a slightly easier problem. Suppose that a friend tells you that a given graph <em>G</em> is hamiltonian, and then the friend offers to prove it by giving you the vertices in order along the hamiltonian cycle. It would certainly be easy enough to verify the proof: simply verify that the provided cycle is hamiltonian by checking whether it is a permutation of the vertices of <em>V</em> and whether each of the consecutive edges along the cycle actually exists in the graph. You could certainly implement this verification algorithm to run in <em>O</em>(<em>n</em><sup>2</sup>) time, where <em>n</em> is the length of the encoding of <em>G</em>. Thus, a proof that a hamiltonian cycle exists in a graph can be verified in polynomial time.

<a id="b10"></a>

We define a <strong><em>verification algorithm</em></strong> as being a two-argument algorithm <em>A</em>, where one argument is an ordinary input string <em>x</em> and the other is a binary string <em>y</em> called a <strong><em>certificate</em></strong>. A two-argument algorithm <em>A</em> <strong><em>verifies</em></strong> an input string <em>x</em> if there exists a certificate <em>y</em> such that <em>A</em>(<em>x, y</em>) = 1. The <strong><em>language verified</em></strong> by a verification algorithm <em>A</em> is

<a id="b11"></a>

<em>L</em> = {<em>x</em> ∈ {0, 1}<sup>\*</sup> : there exists <em>y</em> ∈ {0, 1}<sup>\*</sup> such that <em>A</em>(<em>x, y</em>) = 1}.

<a id="b12"></a>

Think of an algorithm <em>A</em> as verifying a language <em>L</em> if, for any string <em>x</em> ∈ <em>L</em>, there exists a certificate <em>y</em> that <em>A</em> can use to prove that <em>x</em> ∈ <em>L</em>. Moreover, for any string <em>x</em> ∉ <em>L</em>, there must be no certificate proving that <em>x</em> ∈ <em>L</em>. For example, in the hamiltonian-cycle problem, the certificate is the list of vertices in some hamiltonian cycle. If a graph is hamiltonian, the hamiltonian cycle itself offers enough information to verify that the graph is indeed hamiltonian. Conversely, if a graph is not hamiltonian, there can be no list of vertices that fools the verification algorithm into believing that the graph is hamiltonian, since the verification algorithm carefully checks the so-called cycle to be sure.

<a id="b13"></a>

### The complexity class NP

<a id="b14"></a>

The <strong><em>complexity class</em> NP</strong> is the class of languages that can be verified by a polynomial-time algorithm.[<sup>9</sup>](clrs-34-notes.md#b11) More precisely, a language <em>L</em> belongs to NP if and only if there exist a two-input polynomial-time algorithm <em>A</em> and a constant <em>c</em> such that

<a id="b15"></a>

<em>L</em> = {<em>x</em> ∈ {0, 1}<sup>\*</sup>: there exists a certificate <em>y</em> with |<em>y</em>| = <em>O</em>(|<em>x</em>|<sup><em>c</em></sup>)<br>such that <em>A</em>(<em>x</em>, <em>y</em>) = 1}.

<a id="b16"></a>

We say that algorithm <em>A</em> <strong><em>verifies</em></strong> language <em>L</em> <strong><em>in polynomial time</em></strong>.

<a id="b17"></a>

From our earlier discussion about the hamiltonian-cycle problem, you can see that HAM-CYCLE ∈ NP. (It is always nice to know that an important set is nonempty.) Moreover, if <em>L</em> ∈ P, then <em>L</em> ∈ NP, since if there is a polynomial-time algorithm to decide <em>L</em>, the algorithm can be converted to a two-argument verification algorithm that simply ignores any certificate and accepts exactly those input strings it determines to belong to <em>L</em>. Thus, P ⊆ NP.

<a id="b18"></a>

That leaves the question of whether P = NP. A definitive answer is unknown, but most researchers believe that P and NP are not the same class. Think of the class P as consisting of problems that can be solved quickly and the class NP as consisting of problems for which a solution can be verified quickly. You may have learned from experience that it is often more difficult to solve a problem from scratch than to verify a clearly presented solution, especially when working under time constraints. Theoretical computer scientists generally believe that this analogy extends to the classes P and NP, and thus that NP includes languages that do not belong to P.

<a id="b19"></a>

![Figure 34.3 Four possibilities for relationships among complexity classes. In each diag…](../../assets/clrs/i19528.jpg)

<a id="b20"></a>

<strong>[Figure 34.3](clrs-34-2.md#b19)</strong> Four possibilities for relationships among complexity classes. In each diagram, one region enclosing another indicates a proper-subset relation. <strong>(a)</strong> P = NP = co-NP. Most researchers regard this possibility as the most unlikely. <strong>(b)</strong> If NP is closed under complement, then NP = co-NP, but it need not be the case that P = NP. <strong>(c)</strong> P = NP ∩ co-NP, but NP is not closed under complement. <strong>(d)</strong> NP ≠ co-NP and P ≠ NP ∩ co-NP. Most researchers regard this possibility as the most likely.

<a id="b21"></a>

There is more compelling, though not conclusive, evidence that P ≠ NP—the existence of languages that are “NP-complete.” [Section 34.3](clrs-34-3.md) will study this class.

<a id="b22"></a>

Many other fundamental questions beyond the P ≠ NP question remain unresolved. [Figure 34.3](clrs-34-2.md#b19) shows some possible scenarios. Despite much work by many researchers, no one even knows whether the class NP is closed under complement. That is, does <em>L</em> ∈ NP imply <span style="text-decoration:overline"><em>L</em></span> ∈ NP? We define the <strong><em>complexity class</em> co-NP</strong> as the set of languages <em>L</em> such that <span style="text-decoration:overline"><em>L</em></span> ∈ NP, so that the question of whether NP is closed under complement is also whether NP = co-NP. Since P is closed under complement ([Exercise 34.1-6](clrs-34-1.md#b51)), it follows from [Exercise 34.2-9](clrs-34-2.md#b33) (P ⊆ co-NP) that P ⊆ NP ∩ co-NP. Once again, however, no one knows whether P = NP ∩ co-NP or whether there is some language in (NP ∩ co-NP) − P.

<a id="b23"></a>

Thus our understanding of the precise relationship between P and NP is woefully incomplete. Nevertheless, even though we might not be able to prove that a particular problem is intractable, if we can prove that it is NP-complete, then we have gained valuable information about it.

<a id="b24"></a>

### Exercises

<a id="b25"></a>

<strong>34.2-1</strong> Consider the language GRAPH-ISOMORPHISM = {〈<em>G</em><sub>1</sub>, <em>G</em><sub>2</sub>〉 : <em>G</em><sub>1</sub> and <em>G</em><sub>2</sub> are isomorphic graphs}. Prove that GRAPH-ISOMORPHISM ∈ NP by describing a polynomial-time algorithm to verify the language.

<a id="b26"></a>

<strong>34.2-2</strong> Prove that if <em>G</em> is an undirected bipartite graph with an odd number of vertices, then <em>G</em> is nonhamiltonian.

<a id="b27"></a>

<strong>34.2-3</strong> Show that if HAM-CYCLE ∈ P, then the problem of listing the vertices of a hamiltonian cycle, in order, is polynomial-time solvable.

<a id="b28"></a>

<strong>34.2-4</strong> Prove that the class NP of languages is closed under union, intersection, concatenation, and Kleene star. Discuss the closure of NP under complement.

<a id="b29"></a>

<strong>34.2-5</strong> Show that any language in NP can be decided by an algorithm with a running time of 2<sup>O(n<sup>k</sup>)</sup> for some constant <em>k</em>.

<a id="b30"></a>

<strong>34.2-6</strong> A <strong><em>hamiltonian path</em></strong> in a graph is a simple path that visits every vertex exactly once. Show that the language HAM-PATH = {〈<em>G, u, v</em>〉 : there is a hamiltonian path from <em>u</em> to <em>v</em> in graph <em>G</em>} belongs to NP.

<a id="b31"></a>

<strong>34.2-7</strong> Show that the hamiltonian-path problem from [Exercise 34.2-6](clrs-34-2.md#b30) can be solved in polynomial time on directed acyclic graphs. Give an efficient algorithm for the problem.

<a id="b32"></a>

<strong>34.2-8</strong> Let <em>ϕ</em> be a boolean formula constructed from the boolean input variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>k</em></sub>, negations (¬), ANDs (∧), ORs (∨), and parentheses. The formula <em>ϕ</em> is a <strong><em>tautology</em></strong> if it evaluates to 1 for every assignment of 1 and 0 to the input variables. Define TAUTOLOGY as the language of boolean formulas that are tautologies. Show that TAUTOLOGY ∈ co-NP.

<a id="b33"></a>

<strong>34.2-9</strong> Prove that P ⊆ co-NP.

<a id="b34"></a>

<strong>34.2-10</strong> Prove that if NP ≠ co-NP, then P ≠ NP.

<a id="b35"></a>

<strong>34.2-11</strong> Let <em>G</em> be a connected, undirected graph with at least three vertices, and let <em>G</em><sup>3</sup> be the graph obtained by connecting all pairs of vertices that are connected by a path in <em>G</em> of length at most 3. Prove that <em>G</em><sup>3</sup> is hamiltonian. (<em>Hint:</em> Construct a spanning tree for <em>G</em>, and use an inductive argument.)
