# Insertion sort

Source pages 13–17 · [中文](../zh/clrs-sup-2-l-2-2.md) · [目录](../目录.md)

[Textbook](clrs-2-1.md#b0)

<a id="b0"></a>

### The sorting problem

<a id="b1"></a>

<strong>Input:</strong> A sequence of n numbers ⟨a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub>⟩.

<a id="b2"></a>

<strong>Output:</strong> A permutation (reordering) ⟨a′<sub>1</sub>, a′<sub>2</sub>, …, a′<sub>n</sub>⟩ of the input sequence such that a′<sub>1</sub> ≤ a′<sub>2</sub> ≤ ⋯ ≤ a′<sub>n</sub>.

<a id="b3"></a>

The sequences are typically stored in arrays.

<a id="b4"></a>

We also refer to the numbers as <strong><em>keys</em></strong>. Along with each key may be additional information, known as <strong><em>satellite data</em></strong>. \[You might want to clarify that “satellite data” does not necessarily come from a satellite.\]

<a id="b5"></a>

We will see several ways to solve the sorting problem. Each way will be expressed as an <strong><em>algorithm</em></strong>: a well-defined computational procedure that takes some value, or set of values, as input and produces some value, or set of values, as output.

<a id="b6"></a>

### Expressing algorithms

<a id="b7"></a>

We express algorithms in whatever way is the clearest and most concise.

<a id="b8"></a>

English is sometimes the best way.

<a id="b9"></a>

When issues of control need to be made perfectly clear, we often use <strong><em>pseudocode</em></strong>.

<a id="b10"></a>

- Pseudocode is similar to C, C++, Java, Python, JavaScript, and many other frequently used programming languages. If you know any of these languages, you should be able to understand pseudocode.

<a id="b11"></a>

- Pseudocode is designed for <em>expressing algorithms to humans</em>. Software engineering issues of data abstraction, modularity, and error handling are often ignored.

<a id="b12"></a>

- We sometimes embed English statements into pseudocode. Therefore, unlike for “real” programming languages, we cannot create a compiler that translates pseudocode to machine code.

<a id="b13"></a>

### Insertion sort

<a id="b14"></a>

A good algorithm for sorting a small number of elements.

<a id="b15"></a>

It works the way you might sort a hand of playing cards:

<a id="b16"></a>

- Start with an empty left hand and the cards face down on the table.

<a id="b17"></a>

- Then remove one card at a time from the table, and insert it into the correct position in the left hand.

<a id="b18"></a>

- To find the correct position for a card, compare it with each of the cards already in the hand, from right to left.

<a id="b19"></a>

- At all times, the cards held in the left hand are sorted, and these cards were originally the top cards of the pile on the table.

<a id="b20"></a>

#### Pseudocode

<a id="b21"></a>

We use a procedure `INSERTION-SORT`.

<a id="b22"></a>

- Takes as parameters an array A\[1: n\] and the length n of the array.

<a id="b23"></a>

- We use “:” to denote a range or subarray within an array. The notation A\[i: j\] denotes the j − i + 1 array elements A\[i\] through and including A\[j\]. \[Note that the meaning of our subarray notation differs from its meaning in Python. In Python, A\[i: j\] denotes the j − i array elements A\[i\] through A\[j − 1\], but does not include A\[j\]. Furthermore, in Python, negative indices count from the end. We do not use negative indices.\]

<a id="b24"></a>

- \[We usually use 1-origin indexing, as we do here. There are a few places in later chapters where we use 0-origin indexing instead. If you are translating pseudocode to C, C++, Java, Python, or JavaScript, which use 0-origin indexing, you need to be careful to get the indices right. One option is to adjust all index calculations to compensate. An easier option is, when using an array A\[1: n\], to allocate the array to be one entry longer—A\[0: n\]—and just don’t use the entry at index 0. We are always clear about the bounds of an array, so that students know whether it’s 0-origin or 1-origin indexed.\]

<a id="b25"></a>

- The array A is sorted <strong><em>in place</em></strong>: the numbers are rearranged within the array, with at most a constant number outside the array at any time.

<a id="b26"></a>

| `INSERTION-SORT(A, n)` | <em>cost</em> | <em>times</em> |
| --- | --- | --- |
| <code>&nbsp;&nbsp;for i = 2 to n</code> | c<sub>1</sub> | n |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;key = A[i]</code> | c<sub>2</sub> | n − 1 |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;// Insert A[i] into the sorted subarray A[1 : i − 1].</code> | 0 | n − 1 |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;j = i − 1</code> | c<sub>4</sub> | n − 1 |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;while j &gt; 0 and A[j] &gt; key</code> | c<sub>5</sub> | $\sum^{n}_{i=2}t_{i}$ |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;A[j + 1] = A[j]</code> | c<sub>6</sub> | $\sum^{n}_{i=2}(t_{i}-1)$ |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;j = j − 1</code> | c<sub>7</sub> | $\sum^{n}_{i=2}(t_{i}-1)$ |
| <code>&nbsp;&nbsp;&nbsp;&nbsp;A[j + 1] = key</code> | c<sub>8</sub> | n − 1 |

<a id="b27"></a>

> \[Leave this on the board, but show only the pseudocode for now. We’ll put in the “cost” and “times” columns later.\]

<a id="b28"></a>

#### Example

<a id="b29"></a>

![Diagram from Insertion sort](../../assets/supfig/c000.svg)

<a id="b30"></a>

> \[Read this figure row by row. Each part shows what happens for a particular iteration with the value of i indicated. i indexes the “current card” being inserted into the hand. Elements to the left of A\[i\] that are greater than A\[i\] move one position to the right, and A\[i\] moves into the evacuated position. The heavy vertical lines separate the part of the array in which an iteration works—A\[1: i\]—from the part of the array that is unaffected by this iteration—A\[i + 1: n\]. The last part of the figure shows the final sorted array.\]

<a id="b31"></a>

### Correctness

<a id="b32"></a>

We often use a <strong><em>loop invariant</em></strong> to help us understand why an algorithm gives the correct answer. Here’s the loop invariant for `INSERTION-SORT`:

<a id="b33"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the “outer” <strong>for</strong> loop—the loop indexed by i—the subarray A\[1: i − 1\] consists of the elements originally in A\[1: i − 1\] but in sorted order.

<a id="b34"></a>

To use a loop invariant to prove correctness, we must show three things about it:

<a id="b35"></a>

<strong>Initialization:</strong> It is true prior to the first iteration of the loop.

<a id="b36"></a>

<strong>Maintenance:</strong> If it is true before an iteration of the loop, it remains true before the next iteration.

<a id="b37"></a>

<strong>Termination:</strong> The loop terminates, and when it does, the invariant—usually along with the reason that the loop terminated—gives us a useful property that helps show that the algorithm is correct.

<a id="b38"></a>

Using loop invariants is like mathematical induction:

<a id="b39"></a>

- To prove that a property holds, you prove a base case and an inductive step.

<a id="b40"></a>

- Showing that the invariant holds before the first iteration is like the base case.

<a id="b41"></a>

- Showing that the invariant holds from iteration to iteration is like the inductive step.

<a id="b42"></a>

- The termination part differs from the usual use of mathematical induction, in which the inductive step is used infinitely. We stop the “induction” when the loop terminates.

<a id="b43"></a>

- We can show the three parts in any order.

<a id="b44"></a>

#### For insertion sort

<a id="b45"></a>

<strong>Initialization:</strong> Just before the first iteration, i = 2. The subarray A\[1: i − 1\] is the single element A\[1\], which is the element originally in A\[1\], and it is trivially sorted.

<a id="b46"></a>

<strong>Maintenance:</strong> To be precise, we would need to state and prove a loop invariant for the “inner” <strong>while</strong> loop. Rather than getting bogged down in another loop invariant, we instead note that the body of the inner <strong>while</strong> loop works by moving A\[i − 1\], A\[i − 2\], A\[i − 3\], and so on, by one position to the right until the proper position for <em>key</em> (which has the value that started out in A\[i\]) is found. At that point, the value of <em>key</em> is placed into this position.

<a id="b47"></a>

<strong>Termination:</strong> The outer <strong>for</strong> loop starts with i = 2. Each iteration increases i by 1. The loop ends when i &gt; n, which occurs when i = n + 1. Therefore, the loop terminates and i − 1 = n at that time. Plugging n in for i − 1 in the loop invariant, the subarray A\[1: n\] consists of the elements originally in A\[1: n\] but in sorted order. In other words, the entire array is sorted.

<a id="b48"></a>

### Pseudocode conventions

<a id="b49"></a>

> \[See book pages 21–24 for more detail.\]

<a id="b50"></a>

- Indentation indicates block structure. Saves space and writing time. \[Readers are sometimes confused by how we indent <strong>if</strong>-<strong>else</strong> statements. We indent <strong>else</strong> at the same level as its matching <strong>if</strong>. The first executable line of an <strong>else</strong> clause appears on the same line as the keyword <strong>else</strong>. Multiway tests use <strong>elseif</strong> for tests after the first one. When an <strong>if</strong> statement is the first line in an <strong>else</strong> clause, it appears on the line following <strong>else</strong> to avoid it being misconstrued as <strong>elseif</strong>.\]

<a id="b51"></a>

- Looping constructs are like in C, C++, Java, Python, and JavaScript. We assume that the loop variable in a <strong>for</strong> loop is still defined when the loop exits and has the value it had that caused the loop to terminate (such as i = n + 1 in `INSERTION-SORT`.)

<a id="b52"></a>

- `//` indicates that the remainder of the line is a comment.

<a id="b53"></a>

- Variables are local, unless otherwise specified.

<a id="b54"></a>

- We often use <strong><em>objects</em></strong>, which have <strong><em>attributes</em></strong>. For an attribute <em>attr</em> of object x, we write x.attr. (This notation matches x.attr in many object-oriented languages and is equivalent to x`->`<em>attr</em> in C++.) Attributes can cascade, so that if x.y is an object and this object has attribute <em>attr</em>, then x.y.attr indicates this object’s attribute. That is, x.y.attr is implicitly parenthesized as (x.y).attr.

<a id="b55"></a>

- Objects are treated as references, like in most object-oriented languages. If x and y denote objects, then the assignment y = x makes x and y reference the same object. It does not cause attributes of one object to be copied to another.

<a id="b56"></a>

- Parameters are passed by value. When an object is passed by value, it is actually a reference (or pointer) that is passed; changes to the reference itself are not seen by the caller, but changes to the object’s attributes are.

<a id="b57"></a>

- <strong>return</strong> statements are allowed to return multiple values to the caller (as Python can do with tuples).

<a id="b58"></a>

- The boolean operators “and” and “or” are <strong><em>short-circuiting</em></strong>: if after evaluating the left-hand operand, we know the result of the expression, then we don’t evaluate the right-hand operand. (If x is `FALSE` in “x and y” then we don’t evaluate y. If x is `TRUE` in “x or y” then we don’t evaluate y.)

<a id="b59"></a>

- <strong>error</strong> means that conditions were wrong for the procedure to be called. The procedure immediately terminates. The caller is responsible for handling the error. This situation is somewhat like an exception in many programming languages, but we do not want to get into the details of handling exceptions.
