# 16.1 Aggregate analysis

Source pages 594–599 · [中文](../zh/clrs-16-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-16-2.md#b0) · [Manual](clrs-sup-2-l-16-2.md#b0)

参校 · 中文第 3 版 · 17.1 聚合分析 · 第 272 页

<a id="b0"></a>

In <strong><em>aggregate analysis</em></strong>, you show that for all <em>n</em>, a sequence of <em>n</em> operations takes <em>T</em> (<em>n</em>) <em>worst-case</em> time in total. In the worst case, the average cost, or <strong><em>amortized cost</em></strong>, per operation is therefore <em>T</em> (<em>n</em>)/<em>n</em>. This amortized cost applies to each operation, even when there are several types of operations in the sequence. The other two methods we shall study in this chapter, the accounting method and the potential method, may assign different amortized costs to different types of operations.

<a id="b1"></a>

### Stack operations

<a id="b2"></a>

As the first example of aggregate analysis, let’s analyze stacks that have been augmented with a new operation. [Section 10.1.3](clrs-10-1.md#b16) presented the two fundamental stack operations, each of which takes <em>O</em>(1) time:

<a id="b3"></a>

PUSH(<em>S</em>, <em>x</em>) pushes object <em>x</em> onto stack <em>S</em>.

<a id="b4"></a>

POP(<em>S</em>) pops the top of stack <em>S</em> and returns the popped object. Calling POP on an empty stack generates an error.

<a id="b5"></a>

<table><tbody><tr><td>top →</td><td>23</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>17</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>6</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>39</td><td></td><td></td><td></td><td></td></tr><tr><td></td><td>10</td><td>top →</td><td>10</td><td></td><td></td></tr><tr><td></td><td>47</td><td></td><td>47</td><td></td><td></td></tr><tr><th scope="col" colspan="2">(a)</th><th scope="col" colspan="2">(b)</th><th scope="col" colspan="2">(c)</th></tr></tbody></table>

<a id="b6"></a>

<strong>[Figure 16.1](clrs-16-1.md#b5)</strong> The action of MULTIPOP on a stack <em>S</em>, shown initially in <strong>(a)</strong>. The top 4 objects are popped by MULTIPOP(<em>S</em>, 4), whose result is shown in <strong>(b)</strong>. The next operation is MULTIPOP(<em>S</em>, 7), which empties the stack—shown in <strong>(c)</strong>—since fewer than 7 objects remained.

<a id="b7"></a>

Since each of these operations runs in <em>O</em>(1) time, let us consider the cost of each to be 1. The total cost of a sequence of <em>n</em> PUSH and POP operations is therefore <em>n</em>, and the actual running time for <em>n</em> operations is therefore Θ(<em>n</em>).

<a id="b8"></a>

Now let’s add the stack operation MULTIPOP(<em>S</em>, <em>k</em>), which removes the <em>k</em> top objects of stack <em>S</em>, popping the entire stack if the stack contains fewer than <em>k</em> objects. Of course, the procedure assumes that <em>k</em> is positive, and otherwise, the MULTIPOP operation leaves the stack unchanged. In the pseudocode for MULTIPOP, the operation STACK-EMPTY returns TRUE if there are no objects currently on the stack, and FALSE otherwise. [Figure 16.1](clrs-16-1.md#b5) shows an example of MULTIPOP.

<a id="b9"></a>

```
MULTIPOP(S, k)
1  while not STACK-EMPTY(S) and k > 0
2      POP(S)
3      k = k − 1
```

<a id="b10"></a>

What is the running time of MULTIPOP(<em>S</em>, <em>k</em>) on a stack of <em>s</em> objects? The actual running time is linear in the number of POP operations actually executed, and thus we can analyze MULTIPOP in terms of the abstract costs of 1 each for PUSH and POP. The number of iterations of the <strong>while</strong> loop is the number min {<em>s</em>, <em>k</em>} of objects popped off the stack. Each iteration of the loop makes one call to POP in line 2. Thus, the total cost of MULTIPOP is min {<em>s</em>, <em>k</em>}, and the actual running time is a linear function of this cost.

<a id="b11"></a>

Now let’s analyze a sequence of <em>n</em> PUSH, POP, and MULTIPOP operations on an initially empty stack. The worst-case cost of a MULTIPOP operation in the sequence is <em>O</em>(<em>n</em>), since the stack size is at most <em>n</em>. The worst-case time of any stack operation is therefore <em>O</em>(<em>n</em>), and hence a sequence of <em>n</em> operations costs <em>O</em>(<em>n</em><sup>2</sup>), since the sequence contains at most <em>n</em> MULTIPOP operations costing <em>O</em>(<em>n</em>) each. Although this analysis is correct, the <em>O</em>(<em>n</em><sup>2</sup>) result, which came from considering the worst-case cost of each operation individually, is not tight.

<a id="b12"></a>

Yes, a single MULTIPOP might be expensive, but an aggregate analysis shows that any sequence of <em>n</em> PUSH, POP, and MULTIPOP operations on an initially empty stack has an upper bound on its cost of <em>O</em>(<em>n</em>). Why? An object cannot be popped from the stack unless it was first pushed. Therefore, the number of times that POP can be called on a nonempty stack, including calls within MULTIPOP, is at most the number of PUSH operations, which is at most <em>n</em>. For any value of <em>n</em>, any sequence of <em>n</em> PUSH, POP, and MULTIPOP operations takes a total of <em>O</em>(<em>n</em>) time. Averaging over the <em>n</em> operations gives an average cost per operation of <em>O</em>(<em>n</em>)/<em>n</em> = <em>O</em>(1). Aggregate analysis assigns the amortized cost of each operation to be the average cost. In this example, therefore, all three stack operations have an amortized cost of <em>O</em>(1).

<a id="b13"></a>

To recap: although the average cost, and hence the running time, of a stack operation is <em>O</em>(1), the analysis did not rely on probabilistic reasoning. Instead, the analysis yielded a <em>worst-case</em> bound of <em>O</em>(<em>n</em>) on a sequence of <em>n</em> operations. Dividing this total cost by <em>n</em> yielded that the average cost per operation—that is, the amortized cost—is <em>O</em>(1).

<a id="b14"></a>

### Incrementing a binary counter

<a id="b15"></a>

As another example of aggregate analysis, consider the problem of implementing a <em>k</em>-bit binary counter that counts upward from 0. An array <em>A</em>\[0 : <em>k</em> − 1\] of bits represents the counter. A binary number <em>x</em> that is stored in the counter has its lowest-order bit in <em>A</em>\[0\] and its highest-order bit in <em>A</em>\[<em>k</em> − 1\], so that x = ∑<sub>i=0</sub><sup>k−1</sup> A\[i\] · 2<sup>i</sup>. Initially, <em>x</em> = 0, and thus <em>A</em>\[<em>i</em>\] = 0 for <em>i</em> = 0, 1, … , <em>k</em> − 1. To add 1 (modulo 2<sup><em>k</em></sup>) to the value in the counter, call the INCREMENT procedure.

<a id="b16"></a>

```
INCREMENT(A, k)
1  i = 0
2  while i < k and A[i] == 1
3      A[i] = 0
4      i = i + 1
5  if i < k
6      A[i] = 1
```

<a id="b17"></a>

[Figure 16.2](clrs-16-1.md#b18) shows what happens to a binary counter when INCREMENT is called 16 times, starting with the initial value 0 and ending with the value 16. Each iteration of the <strong>while</strong> loop in lines 2–4 adds a 1 into position <em>i</em>. If <em>A</em>\[<em>i</em>\] = 1, then adding 1 flips the bit to 0 in position <em>i</em> and yields a carry of 1, to be added into position <em>i</em> + 1 during the next iteration of the loop. Otherwise, the loop ends, and then, if <em>i</em> &lt; <em>k</em>, <em>A</em>\[<em>i</em>\] must be 0, so that line 6 adds a 1 into position <em>i</em>, flipping the 0 to a 1. If the loop ends with <em>i</em> = <em>k</em>, then the call of INCREMENT flipped all <em>k</em> bits from 1 to 0. The cost of each INCREMENT operation is linear in the number of bits flipped.

<a id="b18"></a>

<table><thead><tr><th>Counter value</th><th><span>A[7]</span></th><th><span>A[6]</span></th><th><span>A[5]</span></th><th><span>A[4]</span></th><th><span>A[3]</span></th><th><span>A[2]</span></th><th><span>A[1]</span></th><th><span>A[0]</span></th><th>Total cost</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>1</td></tr><tr><td>2</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>3</td></tr><tr><td>3</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>4</td></tr><tr><td>4</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>7</td></tr><tr><td>5</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>8</td></tr><tr><td>6</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>10</td></tr><tr><td>7</td><td>0</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>11</td></tr><tr><td>8</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>15</td></tr><tr><td>9</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>16</td></tr><tr><td>10</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>18</td></tr><tr><td>11</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>19</td></tr><tr><td>12</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>22</td></tr><tr><td>13</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>23</td></tr><tr><td>14</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>25</td></tr><tr><td>15</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">1</td><td>26</td></tr><tr><td>16</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td style="color: rgb(0, 101, 153); font-weight: bold; background-color: rgb(215, 237, 251);">0</td><td>31</td></tr></tbody></table>

<a id="b19"></a>

<strong>[Figure 16.2](clrs-16-1.md#b18)</strong> An 8-bit binary counter as its value goes from 0 to 16 by a sequence of 16 INCREMENT operations. Bits that flip to achieve the next value are shaded in blue. The running cost for flipping bits is shown at the right. The total cost is always less than twice the total number of INCREMENT operations.

<a id="b20"></a>

As with the stack example, a cursory analysis yields a bound that is correct but not tight. A single execution of INCREMENT takes Θ(<em>k</em>) time in the worst case, in which all the bits in array <em>A</em> are 1. Thus, a sequence of <em>n</em> INCREMENT operations on an initially zero counter takes <em>O</em>(<em>nk</em>) time in the worst case.

<a id="b21"></a>

Although a single call of INCREMENT might flip all <em>k</em> bits, not all bits flip upon each call. (Note the similarity to MULTIPOP, where a single call might pop many objects, but not every call pops many objects.) As [Figure 16.2](clrs-16-1.md#b18) shows, <em>A</em>\[0\] does flip each time INCREMENT is called. The next bit up, <em>A</em>\[1\], flips only every other time: a sequence of <em>n</em> INCREMENT operations on an initially zero counter causes <em>A</em>\[1\] to flip ⌊<em>n</em>/2⌋ times. Similarly, bit <em>A</em>\[2\] flips only every fourth time, or ⌊<em>n</em>/4⌋ times in a sequence of <em>n</em> INCREMENT operations. In general, for <em>i</em> = 0, 1, … , <em>k</em> − 1, bit <em>A</em>\[<em>i</em>\] flips ⌊<em>n</em>/2<sup><em>i</em></sup>⌋ times in a sequence of <em>n</em> INCREMENT operations on an initially zero counter. For <em>i</em> ≥ <em>k</em>, bit <em>A</em>\[<em>i</em>\] does not exist, and so it cannot flip. The total number of flips in the sequence is thus

<a id="b22"></a>

$$
\begin{aligned}\sum_{i=0}^{k-1}\left\lfloor\frac n{2^i}\right\rfloor&<n\sum_{i=0}^\infty\frac1{2^i}\\&=2n\,,\end{aligned}
$$

<a id="b23"></a>

by equation (A.7) on page 1142. Thus, a sequence of <em>n</em> INCREMENT operations on an initially zero counter takes <em>O</em>(<em>n</em>) time in the worst case. The average cost of each operation, and therefore the amortized cost per operation, is <em>O</em>(<em>n</em>)/<em>n</em> = <em>O</em>(1).

<a id="b24"></a>

### Exercises

<a id="b25"></a>

<strong>16.1-1</strong> If the set of stack operations includes a MULTIPUSH operation, which pushes <em>k</em> items onto the stack, does the <em>O</em>(1) bound on the amortized cost of stack operations continue to hold?

[Solution](clrs-sup-3-s-16-1-1.md#b0) · [Manual](clrs-sup-2-s-16-1-1.md#b0)

<a id="b26"></a>

<strong>16.1-2</strong> Show that if a DECREMENT operation is included in the <em>k</em>-bit counter example, <em>n</em> operations can cost as much as Θ(<em>nk</em>) time.

[Solution](clrs-sup-3-s-16-1-2.md#b0) · [Manual](clrs-sup-2-s-16-1-2.md#b0)

<a id="b27"></a>

<strong>16.1-3</strong> Use aggregate analysis to determine the amortized cost per operation for a sequence of <em>n</em> operations on a data structure in which the <em>i</em>th operation costs <em>i</em> if <em>i</em> is an exact power of 2, and 1 otherwise.

[Solution](clrs-sup-3-s-16-1-3.md#b0) · [Manual](clrs-sup-2-s-16-1-3.md#b0)
