# 34.1 Polynomial time

Source pages 1350–1360 · [中文](../zh/clrs-34-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 34.1 多项式时间 · 第 633 页

<a id="b0"></a>

Since NP-completeness relies on notions of solving a problem and verifying a certificate in polynomial time, let’s first examine what it means for a problem to be solvable in polynomial time.

<a id="b1"></a>

Recall that we generally regard problems that have polynomial-time solutions as tractable. Here are three reasons why:

<a id="b2"></a>

1\. Although no reasonable person considers a problem that requires Θ(<em>n</em><sup>100</sup>) time to be tractable, few practical problems require time on the order of such a high-degree polynomial. The polynomial-time computable problems encountered in practice typically require much less time. Experience has shown that once the first polynomial-time algorithm for a problem has been discovered, more efficient algorithms often follow. Even if the current best algorithm for a problem has a running time of Θ(<em>n</em><sup>100</sup>), an algorithm with a much better running time will likely soon be discovered.

<a id="b3"></a>

2\. For many reasonable models of computation, a problem that can be solved in polynomial time in one model can be solved in polynomial time in another. For example, the class of problems solvable in polynomial time by the serial random-access machine used throughout most of this book is the same as the class of problems solvable in polynomial time on abstract Turing machines.[<sup>2</sup>](clrs-34-notes.md#b4) It is also the same as the class of problems solvable in polynomial time on a parallel computer when the number of processors grows polynomially with the input size.

<a id="b4"></a>

3\. The class of polynomial-time solvable problems has nice closure properties, since polynomials are closed under addition, multiplication, and composition. For example, if the output of one polynomial-time algorithm is fed into the input of another, the composite algorithm is polynomial. [Exercise 34.1-5](clrs-34-1.md#b50) asks you to show that if an algorithm makes a constant number of calls to polynomial-time subroutines and performs an additional amount of work that also takes polynomial time, then the running time of the composite algorithm is polynomial.

<a id="b5"></a>

### Abstract problems

<a id="b6"></a>

To understand the class of polynomial-time solvable problems, you must first have a formal notion of what a “problem” is. We define an <strong><em>abstract problem</em></strong> <em>Q</em> to be a binary relation on a set <em>I</em> of problem <strong><em>instances</em></strong> and a set <em>S</em> of problem <strong><em>solutions</em></strong>. For example, an instance for SHORTEST-PATH is a triple consisting of a graph and two vertices. A solution is a sequence of vertices in the graph, with perhaps the empty sequence denoting that no path exists. The problem SHORTEST-PATH itself is the relation that associates each instance of a graph and two vertices with a shortest path in the graph that connects the two vertices. Since shortest paths are not necessarily unique, a given problem instance may have more than one solution.

<a id="b7"></a>

This formulation of an abstract problem is more general than necessary for our purposes. As we saw above, the theory of NP-completeness restricts attention to <strong><em>decision problems</em></strong>: those having a yes/no solution. In this case, we can view an abstract decision problem as a function that maps the instance set <em>I</em> to the solution set {0, 1}. For example, a decision problem related to SHORTEST-PATH is the problem PATH that we saw earlier. If <em>i</em> = 〈<em>G, u, v, k</em>〉 is an instance of PATH, then PATH(<em>i</em>) = 1 (yes) if <em>G</em> contains a path from <em>u</em> to <em>v</em> with at most <em>k</em> edges, and PATH(<em>i</em>) = 0 (no) otherwise. Many abstract problems are not decision problems, but rather <strong><em>optimization problems</em></strong>, which require some value to be minimized or maximized. As we saw above, however, you can usually recast an optimization problem as a decision problem that is no harder.

<a id="b8"></a>

### Encodings

<a id="b9"></a>

In order for a computer program to solve an abstract problem, its problem instances must appear in a way that the program understands. An <strong><em>encoding</em></strong> of a set <em>S</em> of abstract objects is a mapping <em>e</em> from <em>S</em> to the set of binary strings.[<sup>3</sup>](clrs-34-notes.md#b5) For example, we are all familiar with encoding the natural numbers ℕ = {0, 1, 2, 3, 4,…} as the strings {0, 1, 10, 11, 100, …}. Using this encoding, <em>e</em>(17) = 10001. If you have looked at computer representations of keyboard characters, you probably have seen the ASCII code, where, for example, the encoding of `A` is 01000001. You can encode a compound object as a binary string by combining the representations of its constituent parts. Polygons, graphs, functions, ordered pairs, programs—all can be encoded as binary strings.

<a id="b10"></a>

Thus, a computer algorithm that “solves” some abstract decision problem actually takes an encoding of a problem instance as input. The <strong><em>size</em></strong> of an instance <em>i</em> is just the length of its string, which we denote by |<em>i</em>|. We call a problem whose instance set is the set of binary strings a <strong><em>concrete problem</em></strong>. We say that an algorithm <strong><em>solves</em></strong> a concrete problem in <em>O</em>(<em>T</em> (<em>n</em>)) time if, when it is provided a problem instance <em>i</em> of length <em>n</em> = |<em>i</em>|, the algorithm can produce the solution in <em>O</em>(<em>T</em> (<em>n</em>)) time.[<sup>4</sup>](clrs-34-notes.md#b6) A concrete problem is <strong><em>polynomial-time solvable</em></strong>, therefore, if there exists an algorithm to solve it in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time for some constant <em>k</em>.

<a id="b11"></a>

We can now formally define the <strong><em>complexity class</em> P</strong> as the set of concrete decision problems that are polynomial-time solvable.

<a id="b12"></a>

Encodings map abstract problems to concrete problems. Given an abstract decision problem <em>Q</em> mapping an instance set <em>I</em> to {0, 1}, an encoding <em>e</em> : <em>I</em> → {0, 1}<sup>\*</sup> can induce a related concrete decision problem, which we denote by <em>e</em>(<em>Q</em>).[<sup>5</sup>](clrs-34-notes.md#b7) If the solution to an abstract-problem instance <em>i</em> ∈ <em>I</em> is <em>Q</em>(<em>i</em>) ∈ {0, 1}, then the solution to the concrete-problem instance <em>e</em>(<em>i</em>) ∈ {0, 1}<sup>\*</sup> is also <em>Q</em>(<em>i</em>). As a technicality, some binary strings might represent no meaningful abstract-problem instance. For convenience, assume that any such string maps arbitrarily to 0. Thus, the concrete problem produces the same solutions as the abstract problem on binary-string instances that represent the encodings of abstract-problem instances.

<a id="b13"></a>

We would like to extend the definition of polynomial-time solvability from concrete problems to abstract problems by using encodings as the bridge, ideally with the definition independent of any particular encoding. That is, the efficiency of solving a problem should not depend on how the problem is encoded. Unfortunately, it depends quite heavily on the encoding. For example, suppose that the sole input to an algorithm is an integer <em>k</em>, and suppose that the running time of the algorithm is Θ(<em>k</em>). If the integer <em>k</em> is provided in <strong><em>unary</em></strong>—a string of <em>k</em> 1s—then the running time of the algorithm is <em>O</em>(<em>n</em>) on length-<em>n</em> inputs, which is polynomial time. If the input <em>k</em> is provided using the more natural binary representation, however, then the input length is <em>n</em> = ⌊lg <em>k</em>⌋ + 1, so the size of the unary encoding is exponential in the size of the binary encoding. With the binary representation, the running time of the algorithm is Θ(<em>k</em>) = Θ(2<sup><em>n</em></sup>), which is exponential in the size of the input. Thus, depending on the encoding, the algorithm runs in either polynomial or superpolynomial time.

<a id="b14"></a>

The encoding of an abstract problem matters quite a bit to how we understand polynomial time. We cannot really talk about solving an abstract problem without first specifying an encoding. Nevertheless, in practice, if we rule out “expensive” encodings such as unary ones, the actual encoding of a problem makes little difference to whether the problem can be solved in polynomial time. For example, representing integers in base 3 instead of binary has no effect on whether a problem is solvable in polynomial time, since we can convert an integer represented in base 3 to an integer represented in base 2 in polynomial time.

<a id="b15"></a>

We say that a function <em>f</em> : {0, 1}<sup>\*</sup> → {0, 1}<sup>\*</sup> is <strong><em>polynomial-time computable</em></strong> if there exists a polynomial-time algorithm <em>A</em> that, given any input <em>x</em> ∈ {0, 1}<sup>\*</sup>, produces as output <em>f</em> (<em>x</em>). For some set <em>I</em> of problem instances, we say that two encodings <em>e</em><sub>1</sub> and <em>e</em><sub>2</sub> are <strong><em>polynomially related</em></strong> if there exist two polynomial-time computable functions <em>f</em><sub>12</sub> and <em>f</em><sub>21</sub> such that for any <em>i</em> ∈ <em>I</em>, we have <em>f</em><sub>12</sub>(<em>e</em><sub>1</sub>(<em>i</em>)) = <em>e</em><sub>2</sub>(<em>i</em>) and <em>f</em><sub>21</sub>(<em>e</em><sub>2</sub>(<em>i</em>)) = <em>e</em><sub>1</sub>(<em>i</em>).[<sup>6</sup>](clrs-34-notes.md#b8) That is, a polynomial-time algorithm can compute the encoding <em>e</em><sub>2</sub>(<em>i</em>) from the encoding <em>e</em><sub>1</sub>(<em>i</em>), and vice versa. If two encodings <em>e</em><sub>1</sub> and <em>e</em><sub>2</sub> of an abstract problem are polynomially related, whether the problem is polynomial-time solvable or not is independent of which encoding we use, as the following lemma shows.

<a id="b16"></a>

> <strong><em>Lemma 34.1</em></strong>

<a id="b17"></a>

Let <em>Q</em> be an abstract decision problem on an instance set <em>I</em>, and let <em>e</em><sub>1</sub> and <em>e</em><sub>2</sub> be polynomially related encodings on <em>I</em>. Then, <em>e</em><sub>1</sub>(<em>Q</em>) ∈ P if and only if <em>e</em><sub>2</sub>(<em>Q</em>) ∈ P.

<a id="b18"></a>

<strong><em>Proof</em></strong> We need only prove the forward direction, since the backward direction is symmetric. Suppose, therefore, that <em>e</em><sub>1</sub>(<em>Q</em>) can be solved in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time for some constant <em>k</em>. Furthermore, suppose that for any problem instance <em>i</em>, the encoding <em>e</em><sub>1</sub>(<em>i</em>) can be computed from the encoding <em>e</em><sub>2</sub>(<em>i</em>) in <em>O</em>(<em>n</em><sup><em>c</em></sup>) time for some constant <em>c</em>, where <em>n</em> = |<em>e</em><sub>2</sub>(<em>i</em>)|. To solve problem <em>e</em><sub>2</sub>(<em>Q</em>) on input <em>e</em><sub>2</sub>(<em>i</em>), first compute <em>e</em><sub>1</sub>(<em>i</em>) and then run the algorithm for <em>e</em><sub>1</sub>(<em>Q</em>) on <em>e</em><sub>1</sub>(<em>i</em>). How long does this procedure take? Converting encodings takes <em>O</em>(<em>n</em><sup><em>c</em></sup>) time, and therefore |<em>e</em><sub>1</sub>(<em>i</em>)| = <em>O</em>(<em>n</em><sup><em>c</em></sup>), since the output of a serial computer cannot be longer than its running time. Solving the problem on <em>e</em><sub>1</sub>(<em>i</em>) takes <em>O</em>(|<em>e</em><sub>1</sub>(<em>i</em>)|<sup><em>k</em></sup>) = <em>O</em>(<em>n</em><sup><em>ck</em></sup>) time, which is polynomial since both <em>c</em> and <em>k</em> are constants. ▪

<a id="b19"></a>

Thus, whether an abstract problem has its instances encoded in binary or base 3 does not affect its “complexity,” that is, whether it is polynomial-time solvable or not. If instances are encoded in unary, however, its complexity may change. In order to be able to converse in an encoding-independent fashion, we generally assume that problem instances are encoded in any reasonable, concise fashion, unless we specifically say otherwise. To be precise, we assume that the encoding of an integer is polynomially related to its binary representation, and that the encoding of a finite set is polynomially related to its encoding as a list of its elements, enclosed in braces and separated by commas. (ASCII is one such encoding scheme.) With such a “standard” encoding in hand, we can derive reasonable encodings of other mathematical objects, such as tuples, graphs, and formulas. To denote the standard encoding of an object, we enclose the object in angle brackets. Thus, 〈<em>G</em>〉 denotes the standard encoding of a graph <em>G</em>.

<a id="b20"></a>

As long as the encoding implicitly used is polynomially related to this standard encoding, we can talk directly about abstract problems without reference to any particular encoding, knowing that the choice of encoding has no effect on whether the abstract problem is polynomial-time solvable. From now on, we will generally assume that all problem instances are binary strings encoded using the standard encoding, unless we explicitly specify the contrary. We’ll also typically neglect the distinction between abstract and concrete problems. You should watch out for problems that arise in practice, however, in which a standard encoding is not obvious and the encoding does make a difference.

<a id="b21"></a>

### A formal-language framework

<a id="b22"></a>

By focusing on decision problems, we can take advantage of the machinery of formal-language theory. Let’s review some definitions from that theory. An <strong><em>alphabet</em></strong> Σ is a finite set of symbols. A <strong><em>language</em></strong> <em>L</em> over Σ is any set of strings made up of symbols from Σ. For example, if Σ = {0, 1}, the set <em>L</em> = {10, 11, 101, 111, 1011, 1101, 10001,…} is the language of binary representations of prime numbers. We denote the <strong><em>empty string</em></strong> by <em>ε</em>, the <strong><em>empty language</em></strong> by Ø, and the language of all strings over Σ by Σ<sup>\*</sup>. For example, if Σ = {0, 1}, then Σ<sup>\*</sup> = {<em>ε</em>, 0, 1, 00, 01, 10, 11, 000,…} is the set of all binary strings. Every language <em>L</em> over Σ is a subset of Σ<sup>\*</sup>.

<a id="b23"></a>

Languages support a variety of operations. Set-theoretic operations, such as <strong><em>union</em></strong> and <strong><em>intersection</em></strong>, follow directly from the set-theoretic definitions. We define the <strong><em>complement</em></strong> of a language <em>L</em> by <span style="text-decoration:overline"><em>L</em></span> = Σ<sup>\*</sup> − <em>L</em>. The <strong><em>concatenation</em></strong> <em>L</em><sub>1</sub><em>L</em><sub>2</sub> of two languages <em>L</em><sub>1</sub> and <em>L</em><sub>2</sub> is the language

<a id="b24"></a>

$$
L=\{x_1x_2:x_1\in L_1\ \text{and}\ x_2\in L_2\}\,.
$$

<a id="b25"></a>

The <strong><em>closure</em></strong> or <strong><em>Kleene star</em></strong> of a language <em>L</em> is the language

<a id="b26"></a>

$$
L^*=\{\varepsilon\}\cup L\cup L^2\cup L^3\cup\cdots,
$$

<a id="b27"></a>

where <em>L</em><sup><em>k</em></sup> is the language obtained by concatenating <em>L</em> to itself <em>k</em> times.

<a id="b28"></a>

From the point of view of language theory, the set of instances for any decision problem <em>Q</em> is simply the set Σ<sup>\*</sup>, where Σ = {0, 1}. Since <em>Q</em> is entirely characterized by those problem instances that produce a 1 (yes) answer, we can view <em>Q</em> as a language <em>L</em> over Σ = {0, 1}, where

<a id="b29"></a>

$$
L=\{x\in\Sigma^*:Q(x)=1\}\,.
$$

<a id="b30"></a>

For example, the decision problem PATH has the corresponding language

<a id="b31"></a>

PATH = {〈<em>G, u, v, k</em>〉: <em>G</em> = (<em>V</em>, <em>E</em>) is an undirected graph,

<a id="b32"></a>

<em>u, v</em> ∈ <em>V</em>, <em>k</em> ≥ 0 is an integer, and <em>G</em> contains a path from <em>u</em> to <em>v</em> with at most <em>k</em> edges}.

<a id="b33"></a>

(Where convenient, we’ll sometimes use the same name—PATH in this case—to refer to both a decision problem and its corresponding language.)

<a id="b34"></a>

The formal-language framework allows us to express concisely the relation between decision problems and algorithms that solve them. We say that an algorithm <em>A</em> <strong><em>accepts</em></strong> a string <em>x</em> ∈ {0, 1}<sup>\*</sup> if, given input <em>x</em>, the algorithm’s output <em>A</em>(<em>x</em>) is 1. The language <strong><em>accepted</em></strong> by an algorithm <em>A</em> is the set of strings <em>L</em> = {<em>x</em> ∈ {0, 1}<sup>\*</sup> : <em>A</em>(<em>x</em>) = 1}, that is, the set of strings that the algorithm accepts. An algorithm <em>A</em> <strong><em>rejects</em></strong> a string <em>x</em> if <em>A</em>(<em>x</em>) = 0.

<a id="b35"></a>

Even if language <em>L</em> is accepted by an algorithm <em>A</em>, the algorithm does not necessarily reject a string <em>x</em> ∉ <em>L</em> provided as input to it. For example, the algorithm might loop forever. A language <em>L</em> is <strong><em>decided</em></strong> by an algorithm <em>A</em> if every binary string in <em>L</em> is accepted by <em>A</em> and every binary string not in <em>L</em> is rejected by <em>A</em>. A language <em>L</em> is <strong><em>accepted in polynomial time</em></strong> by an algorithm <em>A</em> if it is accepted by <em>A</em> and if in addition there exists a constant <em>k</em> such that for any length-<em>n</em> string <em>x</em> ∈ <em>L</em>, algorithm <em>A</em> accepts <em>x</em> in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time. A language <em>L</em> is <strong><em>decided in polynomial time</em></strong> by an algorithm <em>A</em> if there exists a constant <em>k</em> such that for any length-<em>n</em> string <em>x</em> ∈ {0, 1}<sup>\*</sup>, the algorithm correctly decides whether <em>x</em> ∈ <em>L</em> in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time. Thus, to accept a language, an algorithm need only produce an answer when provided a string in <em>L</em>, but to decide a language, it must correctly accept or reject every string in {0, 1}<sup>\*</sup>.

<a id="b36"></a>

As an example, the language PATH can be accepted in polynomial time. One polynomial-time accepting algorithm verifies that <em>G</em> encodes an undirected graph, verifies that <em>u</em> and <em>v</em> are vertices in <em>G</em>, uses breadth-first search to compute a path from <em>u</em> to <em>v</em> in <em>G</em> with the fewest edges, and then compares the number of edges on the path obtained with <em>k</em>. If <em>G</em> encodes an undirected graph and the path found from <em>u</em> to <em>v</em> has at most <em>k</em> edges, the algorithm outputs 1 and halts. Otherwise, the algorithm runs forever. This algorithm does not decide PATH, however, since it does not explicitly output 0 for instances in which a shortest path has more than <em>k</em> edges. A decision algorithm for PATH must explicitly reject binary strings that do not belong to PATH. For a decision problem such as PATH, such a decision algorithm is straightforward to design: instead of running forever when there is not a path from <em>u</em> to <em>v</em> with at most <em>k</em> edges, it outputs 0 and halts. (It must also output 0 and halt if the input encoding is faulty.) For other problems, such as Turing’s Halting Problem, there exists an accepting algorithm, but no decision algorithm exists.

<a id="b37"></a>

We can informally define a <strong><em>complexity class</em></strong> as a set of languages, membership in which is determined by a <strong><em>complexity measure</em></strong>, such as running time, of an algorithm that determines whether a given string <em>x</em> belongs to language <em>L</em>. The actual definition of a complexity class is somewhat more technical.[<sup>7</sup>](clrs-34-notes.md#b9)

<a id="b38"></a>

Using this language-theoretic framework, we can provide an alternative definition of the complexity class P:

<a id="b39"></a>

P = {<em>L</em> ⊆ {0, 1}<sup>\*</sup>: there exists an algorithm <em>A</em> that decides <em>L</em> in polynomial time}.

<a id="b40"></a>

In fact, as the following theorem shows, P is also the class of languages that can be accepted in polynomial time.

<a id="b41"></a>

> <strong><em>Theorem 34.2</em></strong>

<a id="b42"></a>

P = {<em>L</em> : <em>L</em> is accepted by a polynomial-time algorithm}.

<a id="b43"></a>

<strong><em>Proof</em></strong> Because the class of languages decided by polynomial-time algorithms is a subset of the class of languages accepted by polynomial-time algorithms, we need only show that if <em>L</em> is accepted by a polynomial-time algorithm, it is decided by a polynomial-time algorithm. Let <em>L</em> be the language accepted by some polynomial-time algorithm <em>A</em>. We use a classic “simulation” argument to construct another polynomial-time algorithm <em>A</em>′ that decides <em>L</em>. Because <em>A</em> accepts <em>L</em> in <em>O</em>(<em>n</em><sup><em>k</em></sup>) time for some constant <em>k</em>, there also exists a constant <em>c</em> such that <em>A</em> accepts <em>L</em> in at most <em>cn</em><sup><em>k</em></sup> steps. For any input string <em>x</em>, the algorithm <em>A</em>′ simulates <em>cn</em><sup><em>k</em></sup> steps of <em>A</em>. After simulating <em>cn</em><sup><em>k</em></sup> steps, algorithm <em>A</em>′ inspects the behavior of <em>A</em>. If <em>A</em> has accepted <em>x</em>, then <em>A</em>′ accepts <em>x</em> by outputting a 1. If <em>A</em> has not accepted <em>x</em>, then <em>A</em>′ rejects <em>x</em> by outputting a 0. The overhead of <em>A</em>′ simulating <em>A</em> does not increase the running time by more than a polynomial factor, and thus <em>A</em>′ is a polynomial-time algorithm that decides <em>L</em>. ▪

<a id="b44"></a>

The proof of [Theorem 34.2](clrs-34-1.md#b41) is nonconstructive. For a given language <em>L</em> ∈ P, we may not actually know a bound on the running time for the algorithm <em>A</em> that accepts <em>L</em>. Nevertheless, we know that such a bound exists, and therefore, that an algorithm <em>A</em>′ exists that can check the bound, even though we may not be able to find the algorithm <em>A</em>′ easily.

<a id="b45"></a>

### Exercises

<a id="b46"></a>

<strong>34.1-1</strong> Define the optimization problem LONGEST-PATH-LENGTH as the relation that associates each instance of an undirected graph and two vertices with the number of edges in a longest simple path between the two vertices. Define the decision problem LONGEST-PATH = {〈<em>G, u, v, k</em>〉 : <em>G</em> = (<em>V</em>, <em>E</em>) is an undirected graph, <em>u, v</em> ∈ <em>V</em>, <em>k</em> ≥ 0 is an integer, and there exists a simple path from <em>u</em> to <em>v</em> in <em>G</em> consisting of at least <em>k</em> edges}. Show that the optimization problem LONGEST-PATH-LENGTH can be solved in polynomial time if and only if LONGEST-PATH ∈ P.

<a id="b47"></a>

<strong>34.1-2</strong> Give a formal definition for the problem of finding the longest simple cycle in an undirected graph. Give a related decision problem. Give the language corresponding to the decision problem.

<a id="b48"></a>

<strong>34.1-3</strong> Give a formal encoding of directed graphs as binary strings using an adjacency-matrix representation. Do the same using an adjacency-list representation. Argue that the two representations are polynomially related.

<a id="b49"></a>

<strong>34.1-4</strong> Is the dynamic-programming algorithm for the 0-1 knapsack problem that is asked for in [Exercise 15.2-2](clrs-15-2.md#b34) a polynomial-time algorithm? Explain your answer.

<a id="b50"></a>

<strong>34.1-5</strong> Show that if an algorithm makes at most a constant number of calls to polynomial-time subroutines and performs an additional amount of work that also takes polynomial time, then it runs in polynomial time. Also show that a polynomial number of calls to polynomial-time subroutines may result in an exponential-time algorithm.

<a id="b51"></a>

<strong>34.1-6</strong> Show that the class P, viewed as a set of languages, is closed under union, intersection, concatenation, complement, and Kleene star. That is, if <em>L</em><sub>1</sub>, <em>L</em><sub>2</sub> ∈ P, then <em>L</em><sub>1</sub> ∪ <em>L</em><sub>2</sub> ∈ P, <em>L</em><sub>1</sub> ∩ <em>L</em><sub>2</sub> ∈ P, <em>L</em><sub>1</sub><em>L</em><sub>2</sub> ∈ P, <span style="text-decoration:overline"><em>L</em></span><sub>1</sub> ∈ <em>P</em>, and L<sub>1</sub><sup>\*</sup> ∈ P.
