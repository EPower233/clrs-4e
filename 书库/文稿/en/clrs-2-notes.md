# Chapter notes

原版第 81–84 页 · [中文](../zh/clrs-2-notes.md) · [目录](../目录.md)

<a id="b0"></a>

In 1968, Knuth published the first of three volumes with the general title <em>The Art of Computer Programming</em> \[259, 260, 261\]. The first volume ushered in the modern study of computer algorithms with a focus on the analysis of running time. The full series remains an engaging and worthwhile reference for many of the topics presented here. According to Knuth, the word “algorithm” is derived from the name “al-Khowârizmî,” a ninth-century Persian mathematician.

<a id="b1"></a>

Aho, Hopcroft, and Ullman [\[5\]](clrs-bibliography.md#b4) advocated the asymptotic analysis of algorithms—using notations that [Chapter 3](clrs-3.md) introduces, including Θ-notation—as a means of comparing relative performance. They also popularized the use of recurrence relations to describe the running times of recursive algorithms.

<a id="b2"></a>

Knuth [\[261\]](clrs-bibliography-251.md#b10) provides an encyclopedic treatment of many sorting algorithms. His comparison of sorting algorithms (page 381) includes exact step-counting analyses, like the one we performed here for insertion sort. Knuth’s discussion of insertion sort encompasses several variations of the algorithm. The most important of these is Shell’s sort, introduced by D. L. Shell, which uses insertion sort on periodic subarrays of the input to produce a faster sorting algorithm.

<a id="b3"></a>

Merge sort is also described by Knuth. He mentions that a mechanical collator capable of merging two decks of punched cards in a single pass was invented in 1938. J. von Neumann, one of the pioneers of computer science, apparently wrote a program for merge sort on the EDVAC computer in 1945.

<a id="b4"></a>

The early history of proving programs correct is described by Gries [\[200\]](clrs-bibliography-151.md#b49), who credits P. Naur with the first article in this field. Gries attributes loop invariants to R. W. Floyd. The textbook by Mitchell [\[329\]](clrs-bibliography-301.md#b28) is a good reference on how to prove programs correct.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=45) If you’re familiar with only Python, you can think of arrays as similar to Python lists.

<a id="b6"></a>

> [<sup>2</sup>](../../original/0.pdf#page=48) When the loop is a <strong>for</strong> loop, the loop-invariant check just prior to the first iteration occurs immediately after the initial assignment to the loop-counter variable and just before the first test in the loop header. In the case of INSERTION-SORT, this time is after assigning 2 to the variable <em>i</em> but before the first test of whether <em>i</em> ≤ <em>n</em>.

<a id="b7"></a>

> [<sup>3</sup>](../../original/0.pdf#page=49) In an <strong>if-else</strong> statement, we indent <strong>else</strong> at the same level as its matching <strong>if</strong>. The first executable line of an <strong>else</strong> clause appears on the same line as the keyword <strong>else</strong>. For multiway tests, we use <strong>elseif</strong> for tests after the first one. When it is the first line in an <strong>else</strong> clause, an <strong>if</strong> statement appears on the line following <strong>else</strong> so that you do not misconstrue it as <strong>elseif</strong>.

<a id="b8"></a>

> [<sup>4</sup>](../../original/0.pdf#page=49) Each pseudocode procedure in this book appears on one page so that you do not need to discern levels of indentation in pseudocode that is split across pages.

<a id="b9"></a>

> [<sup>5</sup>](../../original/0.pdf#page=49) Most block-structured languages have equivalent constructs, though the exact syntax may differ. Python lacks <strong>repeat-until</strong> loops, and its <strong>for</strong> loops operate differently from the <strong>for</strong> loops in this book. Think of the pseudocode line “<strong>for</strong> <em>i</em> = 1 <strong>to</strong> <em>n</em>” as equivalent to “for i in range(1, n+1)” in Python.

<a id="b10"></a>

> [<sup>6</sup>](../../original/0.pdf#page=50) In Python, the loop counter retains its value after the loop is exited, but the value it retains is the value it had during the final iteration of the <strong>for</strong> loop, rather than the value that exceeded the loop bound. That is because a Python <strong>for</strong> loop iterates through a list, which may contain nonnumeric values.

<a id="b11"></a>

> [<sup>7</sup>](../../original/0.pdf#page=50) If you’re used to programming in Python, bear in mind that in this book, the subarray <em>A</em>\[<em>i</em> : <em>j</em>\] includes the element <em>A</em>\[<em>j</em>\]. In Python, the last element of <em>A</em>\[<em>i</em> : <em>j</em>\] is <em>A</em>\[<em>j</em> – 1\]. Python allows negative indices, which count from the back end of the list. This book does not use negative array indices.

<a id="b12"></a>

> [<sup>8</sup>](../../original/0.pdf#page=52) Python’s tuple notation allows <strong>return</strong> statements to return multiple values without creating objects from a programmer-defined class.

<a id="b13"></a>

> [<sup>9</sup>](../../original/0.pdf#page=54) We assume that each element of a given array occupies the same number of bytes and that the elements of a given array are stored in contiguous memory locations. For example, if array <em>A</em>\[1 : <em>n</em>\] starts at memory address 1000 and each element occupies four bytes, then element <em>A</em>\[<em>i</em>\] is at address 1000 + 4(<em>i</em> – 1). In general, computing the address in memory of a particular array element requires at most one subtraction (no subtraction for a 0-origin array), one multiplication (often implemented as a shift operation if the element size is an exact power of 2), and one addition. Furthermore, for code that iterates through the elements of an array in order, an optimizing compiler can generate the address of each element using just one addition, by adding the element size to the address of the preceding element.

<a id="b14"></a>

> [<sup>10</sup>](../../original/0.pdf#page=58) There are some subtleties here. Computational steps that we specify in English are often variants of a procedure that requires more than just a constant amount of time. For example, in the RADIX-SORT procedure on page 213, one line reads “use a stable sort to sort array <em>A</em> on digit <em>i</em>,” which, as we shall see, takes more than a constant amount of time. Also, although a statement that calls a subroutine takes only constant time, the subroutine itself, once invoked, may take more. That is, we separate the process of <strong><em>calling</em></strong> the subroutine—passing parameters to it, etc.—from the process of <strong><em>executing</em></strong> the subroutine.

<a id="b15"></a>

> [<sup>11</sup>](../../original/0.pdf#page=58) This characteristic does not necessarily hold for a resource such as memory. A statement that references <em>m</em> words of memory and is executed <em>n</em> times does not necessarily reference <em>mn</em> distinct words of memory.

<a id="b16"></a>

> [<sup>12</sup>](../../original/0.pdf#page=66) This procedure is the rare case that uses both 1-origin indexing (for array <em>A</em>) and 0-origin indexing (for arrays <em>L</em> and <em>R</em>). Using 0-origin indexing for <em>L</em> and <em>R</em> makes for a simpler loop invariant in [Exercise 2.3-3](clrs-2-3.md#b55).

<a id="b17"></a>

> [<sup>13</sup>](../../original/0.pdf#page=69) If you’re wondering where the “+1” comes from, imagine that <em>r</em> = <em>p</em> + 1. Then the subarray <em>A</em>\[<em>p</em> : <em>r</em>\] consists of two elements, and <em>r</em> – <em>p</em> + 1 = 2.

<a id="b18"></a>

> [<sup>14</sup>](../../original/0.pdf#page=69) [Chapter 3](clrs-3.md) shows how to formally interpret equations containing Θ-notation.

<a id="b19"></a>

> [<sup>15</sup>](../../original/0.pdf#page=70) The expression ⌈<em>x</em>⌉ denotes the least integer greater than or equal to <em>x</em>, and ⌊<em>x</em>⌋ denotes the greatest integer less than or equal to <em>x</em>. These notations are defined in [Section 3.3](clrs-3-3.md). The easiest way to verify that setting <em>q</em> to ⌊(<em>p</em> + <em>r</em>)/2⌋ yields subarrays <em>A</em>\[<em>p</em> : <em>q</em>\] and <em>A</em>\[<em>q</em> + 1 : <em>r</em>\] of sizes ⌈<em>n</em>/2⌉ and ⌊<em>n</em>/2⌋, respectively, is to examine the four cases that arise depending on whether each of <em>p</em> and <em>r</em> is odd or even.

<a id="b20"></a>

> [<sup>16</sup>](../../original/0.pdf#page=71) If you’re wondering where Θ(1) comes from, think of it this way. When we say that <em>n</em><sup>2</sup>/100 is Θ(<em>n</em><sup>2</sup>), we are ignoring the coefficient 1/100 of the factor <em>n</em><sup>2</sup>. Likewise, when we say that a constant <em>c</em> is Θ(1), we are ignoring the coefficient <em>c</em> of the factor 1 (which you can also think of as <em>n</em><sup>0</sup>).

<a id="b21"></a>

> [<sup>17</sup>](../../original/0.pdf#page=73) The notation lg <em>n</em> stands for log<sub>2</sub> <em>n</em>, although the base of the logarithm doesn’t matter here, but as computer scientists, we like logarithms base 2. [Section 3.3](clrs-3-3.md) discusses other standard notation.

<a id="b22"></a>

> [<sup>18</sup>](../../original/0.pdf#page=74) It is unlikely that <em>c</em><sub>1</sub> is exactly the time to solve problems of size 1 and that <em>c</em><sub>2</sub><em>n</em> is exactly the time of the divide and combine steps. We’ll look more closely at bounding recurrences in [Chapter 4](clrs-4.md), where we’ll be more careful about this kind of detail.
