# B.1 Sets

Source pages 1484–1490 · [中文](../zh/clrs-b-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · B.1 集合 · 第 693 页

<a id="b0"></a>

A <strong><em>set</em></strong> is a collection of distinguishable objects, called its <strong><em>members</em></strong> or <strong><em>elements</em></strong>. If an object <em>x</em> is a member of a set <em>S</em>, we write <em>x</em> ∈ <em>S</em> (read “<em>x</em> is a member of <em>S</em>” or, more briefly, “<em>x</em> belongs to <em>S</em>”). If <em>x</em> is not a member of <em>S</em>, we write <em>x</em> ∉ <em>S</em>. To describe a set explicitly, write its members as a list inside braces. For example, to define a set <em>S</em> to contain precisely the numbers 1, 2, and 3, write <em>S</em> = {1, 2, 3}. Since 2 belongs to the set <em>S</em>, we can write 2 ∈ <em>S</em>, and since 4 is not a member, we can write 4 ∉ <em>S</em>. A set cannot contain the same object more than once,[<sup>1</sup>](clrs-b-notes.md#b2) and its elements are not ordered. Two sets <em>A</em> and <em>B</em> are <strong><em>equal</em></strong>, written <em>A</em> = <em>B</em>, if they contain the same elements. For example, {1, 2, 3, 1} = {1, 2, 3} = {3, 2, 1}.

<a id="b1"></a>

We adopt special notations for frequently encountered sets:

<a id="b2"></a>

- Ø denotes the <strong><em>empty set</em></strong>, that is, the set containing no members.

<a id="b3"></a>

- ℤ denotes the set of <strong><em>integers</em></strong>, that is, the set {… −2, −1, 0, 1, 2, …}.

<a id="b4"></a>

- ℝ denotes the set of <strong><em>real numbers</em></strong>.

<a id="b5"></a>

- ℕ denotes the set of <strong><em>natural numbers</em></strong>, that is, the set {0, 1, 2,…}.[<sup>2</sup>](clrs-b-notes.md#b3)

<a id="b6"></a>

If all the elements of a set <em>A</em> are contained in a set <em>B</em>, that is, if <em>x</em> ∈ <em>A</em> implies <em>x</em> ∈ <em>B</em>, then we write <em>A</em> ⊆ <em>B</em> and say that <em>A</em> is a <strong><em>subset</em></strong> of <em>B</em>. A set <em>A</em> is a <strong><em>proper subset</em></strong> of set <em>B</em>, written <em>A</em> ⊂ <em>B</em>, if <em>A</em> ⊆ <em>B</em> but <em>A</em> ≠ <em>B</em>. (Some authors use the symbol “⊂” to denote the ordinary subset relation, rather than the proper-subset relation.) Every set is a subset of itself: <em>A</em> ⊆ <em>A</em> for any set <em>A</em>. For two sets <em>A</em> and <em>B</em>, we have <em>A</em> = <em>B</em> if and only if <em>A</em> ⊆ <em>B</em> and <em>B</em> ⊆ <em>A</em>. The subset relation is transitive (see page 1159): for any three sets <em>A</em>, <em>B</em>, and <em>C</em>, if <em>A</em> ⊆ <em>B</em> and <em>B</em> ⊆ <em>C</em>, then <em>A</em> ⊆ <em>C</em>. The proper-subset relation is transitive as well. The empty set is a subset of all sets: for any set <em>A</em>, we have Ø ⊆ <em>A</em>.

<a id="b7"></a>

Sets can be specified in terms of other sets. Given a set <em>A</em>, a set <em>B</em> ⊆ <em>A</em> can be defined by stating a property that distinguishes the elements of <em>B</em>. For example, one way to define the set of even integers is {<em>x</em> : <em>x</em> ∈ ℤ and <em>x</em>/2 is an integer}. The colon in this notation is read “such that.” (Some authors use a vertical bar in place of the colon.)

<a id="b8"></a>

Given two sets <em>A</em> and <em>B</em>, <strong><em>set operations</em></strong> define new sets:

<a id="b9"></a>

- The <strong><em>intersection</em></strong> of sets <em>A</em> and <em>B</em> is the set

<a id="b10"></a>

$A\cap B=\{x:x\in A\ \text{and}\ x\in B\}\,.$

<a id="b11"></a>

- The <strong><em>union</em></strong> of sets <em>A</em> and <em>B</em> is the set

<a id="b12"></a>

$A\cup B=\{x:x\in A\ \text{or}\ x\in B\}\,.$

<a id="b13"></a>

- The <strong><em>difference</em></strong> between two sets <em>A</em> and <em>B</em> is the set

<a id="b14"></a>

$A-B=\{x:x\in A\ \text{and}\ x\notin B\}\,.$

<a id="b15"></a>

Set operations obey the following laws:

<a id="b16"></a>

### Empty set laws:

<a id="b17"></a>

<em>A</em> ∩ Ø = Ø,<br><em>A</em> ∪ Ø = <em>A.</em>

<a id="b18"></a>

### Idempotency laws:

<a id="b19"></a>

<em>A</em> ∩ <em>A</em> = <em>A</em>,<br><em>A</em> ∪ <em>A</em> = <em>A.</em>

<a id="b20"></a>

### Commutative laws:

<a id="b21"></a>

<em>A</em> ∩ <em>B</em> = <em>B</em> ∩ <em>A</em>,<br><em>A</em> ∪ <em>B</em> = <em>B</em> ∪ <em>A</em>.

<a id="b22"></a>

![Figure B.1 A Venn diagram illustrating the first of DeMorgan’s laws (B.2). Each of the …](../../assets/credC4/fig-B-1.svg)

<a id="b23"></a>

<strong>[Figure B.1](clrs-b-1.md#b22)</strong> A Venn diagram illustrating the first of DeMorgan’s laws (B.2). Each of the sets <em>A</em>, <em>B</em>, and <em>C</em> is represented as a circle.

<a id="b24"></a>

### Associative laws:

<a id="b25"></a>

<em>A</em> ∩ (<em>B</em> ∩ <em>C</em>) = (<em>A</em> ∩ <em>B</em>) ∩ <em>C</em>,<br><em>A</em> ∪ (<em>B</em> ∪ <em>C</em>) = (<em>A</em> ∪ <em>B</em>) ∪ <em>C.</em>

<a id="b26"></a>

### Distributive laws:

<a id="b27"></a>

A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C),<br>A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C).  (B.1)

<a id="b28"></a>

### Absorption laws:

<a id="b29"></a>

<em>A</em> ∩ (<em>A</em> ∪ <em>B</em>) = <em>A</em>,<br><em>A</em> ∪ (<em>A</em> ∩ <em>B</em>) = <em>A.</em>

<a id="b30"></a>

### DeMorgan’s laws:

<a id="b31"></a>

A − (B ∩ C) = (A − B) ∪ (A − C),<br>A − (B ∪ C) = (A − B) ∩ (A − C).  (B.2)

<a id="b32"></a>

[Figure B.1](clrs-b-1.md#b22) illustrates the first of DeMorgan’s laws, using a <strong><em>Venn diagram</em></strong>: a graphical picture in which sets are represented as regions of the plane.

<a id="b33"></a>

Often, all the sets under consideration are subsets of some larger set <em>U</em> called the <strong><em>universe</em></strong>. For example, when considering various sets made up only of integers, the set ℤ of integers is an appropriate universe. Given a universe <em>U</em>, we define the <strong><em>complement</em></strong> of a set <em>A</em> as <em>Ā</em> = <em>U</em> − <em>A</em> = {<em>x</em> : <em>x</em> ∈ <em>U</em> and <em>x</em> ∉ <em>A</em>}. For any set <em>A</em> ⊆ <em>U</em>, we have the following laws:

<a id="b34"></a>

$\overline{\overline A}$ = <em>A</em>,<br><em>A</em> ∩ <em>Ā</em> = Ø,<br><em>A</em> ∪ <em>Ā</em> = <em>U</em>.

<a id="b35"></a>

An equivalent way to express DeMorgan’s laws (B.2) uses set complements. For any two sets <em>B, C</em> ⊆ <em>U</em>, we have

<a id="b36"></a>

<span style="text-decoration:overline"><em>B</em> ∩ <em>C</em></span> = <span style="text-decoration:overline"><em>B</em></span> ∪ <span style="text-decoration:overline"><em>C</em></span>,

<a id="b37"></a>

<span style="text-decoration:overline"><em>B</em> ∪ <em>C</em></span> = <span style="text-decoration:overline"><em>B</em></span> ∩ <span style="text-decoration:overline"><em>C</em></span>.

<a id="b38"></a>

Two sets <em>A</em> and <em>B</em> are <strong><em>disjoint</em></strong> if they have no elements in common, that is, if <em>A</em> ∩ <em>B</em> = Ø. A <strong><em>collection</em></strong> of sets <em>S</em><sub>1</sub>, <em>S</em><sub>2</sub>, … , either finite or infinite, is a set of sets, in which each member is a set <em>S</em><sub><em>i</em></sub>. A collection 𝒮 = {<em>S</em><sub><em>i</em></sub>} of nonempty sets forms a <strong><em>partition</em></strong> of a set <em>S</em> if

<a id="b39"></a>

- the sets are <strong><em>pairwise disjoint</em></strong>, that is, <em>S</em><sub><em>i</em></sub>, <em>S</em><sub><em>j</em></sub> ∈ 𝒮 and <em>i</em> ≠ <em>j</em> imply <em>S</em><sub><em>i</em></sub> ∩ <em>S</em><sub><em>j</em></sub> = Ø,

<a id="b40"></a>

- their union is <em>S</em>, that is,

<a id="b41"></a>

$$
S=\bigcup_{S_i\in\mathcal S}S_i.
$$

<a id="b42"></a>

In other words, 𝒮 forms a partition of <em>S</em> if each element of <em>S</em> appears in exactly one set <em>S</em><sub><em>i</em></sub> ∈ 𝒮.

<a id="b43"></a>

The number of elements in a set is the <strong><em>cardinality</em></strong> (or <strong><em>size</em></strong>) of the set, denoted |<em>S</em>|. Two sets have the same cardinality if their elements can be put into a one-to-one correspondence. The cardinality of the empty set is |Ø| = 0. If the cardinality of a set is a natural number, the set is <strong><em>finite</em></strong>, and otherwise, it is <strong><em>infinite</em></strong>. An infinite set that can be put into a one-to-one correspondence with the natural numbers ℕ is <strong><em>countably infinite</em></strong>, and otherwise, it is <strong><em>uncountable</em></strong>. For example, the integers ℤ are countable, but the reals ℝ are uncountable.

<a id="b44"></a>

For any two finite sets <em>A</em> and <em>B</em>, we have the identity

<a id="b45"></a>

|A ∪ B| = |A| + |B| − |A ∩ B|,  (B.3)

<a id="b46"></a>

from which we can conclude that

<a id="b47"></a>

|<em>A</em> ∪ <em>B</em>| ≤ |<em>A</em>| + |<em>B</em>|.

<a id="b48"></a>

If <em>A</em> and <em>B</em> are disjoint, then |<em>A</em> ∩ <em>B</em>| = 0 and thus |<em>A</em> ∪ <em>B</em>| = |<em>A</em>| + |<em>B</em>|. If <em>A</em> ⊆ <em>B</em>, then |<em>A</em>| ≤ |<em>B</em>|.

<a id="b49"></a>

A finite set of <em>n</em> elements is sometimes called an <strong><em>n-set</em></strong>. A 1-set is called a <strong><em>singleton</em></strong>. A subset of <em>k</em> elements of a set is sometimes called a <strong><em>k-subset</em></strong>.

<a id="b50"></a>

We denote the set of all subsets of a set <em>S</em>, including the empty set and <em>S</em> itself, by 2<sup><em>S</em></sup>, called the <strong><em>power set</em></strong> of <em>S</em>. For example, 2<sup>{<em>a</em>,<em>b</em>}</sup> = {Ø, {<em>a</em>}, {<em>b</em>}, {<em>a, b</em>}}. The power set of a finite set <em>S</em> has cardinality 2<sup>|<em>S</em>|</sup> (see [Exercise B.1-5](clrs-b-1.md#b74)).

<a id="b51"></a>

We sometimes care about setlike structures in which the elements are ordered. An <strong><em>ordered pair</em></strong> of two elements <em>a</em> and <em>b</em> is denoted (<em>a</em>, <em>b</em>) and is defined formally as the set (<em>a</em>, <em>b</em>) = {<em>a,</em> {<em>a, b</em>}}. Thus, the ordered pair (<em>a</em>, <em>b</em>) is <em>not</em> the same as the ordered pair (<em>b</em>, <em>a</em>).

<a id="b52"></a>

The <strong><em>Cartesian product</em></strong> of two sets <em>A</em> and <em>B</em>, denoted <em>A</em> × <em>B</em>, is the set of all ordered pairs such that the first element of the pair is an element of <em>A</em> and the second is an element of <em>B</em>. More formally,

<a id="b53"></a>

$A\times B=\{(a,b):a\in A\ \text{and}\ b\in B\}\,.$

<a id="b54"></a>

For example, {<em>a, b</em>}×{<em>a, b, c</em>} = {(<em>a</em>, <em>a</em>), (<em>a, b</em>), (<em>a, c</em>), (<em>b, a</em>), (<em>b, b</em>), (<em>b, c</em>)}. When <em>A</em> and <em>B</em> are finite sets, the cardinality of their Cartesian product is

<a id="b55"></a>

|A × B| = |A| · |B|.  (B.4)

<a id="b56"></a>

The Cartesian product of <em>n</em> sets <em>A</em><sub>1</sub>, <em>A</em><sub>2</sub>, … , <em>A</em><sub><em>n</em></sub> is the set of <strong><em>n-tuples</em></strong> <em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub> = {(<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>) : <em>a</em><sub><em>i</em></sub> ∈ <em>A</em><sub><em>i</em></sub> for <em>i</em> = 1, 2, … , <em>n</em>},

<a id="b57"></a>

whose cardinality is

<a id="b58"></a>

|<em>A</em><sub>1</sub> × <em>A</em><sub>2</sub> × … × <em>A</em><sub><em>n</em></sub>| = |<em>A</em><sub>1</sub>| · |<em>A</em><sub>2</sub>| · |<em>A</em><sub><em>n</em></sub>|

<a id="b59"></a>

if all sets <em>A</em><sub><em>i</em></sub> are finite. We denote an <em>n</em>-fold Cartesian product over a single set <em>A</em> by the set

> 校注　英文原式右端从第二个因子直接跳到了第 n 个因子。按上文的 n 重笛卡儿积定义，这里应读作 |A₁| · |A₂| · … · |Aₙ|。

<a id="b60"></a>

$$
A^n=\underbrace{A\times A\times\cdots\times A}_{n\ \text{times}},
$$

<a id="b61"></a>

whose cardinality is |<em>A</em><sup><em>n</em></sup>| = |<em>A</em>|<sup><em>n</em></sup> if <em>A</em> is finite. We can also view an <em>n</em>-tuple as a finite sequence of length <em>n</em> (see page 1162).

<a id="b62"></a>

Intervals are continuous sets of real numbers. We denote them with parentheses and/or brackets. Given real numbers <em>a</em> and <em>b</em>, the <strong><em>closed interval</em></strong> \[<em>a, b</em>\] is the set {<em>x</em> ∈ ℝ : <em>a</em> ≤ <em>x</em> ≤ <em>b</em>} of reals between <em>a</em> and <em>b</em>, including both <em>a</em> and <em>b</em>. (If <em>a</em> &gt; <em>b</em>, this definition implies that \[<em>a, b</em>\] = Ø.) The <strong><em>open interval</em></strong> (<em>a</em>, <em>b</em>) = {<em>x</em> ∈ ℝ : <em>a</em> &lt; <em>x</em> &lt; <em>b</em>} omits both of the endpoints from the set. There are two <strong><em>half-open intervals</em></strong> \[<em>a, b</em>) = {<em>x</em> ∈ ℝ : <em>a</em> ≤ <em>x</em> &lt; <em>b</em>} and (<em>a</em>, <em>b</em>\] = {<em>x</em> ∈ ℝ : <em>a</em> &lt; <em>x</em> ≤ <em>b</em>}, each of which excludes one endpoint.

<a id="b63"></a>

Intervals can also be defined on the integers by replacing ℝ in the these definitions by ℤ. Whether the interval is defined over the reals or integers can usually be inferred from context.

<a id="b64"></a>

### Exercises

<a id="b65"></a>

<strong>B.1-1</strong> Draw Venn diagrams that illustrate the first of the distributive laws (B.1).

<a id="b66"></a>

<strong>B.1-2</strong> Prove the generalization of DeMorgan’s laws to any finite collection of sets:

<a id="b67"></a>

<span style="text-decoration:overline"><em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ … ∩ <em>A</em><sub><em>n</em></sub></span> = <span style="text-decoration:overline"><em>A</em><sub>1</sub></span> ∪ <span style="text-decoration:overline"><em>A</em><sub>2</sub></span> ∪ … ∪ <span style="text-decoration:overline"><em>A</em><sub><em>n</em></sub></span>,

<a id="b68"></a>

<span style="text-decoration:overline"><em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ … ∪ <em>A</em><sub><em>n</em></sub></span> = <span style="text-decoration:overline"><em>A</em><sub>1</sub></span> ∩ <span style="text-decoration:overline"><em>A</em><sub>2</sub></span> ∩ … ∩ <span style="text-decoration:overline"><em>A</em><sub><em>n</em></sub></span><em>.</em>

<a id="b69"></a>

<strong>★ B.1-3</strong> Prove the generalization of equation (B.3), which is called the <strong><em>principle of inclusion and exclusion</em></strong>:

<a id="b70"></a>

|<em>A</em><sub>1</sub> ∪ <em>A</em><sub>2</sub> ∪ … ∪ <em>A</em><sub><em>n</em></sub>| = |<em>A</em><sub>1</sub>| + |<em>A</em><sub>2</sub>| + … + |<em>A</em><sub><em>n</em></sub>| − |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub>| − |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>3</sub>| − … (all pairs) + |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ <em>A</em><sub>3</sub>| + … (all triples)

<a id="b71"></a>

⋮

<a id="b72"></a>

\+ (−1)<sup><em>n</em>−1</sup> |<em>A</em><sub>1</sub> ∩ <em>A</em><sub>2</sub> ∩ … ∩ <em>A</em><sub><em>n</em></sub>|.

<a id="b73"></a>

<strong>B.1-4</strong> Show that the set of odd natural numbers is countable.

<a id="b74"></a>

<strong>B.1-5</strong> Show that for any finite set <em>S</em>, the power set 2<sup><em>S</em></sup> has 2<sup>|<em>S</em>|</sup> elements (that is, there are 2<sup>|<em>S</em>|</sup> distinct subsets of <em>S</em>).

<a id="b75"></a>

<strong>B.1-6</strong> Give an inductive definition for an <em>n</em>-tuple by extending the set-theoretic definition for an ordered pair.
