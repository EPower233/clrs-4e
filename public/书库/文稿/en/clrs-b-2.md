# B.2 Relations

Source pages 1490–1493 · [中文](../zh/clrs-b-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.2 关系 · 第 696 页

<a id="b0"></a>

A <strong><em>binary relation</em></strong> <em>R</em> on two sets <em>A</em> and <em>B</em> is a subset of the Cartesian product <em>A</em>×<em>B</em>. If (<em>a</em>, <em>b</em>) ∈ <em>R</em>, we sometimes write <em>a R b</em>. When we say that <em>R</em> is a binary relation on a set <em>A</em>, we mean that <em>R</em> is a subset of <em>A</em> × <em>A</em>. For example, the “less than” relation on the natural numbers is the set {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ and <em>a</em> &lt; <em>b</em>}. An <em>n</em>-ary relation on sets <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, … , <em>A</em><sub><em>n</em></sub> is a subset of <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub>.

<a id="b1"></a>

A binary relation <em>R</em> ⊆ <em>A</em> × <em>A</em> is <strong><em>reflexive</em></strong> if <em>a R a</em>

<a id="b2"></a>

for all <em>a</em> ∈ <em>A</em>. For example, “=” and “≤” are reflexive relations on ℕ, but “&lt;” is not. The relation <em>R</em> is <strong><em>symmetric</em></strong> if

<a id="b3"></a>

<em>a R b</em> implies <em>b R a</em>

<a id="b4"></a>

for all <em>a, b</em> ∈ <em>A</em>. For example, “=” is symmetric, but “&lt;” and “≤” are not. The relation <em>R</em> is <strong><em>transitive</em></strong> if

<a id="b5"></a>

<em>a R b</em> and <em>b R c</em> imply <em>a R c</em>

<a id="b6"></a>

for all <em>a, b, c</em> ∈ <em>A</em>. For example, the relations “&lt;,” “≤,” and “=” are transitive, but the relation <em>R</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ and <em>a</em> = <em>b</em> − 1} is not, since 3 <em>R</em> 4 and 4 <em>R</em> 5 do not imply 3 <em>R</em> 5.

<a id="b7"></a>

