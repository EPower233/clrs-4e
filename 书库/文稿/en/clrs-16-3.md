# 16.3 The potential method

原版第 603–608 页 · [中文](../zh/clrs-16-3.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 17.3 势能法](../../references/clrs.pdf#page=276)

<a id="b0"></a>

Instead of representing prepaid work as credit stored with specific objects in the data structure, the <strong><em>potential method</em></strong> of amortized analysis represents the prepaid work as “potential energy,” or just “potential,” which can be released to pay for future operations. The potential applies to the data structure as a whole rather than to specific objects within the data structure.

<a id="b1"></a>

The potential method works as follows. Starting with an initial data structure <em>D</em><sub>0</sub>, a sequence of <em>n</em> operations occurs. For each <em>i</em> = 1, 2, … , <em>n</em>, let <em>c</em><sub><em>i</em></sub> be the actual cost of the <em>i</em>th operation and <em>D</em><sub><em>i</em></sub> be the data structure that results after applying the <em>i</em>th operation to data structure <em>D</em><sub><em>i</em>−1</sub>. A <strong><em>potential function</em></strong> Φ maps each data structure <em>D</em><sub><em>i</em></sub> to a real number Φ(<em>D</em><sub><em>i</em></sub>), which is the <strong><em>potential</em></strong> associated with <em>D</em><sub><em>i</em></sub>. The <strong><em>amortized cost</em></strong> <em>ĉ</em><sub><em>i</em></sub> of the <em>i</em>th operation with respect to potential function Φ is defined by

<a id="b2"></a>

ĉ<sub>i</sub> = c<sub>i</sub> + Φ(D<sub>i</sub>) − Φ(D<sub>i−1</sub>).  (16.2)

<a id="b3"></a>

The amortized cost of each operation is therefore its actual cost plus the change in potential due to the operation. By equation (16.2), the total amortized cost of the <em>n</em> operations is

<a id="b4"></a>

$$
\begin{aligned}\sum_{i=1}^n\widehat c_i&=\sum_{i=1}^n(c_i+\Phi(D_i)-\Phi(D_{i-1}))\\&=\sum_{i=1}^n c_i+\Phi(D_n)-\Phi(D_0)\,.\end{aligned}\tag{16.3}
$$

<a id="b5"></a>

The second equation follows from equation (A.12) on page 1143 because the Φ(<em>D</em><sub><em>i</em></sub>) terms telescope.

<a id="b6"></a>

If you can define a potential function Φ so that Φ(<em>D</em><sub><em>n</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>), then the total amortized cost ∑<sub>i=1</sub><sup>n</sup> ĉ<sub>i</sub> gives an upper bound on the total actual cost ∑<sub>i=1</sub><sup>n</sup> c<sub>i</sub>. In practice, you don’t always know how many operations might be performed. Therefore, if you require that Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>) for all <em>i</em>, then you guarantee, as in the accounting method, that you’ve paid in advance. It’s usually simplest to just define Φ(<em>D</em><sub>0</sub>) to be 0 and then show that Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0 for all <em>i</em>. (See [Exercise 16.3-1](clrs-16-3.md#b36) for an easy way to handle cases in which Φ(<em>D</em><sub>0</sub>) ≠ 0.)

<a id="b7"></a>

Intuitively, if the potential difference Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) of the <em>i</em>th operation is positive, then the amortized cost <em>ĉ</em><sub><em>i</em></sub> represents an overcharge to the <em>i</em>th operation, and the potential of the data structure increases. If the potential difference is negative, then the amortized cost represents an undercharge to the <em>i</em>th operation, and the decrease in the potential pays for the actual cost of the operation.

<a id="b8"></a>

The amortized costs defined by equations (16.2) and (16.3) depend on the choice of the potential function Φ. Different potential functions may yield different amortized costs, yet still be upper bounds on the actual costs. You will often find trade-offs that you can make in choosing a potential function. The best potential function to use depends on the desired time bounds.

<a id="b9"></a>

### Stack operations

<a id="b10"></a>

To illustrate the potential method, we return once again to the example of the stack operations PUSH, POP, and MULTIPOP. We define the potential function Φ on a stack to be the number of objects in the stack. The potential of the empty initial stack <em>D</em><sub>0</sub> is Φ(<em>D</em><sub>0</sub>) = 0. Since the number of objects in the stack is never negative, the stack <em>D</em><sub><em>i</em></sub> that results after the <em>i</em>th operation has nonnegative potential, and thus

<a id="b11"></a>

Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0<br>= Φ(<em>D</em><sub>0</sub>).

<a id="b12"></a>

The total amortized cost of <em>n</em> operations with respect to Φ therefore represents an upper bound on the actual cost.

<a id="b13"></a>

Now let’s compute the amortized costs of the various stack operations. If the <em>i</em>th operation on a stack containing <em>s</em> objects is a PUSH operation, then the potential difference is

<a id="b14"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) = (<em>s</em> + 1) − <em>s</em><br>= 1.

