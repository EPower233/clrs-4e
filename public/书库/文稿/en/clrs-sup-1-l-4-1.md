# Chapter 4 overview

Source pages 40–42 · [中文](../zh/clrs-sup-1-l-4-1.md) · [目录](../目录.md)

[Textbook](clrs-4.md#b0)

<a id="b0"></a>

Recall the divide-and-conquer paradigm, which we used for merge sort:

<a id="b1"></a>

<strong>Divide</strong> the problem into one or more subproblems that are smaller instances of the same problem.

<a id="b2"></a>

<strong>Conquer</strong> the subproblems by solving them recursively. <strong><em>Base case:</em></strong> If the subproblems are small enough, just solve them by brute force.

<a id="b3"></a>

<strong>Combine</strong> the subproblem solutions to form a solution to the original problem.

<a id="b4"></a>

We look at two algorithms for multiplying square matrices, based on divide-and-conquer.

<a id="b5"></a>

### Analyzing divide-and-conquer algorithms

<a id="b6"></a>

Use a recurrence to characterize the running time of a divide-and-conquer algorithm. Solving the recurrence gives us the asymptotic running time.

<a id="b7"></a>

A <strong><em>recurrence</em></strong> is a function is defined in terms of

<a id="b8"></a>

- one or more base cases, and

<a id="b9"></a>

- itself, with smaller arguments.

<a id="b10"></a>

A recurrence could have 0, 1, or more functions that satisfy it. <strong><em>Well defined</em></strong> if at least 1 function satisfies; otherwise, <strong><em>ill defined</em></strong>.

<a id="b11"></a>

### Algorithmic recurrences

<a id="b12"></a>

Interested in recurrences that describe running times of algorithms.

<a id="b13"></a>

A recurrence T(n) is <strong><em>algorithmic</em></strong> if for every sufficiently large <strong><em>threshold</em></strong> constant

<a id="b14"></a>

$$
n_{0} > 0 :
$$

<a id="b15"></a>

- For all n &lt; n<sub>0</sub>, T(n) = Θ(1). \[Can consider the running time constant for small problem sizes.\]

<a id="b16"></a>

- For all n ≥ n<sub>0</sub>, every path of recursion terminates in a defined base case within a finite number of recursive invocations. \[The recursive algorithm terminates.\]

<a id="b17"></a>

#### Conventions

<a id="b18"></a>

Will often state recurrences without base cases. When analyzing algorithms, assume that if no base case is given, the recurrence is algorithmic. Allows us to pick any sufficiently large threshold constant n<sub>0</sub> without changing the asymptotic behavior of the solution.

<a id="b19"></a>

Ceilings and floors in divide-and-conquer recurrences don’t change the asymptotic solution ⇒ often state algorithmic recurrences without floors and ceilings, even though to be precise, they should be there. \[Example: recurrence for merge sort is really T(n) = T(⌈n/2⌉) + T(⌊n/2⌋) + Θ(n).\]

<a id="b20"></a>

Some recurrences are inequalities rather than equations. <em>Example:</em> T(n) ≤ 2T(n/2) + Θ(n) gives only an upper bound on T(n), so state the solution using O-notation rather than Θ-notation.

<a id="b21"></a>

### Examples of recurrences arising from divide-and-conquer algorithms

<a id="b22"></a>

- n × n matrix multiplication by breaking into 8 subproblems of size n/2 × n/2: T(n) = 8T(n/2) + Θ(1). Solution: T(n) = Θ(n<sup>3</sup>). \[The first printing of the fourth edition says 4 subproblems. That is an error.\]

<a id="b23"></a><a id="b24"></a>

- Strassen’s algorithm for n × n matrix multiplication by breaking into 7 subproblems of size n/2 × n/2: T(n) = 7T(n/2) + Θ(1). Solution: $T(n)=\Theta(n^{\lg 7})=O(n^{2.81})$.

<a id="b25"></a>

- An algorithm that breaks a problem of size n into one subproblem of size n/3 and another of size 2n/3, taking Θ(n) time to divide and combine: T(n) = T(n/3) + T(2n/3) + Θ(n). Solution: T(n) = Θ(n lg n).

<a id="b26"></a>

- An algorithm that breaks a problem of size n into one subproblem of size n/5 and another of size 7n/10, taking Θ(n) time to divide and combine: T(n) = T(n/5) + T(7n/10) + Θ(n). Solution: T(n) = Θ(n). \[This is the recurrence for order-statistic algorithm in [Chapter 9](clrs-9.md) that takes linear time in the worst case.\]

<a id="b27"></a>

- Subproblems don’t always have to be a constant fraction of the original problem size. <strong><em>Example:</em></strong> recursive linear search creates one subproblem and it has one element less than the original problem. Time to divide and combine is Θ(1), giving T(n) = T(n − 1) + Θ(1). Solution: T(n) = Θ(n).

<a id="b28"></a>

### Methods for solving recurrences

<a id="b29"></a>

The chapter contains four methods for solving recurrences. Each gives asymptotic bounds.

<a id="b30"></a>

- Substitution method: Guess the solution, then use induction to prove that it’s correct.

<a id="b31"></a>

- Recursion-tree method: Draw out a recursion tree, determine the costs at each level, and sum them up. Useful for coming up with a guess for the substitution method.

<a id="b32"></a>

- Master method: A cookbook method for recurrences of the form T(n) = aT(n/b) + f(n), where a &gt; 0 and b &gt; 1 are constants, subject to certain conditions. Requires memorizing three cases, but applies to many divide-and-conquer algorithms.

<a id="b33"></a>

- Akra-Bazzi method: A general method for solving divide-and-conquer recurrences. Requires calculus, but applies to recurrences beyond those solved by the master method. \[These lecture notes do not cover the Akra-Bazzi method.\]

<a id="b34"></a>

> \[In my course, there are only two acceptable ways of solving recurrences: the substitution method and the master method. Unless the recursion tree is carefully accounted for, I do not accept it as a proof of a solution, though I certainly accept a recursion tree as a way to generate a guess for substitution method. You may choose to allow recursion trees as proofs in your course, in which case some of the substitution proofs in the solutions for this chapter become recursion trees.

<a id="b35"></a>

I also never use the iteration method, which had appeared in the first edition of <em>Introduction to Algorithms</em>. I find that it is too easy to make an error in parenthesization, and that recursion trees give a better intuitive idea than iterating the recurrence of how the recurrence progresses.\]
