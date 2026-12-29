# Accounting method

Source pages 419–420 · [中文](../zh/clrs-sup-2-l-16-3.md) · [目录](../目录.md)

[Textbook](clrs-16-2.md#b0)

<a id="b0"></a>

Assign different charges to different operations.

<a id="b1"></a>

- Some are charged more than actual cost.

<a id="b2"></a>

- Some are charged less.

<a id="b3"></a>

<strong><em>Amortized cost</em></strong> = amount we charge.

<a id="b4"></a>

When amortized cost &gt; actual cost, store the difference <em>on specific objects</em> in the data structure as <strong><em>credit</em></strong>.

<a id="b5"></a>

Use credit later to pay for operations whose actual cost &gt; amortized cost.

<a id="b6"></a>

Differs from aggregate analysis:

<a id="b7"></a>

- In the accounting method, different operations can have different costs.

<a id="b8"></a>

- In aggregate analysis, all operations have same cost.

<a id="b9"></a>

Need credit to never go negative.

<a id="b10"></a>

- Otherwise, have a sequence of operations for which the amortized cost is not an upper bound on actual cost.

<a id="b11"></a>

- Amortized cost would tell us <em>nothing</em>.

<a id="b12"></a>

Let c<sub>i</sub> = actual cost of ith operation ,

<a id="b13"></a>

ĉ<sub>i</sub> = amortized cost of ith operation .

<a id="b14"></a>

Then require $\displaystyle \sum^{n}_{i=1}\hat{c}_{i}\ge\sum^{n}_{i=1}c_{i}$ for <em>all</em> sequences of n operations.

<a id="b15"></a>

$$
\text{Total credit stored}=\sum_{i=1}^n\hat{c}_i-\sum_{i=1}^n c_i\underbrace{\;\ge\;}0.
$$

<a id="b16"></a>

had better be

<a id="b17"></a>

### Stack

<a id="b18"></a>

| operation | actual cost | amortized cost |
| --- | --- | --- |
| `PUSH` | 1 | 2 |
| `POP` | 1 | 0 |
| `MULTIPOP` | min(k, s) | 0 |

<a id="b19"></a>

#### Intuition

<a id="b20"></a>

When pushing an object, pay $2.

<a id="b21"></a>

- $1 pays for the `PUSH`.

<a id="b22"></a>

- $1 is prepayment for it being popped by either `POP` or `MULTIPOP`.

<a id="b23"></a>

- Since each object has $1, which is credit, the credit can never go negative.

<a id="b24"></a>

- Therefore, total amortized cost, = O(n), is an upper bound on total actual cost.

<a id="b25"></a>

### Binary counter

<a id="b26"></a>

Charge $2 to set a bit to 1.

<a id="b27"></a>

- $1 pays for setting a bit to 1.

<a id="b28"></a>

- $1 is prepayment for flipping it back to 0.

<a id="b29"></a>

- Have $1 of credit for every 1 in the counter.

<a id="b30"></a>

- Therefore, credit ≥ 0.

<a id="b31"></a>

Amortized cost of `INCREMENT`:

<a id="b32"></a>

- Cost of resetting bits to 0 is paid by credit.

<a id="b33"></a>

- At most 1 bit is set to 1.

<a id="b34"></a>

- Therefore, amortized cost ≤ $2.

<a id="b35"></a>

- For n operations, amortized cost = O(n).
