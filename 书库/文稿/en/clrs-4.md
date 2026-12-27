# 4 Divide-and-Conquer

原版第 119–125 页 · [中文](../zh/clrs-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第4章 分治策略](../../references/clrs.pdf#page=51)

<a id="b0"></a>

The divide-and-conquer method is a powerful strategy for designing asymptotically efficient algorithms. We saw an example of divide-and-conquer in [Section 2.3.1](clrs-2-3.md#b2) when learning about merge sort. In this chapter, we’ll explore applications of the divide-and-conquer method and acquire valuable mathematical tools that you can use to solve the recurrences that arise when analyzing divide-and-conquer algorithms.

<a id="b1"></a>

Recall that for divide-and-conquer, you solve a given problem (instance) recursively. If the problem is small enough—the <strong><em>base case</em></strong>—you just solve it directly without recursing. Otherwise—the <strong><em>recursive case</em></strong>—you perform three characteristic steps:

<a id="b2"></a>

<strong>Divide</strong> the problem into one or more subproblems that are smaller instances of the same problem.

<a id="b3"></a>

<strong>Conquer</strong> the subproblems by solving them recursively.

<a id="b4"></a>

<strong>Combine</strong> the subproblem solutions to form a solution to the original problem.

<a id="b5"></a>

A divide-and-conquer algorithm breaks down a large problem into smaller subproblems, which themselves may be broken down into even smaller subproblems, and so forth. The recursion <strong><em>bottoms out</em></strong> when it reaches a base case and the subproblem is small enough to solve directly without further recursing.

<a id="b6"></a>

### Recurrences

<a id="b7"></a>

To analyze recursive divide-and-conquer algorithms, we’ll need some mathematical tools. A <strong><em>recurrence</em></strong> is an equation that describes a function in terms of its value on other, typically smaller, arguments. Recurrences go hand in hand with the divide-and-conquer method because they give us a natural way to characterize the running times of recursive algorithms mathematically. You saw an example of a recurrence in [Section 2.3.2](clrs-2-3.md#b25) when we analyzed the worst-case running time of merge sort.

<a id="b8"></a>

For the divide-and-conquer matrix-multiplication algorithms presented in [Sections 4.1](clrs-4-1.md) and [4.2](clrs-4-2.md), we’ll derive recurrences that describe their worst-case running times. To understand why these two divide-and-conquer algorithms perform the way they do, you’ll need to learn how to solve the recurrences that describe their running times. [Sections 4.3](clrs-4-3.md)–[4.7](clrs-4-7.md) teach several methods for solving recurrences. These sections also explore the mathematics behind recurrences, which can give you stronger intuition for designing your own divide-and-conquer algorithms.

<a id="b9"></a>

We want to get to the algorithms as soon as possible. So, let’s just cover a few recurrence basics now, and then we’ll look more deeply at recurrences, especially how to solve them, after we see the matrix-multiplication examples.

<a id="b10"></a>

The general form of a recurrence is an equation or inequality that describes a function over the integers or reals using the function itself. It contains two or more cases, depending on the argument. If a case involves the recursive invocation of the function on different (usually smaller) inputs, it is a <strong><em>recursive case</em></strong>. If a case does not involve a recursive invocation, it is a <strong><em>base case</em></strong>. There may be zero, one, or many functions that satisfy the statement of the recurrence. The recurrence is <strong><em>well defined</em></strong> if there is at least one function that satisfies it, and <strong><em>ill defined</em></strong> otherwise.

<a id="b11"></a>

### Algorithmic recurrences

<a id="b12"></a>

We’ll be particularly interested in recurrences that describe the running times of divide-and-conquer algorithms. A recurrence <em>T</em> (<em>n</em>) is <strong><em>algorithmic</em></strong> if, for every sufficiently large <strong><em>threshold</em></strong> constant <em>n</em><sub>0</sub> &gt; 0, the following two properties hold:

<a id="b13"></a>

1\. For all <em>n</em> &lt; <em>n</em><sub>0</sub>, we have <em>T</em> (<em>n</em>) = Θ(1).

<a id="b14"></a>

2\. For all <em>n</em> ≥ <em>n</em><sub>0</sub>, every path of recursion terminates in a defined base case within a finite number of recursive invocations.

<a id="b15"></a>

Similar to how we sometimes abuse asymptotic notation (see page 60), when a function is not defined for all arguments, we understand that this definition is constrained to values of <em>n</em> for which <em>T</em> (<em>n</em>) is defined.

<a id="b16"></a>

Why would a recurrence <em>T</em> (<em>n</em>) that represents a (correct) divide-and-conquer algorithm’s worst-case running time satisfy these properties for all sufficiently large threshold constants? The first property says that there exist constants <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub> such that 0 &lt; <em>c</em><sub>1</sub> ≤ <em>T</em> (<em>n</em>) ≤ <em>c</em><sub>2</sub> for <em>n</em> &lt; <em>n</em><sub>0</sub>. For every legal input, the algorithm must output the solution to the problem it’s solving in finite time (see [Section 1.1](clrs-1-1.md)). Thus we can let <em>c</em><sub>1</sub> be the minimum amount of time to call and return from a procedure, which must be positive, because machine instructions need to be executed to invoke a procedure. The running time of the algorithm may not be defined for some values of <em>n</em> if there are no legal inputs of that size, but it must be defined for at least one, or else the “algorithm” doesn’t solve any problem. Thus we can let <em>c</em><sub>2</sub> be the algorithm’s maximum running time on any input of size <em>n</em> &lt; <em>n</em><sub>0</sub>, where <em>n</em><sub>0</sub> is sufficiently large that the algorithm solves at least one problem of size less than <em>n</em><sub>0</sub>. The maximum is well defined, since there are at most a finite number of inputs of size less than <em>n</em><sub>0</sub>, and there is at least one if <em>n</em><sub>0</sub> is sufficiently large. Consequently, <em>T</em> (<em>n</em>) satisfies the first property. If the second property fails to hold for <em>T</em> (<em>n</em>), then the algorithm isn’t correct, because it would end up in an infinite recursive loop or otherwise fail to compute a solution. Thus, it stands to reason that a recurrence for the worst-case running time of a correct divide-and-conquer algorithm would be algorithmic.

<a id="b17"></a>

### Conventions for recurrences

<a id="b18"></a>

We adopt the following convention:

<a id="b19"></a>

> <em>Whenever a recurrence is stated without an explicit base case, we assume that the recurrence is algorithmic.</em>

<a id="b20"></a>

That means you’re free to pick any sufficiently large threshold constant <em>n</em><sub>0</sub> for the range of base cases where <em>T</em> (<em>n</em>) = Θ(1). Interestingly, the asymptotic solutions of most algorithmic recurrences you’re likely to see when analyzing algorithms don’t depend on the choice of threshold constant, as long as it’s large enough to make the recurrence well defined.

<a id="b21"></a>

Asymptotic solutions of algorithmic divide-and-conquer recurrences also don’t tend to change when we drop any floors or ceilings in a recurrence defined on the integers to convert it to a recurrence defined on the reals. [Section 4.7](clrs-4-7.md) gives a sufficient condition for ignoring floors and ceilings that applies to most of the divide-and-conquer recurrences you’re likely to see. Consequently, we’ll frequently state algorithmic recurrences without floors and ceilings. Doing so generally simplifies the statement of the recurrences, as well as any math that we do with them.

<a id="b22"></a>

You may sometimes see recurrences that are not equations, but rather inequalities, such as <em>T</em> (<em>n</em>) ≤ 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>). Because such a recurrence states only an upper bound on <em>T</em> (<em>n</em>), we express its solution using <em>O</em>-notation rather than Θ-notation. Similarly, if the inequality is reversed to <em>T</em> (<em>n</em>) ≥ 2<em>T</em> (<em>n</em>/2) + Θ(<em>n</em>), then, because the recurrence gives only a lower bound on <em>T</em> (<em>n</em>), we use Ω-notation in its solution.

<a id="b23"></a>

### Divide-and-conquer and recurrences

<a id="b24"></a>

This chapter illustrates the divide-and-conquer method by presenting and using recurrences to analyze two divide-and-conquer algorithms for multiplying <em>n</em> × <em>n</em> matrices. [Section 4.1](clrs-4-1.md) presents a simple divide-and-conquer algorithm that solves a matrix-multiplication problem of size <em>n</em> by breaking it into four subproblems of size <em>n</em>/2, which it then solves recursively. The running time of the algorithm can be characterized by the recurrence

<a id="b25"></a>

<em>T</em> (<em>n</em>) = 8<em>T</em> (<em>n</em>/2) + Θ(1), which turns out to have the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>3</sup>). Although this divide-and-conquer algorithm is no faster than the straightforward method that uses a triply nested loop, it leads to an asymptotically faster divide-and-conquer algorithm due to V. Strassen, which we’ll explore in [Section 4.2](clrs-4-2.md). Strassen’s remarkable algorithm divides a problem of size <em>n</em> into seven subproblems of size <em>n</em>/2 which it solves recursively. The running time of Strassen’s algorithm can be described by the recurrence

<a id="b26"></a>

<em>T</em> (<em>n</em>) = 7<em>T</em> (<em>n</em>/2) + Θ(<em>n</em><sup>2</sup>),

<a id="b27"></a>

which has the solution <em>T</em> (<em>n</em>) = Θ(<em>n</em><sup>lg 7</sup>) = <em>O</em>(<em>n</em><sup>2.81</sup>). Strassen’s algorithm beats the straightforward looping method asymptotically.

<a id="b28"></a>

These two divide-and-conquer algorithms both break a problem of size <em>n</em> into several subproblems of size <em>n</em>/2. Although it is common when using divide-and-conquer for all the subproblems to have the same size, that isn’t always the case. Sometimes it’s productive to divide a problem of size <em>n</em> into subproblems of different sizes, and then the recurrence describing the running time reflects the irregularity. For example, consider a divide-and-conquer algorithm that divides a problem of size <em>n</em> into one subproblem of size <em>n</em>/3 and another of size 2<em>n</em>/3, taking Θ(<em>n</em>) time to divide the problem and combine the solutions to the subproblems. Then the algorithm’s running time can be described by the recurrence

<a id="b29"></a>

<em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/3) + <em>T</em> (2<em>n</em>/3) + Θ(<em>n</em>),

