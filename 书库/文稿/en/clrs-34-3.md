# 34.3 NP-completeness and reducibility

原版第 1366–1381 页 · [中文](../zh/clrs-34-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 34.3 NP完全性与可归约性](../../references/clrs.pdf#page=640)

<a id="b0"></a>

Perhaps the most compelling reason why theoretical computer scientists believe that P ≠ NP comes from the existence of the class of NP-complete problems. This class has the intriguing property that if <em>any</em> NP-complete problem can be solved in polynomial time, then <em>every</em> problem in NP has a polynomial-time solution, that is, P = NP. Despite decades of study, though, no polynomial-time algorithm has ever been discovered for any NP-complete problem.

<a id="b1"></a>

The language HAM-CYCLE is one NP-complete problem. If there were an algorithm to decide HAM-CYCLE in polynomial time, then every problem in NP could be solved in polynomial time. The NP-complete languages are, in a sense, the “hardest” languages in NP. In fact, if NP − P turns out to be nonempty, we will be able to say with certainty that HAM-CYCLE ∈ NP − P.

<a id="b2"></a>

This section starts by showing how to compare the relative “hardness” of languages using a precise notion called “polynomial-time reducibility.” It then formally defines the NP-complete languages, finishing by sketching a proof that one such language, called CIRCUIT-SAT, is NP-complete. [Sections 34.4](clrs-34-4.md) and [34.5](clrs-34-5.md) will use the notion of reducibility to show that many other problems are NP-complete.

<a id="b3"></a>

### Reducibility

<a id="b4"></a>

One way that sometimes works for solving a problem is to recast it as a different problem. We call that strategy “reducing” one problem to another. Think of a problem <em>Q</em> as being reducible to another problem <em>Q</em>′ if any instance of <em>Q</em> can be recast as an instance of <em>Q</em>′, and the solution to the instance of <em>Q</em>′ provides a solution to the instance of <em>Q</em>. For example, the problem of solving linear equations in an indeterminate <em>x</em> reduces to the problem of solving quadratic equations. Given a linear-equation instance <em>ax</em> + <em>b</em> = 0 (with solution <em>x</em> = −<em>b</em>/<em>a</em>), you can transform it to the quadratic equation <em>ax</em><sup>2</sup> + <em>bx</em> + 0 = 0. This quadratic equation has the solutions x = (−b ± √(b<sup>2</sup> − 4ac))/2a, where <em>c</em> = 0, so that √(b<sup>2</sup> − 4ac) = b. The solutions are then <em>x</em> = (−<em>b</em> + <em>b</em>)/2<em>a</em> = 0 and <em>x</em> = (−<em>b</em> − <em>b</em>)/2<em>a</em> = −<em>b</em>/<em>a</em>, thereby providing a solution to <em>ax</em> + <em>b</em> = 0. Thus, if a problem <em>Q</em> reduces to another problem <em>Q</em>′, then <em>Q</em> is, in a sense, “no harder to solve” than <em>Q</em>′.

<a id="b5"></a>

![Figure 34.4 A function f that reduces language L1 to language L2. For any input x ∈ {0,…](../../assets/clrs/i19546.jpg)

<a id="b6"></a>

<strong>[Figure 34.4](clrs-34-3.md#b5)</strong> A function <em>f</em> that reduces language <em>L</em><sub>1</sub> to language <em>L</em><sub>2</sub>. For any input <em>x</em> ∈ {0, 1}<sup>\*</sup>, the question of whether <em>x</em> ∈ <em>L</em><sub>1</sub> has the same answer as the question of whether <em>f</em> (<em>x</em>) ∈ <em>L</em><sub>2</sub>.

<a id="b7"></a>

Returning to our formal-language framework for decision problems, we say that a language <em>L</em><sub>1</sub> is <strong><em>polynomial-time reducible</em></strong> to a language <em>L</em><sub>2</sub>, written <em>L</em><sub>1</sub> ≤<sub>P</sub> <em>L</em><sub>2</sub>, if there exists a polynomial-time computable function <em>f</em> : {0, 1}<sup>\*</sup> → {0, 1}<sup>\*</sup> such that for all <em>x</em> ∈ {0, 1}<sup>\*</sup>,

<a id="b8"></a>

$x\in L_1\quad\text{if and only if}\quad f(x)\in L_2\,.\tag{34.1}$

<a id="b9"></a>

We call the function <em>f</em> the <strong><em>reduction function</em></strong>, and a polynomial-time algorithm <em>F</em> that computes <em>f</em> is a <strong><em>reduction algorithm</em></strong>.

<a id="b10"></a>

[Figure 34.4](clrs-34-3.md#b5) illustrates the idea of a reduction from a language <em>L</em><sub>1</sub> to another language <em>L</em><sub>2</sub>. Each language is a subset of {0, 1}<sup>\*</sup>. The reduction function <em>f</em> provides a mapping such that if <em>x</em> ∈ <em>L</em><sub>1</sub>, then <em>f</em> (<em>x</em>) ∈ <em>L</em><sub>2</sub>. Moreover, if <em>x</em> ∉ <em>L</em><sub>1</sub>, then <em>f</em> (<em>x</em>) ∉ <em>L</em><sub>2</sub>. Thus, the reduction function maps any instance <em>x</em> of the decision problem represented by the language <em>L</em><sub>1</sub> to an instance <em>f</em> (<em>x</em>) of the problem represented by <em>L</em><sub>2</sub>. Providing an answer to whether <em>f</em> (<em>x</em>) ∈ <em>L</em><sub>2</sub> directly provides the answer to whether <em>x</em> ∈ <em>L</em><sub>1</sub>. If, in addition, <em>f</em> can be computed in polynomial time, it is a polynomial-time reduction function.

<a id="b11"></a>

Polynomial-time reductions give us a powerful tool for proving that various languages belong to P.

<a id="b12"></a>

> <strong><em>Lemma 34.3</em></strong>

<a id="b13"></a>

If <em>L</em><sub>1</sub>, <em>L</em><sub>2</sub> ⊆ {0, 1}<sup>\*</sup> are languages such that <em>L</em><sub>1</sub> ≤<sub>P</sub> <em>L</em><sub>2</sub>, then <em>L</em><sub>2</sub> ∈ P implies <em>L</em><sub>1</sub> ∈ P.

<a id="b14"></a>

<table><tbody><tr><td rowspan="2"><i>x</i> →</td><td rowspan="2"><i>F</i></td><td rowspan="2"><i>f(x)</i> →</td><td rowspan="2"><i>A</i><sub>2</sub></td><td>↗ yes, <i>f(x) ∈ </i><i>L</i><sub>2</sub> →</td><td>yes, <i>x ∈ </i><i>L</i><sub>1</sub></td></tr><tr><td>↘ no, <i>f(x) ∉ </i><i>L</i><sub>2</sub> →</td><td>no, <i>x ∉ </i><i>L</i><sub>1</sub></td></tr><tr><td></td><th scope="row" colspan="4"><i>A</i><sub>1</sub></th><td></td></tr></tbody></table>

<a id="b15"></a>

<strong>[Figure 34.5](clrs-34-3.md#b14)</strong> The proof of [Lemma 34.3](clrs-34-3.md#b12). The algorithm <em>F</em> is a reduction algorithm that computes the reduction function <em>f</em> from <em>L</em><sub>1</sub> to <em>L</em><sub>2</sub> in polynomial time, and <em>A</em><sub>2</sub> is a polynomial-time algorithm that decides <em>L</em><sub>2</sub>. Algorithm <em>A</em><sub>1</sub> decides whether <em>x</em> ∈ <em>L</em><sub>1</sub> by using <em>F</em> to transform any input <em>x</em> into <em>f</em> (<em>x</em>) and then using <em>A</em><sub>2</sub> to decide whether <em>f</em> (<em>x</em>) ∈ <em>L</em><sub>2</sub>.

<a id="b16"></a>

<strong><em>Proof</em></strong> Let <em>A</em><sub>2</sub> be a polynomial-time algorithm that decides <em>L</em><sub>2</sub>, and let <em>F</em> be a polynomial-time reduction algorithm that computes the reduction function <em>f</em>. We show how to construct a polynomial-time algorithm <em>A</em><sub>1</sub> that decides <em>L</em><sub>1</sub>.

<a id="b17"></a>

[Figure 34.5](clrs-34-3.md#b14) illustrates how we construct <em>A</em><sub>1</sub>. For a given input <em>x</em> ∈ {0, 1}<sup>\*</sup>, algorithm <em>A</em><sub>1</sub> uses <em>F</em> to transform <em>x</em> into <em>f</em> (<em>x</em>), and then it uses <em>A</em><sub>2</sub> to test whether <em>f</em> (<em>x</em>) ∈ <em>L</em><sub>2</sub>. Algorithm <em>A</em><sub>1</sub> takes the output from algorithm <em>A</em><sub>2</sub> and produces that answer as its own output.

<a id="b18"></a>

The correctness of <em>A</em><sub>1</sub> follows from condition (34.1). The algorithm runs in polynomial time, since both <em>F</em> and <em>A</em><sub>2</sub> run in polynomial time (see [Exercise 34.1-5](clrs-34-1.md#b50)). ▪

<a id="b19"></a>

### NP-completeness

<a id="b20"></a>

Polynomial-time reductions allow us to formally show that one problem is at least as hard as another, to within a polynomial-time factor. That is, if <em>L</em><sub>1</sub> ≤<sub>P</sub> <em>L</em><sub>2</sub>, then <em>L</em><sub>1</sub> is not more than a polynomial factor harder than <em>L</em><sub>2</sub>, which is why the “less than or equal to” notation for reduction is mnemonic. We can now define the set of NP-complete languages, which are the hardest problems in NP.

<a id="b21"></a>

A language <em>L</em> ⊆ {0, 1}<sup>\*</sup> is <strong><em>NP-complete</em></strong> if

<a id="b22"></a>

$1.\quad L\in\mathrm{NP},\ \text{and}$

<a id="b23"></a>

2\. <em>L</em>′ ≤<sub>P</sub> <em>L</em> for every <em>L</em>′ ∈ NP.

<a id="b24"></a>

If a language <em>L</em> satisfies property 2, but not necessarily property 1, we say that <em>L</em> is <strong><em>NP-hard</em></strong>. We also define NPC to be the class of NP-complete languages.

<a id="b25"></a>

As the following theorem shows, NP-completeness is at the crux of deciding whether P is in fact equal to NP.

<a id="b26"></a>

> <strong><em>Theorem 34.4</em></strong>

<a id="b27"></a>

If any NP-complete problem is polynomial-time solvable, then P = NP. Equivalently, if any problem in NP is not polynomial-time solvable, then no NP-complete problem is polynomial-time solvable.

<a id="b28"></a>

![Figure 34.6 How most theoretical computer scientists view the relationships among P, NP…](../../assets/clrs/i19556.jpg)

<a id="b29"></a>

<strong>[Figure 34.6](clrs-34-3.md#b28)</strong> How most theoretical computer scientists view the relationships among P, NP, and NPC. Both P and NPC are wholly contained within NP, and P ∩ NPC = Ø.

<a id="b30"></a>

<strong><em>Proof</em></strong> Suppose that <em>L</em> ∈ P and also that <em>L</em> ∈ NPC. For any <em>L</em>′ ∈ NP, we have <em>L</em>′ ≤<sub>P</sub> <em>L</em> by property 2 of the definition of NP-completeness. Thus, by [Lemma 34.3](clrs-34-3.md#b12), we also have that <em>L</em>′ ∈ P, which proves the first statement of the theorem.

<a id="b31"></a>

To prove the second statement, consider the contrapositive of the first statement: if P ≠ NP, then there does not exist an NP-complete problem that is polynomial-time solvable. But P ≠ NP means that there is some problem in NP that is not polynomial-time solvable, and hence the second statement is the contrapositive of the first statement. ▪

<a id="b32"></a>

It is for this reason that research into the P ≠ NP question centers around the NP-complete problems. Most theoretical computer scientists believe that P ≠ NP, which leads to the relationships among P, NP, and NPC shown in [Figure 34.6](clrs-34-3.md#b28). For all we know, however, someone may yet come up with a polynomial-time algorithm for an NP-complete problem, thus proving that P = NP. Nevertheless, since no polynomial-time algorithm for any NP-complete problem has yet been discovered, a proof that a problem is NP-complete provides excellent evidence that it is intractable.

<a id="b33"></a>

### Circuit satisfiability

<a id="b34"></a>

We have defined the notion of an NP-complete problem, but up to this point, we have not actually proved that any problem is NP-complete. Once we prove that at least one problem is NP-complete, polynomial-time reducibility becomes a tool to prove other problems to be NP-complete. Thus, we now focus on demonstrating the existence of an NP-complete problem: the circuit-satisfiability problem.

<a id="b35"></a>

Unfortunately, the formal proof that the circuit-satisfiability problem is NP-complete requires technical detail beyond the scope of this text. Instead, we’ll informally describe a proof that relies on a basic understanding of boolean combinational circuits.

<a id="b36"></a>

(a)<br>![NOT](../../assets/audit-clrs-native/gate-not.png)

| x | ¬x |
| --- | --- |
| 0 | 1 |
| 1 | 0 |



(b)<br>![AND](../../assets/audit-clrs-native/gate-and.png)

| x | y | x ∧ y |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |



(c)<br>![OR](../../assets/audit-clrs-native/gate-or.png)

| x | y | x ∨ y |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

<a id="b37"></a>

<strong>[Figure 34.7](clrs-34-3.md#b36)</strong> Three basic logic gates, with binary inputs and outputs. Under each gate is the truth table that describes the gate’s operation. <strong>(a)</strong> The NOT gate. <strong>(b)</strong> The AND gate. <strong>(c)</strong> The OR gate.

<a id="b38"></a>

Boolean combinational circuits are built from boolean combinational elements that are interconnected by wires. A <strong><em>boolean combinational element</em></strong> is any circuit element that has a constant number of boolean inputs and outputs and that performs a well-defined function. Boolean values are drawn from the set {0, 1}, where 0 represents FALSE and 1 represents TRUE.

<a id="b39"></a>

The boolean combinational elements appearing in the circuit-satisfiability problem compute simple boolean functions, and they are known as <strong><em>logic gates</em></strong>. [Figure 34.7](clrs-34-3.md#b36) shows the three basic logic gates used in the circuit-satisfiability problem: the <strong><em>NOT gate</em></strong> (or <strong><em>inverter</em></strong>), the <strong><em>AND gate</em></strong>, and the <strong><em>OR gate</em></strong>. The NOT gate takes a single binary <strong><em>input</em></strong> <em>x</em>, whose value is either 0 or 1, and produces a binary <strong><em>output</em></strong> <em>z</em> whose value is opposite that of the input value. Each of the other two gates takes two binary inputs <em>x</em> and <em>y</em> and produces a single binary output <em>z</em>.

<a id="b40"></a>

The operation of each gate, or of any boolean combinational element, is defined by a [<strong><em>truth table</em></strong>](../../original/0.pdf#page=1371), shown under each gate in [Figure 34.7](clrs-34-3.md#b36). A truth table gives the outputs of the combinational element for each possible setting of the inputs. For example, the truth table for the OR gate says that when the inputs are <em>x</em> = 0 and <em>y</em> = 1, the output value is <em>z</em> = 1. The symbol ¬ denotes the NOT function, ∧ denotes the AND function, and ∨ denotes the OR function. Thus, for example, 0 ∨ 1 = 1.

<a id="b41"></a>

AND and OR gates are not limited to just two inputs. An AND gate’s output is 1 if all of its inputs are 1, and its output is 0 otherwise. An OR gate’s output is 1 if any of its inputs are 1, and its output is 0 otherwise.

<a id="b42"></a>

A <strong><em>boolean combinational circuit</em></strong> consists of one or more boolean combinational elements interconnected by <strong><em>wires</em></strong>. A wire can connect the output of one element to the input of another, so that the output value of the first element becomes an input value of the second. [Figure 34.8](clrs-34-3.md#b43) shows two similar boolean combinational circuits, differing in only one gate. Part (a) of the figure also shows the values on the individual wires, given the input 〈<em>x</em><sub>1</sub> = 1, <em>x</em><sub>2</sub> = 1, <em>x</em><sub>3</sub> = 0〉. Although a single wire may have no more than one combinational-element output connected to it, it can feed several element inputs. The number of element inputs fed by a wire is called the <strong><em>fan-out</em></strong> of the wire. If no element output is connected to a wire, the wire is a <strong><em>circuit input</em></strong>, accepting input values from an external source. If no element input is connected to a wire, the wire is a <strong><em>circuit output</em></strong>, providing the results of the circuit’s computation to the outside world. (An internal wire can also fan out to a circuit output.) For the purpose of defining the circuit-satisfiability problem, we limit the number of circuit outputs to 1, though in actual hardware design, a boolean combinational circuit may have multiple outputs.

<a id="b43"></a>

![Figure 34.8 Two instances of the circuit-satisfiability problem. (a) The assignment 〈x1…](../../assets/clrs/i19568.jpg)

<a id="b44"></a>

<strong>[Figure 34.8](clrs-34-3.md#b43)</strong> Two instances of the circuit-satisfiability problem. <strong>(a)</strong> The assignment 〈<em>x</em><sub>1</sub> = 1, <em>x</em><sub>2</sub> = 1, <em>x</em><sub>3</sub> = 0〉 to the inputs of this circuit causes the output of the circuit to be 1. The circuit is therefore satisfiable. <strong>(b)</strong> No assignment to the inputs of this circuit can cause the output of the circuit to be 1. The circuit is therefore unsatisfiable.

<a id="b45"></a>

Boolean combinational circuits contain no cycles. In other words, for a given combinational circuit, imagine a directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with one vertex for each combinational element and with <em>k</em> directed edges for each wire whose fan-out is <em>k</em>, where the graph contains a directed edge (<em>u</em>, <em>v</em>) if a wire connects the output of element <em>u</em> to an input of element <em>v</em>. Then <em>G</em> must be acyclic.

<a id="b46"></a>

A <strong><em>truth assignment</em></strong> for a boolean combinational circuit is a set of boolean input values. We say that a 1-output boolean combinational circuit is <strong><em>satisfiable</em></strong> if it has a <strong><em>satisfying assignment</em></strong>: a truth assignment that causes the output of the circuit to be 1. For example, the circuit in [Figure 34.8](clrs-34-3.md#b43)(a) has the satisfying assignment 〈<em>x</em><sub>1</sub> = 1, <em>x</em><sub>2</sub> = 1, <em>x</em><sub>3</sub> = 0〉, and so it is satisfiable. As [Exercise 34.3-1](clrs-34-3.md#b81) asks you to show, no assignment of values to <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, and <em>x</em><sub>3</sub> causes the circuit in [Figure 34.8](clrs-34-3.md#b43)(b) to produce a 1 output. Since it always produces 0, it is unsatisfiable.

<a id="b47"></a>

The <strong><em>circuit-satisfiability problem</em></strong> is, “Given a boolean combinational circuit composed of AND, OR, and NOT gates, is it satisfiable?” In order to pose this question formally, however, we must agree on a standard encoding for circuits. The <strong><em>size</em></strong> of a boolean combinational circuit is the number of boolean combinational elements plus the number of wires in the circuit. We could devise a graph-like encoding that maps any given circuit <em>C</em> into a binary string 〈<em>C</em>〉 whose length is polynomial in the size of the circuit itself. As a formal language, we can therefore define

<a id="b48"></a>

CIRCUIT-SAT = {〈<em>C</em>〉 : <em>C</em> is a satisfiable boolean combinational circuit}.

<a id="b49"></a>

The circuit-satisfiability problem arises in the area of computer-aided hardware optimization. If a subcircuit always produces 0, that subcircuit is unnecessary: the designer can replace it by a simpler subcircuit that omits all logic gates and provides the constant 0 value as its output. You can see the value in having a polynomial-time algorithm for this problem.

<a id="b50"></a>

Given a circuit <em>C</em>, you can determine whether it is satisfiable by simply checking all possible assignments to the inputs. Unfortunately, if the circuit has <em>k</em> inputs, then you would have to check up to 2<sup><em>k</em></sup> possible assignments. When the size of <em>C</em> is polynomial in <em>k</em>, checking all possible assignments to the inputs takes Ω(2<sup><em>k</em></sup>) time, which is superpolynomial in the size of the circuit.<sup>10</sup> In fact, as we have claimed, there is strong evidence that no polynomial-time algorithm exists that solves the circuit-satisfiability problem because circuit satisfiability is NP-complete. We break the proof of this fact into two parts, based on the two parts of the definition of NP-completeness.

<a id="b51"></a>

> <strong><em>Lemma 34.5</em></strong>

<a id="b52"></a>

The circuit-satisfiability problem belongs to the class NP.

<a id="b53"></a>

<strong><em>Proof</em></strong> We provide a two-input, polynomial-time algorithm <em>A</em> that can verify CIRCUIT-SAT. One of the inputs to <em>A</em> is (a standard encoding of) a boolean combinational circuit <em>C</em>. The other input is a certificate corresponding to an assignment of a boolean value to each of the wires in <em>C</em>. (See [Exercise 34.3-4](clrs-34-3.md#b84) for a smaller certificate.)

<a id="b54"></a>

The algorithm <em>A</em> works as follows. For each logic gate in the circuit, it checks that the value provided by the certificate on the output wire is correctly computed as a function of the values on the input wires. Then, if the output of the entire circuit is 1, algorithm <em>A</em> outputs 1, since the values assigned to the inputs of <em>C</em> provide a satisfying assignment. Otherwise, <em>A</em> outputs 0.

<a id="b55"></a>

Whenever a satisfiable circuit <em>C</em> is input to algorithm <em>A</em>, there exists a certificate whose length is polynomial in the size of <em>C</em> and that causes <em>A</em> to output a 1. Whenever an unsatisfiable circuit is input, no certificate can fool <em>A</em> into believing that the circuit is satisfiable. Algorithm <em>A</em> runs in polynomial time, and with a good implementation, linear time suffices. Thus, CIRCUIT-SAT is verifiable in polynomial time, and CIRCUIT-SAT ∈ NP. ▪

<a id="b56"></a>

The second part of proving that CIRCUIT-SAT is NP-complete is to show that the language is NP-hard: that <em>every</em> language in NP is polynomial-time reducible to CIRCUIT-SAT. The actual proof of this fact is full of technical intricacies, and so instead we’ll sketch the proof based on some understanding of the workings of computer hardware.

<a id="b57"></a>

A computer program is stored in the computer’s memory as a sequence of instructions. A typical instruction encodes an operation to be performed, addresses of operands in memory, and an address where the result is to be stored. A special memory location, called the <strong><em>program counter</em></strong>, keeps track of which instruction is to be executed next. The program counter automatically increments when each instruction is fetched, thereby causing the computer to execute instructions sequentially. Certain instructions can cause a value to be written to the program counter, however, which alters the normal sequential execution and allows the computer to loop and perform conditional branches.

<a id="b58"></a>

At any point while a program executes, the computer’s memory holds the entire state of the computation. (Consider the memory to include the program itself, the program counter, working storage, and any of the various bits of state that a computer maintains for bookkeeping.) We call any particular state of computer memory a <strong><em>configuration</em></strong>. When an instruction executes, it transforms the configuration. Think of an instruction as mapping one configuration to another. The computer hardware that accomplishes this mapping can be implemented as a boolean combinational circuit, which we denote by <em>M</em> in the proof of the following lemma.

<a id="b59"></a>

> <strong><em>Lemma 34.6</em></strong>

<a id="b60"></a>

The circuit-satisfiability problem is NP-hard.

<a id="b61"></a>

<strong><em>Proof</em></strong> Let <em>L</em> be any language in NP. We’ll describe a polynomial-time algorithm <em>F</em> computing a reduction function <em>f</em> that maps every binary string <em>x</em> to a circuit <em>C</em> = <em>f</em> (<em>x</em>) such that <em>x</em> ∈ <em>L</em> if and only if <em>C</em> ∈ CIRCUIT-SAT.

<a id="b62"></a>

Since <em>L</em> ∈ NP, there must exist an algorithm <em>A</em> that verifies <em>L</em> in polynomial time. The algorithm <em>F</em> that we construct uses the two-input algorithm <em>A</em> to compute the reduction function <em>f</em>.

<a id="b63"></a>

Let <em>T</em> (<em>n</em>) denote the worst-case running time of algorithm <em>A</em> on length-<em>n</em> input strings, and let <em>k</em> ≥ 1 be a constant such that <em>T</em> (<em>n</em>) = <em>O</em>(<em>n</em><sup><em>k</em></sup>) and the length of the certificate is <em>O</em>(<em>n</em><sup><em>k</em></sup>). (The running time of <em>A</em> is actually a polynomial in the total input size, which includes both an input string and a certificate, but since the length of the certificate is polynomial in the length <em>n</em> of the input string, the running time is polynomial in <em>n</em>.)

<a id="b64"></a>

![Figure 34.9 The sequence of configurations produced by an algorithm A running on an inp…](../../assets/credB2/fig-34-9-en.svg)

<a id="b65"></a>

<strong>[Figure 34.9](clrs-34-3.md#b64)</strong> The sequence of configurations produced by an algorithm <em>A</em> running on an input <em>x</em> and certificate <em>y</em>. Each configuration represents the state of the computer for one step of the computation and, besides <em>A</em>, <em>x</em>, and <em>y</em>, includes the program counter (PC), auxiliary machine state, and working storage. Except for the certificate <em>y</em>, the initial configuration <em>c</em><sub>0</sub> is constant. A boolean combinational circuit <em>M</em> maps each configuration to the next configuration. The output is a distinguished bit in the working storage.

<a id="b66"></a>

The basic idea of the proof is to represent the computation of <em>A</em> as a sequence of configurations. As [Figure 34.9](clrs-34-3.md#b64) illustrates, consider each configuration as comprising a few parts: the program for <em>A</em>, the program counter and auxiliary machine state, the input <em>x</em>, the certificate <em>y</em>, and working storage. The combinational circuit <em>M</em>, which implements the computer hardware, maps each configuration <em>c</em><sub><em>i</em></sub> to the next configuration <em>c</em><sub><em>i</em>+1</sub>, starting from the initial configuration <em>c</em><sub>0</sub>. Algorithm <em>A</em> writes its output—0 or 1—to some designated location by the time it finishes executing. After <em>A</em> halts, the output value never changes. Thus, if the algorithm runs for at most <em>T</em> (<em>n</em>) steps, the output appears as one of the bits in <em>c</em><sub><em>T</em></sub>(<em>n</em>).

<a id="b67"></a>

The reduction algorithm <em>F</em> constructs a single combinational circuit that computes all configurations produced by a given initial configuration. The idea is to paste together <em>T</em> (<em>n</em>) copies of the circuit <em>M</em>. The output of the <em>i</em>th circuit, which produces configuration <em>c</em><sub><em>i</em></sub>, feeds directly into the input of the (<em>i</em> +1)st circuit. Thus, the configurations, rather than being stored in the computer’s memory, simply reside as values on the wires connecting copies of <em>M</em>.

<a id="b68"></a>

Recall what the polynomial-time reduction algorithm <em>F</em> must do. Given an input <em>x</em>, it must compute a circuit <em>C</em> = <em>f</em> (<em>x</em>) that is satisfiable if and only if there exists a certificate <em>y</em> such that <em>A</em>(<em>x</em>, <em>y</em>) = 1. When <em>F</em> obtains an input <em>x</em>, it first computes <em>n</em> = |<em>x</em>| and constructs a combinational circuit <em>C</em>′ consisting of <em>T</em> (<em>n</em>) copies of <em>M</em>. The input to <em>C</em>′ is an initial configuration corresponding to a computation on <em>A</em>(<em>x</em>, <em>y</em>), and the output is the configuration <em>c</em><sub><em>T</em></sub>(<em>n</em>).

<a id="b69"></a>

Algorithm <em>F</em> modifies circuit <em>C</em>′ slightly to construct the circuit <em>C</em> = <em>f</em> (<em>x</em>). First, it wires the inputs to <em>C</em>′ corresponding to the program for <em>A</em>, the initial program counter, the input <em>x</em>, and the initial state of memory directly to these known values. Thus, the only remaining inputs to the circuit correspond to the certificate <em>y</em>. Second, it ignores all outputs from <em>C</em>′, except for the one bit of <em>c</em><sub><em>T</em></sub>(<em>n</em>) corresponding to the output of <em>A</em>. This circuit <em>C</em>, so constructed, computes <em>C</em>(<em>y</em>) = <em>A</em>(<em>x</em>, <em>y</em>) for any input <em>y</em> of length <em>O</em>(<em>n</em><sup><em>k</em></sup>). The reduction algorithm <em>F</em>, when provided an input string <em>x</em>, computes such a circuit <em>C</em> and outputs it.

<a id="b70"></a>

We need to prove two properties. First, we must show that <em>F</em> correctly computes a reduction function <em>f</em>. That is, we must show that <em>C</em> is satisfiable if and only if there exists a certificate <em>y</em> such that <em>A</em>(<em>x</em>, <em>y</em>) = 1.

<a id="b71"></a>

Second, we must show that <em>F</em> runs in polynomial time.

<a id="b72"></a>

To show that <em>F</em> correctly computes a reduction function, suppose that there exists a certificate <em>y</em> of length <em>O</em>(<em>n</em><sup><em>k</em></sup>) such that <em>A</em>(<em>x</em>, <em>y</em>) = 1. Then, upon applying the bits of <em>y</em> to the inputs of <em>C</em>, the output of <em>C</em> is <em>C</em>(<em>y</em>) = <em>A</em>(<em>x</em>, <em>y</em>) = 1. Thus, if a certificate exists, then <em>C</em> is satisfiable. For the other direction, suppose that <em>C</em> is satisfiable. Hence, there exists an input <em>y</em> to <em>C</em> such that <em>C</em>(<em>y</em>) = 1, from which we conclude that <em>A</em>(<em>x</em>, <em>y</em>) = 1.

<a id="b73"></a>

Thus, <em>F</em> correctly computes a reduction function.

<a id="b74"></a>

To complete the proof sketch, we need to show that <em>F</em> runs in time polynomial in <em>n</em> = |<em>x</em>|. First, the number of bits required to represent a configuration is polynomial in <em>n</em>. Why? The program for <em>A</em> itself has constant size, independent of the length of its input <em>x</em>. The length of the input <em>x</em> is <em>n</em>, and the length of the certificate <em>y</em> is <em>O</em>(<em>n</em><sup><em>k</em></sup>). Since the algorithm runs for at most <em>O</em>(<em>n</em><sup><em>k</em></sup>) steps, the amount of working storage required by <em>A</em> is polynomial in <em>n</em> as well. (We implicitly assume that this memory is contiguous. [Exercise 34.3-5](clrs-34-3.md#b85) asks you to extend the argument to the situation in which the locations accessed by <em>A</em> are scattered across a much larger region of memory and the particular pattern of scattering can differ for each input <em>x</em>.)

<a id="b75"></a>

The combinational circuit <em>M</em> implementing the computer hardware has size polynomial in the length of a configuration, which is <em>O</em>(<em>n</em><sup><em>k</em></sup>), and hence, the size of <em>M</em> is polynomial in <em>n</em>. (Most of this circuitry implements the logic of the memory system.) The circuit <em>C</em> consists of <em>O</em>(<em>n</em><sup><em>k</em></sup>) copies of <em>M</em>, and hence it has size polynomial in <em>n</em>. The reduction algorithm <em>F</em> can construct <em>C</em> from <em>x</em> in polynomial time, since each step of the construction takes polynomial time. ▪

<a id="b76"></a>

The language CIRCUIT-SAT is therefore at least as hard as any language in NP, and since it belongs to NP, it is NP-complete.

<a id="b77"></a>

> <strong><em>Theorem 34.7</em></strong>

<a id="b78"></a>

The circuit-satisfiability problem is NP-complete.

<a id="b79"></a>

<strong><em>Proof</em></strong> Immediate from [Lemmas 34.5](clrs-34-3.md#b51) and [34.6](clrs-34-3.md#b59) and from the definition of NP-completeness. ▪

<a id="b80"></a>

### Exercises

<a id="b81"></a>

<strong>34.3-1</strong> Verify that the circuit in [Figure 34.8](clrs-34-3.md#b43)(b) is unsatisfiable.

<a id="b82"></a>

<strong>34.3-2</strong> Show that the ≤<sub>P</sub> relation is a transitive relation on languages. That is, show that if <em>L</em><sub>1</sub> ≤<sub>P</sub> <em>L</em><sub>2</sub> and <em>L</em><sub>2</sub> ≤<sub>P</sub> <em>L</em><sub>3</sub>, then <em>L</em><sub>1</sub> ≤<sub>P</sub> <em>L</em><sub>3</sub>.

<a id="b83"></a>

<strong>34.3-3</strong> Prove that <em>L</em> ≤<sub>P</sub> <span style="text-decoration:overline"><em>L</em></span> if and only if <span style="text-decoration:overline"><em>L</em></span> ≤<sub>P</sub> <em>L</em>.

<a id="b84"></a>

<strong>34.3-4</strong> Show that an alternative proof of [Lemma 34.5](clrs-34-3.md#b51) can use a satisfying assignment as a certificate. Which certificate makes for an easier proof?

<a id="b85"></a>

<strong>34.3-5</strong> The proof of [Lemma 34.6](clrs-34-3.md#b59) assumes that the working storage for algorithm <em>A</em> occupies a contiguous region of polynomial size. Where does the proof exploit this assumption? Argue that this assumption does not involve any loss of generality.

<a id="b86"></a>

<strong>34.3-6</strong> A language <em>L</em> is <strong><em>complete</em></strong> for a language class <em>C</em> with respect to polynomial-time reductions if <em>L</em> ∈ <em>C</em> and <em>L</em>′ ≤<sub>P</sub> <em>L</em> for all <em>L</em>′ ∈ <em>C</em>. Show that Ø and {0, 1}<sup>\*</sup> are the only languages in P that are not complete for P with respect to polynomial-time reductions.

<a id="b87"></a>

<strong>34.3-7</strong> Show that, with respect to polynomial-time reductions (see [Exercise 34.3-6](clrs-34-3.md#b86)), <em>L</em> is complete for NP if and only if <span style="text-decoration:overline"><em>L</em></span> is complete for co-NP.

<a id="b88"></a>

<strong>34.3-8</strong> The reduction algorithm <em>F</em> in the proof of [Lemma 34.6](clrs-34-3.md#b59) constructs the circuit <em>C</em> = <em>f</em> (<em>x</em>) based on knowledge of <em>x</em>, <em>A</em>, and <em>k</em>. Professor Sartre observes that the string <em>x</em> is input to <em>F</em>, but only the existence of <em>A</em>, <em>k</em>, and the constant factor implicit in the <em>O</em>(<em>n</em><sup><em>k</em></sup>) running time is known to <em>F</em> (since the language <em>L</em> belongs to NP), not their actual values. Thus, the professor concludes that <em>F</em> cannot possibly construct the circuit <em>C</em> and that the language CIRCUIT-SAT is not necessarily NP-hard. Explain the flaw in the professor’s reasoning.
