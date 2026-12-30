# Analyzing algorithms

Source pages 17–21 · [中文](../zh/clrs-sup-2-l-2-3.md) · [目录](../目录.md)

[Textbook](clrs-2-2.md#b0)

<a id="b0"></a>

We want to predict the resources that the algorithm requires. Usually, running time.

<a id="b1"></a>

### Why analyze?

<a id="b2"></a>

Why not just code up the algorithm, run the code, and time it?

<a id="b3"></a>

Because that would tell you how long the code takes to run

<a id="b4"></a>

- on your particular computer,

<a id="b5"></a>

- on that particular input,

<a id="b6"></a>

- with your particular implementation,

<a id="b7"></a>

- using your particular compiler or interpreter,

<a id="b8"></a>

- with the particular libraries linked in,

<a id="b9"></a>

- with the particular background tasks running at the time.

<a id="b10"></a>

You wouldn’t be able to predict how long the code would take on a different computer, with a different input, if implemented in a different programming language, etc.

<a id="b11"></a>

Instead, devise a formula that characterizes the running time.

<a id="b12"></a>

### Random-access machine (RAM) model

<a id="b13"></a>

In order to predict resource requirements, we need a computational model.

<a id="b14"></a>

- Instructions are executed one after another. No concurrent operations.

<a id="b15"></a>

- It’s too tedious to define each of the instructions and their associated time costs.

<a id="b16"></a>

- Instead, we recognize that we’ll use instructions commonly found in real computers:

<a id="b17"></a>

- Arithmetic: add, subtract, multiply, divide, remainder, floor, ceiling). Also, shift left/shift right (good for multiplying/dividing by 2<sup>k</sup>).

<a id="b18"></a>

- Data movement: load, store, copy.

<a id="b19"></a>

- Control: conditional/unconditional branch, subroutine call and return.

<a id="b20"></a>

Each of these instructions takes a constant amount of time. Ignore memory hierarchy (cache and virtual memory).

<a id="b21"></a>

The RAM model uses integer and floating-point types.

<a id="b22"></a>

- We don’t worry about precision, although it is crucial in certain numerical applications.

<a id="b23"></a>

- There is a limit on the word size: when working with inputs of size n, assume that integers are represented by c lg n bits for some constant c ≥ 1. (lg n is a very frequently used shorthand for log<sub>2</sub> n.)

<a id="b24"></a>

- c ≥ 1 ⇒ we can hold the value of n ⇒ we can index the individual elements.

<a id="b25"></a>

- c is a constant ⇒ the word size cannot grow arbitrarily.

<a id="b26"></a>

### How do we analyze an algorithm’s running time?

<a id="b27"></a>

The time taken by an algorithm depends on the input.

<a id="b28"></a>

- Sorting 1000 numbers takes longer than sorting 3 numbers.

<a id="b29"></a>

- A given sorting algorithm may even take differing amounts of time on two inputs of the same size.

<a id="b30"></a>

- For example, we’ll see that insertion sort takes less time to sort n elements when they are already sorted than when they are in reverse sorted order.

<a id="b31"></a>

#### Input size

<a id="b32"></a>

Depends on the problem being studied.

<a id="b33"></a>

- Usually, the number of items in the input. Like the size n of the array being sorted.

<a id="b34"></a>

- But could be something else. If multiplying two integers, could be the total number of bits in the two integers.

<a id="b35"></a>

- Could be described by more than one number. For example, graph algorithm running times are usually expressed in terms of the number of vertices and the number of edges in the input graph.

<a id="b36"></a>

#### Running time

<a id="b37"></a>

On a particular input, it is the number of primitive operations (steps) executed.

<a id="b38"></a>

- Want to define steps to be machine-independent.

<a id="b39"></a>

- Figure that each line of pseudocode requires a constant amount of time.

<a id="b40"></a>

- One line may take a different amount of time than another, but each execution of line k takes the same amount of time c<sub>k</sub>.

<a id="b41"></a>

- This is assuming that the line consists only of primitive operations.

<a id="b42"></a>

- If the line is a subroutine call, then the actual call takes constant time, but the execution of the subroutine being called might not.

<a id="b43"></a>

- If the line specifies operations other than primitive ones, then it might take more than constant time. Example: “sort the points by x-coordinate.”

<a id="b44"></a>

### Analysis of insertion sort

<a id="b45"></a>

> \[Now add statement costs and number of times executed to `INSERTION-SORT` pseudocode.\]

<a id="b46"></a>

- Assume that the kth line takes time c<sub>k</sub>, which is a constant. (Since the third line is a comment, it takes no time.)

<a id="b47"></a>

- For i = 2, 3, …, n, let t<sub>i</sub> be the number of times that the <strong>while</strong> loop test is executed for that value of i.

<a id="b48"></a>

- Note that when a <strong>for</strong> or <strong>while</strong> loop exits in the usual way—due to the test in the loop header—the test is executed one time more than the loop body.

<a id="b49"></a>

The running time of the algorithm is

<a id="b50"></a>

$$
\sum_{\text{all statements}}(\text{cost of statement})\cdot(\text{number of times statement is executed}).
$$

<a id="b51"></a>

Let T(n) = running time of `INSERTION-SORT`.

<a id="b52"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5\sum_{i=2}^nt_i+c_6\sum_{i=2}^n(t_i-1)\\&\quad{}+c_7\sum_{i=2}^n(t_i-1)+c_8(n-1).\end{aligned}
$$

<a id="b53"></a>

The running time depends on the values of t<sub>i</sub>. These vary according to the input.

<a id="b54"></a>

#### Best case

<a id="b55"></a>

The array is already sorted.

<a id="b56"></a><a id="b57"></a>