A relation that is reflexive, symmetric, and transitive is an <strong><em>equivalence relation</em></strong>. For example, “=” is an equivalence relation on the natural numbers, but “&lt;” is not. If <em>R</em> is an equivalence relation on a set <em>A</em>, then for <em>a</em> ∈ <em>A</em>, the <strong><em>equivalence class</em></strong> of <em>a</em> is the set \[<em>a</em>\] = {<em>b</em> ∈ <em>A</em> : <em>a R b</em>}, that is, the set of all elements equivalent to <em>a</em>. For example, if we define <em>R</em> = {(<em>a</em>, <em>b</em>) : <em>a, b</em> ∈ ℕ and <em>a</em> + <em>b</em> is an even number}, then <em>R</em> is an equivalence relation, since <em>a</em> + <em>a</em> is even (reflexive), <em>a</em> + <em>b</em> is even implies <em>b</em> + <em>a</em> is even (symmetric), and <em>a</em> + <em>b</em> is even and <em>b</em> + <em>c</em> is even imply <em>a</em> + <em>c</em> is even (transitive). The equivalence class of 4 is [\[4\]](clrs-bibliography.md#b3) = {0, 2, 4, 6,…}, and the equivalence class of 3 is [\[3\]](clrs-bibliography.md#b2) = {1, 3, 5, 7,…}. A basic theorem of equivalence classes is the following.

<a id="b8"></a>

> <strong><em>Theorem B.1 (An equivalence relation is the same as a partition)</em></strong>

<a id="b9"></a>

The equivalence classes of any equivalence relation <em>R</em> on a set <em>A</em> form a partition of <em>A</em>, and any partition of <em>A</em> determines an equivalence relation on <em>A</em> for which the sets in the partition are the equivalence classes.

<a id="b10"></a>

<strong><em>Proof</em></strong> For the first part of the proof, we must show that the equivalence classes of <em>R</em> are nonempty, pairwise-disjoint sets whose union is <em>A</em>. Because <em>R</em> is reflexive, <em>a</em> ∈ \[<em>a</em>\], and so the equivalence classes are nonempty. Moreover, since every element <em>a</em> ∈ <em>A</em> belongs to the equivalence class \[<em>a</em>\], the union of the equivalence classes is <em>A</em>. It remains to show that the equivalence classes are pairwise disjoint, that is, if two equivalence classes \[<em>a</em>\] and \[<em>b</em>\] have an element <em>c</em> in common, then they are in fact the same set. Suppose that <em>a R c</em> and <em>b R c</em>. Symmetry gives that <em>c R b</em> and, by transitivity, <em>a R b</em>. Thus, we have <em>x R a</em> for any arbitrary element <em>x</em> ∈ \[<em>a</em>\] and, by transitivity, <em>x R b</em>, and thus \[<em>a</em>\] ⊆ \[<em>b</em>\]. Similarly, \[<em>b</em>\] ⊆ \[<em>a</em>\], and thus \[<em>a</em>\] = \[<em>b</em>\].

<a id="b11"></a>

For the second part of the proof, let A = {<em>A</em><sub><em>i</em></sub>} be a partition of <em>A</em>, and define <em>R</em> = {(<em>a</em>, <em>b</em>) : there exists <em>i</em> such that <em>a</em> ∈ <em>A</em><sub><em>i</em></sub> and <em>b</em> ∈ <em>A</em><sub><em>i</em></sub>}. We claim that <em>R</em> is an equivalence relation on <em>A</em>. Reflexivity holds, since <em>a</em> ∈ <em>A</em><sub><em>i</em></sub> implies <em>a R a</em>. Symmetry holds, because if <em>a R b</em>, then <em>a</em> and <em>b</em> belong to the same set <em>A</em><sub><em>i</em></sub>, and hence <em>b R a</em>. If <em>a R b</em> and <em>b R c</em>, then all three elements are in the same set <em>A</em><sub><em>i</em></sub>, and thus <em>a R c</em> and transitivity holds. To see that the sets in the partition are the equivalence classes of <em>R</em>, observe that if <em>a</em> ∈ <em>A</em><sub><em>i</em></sub>, then <em>x</em> ∈ \[<em>a</em>\] implies <em>x</em> ∈ <em>A</em><sub><em>i</em></sub>, and <em>x</em> ∈ <em>A</em><sub><em>i</em></sub> implies <em>x</em> ∈ \[<em>a</em>\]. ▪

<a id="b12"></a>

A binary relation <em>R</em> on a set <em>A</em> is <strong><em>antisymmetric</em></strong> if

<a id="b13"></a>

<em>a R b</em> and <em>b R a</em> imply <em>a</em> = <em>b</em>.

<a id="b14"></a>

For example, the “≤” relation on the natural numbers is antisymmetric, since <em>a</em> ≤ <em>b</em> and <em>b</em> ≤ <em>a</em> imply <em>a</em> = <em>b</em>. A relation that is reflexive, antisymmetric, and transitive is a <strong><em>partial order</em></strong>, and we call a set on which a partial order is defined a <strong><em>partially ordered set</em></strong>. For example, the relation “is a descendant of” is a partial order on the set of all people (if we view individuals as being their own descendants).

<a id="b15"></a>

In a partially ordered set <em>A</em>, there may be no single “maximum” element <em>a</em> such that <em>b R a</em> for all <em>b</em> ∈ <em>A</em>. Instead, the set may contain several <strong><em>maximal</em></strong> elements <em>a</em> such that for no <em>b</em> ∈ <em>A</em>, where <em>b</em> ≠ <em>a</em>, is it the case that <em>a R b</em>. For example, a collection of different-sized boxes may contain several maximal boxes that don’t fit inside any other box, yet it has no single “maximum” box into which any other box will fit.[<sup>3</sup>](clrs-b-notes.md#b4)

<a id="b16"></a>

A relation <em>R</em> on a set <em>A</em> is a <strong><em>total relation</em></strong> if for all <em>a, b</em> ∈ <em>A</em>, we have <em>a R b</em> or <em>b R a</em> (or both), that is, if every pairing of elements of <em>A</em> is related by <em>R</em>. A partial order that is also a total relation is a <strong><em>total order</em></strong> or <strong><em>linear order</em></strong>. For example, the relation “≤” is a total order on the natural numbers, but the “is a descendant of” relation is not a total order on the set of all people, since there are individuals neither of whom is descended from the other. A total relation that is transitive, but not necessarily either symmetric or antisymmetric, is a <strong><em>total preorder</em></strong>.

<a id="b17"></a>

### Exercises

<a id="b18"></a>

<strong>B.2-1</strong> Prove that the subset relation “⊆” on all subsets of ℤ is a partial order but not a total order.

<a id="b19"></a>

<strong>B.2-2</strong> Show that for any positive integer <em>n</em>, the relation “equivalent modulo <em>n</em>” is an equivalence relation on the integers. (We say that <em>a</em> = <em>b</em> (mod <em>n</em>) if there exists an integer <em>q</em> such that <em>a</em> − <em>b</em> = <em>qn</em>.) Into what equivalence classes does this relation partition the integers?

<a id="b20"></a>

<strong>B.2-3</strong> Give examples of relations that are

<a id="b21"></a>

<strong><em>a.</em></strong> reflexive and symmetric but not transitive,

<a id="b22"></a>

<strong><em>b.</em></strong> reflexive and transitive but not symmetric,

<a id="b23"></a>

<strong><em>c.</em></strong> symmetric and transitive but not reflexive.

<a id="b24"></a>

<strong>B.2-4</strong> Let <em>S</em> be a finite set, and let <em>R</em> be an equivalence relation on <em>S</em> × <em>S</em>. Show that if in addition <em>R</em> is antisymmetric, then the equivalence classes of <em>S</em> with respect to <em>R</em> are singletons.

<a id="b25"></a>

<strong>B.2-5</strong> Professor Narcissus claims that if a relation <em>R</em> is symmetric and transitive, then it is also reflexive. He offers the following proof. By symmetry, <em>a R b</em> implies <em>b R a</em>. Transitivity, therefore, implies <em>a R a</em>. Is the professor correct?