<a id="b30"></a>

which turns out to have solution <em>T</em> (<em>n</em>) = Θ(<em>n</em> lg <em>n</em>). We’ll even see an algorithm in [Chapter 9](clrs-9.md) that solves a problem of size <em>n</em> by recursively solving a subproblem of size <em>n</em>/5 and another of size 7<em>n</em>/10, taking Θ(<em>n</em>) time for the divide and combine steps. Its performance satisfies the recurrence

<a id="b31"></a>

<em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em>/5) + <em>T</em> (7<em>n</em>/10) + Θ(<em>n</em>),

<a id="b32"></a>

which has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em>).

<a id="b33"></a>

Although divide-and-conquer algorithms usually create subproblems with sizes a constant fraction of the original problem size, that’s not always the case. For example, a recursive version of linear search (see [Exercise 2.1-4](clrs-2-1.md#b49)) creates just one subproblem, with one element less than the original problem. Each recursive call takes constant time plus the time to recursively solve a subproblem with one less element, leading to the recurrence

<a id="b34"></a>

<em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> – 1) + Θ(1),

<a id="b35"></a>

which has solution <em>T</em> (<em>n</em>) = Θ(<em>n</em>). Nevertheless, the vast majority of efficient divide-and-conquer algorithms solve subproblems that are a constant fraction of the size of the original problem, which is where we’ll focus our efforts.

<a id="b36"></a>

### Solving recurrences

<a id="b37"></a>

After learning about divide-and-conquer algorithms for matrix multiplication in [Sections 4.1](clrs-4-1.md) and [4.2](clrs-4-2.md), we’ll explore several mathematical tools for solving recurrences—that is, for obtaining asymptotic Θ-, <em>O</em>-, or Ω-bounds on their solutions. We want simple-to-use tools that can handle the most commonly occurring situations. But we also want general tools that work, perhaps with a little more effort, for less common cases. This chapter offers four methods for solving recurrences:

<a id="b38"></a>

- In the <strong><em>substitution method</em></strong> ([Section 4.3](clrs-4-3.md)), you guess the form of a bound and then use mathematical induction to prove your guess correct and solve for constants. This method is perhaps the most robust method for solving recurrences, but it also requires you to make a good guess and to produce an inductive proof.

<a id="b39"></a>

- The <strong><em>recursion-tree method</em></strong> ([Section 4.4](clrs-4-4.md)) models the recurrence as a tree whose nodes represent the costs incurred at various levels of the recursion. To solve the recurrence, you determine the costs at each level and add them up, perhaps using techniques for bounding summations from [Section A.2](clrs-a-2.md). Even if you don’t use this method to formally prove a bound, it can be helpful in guessing the form of the bound for use in the substitution method.

<a id="b40"></a>

- The <strong><em>master method</em></strong> ([Sections 4.5](clrs-4-5.md) and [4.6](clrs-4-6.md)) is the easiest method, when it applies. It provides bounds for recurrences of the form

<a id="b41"></a>

<em>T</em> (<em>n</em>) = <em>aT</em> (<em>n</em>/<em>b</em>) + <em>f</em> (<em>n</em>),

<a id="b42"></a>

where <em>a</em> &gt; 0 and <em>b</em> &gt; 1 are constants and <em>f</em> (<em>n</em>) is a given “driving” function. This type of recurrence tends to arise more frequently in the study of algorithms than any other. It characterizes a divide-and-conquer algorithm that creates <em>a</em> subproblems, each of which is 1/<em>b</em> times the size of the original problem, using <em>f</em> (<em>n</em>) time for the divide and combine steps. To apply the master method, you need to memorize three cases, but once you do, you can easily determine asymptotic bounds on running times for many divide-and-conquer algorithms.

<a id="b43"></a>

- The <strong><em>Akra-Bazzi method</em></strong> ([Section 4.7](clrs-4-7.md)) is a general method for solving divide-and-conquer recurrences. Although it involves calculus, it can be used to attack more complicated recurrences than those addressed by the master method.