<a id="b15"></a>

By equation (16.2), the amortized cost of this PUSH operation is

<a id="b16"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>= 1 + 1<br>= 2.

<a id="b17"></a>

Suppose that the <em>i</em>th operation on the stack of <em>s</em> objects is MULTIPOP(<em>S</em>, <em>k</em>), which causes <em>k</em>′ = min {<em>s</em>, <em>k</em>} objects to be popped off the stack. The actual cost of the operation is <em>k</em>′, and the potential difference is

<a id="b18"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) = −<em>k</em>′.

<a id="b19"></a>

Thus, the amortized cost of the MULTIPOP operation is

<a id="b20"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>= <em>k</em>′ − <em>k</em>′<br>= 0.

<a id="b21"></a>

Similarly, the amortized cost of an ordinary POP operation is 0.

<a id="b22"></a>

The amortized cost of each of the three operations is <em>O</em>(1), and thus the total amortized cost of a sequence of <em>n</em> operations is <em>O</em>(<em>n</em>). Since Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>), the total amortized cost of <em>n</em> operations is an upper bound on the total actual cost. The worst-case cost of <em>n</em> operations is therefore <em>O</em>(<em>n</em>).

<a id="b23"></a>

### Incrementing a binary counter

<a id="b24"></a>

As another example of the potential method, we revisit incrementing a <em>k</em>-bit binary counter. This time, the potential of the counter after the <em>i</em>th INCREMENT operation is defined to be the number of 1-bits in the counter after the <em>i</em>th operation, which we’ll denote by <em>b</em><sub><em>i</em></sub>.

<a id="b25"></a>

Here is how to compute the amortized cost of an INCREMENT operation. Suppose that the <em>i</em>th INCREMENT operation resets <em>t</em><sub><em>i</em></sub> bits to 0. The actual cost <em>c</em><sub><em>i</em></sub> of the operation is therefore at most <em>t</em><sub><em>i</em></sub> + 1, since in addition to resetting <em>t</em><sub><em>i</em></sub> bits, it sets at most one bit to 1. If <em>b</em><sub><em>i</em></sub> = 0, then the <em>i</em>th operation had reset all <em>k</em> bits to 0, and so <em>b</em><sub><em>i</em>−1</sub> = <em>t</em><sub><em>i</em></sub> = <em>k</em>. If <em>b</em><sub><em>i</em></sub> <em>&gt;</em> 0, then <em>b</em><sub><em>i</em></sub> = <em>b</em><sub><em>i</em>−1</sub> −<em>t</em><sub><em>i</em></sub> +1. In either case, <em>b</em><sub><em>i</em></sub> ≤ <em>b</em><sub><em>i</em>−1</sub> − <em>t</em><sub><em>i</em></sub> + 1, and the potential difference is

<a id="b26"></a>

Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>) ≤ (<em>b</em><sub><em>i</em>−1</sub> − <em>t</em><sub><em>i</em></sub> + 1) − <em>b</em><sub><em>i</em>−1</sub><br>= 1 − <em>t</em><sub><em>i</em></sub>.

<a id="b27"></a>

The amortized cost is therefore

<a id="b28"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ(<em>D</em><sub><em>i</em></sub>) − Φ(<em>D</em><sub><em>i</em>−1</sub>)<br>≤ (<em>t</em><sub><em>i</em></sub> + 1) + (1 − <em>t</em><sub><em>i</em></sub>)<br>= 2.

<a id="b29"></a>

If the counter starts at 0, then Φ(<em>D</em><sub>0</sub>) = 0. Since Φ(<em>D</em><sub><em>i</em></sub>) ≥ 0 for all <em>i</em>, the total amortized cost of a sequence of <em>n</em> INCREMENT operations is an upper bound on the total actual cost, and so the worst-case cost of <em>n</em> INCREMENT operations is <em>O</em>(<em>n</em>).

<a id="b30"></a>

The potential method provides a simple and clever way to analyze the counter even when it does not start at 0. The counter starts with <em>b</em><sub>0</sub> 1-bits, and after <em>n</em> INCREMENT operations it has <em>b</em><sub><em>n</em></sub> 1-bits, where 0 ≤ <em>b</em><sub>0</sub>, <em>b</em><sub><em>n</em></sub> ≤ <em>k</em>. Rewrite equation (16.3) as

<a id="b31"></a>

$$
\sum_{i=1}^n c_i=\sum_{i=1}^n\widehat c_i-\Phi(D_n)+\Phi(D_0)\,.
$$

