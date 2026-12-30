# 16.2 The accounting method

Source pages 599–603 · [中文](../zh/clrs-16-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-16-3.md#b0) · [Manual](clrs-sup-2-l-16-3.md#b0)

参校 · 中文第 3 版 · 17.2 核算法 · 第 275 页

<a id="b0"></a>

In the <strong><em>accounting method</em></strong> of amortized analysis, you assign differing charges to different operations, with some operations charged more or less than they actually cost. The amount that you charge an operation is its <strong><em>amortized cost</em></strong>. When an operation’s amortized cost exceeds its actual cost, you assign the difference to specific objects in the data structure as <strong><em>credit</em></strong>. Credit can help pay for later operations whose amortized cost is less than their actual cost. Thus, you can view the amortized cost of an operation as being split between its actual cost and credit that is either deposited or used up. Different operations may have different amortized costs. This method differs from aggregate analysis, in which all operations have the same amortized cost.

<a id="b1"></a>

You must choose the amortized costs of operations carefully. If you want to use amortized costs to show that in the worst case the average cost per operation is small, you must ensure that the total amortized cost of a sequence of operations provides an upper bound on the total actual cost of the sequence. Moreover, as in aggregate analysis, the upper bound must apply to all sequences of operations. Let’s denote the actual cost of the <em>i</em>th operation by <em>c</em><sub><em>i</em></sub> and the amortized cost of the <em>i</em>th operation by <em>ĉ</em><sub><em>i</em></sub>. Then you need to have

<a id="b2"></a>

$$
\sum_{i=1}^n\widehat c_i\ge\sum_{i=1}^n c_i\tag{16.1}
$$

<a id="b3"></a>

for all sequences of <em>n</em> operations. The total credit stored in the data structure is the difference between the total amortized cost and the total actual cost, or ∑<sub>i=1</sub><sup>n</sup> ĉ<sub>i</sub> − ∑<sub>i=1</sub><sup>n</sup> c<sub>i</sub>. By inequality (16.1), the total credit associated with the data structure must be nonnegative at all times. If you ever allowed the total credit to become negative (the result of undercharging early operations with the promise of repaying the account later on), then the total amortized costs incurred at that time would be below the total actual costs incurred. In that case, for the sequence of operations up to that time, the total amortized cost would not be an upper bound on the total actual cost. Thus, you must take care that the total credit in the data structure never becomes negative.

<a id="b4"></a>

### Stack operations

<a id="b5"></a>

To illustrate the accounting method of amortized analysis, we return to the stack example. Recall that the actual costs of the operations were

<a id="b6"></a>

PUSH 1, POP 1, MULTIPOPmin {<em>s</em>, <em>k</em>}, where <em>k</em> is the argument supplied to MULTIPOP and <em>s</em> is the stack size when it is called. Let us assign the following amortized costs:

<a id="b7"></a>

PUSH 2, POP 0, MULTIPOP0.

<a id="b8"></a>

The amortized cost of MULTIPOP is a constant (0), whereas the actual cost is variable, and thus all three amortized costs are constant. In general, the amortized costs of the operations under consideration may differ from each other, and they may even differ asymptotically.

<a id="b9"></a>

Now let’s see how to pay for any sequence of stack operations by charging the amortized costs. Let $1 represent each unit of cost. At first, the stack is empty. Recall the analogy of [Section 10.1.3](clrs-10-1.md#b16) between the stack data structure and a stack of plates in a cafeteria. Upon pushing a plate onto the stack, use $1 to pay the actual cost of the push, leaving a credit of $1 (out of the $2 charged). Place that $1 of credit on top of the plate. At any point in time, every plate on the stack has $1 of credit on it.

<a id="b10"></a>

The $1 stored on the plate serves to prepay the cost of popping the plate from the stack. A POP operation incurs no charge: pay the actual cost of popping a plate by taking the $1 of credit off the plate. Thus, by charging the PUSH operation a little bit more, we can view the POP operation as free.

<a id="b11"></a>

Moreover, the MULTIPOP operation also incurs no charge, since it’s just repeated POP operations, each of which is free. If a MULTIPOP operation pops <em>k</em> plates, then the actual cost is paid by the <em>k</em> dollars stored on the <em>k</em> plates. Because each plate on the stack has $1 of credit on it, and the stack always has a nonnegative number of plates, the amount of credit is always nonnegative. Thus, for <em>any</em> sequence of <em>n</em> PUSH, POP, and MULTIPOP operations, the total amortized cost is an upper bound on the total actual cost. Since the total amortized cost is <em>O</em>(<em>n</em>), so is the total actual cost.

<a id="b12"></a>

### Incrementing a binary counter

<a id="b13"></a>

As another illustration of the accounting method, let’s analyze the INCREMENT operation on a binary counter that starts at 0. Recall that the running time of this operation is proportional to the number of bits flipped, which serves as the cost for this example. Again, we’ll use $1 to represent each unit of cost (the flipping of a bit in this example).

<a id="b14"></a>

For the amortized analysis, the amortized cost to set a 0-bit to 1 is $2. When a bit is set to 1, $1 of the $2 pays to actually set the bit. The second $1 resides on the bit as credit to be used later if and when the bit is reset to 0. At any point in time, every 1-bit in the counter has $1 of credit on it, and thus resetting a bit to 0 can be viewed as costing nothing, and the $1 on the bit prepays for the reset.

<a id="b15"></a>

Here is how to determine the amortized cost of INCREMENT. The cost of resetting the bits to 0 within the <strong>while</strong> loop is paid for by the dollars on the bits that are reset. The INCREMENT procedure sets at most one bit to 1, in line 6, and therefore the amortized cost of an INCREMENT operation is at most $2. The number of 1-bits in the counter never becomes negative, and thus the amount of credit stays nonnegative at all times. Thus, for <em>n</em> INCREMENT operations, the total amortized cost is <em>O</em>(<em>n</em>), which bounds the total actual cost.

<a id="b16"></a>

### Exercises

<a id="b17"></a>

<strong>16.2-1</strong> You perform a sequence of PUSH and POP operations on a stack whose size never exceeds <em>k</em>. After every <em>k</em> operations, a copy of the entire stack is made automatically, for backup purposes. Show that the cost of <em>n</em> stack operations, including copying the stack, is <em>O</em>(<em>n</em>) by assigning suitable amortized costs to the various stack operations.

[Solution](clrs-sup-3-s-16-2-1.md#b0) · [Manual](clrs-sup-2-s-16-2-1.md#b0)

<a id="b18"></a>

<strong>16.2-2</strong> Redo [Exercise 16.1-3](clrs-16-1.md#b27) using an accounting method of analysis.

[Solution](clrs-sup-3-s-16-2-2.md#b0) · [Manual](clrs-sup-2-s-16-2-2.md#b0)

<a id="b19"></a>

<strong>16.2-3</strong> You wish not only to increment a counter but also to reset it to 0 (i.e., make all bits in it 0). Counting the time to examine or modify a bit as Θ(1), show how to implement a counter as an array of bits so that any sequence of <em>n</em> INCREMENT and RESET operations takes <em>O</em>(<em>n</em>) time on an initially zero counter. (<em>Hint</em>: Keep a pointer to the high-order 1.)

[Solution](clrs-sup-3-s-16-2-3.md#b0) · [Manual](clrs-sup-2-s-16-2-3.md#b0)
