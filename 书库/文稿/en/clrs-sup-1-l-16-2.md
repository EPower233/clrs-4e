# Aggregate analysis

Source pages 189–191 · [中文](../zh/clrs-sup-1-l-16-2.md) · [目录](../目录.md)

[Textbook](clrs-16-1.md#b0)

<a id="b0"></a>

### Stack operations

<a id="b1"></a>

- `PUSH`(S, x): O(1) each ⇒ O(n) for any sequence of n operations.

<a id="b2"></a>

- `POP`(S): O(1) each ⇒ O(n) for any sequence of n operations.

<a id="b3"></a>

```
• MULTIPOP(S, k)
  while not STACK-EMPTY(S) and k > 0
    POP(S)
    k = k − 1
```

<a id="b4"></a>

Running time of `MULTIPOP`:

<a id="b5"></a>

- Linear in # of `POP` operations.

<a id="b6"></a>

- Let each `PUSH/POP` cost 1.

<a id="b7"></a>

- # of iterations of <strong>while</strong> loop is min(s, k), where s = # of objects on stack.

<a id="b8"></a>

- Therefore, total cost = min(s, k).

<a id="b9"></a>

Sequence of n `PUSH`, `POP`, `MULTIPOP` operations:

<a id="b10"></a>

- Worst-case cost of `MULTIPOP` is O(n).

<a id="b11"></a>

- Have n operations.

<a id="b12"></a>

- Therefore, worst-case cost of sequence is O(n<sup>2</sup>).

<a id="b13"></a>

### Observation

<a id="b14"></a>

- Each object can be popped only once per time that it’s pushed.

<a id="b15"></a>

- Have ≤ n `PUSHes` ⇒ ≤ n `POPs`, including those in `MULTIPOP`.

<a id="b16"></a>

- Therefore, total cost = O(n).

<a id="b17"></a>

- Average over the n operations ⇒ O(1) per operation on average.

<a id="b18"></a>

Again, notice no probability.

<a id="b19"></a>

- Showed <em>worst-case</em> O(n) cost for sequence.

<a id="b20"></a>

- Therefore, O(1) per operation on average.

<a id="b21"></a>

This technique is called <strong><em>aggregate analysis</em></strong>.

<a id="b22"></a>

### Binary counter

<a id="b23"></a>

- k-bit binary counter A\[0: k − 1\] of bits, where A\[0\] is the least significant bit and A\[k − 1\] is the most significant bit.

<a id="b24"></a>

- Counts upward from 0.

<a id="b25"></a>

- Value of counter is $\displaystyle \sum^{k-1}_{i=0}A[i]\cdot2^{i}$.

<a id="b26"></a>

- Initially, counter value is 0, so A\[0: k − 1\] = 0.

<a id="b27"></a>

- To increment, add 1(mod 2<sup>k</sup>):

<a id="b28"></a>

```
INCREMENT(A, k)
  i = 0
  while i < k and A[i] == 1
    A[i] = 0
    i = i + 1
  if i < k
    A[i] = 1
```

<a id="b29"></a>

Example: k = 3

<a id="b30"></a>

> \[Underlined bits flip. Show costs later.\]

<a id="b31"></a>

| counter value | A \[2 1 0\] | cost |
| --- | --- | --- |
| 0 | 0 0 <u>0</u> | 0 |
| 1 | 0 <u>0 1</u> | 1 |
| 2 | 0 1 <u>0</u> | 3 |
| 3 | <u>0 1 1</u> | 4 |
| 4 | 1 0 <u>0</u> | 7 |
| 5 | 1 <u>0 1</u> | 8 |
| 6 | 1 1 <u>0</u> | 10 |
| 7 | <u>1 1 1</u> | 11 |
| 0 | 0 0 <u>0</u> | 14 |
| ⋮ | ⋮ | 15 |

<a id="b32"></a>

Cost of `INCREMENT` = Θ(# of bits flipped).

<a id="b33"></a>

#### Analysis

<a id="b34"></a>

Each call could flip k bits, so n `INCREMENTs` takes O(nk) time.

<a id="b35"></a>

### Observation

<a id="b36"></a>

Not every bit flips every time.

<a id="b37"></a>

> \[Show costs from above. The cost represents the cost to get to the value on that line, not the cost of getting to the next line.\]

<a id="b38"></a>

| bit | flips how often | times in n `INCREMENTs` |
| --- | --- | --- |
| 0 | every time | n |
| 1 | 1/2 the time | ⌊n/2⌋ |
| 2 | 1/4 the time | ⌊n/4⌋ |
|   | ⋮ |   |
| i | 1/2<sup>i</sup> the time | ⌊n/2<sup>i</sup>⌋ |
|   | ⋮ |   |
| i ≥ k | never | 0 |

<a id="b39"></a>

Therefore, total # of flips $\displaystyle =\sum_{i=0}^{k-1}\left\lfloor\frac{n}{2^i}\right\rfloor$

<a id="b40"></a>

$$
\begin{aligned}&<n\sum_{i=0}^\infty\frac1{2^i}\\&=n\cdot\frac1{1-\frac{1}{2}}\\&=2n.\end{aligned}
$$

<a id="b41"></a>

Therefore, cost of n `INCREMENTs` is O(n).

<a id="b42"></a>

Average cost per operation = O(1).