<a id="b32"></a>

Since Φ(<em>D</em><sub>0</sub>) = <em>b</em><sub>0</sub>, Φ(<em>D</em><sub><em>n</em></sub>) = <em>b</em><sub><em>n</em></sub>, and <em>ĉ</em><sub><em>i</em></sub> ≤ 2 for all 1 ≤ <em>i</em> ≤ <em>n</em>, the total actual cost of <em>n</em> INCREMENT operations is

<a id="b33"></a>

$$
\begin{aligned}\sum_{i=1}^n c_i&\le\sum_{i=1}^n2-b_n+b_0\\&=2n-b_n+b_0\,.\end{aligned}
$$

<a id="b34"></a>

In particular, <em>b</em><sub>0</sub> ≤ <em>k</em> means that as long as <em>k</em> = <em>O</em>(<em>n</em>), the total actual cost is <em>O</em>(<em>n</em>). In other words, if at least <em>n</em> = Ω(<em>k</em>) INCREMENT operations occur, the total actual cost is <em>O</em>(<em>n</em>), no matter what initial value the counter contains.

<a id="b35"></a>

### Exercises

<a id="b36"></a>

<strong>16.3-1</strong> Suppose you have a potential function Φ such that Φ(<em>D</em><sub><em>i</em></sub>) ≥ Φ(<em>D</em><sub>0</sub>) for all <em>i</em>, but Φ(<em>D</em><sub>0</sub>) ≠ 0. Show that there exists a potential function Φ′ such that Φ′(<em>D</em><sub>0</sub>) = 0, Φ′(<em>D</em><sub><em>i</em></sub>) ≥ 0 for all <em>i</em> ≥ 1, and the amortized costs using Φ′ are the same as the amortized costs using Φ.

[答案](clrs-sup-3-s-16-3-1.md#b0) · [手册](clrs-sup-2-s-16-3-1.md#b0)

<a id="b37"></a>

<strong>16.3-2</strong> Redo [Exercise 16.1-3](clrs-16-1.md#b27) using a potential method of analysis.

[答案](clrs-sup-3-s-16-3-2.md#b0) · [手册](clrs-sup-2-s-16-3-2.md#b0)

<a id="b38"></a>

<strong>16.3-3</strong> Consider an ordinary binary min-heap data structure supporting the instructions INSERT and EXTRACT-MIN that, when there are <em>n</em> items in the heap, implements each operation in <em>O</em>(lg <em>n</em>) worst-case time. Give a potential function Φ such that the amortized cost of INSERT is <em>O</em>(lg <em>n</em>) and the amortized cost of EXTRACT-MIN is <em>O</em>(1), and show that your potential function yields these amortized time bounds. Note that in the analysis, <em>n</em> is the number of items currently in the heap, and you do not know a bound on the maximum number of items that can ever be stored in the heap.

[答案](clrs-sup-3-s-16-3-3.md#b0) · [手册](clrs-sup-2-s-16-3-3.md#b0)

<a id="b39"></a>

<strong>16.3-4</strong> What is the total cost of executing <em>n</em> of the stack operations PUSH, POP, and MULTIPOP, assuming that the stack begins with <em>s</em><sub>0</sub> objects and finishes with <em>s</em><sub><em>n</em></sub> objects?

[答案](clrs-sup-3-s-16-3-4.md#b0) · [手册](clrs-sup-2-s-16-3-4.md#b0)

<a id="b40"></a>

<strong>16.3-5</strong> Show how to implement a queue with two ordinary stacks ([Exercise 10.1-7](clrs-10-1.md#b43)) so that the amortized cost of each ENQUEUE and each DEQUEUE operation is <em>O</em>(1).

[答案](clrs-sup-3-s-16-3-5.md#b0) · [手册](clrs-sup-2-s-16-3-5.md#b0)

<a id="b41"></a>

<strong>16.3-6</strong> Design a data structure to support the following two operations for a dynamic multiset <em>S</em> of integers, which allows duplicate values:

[答案](clrs-sup-3-s-16-3-6.md#b0) · [手册](clrs-sup-2-s-16-3-6.md#b0)

<a id="b42"></a>

INSERT(<em>S</em>, <em>x</em>) inserts <em>x</em> into <em>S</em>.

<a id="b43"></a>

DELETE-LARGER-HALF(<em>S</em>) deletes the largest ⌈|<em>S</em>|/2⌉ elements from <em>S</em>.

<a id="b44"></a>

Explain how to implement this data structure so that any sequence of <em>m</em> INSERT and DELETE-LARGER-HALF operations runs in <em>O</em>(<em>m</em>) time. Your implementation should also include a way to output the elements of <em>S</em> in <em>O</em>(|<em>S</em>|) time.
