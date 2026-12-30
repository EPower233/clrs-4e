# 2.2 Analyzing algorithms

Source pages 54–64 · [中文](../zh/clrs-2-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-2-3.md#b0) · [Manual](clrs-sup-2-l-2-3.md#b0)

参校 · 中文第 3 版 · 2.2 分析算法 · 第 27 页

<a id="b0"></a>

<strong><em>Analyzing</em></strong> an algorithm has come to mean predicting the resources that the algorithm requires. You might consider resources such as memory, communication bandwidth, or energy consumption. Most often, however, you’ll want to measure computational time. If you analyze several candidate algorithms for a problem, you can identify the most efficient one. There might be more than just one viable candidate, but you can often rule out several inferior algorithms in the process.

<a id="b1"></a>

Before you can analyze an algorithm, you need a model of the technology that it runs on, including the resources of that technology and a way to express their costs. Most of this book assumes a generic one-processor, <strong><em>random-access machine (RAM)</em></strong> model of computation as the implementation technology, with the understanding that algorithms are implemented as computer programs. In the RAM model, instructions execute one after another, with no concurrent operations. The RAM model assumes that each instruction takes the same amount of time as any other instruction and that each data access—using the value of a variable or storing into a variable—takes the same amount of time as any other data access. In other words, in the RAM model each instruction or data access takes a constant amount of time—even indexing into an array.[<sup>9</sup>](clrs-2-notes.md#b13)

<a id="b2"></a>

Strictly speaking, we should precisely define the instructions of the RAM model and their costs. To do so, however, would be tedious and yield little insight into algorithm design and analysis. Yet we must be careful not to abuse the RAM model. For example, what if a RAM had an instruction that sorts? Then you could sort in just one step. Such a RAM would be unrealistic, since such instructions do not appear in real computers. Our guide, therefore, is how real computers are designed. The RAM model contains instructions commonly found in real computers: arithmetic (such as add, subtract, multiply, divide, remainder, floor, ceiling), data movement (load, store, copy), and control (conditional and unconditional branch, subroutine call and return).

<a id="b3"></a>

The data types in the RAM model are integer, floating point (for storing real-number approximations), and character. Real computers do not usually have a separate data type for the boolean values TRUE and FALSE. Instead, they often test whether an integer value is 0 (FALSE) or nonzero (TRUE), as in C. Although we typically do not concern ourselves with precision for floating-point values in this book (many numbers cannot be represented exactly in floating point), precision is crucial for most applications. We also assume that each word of data has a limit on the number of bits. For example, when working with inputs of size <em>n</em>, we typically assume that integers are represented by <em>c</em> log<sub>2</sub> <em>n</em> bits for some constant <em>c</em> ≥ 1. We require <em>c</em> ≥ 1 so that each word can hold the value of <em>n</em>, enabling us to index the individual input elements, and we restrict <em>c</em> to be a constant so that the word size does not grow arbitrarily. (If the word size could grow arbitrarily, we could store huge amounts of data in one word and operate on it all in constant time—an unrealistic scenario.)

<a id="b4"></a>

Real computers contain instructions not listed above, and such instructions represent a gray area in the RAM model. For example, is exponentiation a constant-time instruction? In the general case, no: to compute <em>x</em><sup><em>n</em></sup> when <em>x</em> and <em>n</em> are general integers typically takes time logarithmic in <em>n</em> (see equation (31.34) on page 934), and you must worry about whether the result fits into a computer word. If <em>n</em> is an exact power of 2, however, exponentiation can usually be viewed as a constant-time operation. Many computers have a “shift left” instruction, which in constant time shifts the bits of an integer by <em>n</em> positions to the left. In most computers, shifting the bits of an integer by 1 position to the left is equivalent to multiplying by 2, so that shifting the bits by <em>n</em> positions to the left is equivalent to multiplying by 2<sup><em>n</em></sup>. Therefore, such computers can compute 2<sup><em>n</em></sup> in 1 constant-time instruction by shifting the integer 1 by <em>n</em> positions to the left, as long as <em>n</em> is no more than the number of bits in a computer word. We’ll try to avoid such gray areas in the RAM model and treat computing 2<sup><em>n</em></sup> and multiplying by 2<sup><em>n</em></sup> as constant-time operations when the result is small enough to fit in a computer word.

<a id="b5"></a>

The RAM model does not account for the memory hierarchy that is common in contemporary computers. It models neither caches nor virtual memory. Several other computational models attempt to account for memory-hierarchy effects, which are sometimes significant in real programs on real machines. [Section 11.5](clrs-11-5.md) and a handful of problems in this book examine memory-hierarchy effects, but for the most part, the analyses in this book do not consider them. Models that include the memory hierarchy are quite a bit more complex than the RAM model, and so they can be difficult to work with. Moreover, RAM-model analyses are usually excellent predictors of performance on actual machines.

<a id="b6"></a>

Although it is often straightforward to analyze an algorithm in the RAM model, sometimes it can be quite a challenge. You might need to employ mathematical tools such as combinatorics, probability theory, algebraic dexterity, and the ability to identify the most significant terms in a formula. Because an algorithm might behave differently for each possible input, we need a means for summarizing that behavior in simple, easily understood formulas.

<a id="b7"></a>

### Analysis of insertion sort

<a id="b8"></a>

How long does the INSERTION-SORT procedure take? One way to tell would be for you to run it on your computer and time how long it takes to run. Of course, you’d first have to implement it in a real programming language, since you cannot run our pseudocode directly. What would such a timing test tell you? You would find out how long insertion sort takes to run on your particular computer, on that particular input, under the particular implementation that you created, with the particular compiler or interpreter that you ran, with the particular libraries that you linked in, and with the particular background tasks that were running on your computer concurrently with your timing test (such as checking for incoming information over a network). If you run insertion sort again on your computer with the same input, you might even get a different timing result. From running just one implementation of insertion sort on just one computer and on just one input, what would you be able to determine about insertion sort’s running time if you were to give it a different input, if you were to run it on a different computer, or if you were to implement it in a different programming language? Not much. We need a way to predict, given a new input, how long insertion sort will take.

<a id="b9"></a>

Instead of timing a run, or even several runs, of insertion sort, we can determine how long it takes by analyzing the algorithm itself. We’ll examine how many times it executes each line of pseudocode and how long each line of pseudocode takes to run. We’ll first come up with a precise but complicated formula for the running time. Then, we’ll distill the important part of the formula using a convenient notation that can help us compare the running times of different algorithms for the same problem.

<a id="b10"></a>

How do we analyze insertion sort? First, let’s acknowledge that the running time depends on the input. You shouldn’t be terribly surprised that sorting a thousand numbers takes longer than sorting three numbers. Moreover, insertion sort can take different amounts of time to sort two input arrays of the same size, depending on how nearly sorted they already are. Even though the running time can depend on many features of the input, we’ll focus on the one that has been shown to have the greatest effect, namely the size of the input, and describe the running time of a program as a function of the size of its input. To do so, we need to define the terms “running time” and “input size” more carefully. We also need to be clear about whether we are discussing the running time for an input that elicits the worst-case behavior, the best-case behavior, or some other case.

<a id="b11"></a>

The best notion for <strong><em>input size</em></strong> depends on the problem being studied. For many problems, such as sorting or computing discrete Fourier transforms, the most natural measure is the <em>number of items in the input</em>—for example, the number <em>n</em> of items being sorted. For many other problems, such as multiplying two integers, the best measure of input size is the <em>total number of bits</em> needed to represent the input in ordinary binary notation. Sometimes it is more appropriate to describe the size of the input with more than just one number. For example, if the input to an algorithm is a graph, we usually characterize the input size by both the number of vertices and the number of edges in the graph. We’ll indicate which input size measure is being used with each problem we study.

<a id="b12"></a>

The <strong><em>running time</em></strong> of an algorithm on a particular input is the number of instructions and data accesses executed. How we account for these costs should be independent of any particular computer, but within the framework of the RAM model. For the moment, let us adopt the following view. A constant amount of time is required to execute each line of our pseudocode. One line might take more or less time than another line, but we’ll assume that each execution of the <em>k</em>th line takes <em>c</em><sub><em>k</em></sub> time, where <em>c</em><sub><em>k</em></sub> is a constant. This viewpoint is in keeping with the RAM model, and it also reflects how the pseudocode would be implemented on most actual computers.[<sup>10</sup>](clrs-2-notes.md#b14)

<a id="b13"></a>

Let’s analyze the INSERTION-SORT procedure. As promised, we’ll start by devising a precise formula that uses the input size and all the statement costs <em>c</em><sub><em>k</em></sub>. This formula turns out to be messy, however. We’ll then switch to a simpler notation that is more concise and easier to use. This simpler notation makes clear how to compare the running times of algorithms, especially as the size of the input increases.

<a id="b14"></a>

To analyze the INSERTION-SORT procedure, let’s examine the [table](clrs-2-2.md#b16) showing the time cost of each statement and the number of times each statement is executed. For each <em>i</em> = 2, 3, … , <em>n</em>, let <em>t</em><sub><em>i</em></sub> denote the number of times the <strong>while</strong> loop test in line 5 is executed for that value of <em>i</em>. When a <strong>for</strong> or <strong>while</strong> loop exits in the usual way—because the test in the loop header comes up FALSE—the test is executed one time more than the loop body. Because comments are not executable statements, assume that they take no time.

<a id="b15"></a>

The running time of the algorithm is the sum of running times for each statement executed. A statement that takes <em>c</em><sub><em>k</em></sub> steps to execute and executes <em>m</em> times contributes <em>c</em><sub><em>k</em></sub><em>m</em> to the total running time.[<sup>11</sup>](clrs-2-notes.md#b15) We usually denote the running time of an algorithm on an input of size <em>n</em> by <em>T</em> (<em>n</em>). To compute <em>T</em> (<em>n</em>), the running time of INSERTION-SORT on an input of <em>n</em> values, we sum the products of the <em>cost</em> and <em>times</em> columns, obtaining

<a id="b16"></a>

| `INSERTION-SORT(A, n)` | cost | times |
| --- | --- | --- |
| `1  for i = 2 to n` | $c_1$ | $n$ |
| `2     key = A[i]` | $c_2$ | $n-1$ |
| `3     // Insert A[i] into the sorted subarray A[1 : i − 1].` | $0$ | $n-1$ |
| `4     j = i − 1` | $c_4$ | $n-1$ |
| `5     while j > 0 and A[j] > key` | $c_5$ | $\sum_{i=2}^{n} t_i$ |
| `6        A[j + 1] = A[j]` | $c_6$ | $\sum_{i=2}^{n}(t_i-1)$ |
| `7        j = j − 1` | $c_7$ | $\sum_{i=2}^{n}(t_i-1)$ |
| `8     A[j + 1] = key` | $c_8$ | $n-1$ |

<a id="b17"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5\sum_{i=2}^nt_i+c_6\sum_{i=2}^n(t_i-1)\\&\quad+c_7\sum_{i=2}^n(t_i-1)+c_8(n-1)\,.\end{aligned}
$$

<a id="b18"></a>

Even for inputs of a given size, an algorithm’s running time may depend on <em>which</em> input of that size is given. For example, in INSERTION-SORT, the best case occurs when the array is already sorted. In this case, each time that line 5 executes, the value of <em>key</em>—the value originally in <em>A</em>\[<em>i</em>\]—is already greater than or equal to all values in <em>A</em>\[1 : <em>i</em> – 1\], so that the <strong>while</strong> loop of lines 5–7 always exits upon the first test in line 5. Therefore, we have that <em>t</em><sub><em>i</em></sub> = 1 for <em>i</em> = 2, 3, … , <em>n</em>, and the best-case running time is given by

<a id="b19"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5(n-1)+c_8(n-1)\\&=(c_1+c_2+c_4+c_5+c_8)n-(c_2+c_4+c_5+c_8)\,.\end{aligned}\tag{2.1}
$$

<a id="b20"></a>

We can express this running time as <em>an</em> + <em>b</em> for <em>constants a</em> and <em>b</em> that depend on the statement costs <em>c</em><sub><em>k</em></sub> (where <em>a</em> = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub> + <em>c</em><sub>8</sub> and <em>b</em> = <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub> + <em>c</em><sub>8</sub>). The running time is thus a <strong><em>linear function</em></strong> of <em>n</em>.

<a id="b21"></a>

The worst case arises when the array is in reverse sorted order—that is, it starts out in decreasing order. The procedure must compare each element <em>A</em>\[<em>i</em>\] with each element in the entire sorted subarray <em>A</em>\[1 : <em>i</em> – 1\], and so <em>t</em><sub><em>i</em></sub> = <em>i</em> for <em>i</em> = 2, 3, … , <em>n</em>. (The procedure finds that <em>A</em>\[<em>j</em>\] &gt; <em>key</em> every time in line 5, and the <strong>while</strong> loop exits only when <em>j</em> reaches 0.) Noting that

<a id="b22"></a>

$$
\begin{aligned}\sum_{i=2}^n i&=\left(\sum_{i=1}^n i\right)-1\\&=\frac{n(n+1)}{2}-1\quad\text{(by equation (A.2) on page 1141)}\end{aligned}
$$

<a id="b23"></a>

and

<a id="b24"></a>

$$
\begin{aligned}\sum_{i=2}^n(i-1)&=\sum_{i=1}^{n-1}i\\&=\frac{n(n-1)}2\quad\text{(again, by equation (A.2))}\,,\end{aligned}
$$

<a id="b25"></a>

we find that in the worst case, the running time of INSERTION-SORT is

<a id="b26"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5\left(\frac{n(n+1)}{2}-1\right)\\&\quad+c_6\left(\frac{n(n-1)}2\right)+c_7\left(\frac{n(n-1)}2\right)+c_8(n-1)\\&=\left(\frac{c_5}2+\frac{c_6}2+\frac{c_7}2\right)n^2+\left(c_1+c_2+c_4+\frac{c_5}2-\frac{c_6}2-\frac{c_7}2+c_8\right)n\\&\quad-(c_2+c_4+c_5+c_8)\,.\end{aligned}\tag{2.2}
$$

<a id="b27"></a>

We can express this worst-case running time as <em>an</em><sup>2</sup> + <em>bn</em> + <em>c</em> for constants <em>a</em>, <em>b</em>, and <em>c</em> that again depend on the statement costs <em>c</em><sub><em>k</em></sub> (now, <em>a</em> = <em>c</em><sub>5</sub>/2 + <em>c</em><sub>6</sub>/2 + <em>c</em><sub>7</sub>/2, <em>b</em> = <em>c</em><sub>1</sub> + <em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub>/2 – <em>c</em><sub>6</sub>/2 – <em>c</em><sub>7</sub>/2 + <em>c</em><sub>8</sub>, and <em>c</em> = –(<em>c</em><sub>2</sub> + <em>c</em><sub>4</sub> + <em>c</em><sub>5</sub> + <em>c</em><sub>8</sub>)). The running time is thus a <strong><em>quadratic function</em></strong> of <em>n</em>.

<a id="b28"></a>

Typically, as in insertion sort, the running time of an algorithm is fixed for a given input, although we’ll also see some interesting “randomized” algorithms whose behavior can vary even for a fixed input.

<a id="b29"></a>

### Worst-case and average-case analysis

<a id="b30"></a>

Our analysis of insertion sort looked at both the best case, in which the input array was already sorted, and the worst case, in which the input array was reverse sorted. For the remainder of this book, though, we’ll usually (but not always) concentrate on finding only the <strong><em>worst-case running time</em></strong>, that is, the longest running time for <em>any</em> input of size <em>n</em>. Why? Here are three reasons:

<a id="b31"></a>

- The worst-case running time of an algorithm gives an upper bound on the running time for <em>any</em> input. If you know it, then you have a guarantee that the algorithm never takes any longer. You need not make some educated guess about the running time and hope that it never gets much worse. This feature is especially important for real-time computing, in which operations must complete by a deadline.

<a id="b32"></a>

- For some algorithms, the worst case occurs fairly often. For example, in searching a database for a particular piece of information, the searching algorithm’s worst case often occurs when the information is not present in the database. In some applications, searches for absent information may be frequent.

<a id="b33"></a>

- The “average case” is often roughly as bad as the worst case. Suppose that you run insertion sort on an array of <em>n</em> randomly chosen numbers. How long does it take to determine where in subarray <em>A</em>\[1 : <em>i</em> – 1\] to insert element <em>A</em>\[<em>i</em>\]? On average, half the elements in <em>A</em>\[1 : <em>i</em> – 1\] are less than <em>A</em>\[<em>i</em>\], and half the elements are greater. On average, therefore, <em>A</em>\[<em>i</em>\] is compared with just half of the subarray <em>A</em>\[1 : <em>i</em> – 1\], and so <em>t</em><sub><em>i</em></sub> is about <em>i</em>/2. The resulting average-case running time turns out to be a quadratic function of the input size, just like the worst-case running time.

<a id="b34"></a>

In some particular cases, we’ll be interested in the <strong><em>average-case</em></strong> running time of an algorithm. We’ll see the technique of <strong><em>probabilistic analysis</em></strong> applied to various algorithms throughout this book. The scope of average-case analysis is limited, because it may not be apparent what constitutes an “average” input for a particular problem. Often, we’ll assume that all inputs of a given size are equally likely. In practice, this assumption may be violated, but we can sometimes use a <strong><em>randomized algorithm</em></strong>, which makes random choices, to allow a probabilistic analysis and yield an <strong><em>expected</em></strong> running time. We explore randomized algorithms more in [Chapter 5](clrs-5.md) and in several other subsequent chapters.

<a id="b35"></a>

### Order of growth

<a id="b36"></a>

In order to ease our analysis of the INSERTION-SORT procedure, we used some simplifying abstractions. First, we ignored the actual cost of each statement, using the constants <em>c</em><sub><em>k</em></sub> to represent these costs. Still, the best-case and worst-case running times in equations [(2.1)](clrs-2-2.md#b19) and [(2.2)](clrs-2-2.md#b26) are rather unwieldy. The constants in these expressions give us more detail than we really need. That’s why we also expressed the best-case running time as <em>an</em> + <em>b</em> for constants <em>a</em> and <em>b</em> that depend on the statement costs <em>c</em><sub><em>k</em></sub> and why we expressed the worst-case running time as <em>an</em><sup>2</sup> + <em>bn</em> + <em>c</em> for constants <em>a</em>, <em>b</em>, and <em>c</em> that depend on the statement costs. We thus ignored not only the actual statement costs, but also the abstract costs <em>c</em><sub><em>k</em></sub>.

<a id="b37"></a>

Let’s now make one more simplifying abstraction: it is the <strong><em>rate of growth</em></strong>, or <strong><em>order of growth</em></strong>, of the running time that really interests us. We therefore consider only the leading term of a formula (e.g., <em>an</em><sup>2</sup>), since the lower-order terms are relatively insignificant for large values of <em>n</em>. We also ignore the leading term’s constant coefficient, since constant factors are less significant than the rate of growth in determining computational efficiency for large inputs. For insertion sort’s worst-case running time, when we ignore the lower-order terms and the leading term’s constant coefficient, only the factor of <em>n</em><sup>2</sup> from the leading term remains. That factor, <em>n</em><sup>2</sup>, is by far the most important part of the running time. For example, suppose that an algorithm implemented on a particular machine takes <em>n</em><sup>2</sup>/100 + 100<em>n</em> + 17 microseconds on an input of size <em>n</em>. Although the coefficients of 1/100 for the <em>n</em><sup>2</sup> term and 100 for the <em>n</em> term differ by four orders of magnitude, the <em>n</em><sup>2</sup>/100 term dominates the 100<em>n</em> term once <em>n</em> exceeds 10,000. Although 10,000 might seem large, it is smaller than the population of an average town. Many real-world problems have much larger input sizes.

<a id="b38"></a>

To highlight the order of growth of the running time, we have a special notation that uses the Greek letter Θ (theta). We write that insertion sort has a worst-case running time of Θ(<em>n</em><sup>2</sup>) (pronounced “theta of <em>n</em>-squared” or just “theta <em>n</em>-squared”). We also write that insertion sort has a best-case running time of Θ(<em>n</em>) (“theta of <em>n</em>” or “theta <em>n</em>”). For now, think of Θ-notation as saying “roughly proportional when <em>n</em> is large,” so that Θ(<em>n</em><sup>2</sup>) means “roughly proportional to <em>n</em><sup>2</sup> when <em>n</em> is large” and Θ(<em>n</em>) means “roughly proportional to <em>n</em> when <em>n</em> is large” We’ll use Θ-notation informally in this chapter and define it precisely in [Chapter 3](clrs-3.md).

<a id="b39"></a>

We usually consider one algorithm to be more efficient than another if its worst-case running time has a lower order of growth. Due to constant factors and lower-order terms, an algorithm whose running time has a higher order of growth might take less time for small inputs than an algorithm whose running time has a lower order of growth. But on large enough inputs, an algorithm whose worst-case running time is Θ(<em>n</em><sup>2</sup>), for example, takes less time in the worst case than an algorithm whose worst-case running time is Θ(<em>n</em><sup>3</sup>). Regardless of the constants hidden by the Θ-notation, there is always some number, say <em>n</em><sub>0</sub>, such that for all input sizes <em>n</em> ≥ <em>n</em><sub>0</sub>, the Θ(<em>n</em><sup>2</sup>) algorithm beats the Θ(<em>n</em><sup>3</sup>) algorithm in the worst case.

<a id="b40"></a>

### Exercises

<a id="b41"></a>

<strong>2.2-1</strong> Express the function <em>n</em><sup>3</sup>/1000 + 100<em>n</em><sup>2</sup> – 100<em>n</em> + 3 in terms of Θ-notation.

[Solution](clrs-sup-3-s-2-2-1.md#b0) · [Manual](clrs-sup-2-s-2-2-1.md#b0)

<a id="b42"></a>

<strong>2.2-2</strong> Consider sorting <em>n</em> numbers stored in array <em>A</em>\[1 : <em>n</em>\] by first finding the smallest element of <em>A</em>\[1 : <em>n</em>\] and exchanging it with the element in <em>A</em>\[1\]. Then find the smallest element of <em>A</em>\[2 : <em>n</em>\], and exchange it with <em>A</em>\[2\]. Then find the smallest element of <em>A</em>\[3 : <em>n</em>\], and exchange it with <em>A</em>\[3\]. Continue in this manner for the first <em>n</em> – 1 elements of <em>A</em>. Write pseudocode for this algorithm, which is known as <strong><em>selection sort</em></strong>. What loop invariant does this algorithm maintain? Why does it need to run for only the first <em>n</em> – 1 elements, rather than for all <em>n</em> elements? Give the worst-case running time of selection sort in Θ-notation. Is the best-case running time any better?

[Solution](clrs-sup-3-s-2-2-2.md#b0) · [Manual](clrs-sup-2-s-2-2-2.md#b0)

<a id="b43"></a>

<strong>2.2-3</strong> Consider linear search again (see [Exercise 2.1-4](clrs-2-1.md#b49)). How many elements of the input array need to be checked on the average, assuming that the element being searched for is equally likely to be any element in the array? How about in the worst case? Using Θ-notation, give the average-case and worst-case running times of linear search. Justify your answers.

[Solution](clrs-sup-3-s-2-2-3.md#b0) · [Manual](clrs-sup-2-s-2-2-3.md#b0)

<a id="b44"></a>

<strong>2.2-4</strong> How can you modify any sorting algorithm to have a good best-case running time?

[Solution](clrs-sup-3-s-2-2-4.md#b0) · [Manual](clrs-sup-2-s-2-2-4.md#b0)