- Always find that A\[i\] ≤ key upon the first time the <strong>while</strong> loop test is run (when i = i − 1).

<a id="b58"></a>

- All t<sub>i</sub> are 1.

<a id="b59"></a>

- Running time is

<a id="b60"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5(n-1)+c_8(n-1)\\&=(c_1+c_2+c_4+c_5+c_8)n-(c_2+c_4+c_5+c_8).\end{aligned}
$$

<a id="b61"></a>

- Can express T(n) as an + b for constants a and b (that depend on the statement costs c<sub>k</sub>) ⇒ T(n) is a <em>linear function</em> of n.

<a id="b62"></a>

#### Worst case

<a id="b63"></a>

The array is in reverse sorted order.

<a id="b64"></a>

- Always find that A\[i\] &gt; key in while loop test.

<a id="b65"></a>

- Have to compare <em>key</em> with all elements to the left of the ith position ⇒ compare with i − 1 elements.

<a id="b66"></a>

- Since the while loop exits because i reaches 0, there’s one additional test after the i − 1 tests ⇒ t<sub>i</sub> = i.

<a id="b67"></a>

- $\displaystyle \sum^{n}_{i=2}t_{i}=\sum^{n}_{i=2}i$ and $\displaystyle \sum^{n}_{i=2}(t_{i}-1)=\sum^{n}_{i=2}(i-1)$.

<a id="b68"></a>

- $\displaystyle \sum^{n}_{i=1}i$ is known as an <strong><em>arithmetic series</em></strong>, and equation (A.1) shows that it equals

<a id="b69"></a>

$$
\frac{n(n+1)}{2}.
$$

<a id="b70"></a>

- Since $\displaystyle \sum_{i=2}^n i=\left(\sum_{i=1}^n i\right)-1$, it equals $\frac{n(n+1)}{2}-1$.

<a id="b71"></a>

> \[The parentheses around the summation are not strictly necessary. They are there for clarity, but it might be a good idea to remind the students that the meaning of the expression would be the same even without the parentheses.\]

<a id="b72"></a>

- Letting l = i − 1, we see that $\displaystyle \sum_{i=2}^n(i-1)=\sum_{l=1}^{n-1}l=\frac{n(n-1)}{2}$.

<a id="b73"></a>

- Running time is

<a id="b74"></a>

$$
\begin{aligned}T(n)&=c_1n+c_2(n-1)+c_4(n-1)+c_5\left(\frac{n(n+1)}{2}-1\right)\\&\quad{}+c_6\left(\frac{n(n-1)}{2}\right)+c_7\left(\frac{n(n-1)}{2}\right)+c_8(n-1)\\&=\left(\frac{c_5}{2}+\frac{c_6}{2}+\frac{c_7}{2}\right)n^2+\left(c_1+c_2+c_4+\frac{c_5}{2}-\frac{c_6}{2}-\frac{c_7}{2}+c_8\right)n\\&\quad{}-(c_2+c_4+c_5+c_8).\end{aligned}
$$

<a id="b75"></a>

- Can express T(n) as an<sup>2</sup> + bn + c for constants a, b, c (that again depend on statement costs) ⇒ T(n) is a <em>quadratic function</em> of n.

<a id="b76"></a>

### Worst-case and average-case analysis

<a id="b77"></a>

We usually concentrate on finding the <strong><em>worst-case running time</em></strong>: the longest running time for <em>any</em> input of size n.

<a id="b78"></a>

#### Reasons

<a id="b79"></a>

- The worst-case running time gives a guaranteed upper bound on the running time for any input.

<a id="b80"></a>

- For some algorithms, the worst case occurs often. For example, when searching, the worst case often occurs when the item being searched for is not present, and searches for absent items may be frequent.

<a id="b81"></a>

- Why not analyze the average case? Because it’s often about as bad as the worst case.

<a id="b82"></a>

<strong><em>Example:</em></strong> Suppose that we randomly choose n numbers as the input to insertion sort.

<a id="b83"></a>

On average, the key in A\[i\] is less than half the elements in A\[1: i − 1\] and it’s greater than the other half. ⇒ On average, the <strong>while</strong> loop has to look halfway through the sorted subarray A\[1: i − 1\] to decide where to drop <em>key</em>.

<a id="b84"></a>

$$
⇒ t_{i} ≈ \frac{i}{2} .
$$

<a id="b85"></a>

Although the average-case running time is approximately half of the worst-case running time, it’s still a quadratic function of n.

<a id="b86"></a>

### Order of growth

<a id="b87"></a>

Another abstraction to ease analysis and focus on the important features.

<a id="b88"></a>

Look only at the leading term of the formula for running time.

<a id="b89"></a>

- Drop lower-order terms.

<a id="b90"></a>

- Ignore the constant coefficient in the leading term.

<a id="b91"></a>

<strong><em>Example:</em></strong> For insertion sort, we already abstracted away the actual statement costs to conclude that the worst-case running time is an<sup>2</sup> + bn + c. Drop lower-order terms ⇒ an<sup>2</sup>. Ignore constant coefficient ⇒ n<sup>2</sup>.

<a id="b92"></a>

But we cannot say that the worst-case running time T(n) <em>equals</em> n<sup>2</sup>.

<a id="b93"></a>

It <em>grows like</em> n<sup>2</sup>. But it doesn’t <em>equal</em> n<sup>2</sup>.

<a id="b94"></a>

We say that the running time is Θ(n<sup>2</sup>) to capture the notion that the <em>order of growth</em> is n<sup>2</sup>.

<a id="b95"></a>

We usually consider one algorithm to be more efficient than another if its worst-case running time has a smaller order of growth.
