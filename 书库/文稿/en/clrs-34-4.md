# 34.4 NP-completeness proofs

原版第 1381–1391 页 · [中文](../zh/clrs-34-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 34.4 NP完全性的证明](../../references/clrs.pdf#page=647)

<a id="b0"></a>

The proof that the circuit-satisfiability problem is NP-complete showed directly that <em>L</em> ≤<sub>P</sub> CIRCUIT-SAT for every language <em>L</em> ∈ NP. This section shows how to prove that languages are NP-complete without directly reducing <em>every</em> language in NP to the given language. We’ll explore examples of this methodology by proving that various formula-satisfiability problems are NP-complete. [Section 34.5](clrs-34-5.md) provides many more examples.

<a id="b1"></a>

The following lemma provides a foundation for showing that a given language is NP-complete.

<a id="b2"></a>

> <strong><em>Lemma 34.8</em></strong>

<a id="b3"></a>

If <em>L</em> is a language such that <em>L</em>′ ≤<sub>P</sub> <em>L</em> for some <em>L</em>′ ∈ NPC, then <em>L</em> is NP-hard. If, in addition, we have <em>L</em> ∈ NP, then <em>L</em> ∈ NPC.

<a id="b4"></a>

<strong><em>Proof</em></strong> Since <em>L</em>′ is NP-complete, for all <em>L</em>″ ∈ NP, we have <em>L</em>″ ≤<sub>P</sub> <em>L</em>′. By supposition, we have <em>L</em>′ ≤<sub>P</sub> <em>L</em>, and thus by transitivity ([Exercise 34.3-2](clrs-34-3.md#b82)), we have <em>L</em>″ ≤<sub>P</sub> <em>L</em>, which shows that <em>L</em> is NP-hard. If <em>L</em> ∈ NP, we also have <em>L</em> ∈ NPC. ▪

<a id="b5"></a>

In other words, by reducing a known NP-complete language <em>L</em>′ to <em>L</em>, we implicitly reduce every language in NP to <em>L</em>. Thus, [Lemma 34.8](clrs-34-4.md#b2) provides a method for proving that a language <em>L</em> is NP-complete:

<a id="b6"></a>

1\. Prove <em>L</em> ∈ NP.

<a id="b7"></a>

2\. Prove that <em>L</em> is NP-hard: a. Select a known NP-complete language <em>L</em>′.

<a id="b8"></a>

b. Describe an algorithm that computes a function <em>f</em> mapping every instance <em>x</em> ∈ {0, 1}<sup>\*</sup> of <em>L</em>′ to an instance <em>f</em> (<em>x</em>) of <em>L</em>.

<a id="b9"></a>

c. Prove that the function <em>f</em> satisfies <em>x</em> ∈ <em>L</em>′ if and only if <em>f</em> (<em>x</em>) ∈ <em>L</em> for all <em>x</em> ∈ {0, 1}<sup>\*</sup>.

<a id="b10"></a>

d. Prove that the algorithm computing <em>f</em> runs in polynomial time.

<a id="b11"></a>

This methodology of reducing from a single known NP-complete language is far simpler than the more complicated process of showing directly how to reduce from every language in NP. Proving CIRCUIT-SAT ∈ NPC furnishes a starting point. Knowing that the circuit-satisfiability problem is NP-complete makes it much easier to prove that other problems are NP-complete. Moreover, as the catalog of known NP-complete problems grows, so will the choices for languages from which to reduce.

<a id="b12"></a>

### Formula satisfiability

<a id="b13"></a>

To illustrate the reduction methodology, let’s see an NP-completeness proof for the problem of determining whether a boolean <em>formula</em>, not a <em>circuit</em>, is satisfiable. This problem has the historical honor of being the first problem ever shown to be NP-complete.

<a id="b14"></a>

We formulate the <strong><em>(formula) satisfiability</em></strong> problem in terms of the language SAT as follows. An instance of SAT is a boolean formula <em>ϕ</em> composed of

<a id="b15"></a>

1\. <em>n</em> boolean variables: <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>;

<a id="b16"></a>

2\. <em>m</em> boolean connectives: any boolean function with one or two inputs and one output, such as ∧ (AND), ∨ (OR), ¬ (NOT), → (implication), ↔ (if and only if); and

<a id="b17"></a>

3\. parentheses. (Without loss of generality, assume that there are no redundant parentheses, i.e., a formula contains at most one pair of parentheses per boolean connective.) We can encode a boolean formula <em>ϕ</em> in a length that is polynomial in <em>n</em> + <em>m</em>. As in boolean combinational circuits, a <strong><em>truth assignment</em></strong> for a boolean formula <em>ϕ</em> is a set of values for the variables of <em>ϕ</em>, and a <strong><em>satisfying assignment</em></strong> is a truth assignment that causes it to evaluate to 1.

<a id="b18"></a>

A formula with a satisfying assignment is a <strong><em>satisfiable</em></strong> formula. The satisfiability problem asks whether a given boolean formula is satisfiable, which we can express in formal-language terms as

<a id="b19"></a>

SAT = {〈<em>ϕ</em>〉 : <em>ϕ</em> is a satisfiable boolean formula}.

<a id="b20"></a>

As an example, the formula

<a id="b21"></a>

<em>ϕ</em> = ((<em>x</em><sub>1</sub> → <em>x</em><sub>2</sub>) ∨ ¬((¬<em>x</em><sub>1</sub> ↔ <em>x</em><sub>3</sub>) ∨ <em>x</em><sub>4</sub>)) ∧ ¬<em>x</em><sub>2</sub>

<a id="b22"></a>

has the satisfying assignment 〈<em>x</em><sub>1</sub> = 0, <em>x</em><sub>2</sub> = 0, <em>x</em><sub>3</sub> = 1, <em>x</em><sub>4</sub> = 1〉, since

<a id="b23"></a>

ϕ = ((0 → 0) ∨ ¬((¬0 ↔ 1) ∨ 1)) ∧ ¬0  (34.2)<br>= (1 ∨ ¬(1 ∨ 1)) ∧ 1<br>= (1 ∨ 0) ∧ 1<br>= 1,

<a id="b24"></a>

and thus this formula <em>ϕ</em> belongs to SAT.

<a id="b25"></a>

The naive algorithm to determine whether an arbitrary boolean formula is satisfiable does not run in polynomial time. A formula with <em>n</em> variables has 2<sup><em>n</em></sup> possible assignments. If the length of 〈<em>ϕ</em>〉 is polynomial in <em>n</em>, then checking every assignment requires Ω(2<sup><em>n</em></sup>) time, which is superpolynomial in the length of 〈<em>ϕ</em>〉. As the following theorem shows, a polynomial-time algorithm is unlikely to exist.

<a id="b26"></a>

> <strong><em>Theorem 34.9</em></strong>

<a id="b27"></a>

Satisfiability of boolean formulas is NP-complete.

<a id="b28"></a>

<strong><em>Proof</em></strong> We start by arguing that SAT ∈ NP. Then we prove that SAT is NP-hard by showing that CIRCUIT-SAT ≤<sub>P</sub> SAT, which by [Lemma 34.8](clrs-34-4.md#b2) will prove the theorem.

<a id="b29"></a>

To show that SAT belongs to NP, we show that a certificate consisting of a satisfying assignment for an input formula <em>ϕ</em> can be verified in polynomial time. The verifying algorithm simply replaces each variable in the formula with its corresponding value and then evaluates the expression, much as we did in equation (34.2) above. This task can be done in polynomial time. If the expression evaluates to 1, then the algorithm has verified that the formula is satisfiable. Thus, SAT belongs to NP.

<a id="b30"></a>

To prove that SAT is NP-hard, we show that CIRCUIT-SAT ≤<sub>P</sub> SAT. In other words, we need to show how to reduce any instance of circuit satisfiability to an instance of formula satisfiability in polynomial time. We can use induction to express any boolean combinational circuit as a boolean formula. We simply look at the gate that produces the circuit output and inductively express each of the gate’s inputs as formulas. We then obtain the formula for the circuit by writing an expression that applies the gate’s function to its inputs’ formulas.

<a id="b31"></a>

![Figure 34.10 Reducing circuit satisfiability to formula satisfiability. The formula pro…](../../assets/credC4/fig-34-10.svg)

<a id="b32"></a>

<strong>[Figure 34.10](clrs-34-4.md#b31)</strong> Reducing circuit satisfiability to formula satisfiability. The formula produced by the reduction algorithm has a variable for each wire in the circuit and a clause for each logic gate.

<a id="b33"></a>

Unfortunately, this straightforward method does not amount to a polynomial-time reduction. As [Exercise 34.4-1](clrs-34-4.md#b75) asks you to show, shared subformulas—which arise from gates whose output wires have fan-out of 2 or more—can cause the size of the generated formula to grow exponentially. Thus, the reduction algorithm must be somewhat more clever.

<a id="b34"></a>

[Figure 34.10](clrs-34-4.md#b31) illustrates how to overcome this problem, using as an example the circuit from [Figure 34.8](clrs-34-3.md#b43)(a). For each wire <em>x</em><sub><em>i</em></sub> in the circuit <em>C</em>, the formula <em>ϕ</em> has a variable <em>x</em><sub><em>i</em></sub>. To express how each gate operates, construct a small formula involving the variables of its incident wires. The formula has the form of an “if and only if” (↔), with the variable for the gate’s output on the left and on the right a logical expression encapsulating the gate’s function on its inputs. For example, the operation of the output AND gate (the rightmost gate in the figure) is <em>x</em><sub>10</sub> ↔ (<em>x</em><sub>7</sub> ∧ <em>x</em><sub>8</sub> ∧ <em>x</em><sub>9</sub>). We call each of these small formulas a <strong><em>clause</em></strong>.

<a id="b35"></a>

The formula <em>ϕ</em> produced by the reduction algorithm is the AND of the circuit-output variable with the conjunction of clauses describing the operation of each gate. For the circuit in the figure, the formula is

<a id="b36"></a>

<em>ϕ = x</em><sub><em>10</em></sub>∧(<em>x</em><sub>4</sub> ↔ ¬<em>x</em><sub>3</sub>) ∧(<em>x</em><sub>5</sub> ↔ (<em>x</em><sub>1</sub> ∨ <em>x</em><sub>2</sub>)) ∧(<em>x</em><sub>6</sub> ↔ ¬<em>x</em><sub>4</sub>) ∧(<em>x</em><sub>7</sub> ↔ (<em>x</em><sub>1</sub> ∧ <em>x</em><sub>2</sub> ∧ <em>x</em><sub>4</sub>)) ∧(<em>x</em><sub>8</sub> ↔ (<em>x</em><sub>5</sub> ∨ <em>x</em><sub>6</sub>)) ∧(<em>x</em><sub>9</sub> ↔ (<em>x</em><sub>6</sub> ∨ <em>x</em><sub>7</sub>)) ∧(<em>x</em><sub>10</sub> ↔ (<em>x</em><sub>7</sub> ∧ <em>x</em><sub>8</sub> ∧ <em>x</em><sub>9</sub>)).

<a id="b37"></a>

Given a circuit <em>C</em>, it is straightforward to produce such a formula <em>ϕ</em> in polynomial time.

<a id="b38"></a>

Why is the circuit <em>C</em> satisfiable exactly when the formula <em>ϕ</em> is satisfiable? If <em>C</em> has a satisfying assignment, then each wire of the circuit has a well-defined value, and the output of the circuit is 1. Therefore, when wire values are assigned to variables in <em>ϕ</em>, each clause of <em>ϕ</em> evaluates to 1, and thus the conjunction of all evaluates to 1. Conversely, if some assignment causes <em>ϕ</em> to evaluate to 1, the circuit <em>C</em> is satisfiable by an analogous argument. Thus, we have shown that CIRCUIT-SAT ≤<sub>P</sub> SAT, which completes the proof. ▪

<a id="b39"></a>

### 3-CNF satisfiability

<a id="b40"></a>

Reducing from formula satisfiability gives us an avenue to prove many problems NP-complete. The reduction algorithm must handle any input formula, though, and this requirement can lead to a huge number of cases to consider. Instead, it is usually simpler to reduce from a restricted language of boolean formulas. Of course, the restricted language must not be polynomial-time solvable. One convenient language is 3-CNF satisfiability, or 3-CNF-SAT.

<a id="b41"></a>

In order to define 3-CNF satisfiability, we first need to define a few terms. A <strong><em>literal</em></strong> in a boolean formula is an occurrence of a variable (such as <em>x</em><sub>1</sub>) or its negation (¬<em>x</em><sub>1</sub>). A <strong><em>clause</em></strong> is the OR of one or more literals, such as <em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub> ∨ ¬<em>x</em><sub>3</sub>. A boolean formula is in <strong><em>conjunctive normal form</em></strong>, or <strong><em>CNF</em></strong>, if it is expressed as an AND of clauses, and it’s in <strong><em>3-conjunctive normal form</em></strong>, or <strong><em>3-CNF</em></strong>, if each clause contains exactly three distinct literals.

<a id="b42"></a>

For example, the boolean formula

<a id="b43"></a>

(<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub>) ∧ (<em>x</em><sub>3</sub> ∨ <em>x</em><sub>2</sub> ∨ <em>x</em><sub>4</sub>) ∧ (¬<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>3</sub> ∨ ¬<em>x</em><sub>4</sub>)

<a id="b44"></a>

is in 3-CNF. The first of its three clauses is (<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>1</sub> ∨ ¬<em>x</em><sub>2</sub>), which contains the three literals <em>x</em><sub>1</sub>, ¬<em>x</em><sub>1</sub>, and ¬<em>x</em><sub>2</sub>.

<a id="b45"></a>

The language 3-CNF-SAT consists of encodings of boolean formulas in 3-CNF that are satisfiable. The following theorem shows that a polynomial-time algorithm that can determine the satisfiability of boolean formulas is unlikely to exist, even when they are expressed in this simple normal form.

<a id="b46"></a>

> <strong><em>Theorem 34.10</em></strong>

<a id="b47"></a>

Satisfiability of boolean formulas in 3-conjunctive normal form is NP-complete.

<a id="b48"></a>

<strong><em>Proof</em></strong> The argument from the proof of [Theorem 34.9](clrs-34-4.md#b26) to show that SAT ∈ NP applies equally well here to show that 3-CNF-SAT ∈ NP. By [Lemma 34.8](clrs-34-4.md#b2), therefore, we need only show that SAT ≤<sub>P</sub> 3-CNF-SAT.

<a id="b49"></a>

![Figure 34.11 The tree corresponding to the formula ϕ = ((x1 →x2)∨¬((¬x1 ↔ x3)∨x4))∧¬x2.](../../assets/clrs/i19610.jpg)

<a id="b50"></a>

<strong>[Figure 34.11](clrs-34-4.md#b49)</strong> The tree corresponding to the formula <em>ϕ</em> = ((<em>x</em><sub>1</sub> →<em>x</em><sub>2</sub>)∨¬((¬<em>x</em><sub>1</sub> ↔ <em>x</em><sub>3</sub>)∨<em>x</em><sub>4</sub>))∧¬<em>x</em><sub>2</sub>.

<a id="b51"></a>

We break the reduction algorithm into three basic steps. Each step progressively transforms the input formula <em>ϕ</em> closer to the desired 3-conjunctive normal form.

<a id="b52"></a>

The first step is similar to the one used to prove CIRCUIT-SAT ≤<sub>P</sub> SAT in [Theorem 34.9](clrs-34-4.md#b26). First, construct a binary “parse” tree for the input formula <em>ϕ</em>, with literals as leaves and connectives as internal nodes. [Figure 34.11](clrs-34-4.md#b49) shows such a parse tree for the formula

<a id="b53"></a>

ϕ = ((x<sub>1</sub> → x<sub>2</sub>) ∨ ¬((¬x<sub>1</sub> ↔ x<sub>3</sub>) ∨ x<sub>4</sub>)) ∧ ¬x<sub>2</sub>.  (34.3)

<a id="b54"></a>

If the input formula contains a clause such as the OR of several literals, use associativity to parenthesize the expression fully so that every internal node in the resulting tree has just one or two children. The binary parse tree is like a circuit for computing the function.

<a id="b55"></a>

Mimicking the reduction in the proof of [Theorem 34.9](clrs-34-4.md#b26), introduce a variable <em>y</em><sub><em>i</em></sub> for the output of each internal node. Then rewrite the original formula <em>ϕ</em> as the AND of the variable at the root of the parse tree and a conjunction of clauses describing the operation of each node. For the formula (34.3), the resulting expression is

> 校注　英文原页将第一项合取式排在了下一页的 ϕ′ = y₁ 之前。按本段有关根结点和各内部结点的说明，应先读 ϕ′ = y₁，再依次合取描述各结点操作的子式。

<a id="b56"></a>

$\begin{aligned}\phi'={}&y_1\\&\land(y_1\leftrightarrow (y_2\land\neg x_2))\\&\land(y_2\leftrightarrow (y_3\lor y_4))\\&\land(y_3\leftrightarrow (x_1\to x_2))\\&\land(y_4\leftrightarrow \neg y_5)\\&\land(y_5\leftrightarrow (y_6\lor x_4))\\&\land(y_6\leftrightarrow (\neg x_1\leftrightarrow x_3))\,.\end{aligned}$

<a id="b57"></a>

| y<sub>1</sub> | y<sub>2</sub> | x<sub>2</sub> | (y<sub>1</sub> ↔ (y<sub>2</sub> ∧ ¬x<sub>2</sub>)) |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 |
| 0 | 0 | 0 | 1 |

<a id="b58"></a>

<strong>[Figure 34.12](clrs-34-4.md#b57)</strong> The truth table for the clause (<em>y</em><sub>1</sub> ↔ (<em>y</em><sub>2</sub> ∧ ¬<em>x</em><sub>2</sub>)).

<a id="b59"></a>

The formula <em>ϕ</em>′ thus obtained is a conjunction of clauses ϕ′<sub>i</sub>, each of which has at most three literals. These clauses are not yet ORs of three literals.

<a id="b60"></a>

The second step of the reduction converts each clause ϕ′<sub>i</sub> into conjunctive normal form. Construct a truth table for ϕ′<sub>i</sub> by evaluating all possible assignments to its variables. Each row of the truth table consists of a possible assignment of the variables of the clause, together with the value of the clause under that assignment. Using the truth-table entries that evaluate to 0, build a formula in <strong><em>disjunctive normal form</em></strong> (or <strong><em>DNF</em></strong>)—an OR of ANDs—that is equivalent to ¬ ϕ′<sub>i</sub>. Then negate this formula and convert it into a CNF formula ϕ″<sub>i</sub> by using <strong><em>DeMorgan’s laws</em></strong> for propositional logic,

<a id="b61"></a>

¬(<em>a</em> ∧ <em>b</em>) = ¬<em>a</em> ∨ ¬<em>b,</em> ¬(<em>a</em> ∨ <em>b</em>) = ¬<em>a</em> ∧ ¬<em>b</em><em>,</em> to complement all literals, change ORs into ANDs, and change ANDs into ORs.

<a id="b62"></a>

In our example, the clause ϕ′<sub>1</sub> = (y<sub>1</sub> ↔ (y<sub>2</sub> ∧ ¬x<sub>2</sub>)) converts into CNF as follows. The truth table for ϕ′<sub>1</sub> appears in [Figure 34.12](clrs-34-4.md#b57). The DNF formula equivalent to ¬ ϕ′<sub>1</sub> is

<a id="b63"></a>

(<em>y</em><sub>1</sub> ∧ <em>y</em><sub>2</sub> ∧ <em>x</em><sub>2</sub>) ∨ (<em>y</em><sub>1</sub> ∧ ¬<em>y</em><sub>2</sub> ∧ <em>x</em><sub>2</sub>) ∨ (<em>y</em><sub>1</sub> ∧ ¬<em>y</em><sub>2</sub> ∧ ¬<em>x</em><sub>2</sub>) ∨ (¬<em>y</em><sub>1</sub> ∧ <em>y</em><sub>2</sub> ∧ ¬<em>x</em><sub>2</sub>).

<a id="b64"></a>

Negating and applying DeMorgan’s laws yields the CNF formula

<a id="b65"></a>

ϕ″<sub>1</sub> = (¬y<sub>1</sub> ∨ ¬y<sub>2</sub> ∨ ¬x<sub>2</sub>) ∧ (¬y<sub>1</sub> ∨ y<sub>2</sub> ∨ ¬x<sub>2</sub>)<br>∧ (¬y<sub>1</sub> ∨ y<sub>2</sub> ∨ x<sub>2</sub>) ∧ (y<sub>1</sub> ∨ ¬y<sub>2</sub> ∨ x<sub>2</sub>),

<a id="b66"></a>

which is equivalent to the original clause ϕ′<sub>1</sub>.

<a id="b67"></a>

At this point, each clause ϕ′<sub>i</sub> of the formula <em>ϕ</em>′ has been converted into a CNF formula ϕ″<sub>i</sub>, and thus <em>ϕ</em>′ is equivalent to the CNF formula <em>ϕ</em>″ consisting of the conjunction of the ϕ″<sub>i</sub>. Moreover, each clause of <em>ϕ</em>″ has at most three literals.

<a id="b68"></a>

The third and final step of the reduction further transforms the formula so that each clause has <em>exactly</em> three distinct literals. From the clauses of the CNF formula <em>ϕ</em>″, construct the final 3-CNF formula <em>ϕ</em>‴. This formula also uses two auxiliary variables, <em>p</em> and <em>q</em>. For each clause <em>C</em><sub><em>i</em></sub> of <em>ϕ</em>″, include the following clauses in <em>ϕ</em>‴:

<a id="b69"></a>

- If <em>C</em><sub><em>i</em></sub> contains three distinct literals, then simply include <em>C</em><sub><em>i</em></sub> as a clause of <em>ϕ</em>‴.

<a id="b70"></a>

- If <em>C</em><sub><em>i</em></sub> contains exactly two distinct literals, that is, if <em>C</em><sub><em>i</em></sub> = (<em>l</em><sub>1</sub> ∨ <em>l</em><sub>2</sub>), where <em>l</em><sub>1</sub> and <em>l</em><sub>2</sub> are literals, then include (<em>l</em><sub>1</sub> ∨ <em>l</em><sub>2</sub> ∨ <em>p</em>) ∧ (<em>l</em><sub>1</sub> ∨ <em>l</em><sub>2</sub> ∨ ¬<em>p</em>) as clauses of <em>ϕ</em>‴. The literals <em>p</em> and ¬<em>p</em> merely fulfill the syntactic requirement that each clause of <em>ϕ</em>‴ contain exactly three distinct literals. Whether <em>p</em> = 0 or <em>p</em> = 1, one of the clauses is equivalent to <em>l</em><sub>1</sub> ∨ <em>l</em><sub>2</sub>, and the other evaluates to 1, which is the identity for AND.

<a id="b71"></a>

- If <em>C</em><sub><em>i</em></sub> contains just one distinct literal <em>l</em>, then include (<em>l</em> ∨<em>p</em> ∨<em>q</em>)∧(<em>l</em> ∨ <em>p</em> ∨ ¬<em>q</em>) ∧ (<em>l</em> ∨ ¬<em>p</em> ∨ <em>q</em>) ∧ (<em>l</em> ∨ ¬<em>p</em> ∨ ¬<em>q</em>) as clauses of <em>ϕ</em>‴. Regardless of the values of <em>p</em> and <em>q</em>, one of the four clauses is equivalent to <em>l</em>, and the other three evaluate to 1.

<a id="b72"></a>

We can see that the 3-CNF formula <em>ϕ</em>‴ is satisfiable if and only if <em>ϕ</em> is satisfiable by inspecting each of the three steps. Like the reduction from CIRCUIT-SAT to SAT, the construction of <em>ϕ</em>′ from <em>ϕ</em> in the first step preserves satisfiability. The second step produces a CNF formula <em>ϕ</em>″ that is algebraically equivalent to <em>ϕ</em>′. Then the third step produces a 3-CNF formula <em>ϕ</em>‴ that is effectively equivalent to <em>ϕ</em>″, since any assignment to the variables <em>p</em> and <em>q</em> produces a formula that is algebraically equivalent to <em>ϕ</em>″.

<a id="b73"></a>

We must also show that the reduction can be computed in polynomial time. Constructing <em>ϕ</em>′ from <em>ϕ</em> introduces at most one variable and one clause per connective in <em>ϕ</em>. Constructing <em>ϕ</em>″ from <em>ϕ</em>′ can introduce at most eight clauses into <em>ϕ</em>″ for each clause from <em>ϕ</em>′, since each clause of <em>ϕ</em>′ contains at most three variables, and the truth table for each clause has at most 2<sup>3</sup> = 8 rows. The construction of <em>ϕ</em>‴ from <em>ϕ</em>″ introduces at most four clauses into <em>ϕ</em>‴ for each clause of <em>ϕ</em>″. Thus the size of the resulting formula <em>ϕ</em>‴ is polynomial in the length of the original formula. Each of the constructions can be accomplished in polynomial time. ▪

<a id="b74"></a>

### Exercises

<a id="b75"></a>

<strong>34.4-1</strong> Consider the straightforward (nonpolynomial-time) reduction in the proof of [Theorem 34.9](clrs-34-4.md#b26). Describe a circuit of size <em>n</em> that, when converted to a formula by this method, yields a formula whose size is exponential in <em>n</em>.

<a id="b76"></a>

<strong>34.4-2</strong> Show the 3-CNF formula that results upon using the method of [Theorem 34.10](clrs-34-4.md#b46) on the formula (34.3).

<a id="b77"></a>

<strong>34.4-3</strong> Professor Jagger proposes to show that SAT ≤<sub>P</sub> 3-CNF-SAT by using only the truth-table technique in the proof of [Theorem 34.10](clrs-34-4.md#b46), and not the other steps. That is, the professor proposes to take the boolean formula <em>ϕ</em>, form a truth table for its variables, derive from the truth table a formula in 3-DNF that is equivalent to ¬<em>ϕ</em>, and then negate and apply DeMorgan’s laws to produce a 3-CNF formula equivalent to <em>ϕ</em>. Show that this strategy does not yield a polynomial-time reduction.

<a id="b78"></a>

<strong>34.4-4</strong> Show that the problem of determining whether a boolean formula is a tautology is complete for co-NP. (<em>Hint:</em> See [Exercise 34.3-7](clrs-34-3.md#b87).)

<a id="b79"></a>

<strong>34.4-5</strong> Show that the problem of determining the satisfiability of boolean formulas in disjunctive normal form is polynomial-time solvable.

<a id="b80"></a>

<strong>34.4-6</strong> Someone gives you a polynomial-time algorithm to decide formula satisfiability. Describe how to use this algorithm to find satisfying assignments in polynomial time.

<a id="b81"></a>

<strong>34.4-7</strong> Let 2-CNF-SAT be the set of satisfiable boolean formulas in CNF with exactly two literals per clause. Show that 2-CNF-SAT ∈ P. Make your algorithm as efficient as possible. (<em>Hint:</em> Observe that <em>x</em> ∨ <em>y</em> is equivalent to ¬<em>x</em> → <em>y</em>. Reduce 2-CNF-SAT to an efficiently solvable problem on a directed graph.)
