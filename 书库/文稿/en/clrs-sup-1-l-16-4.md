# Potential method

Source pages 193–194 · [中文](../zh/clrs-sup-1-l-16-4.md) · [目录](../目录.md)

<a id="b0"></a>

Like the accounting method, but think of the credit as <em>potential</em> stored with the entire data structure.

<a id="b1"></a>

- Accounting method stores credit with specific objects.

<a id="b2"></a>

- Potential method stores potential in the data structure as a whole.

<a id="b3"></a>

- Can release potential to pay for future operations.

<a id="b4"></a>

- Most flexible of the amortized analysis methods.

<a id="b5"></a>

Let D<sub>i</sub> = data structure after ith operation ,

<a id="b6"></a>

D<sub>0</sub> = initial data structure ,

<a id="b7"></a>

c<sub>i</sub> = actual cost of ith operation ,

<a id="b8"></a>

ĉ<sub>i</sub> = amortized cost of ith operation .

<a id="b9"></a>

#### Potential function Φ: D<sub>i</sub> → ℝ

<a id="b10"></a>

Φ(D<sub>i</sub>) is the <em>potential</em> associated with data structure D<sub>i</sub>.

<a id="b11"></a>

$$
\begin{aligned}\hat c_i&=c_i+\Phi(D_i)-\Phi(D_{i-1})\\&=c_i+\underbrace{\Delta\Phi(D_i)}.\\&\quad\text{increase in potential due to }i\text{th operation}\end{aligned}
$$

<a id="b12"></a>

$$
\begin{aligned}\text{Total amortized cost}&=\sum_{i=1}^n\hat c_i\\&=\sum_{i=1}^n(c_i+\Phi(D_i)-\Phi(D_{i-1}))\end{aligned}
$$

<a id="b13"></a>

(telescoping sum: every term other than D<sub>0</sub> and D<sub>n</sub> is added once and subtracted once)

<a id="b14"></a>

$$
=\sum^{n}_{i=1}c_{i}+\Phi(D_{n})-\Phi(D_{0}).
$$

<a id="b15"></a>

If we require that Φ(D<sub>i</sub>) ≥ Φ(D<sub>0</sub>) for all i, then the amortized cost is always an upper bound on actual cost.

<a id="b16"></a>

In practice: Φ(D<sub>0</sub>) = 0, Φ(D<sub>i</sub>) ≥ 0 for all i.

<a id="b17"></a>

### Stack

<a id="b18"></a>

Φ = # of objects in stack

<a id="b19"></a>

(= # of $1 bills in accounting method)

<a id="b20"></a>

D<sub>0</sub> = empty stack ⇒ Φ(D<sub>0</sub>) = 0.

<a id="b21"></a>

Since # of objects in stack is always ≥ 0, Φ(D<sub>i</sub>) ≥ 0 = Φ(D<sub>0</sub>) for all i.

<a id="b22"></a>

| operation | actual cost | ΔΦ | amortized cost |
| --- | --- | --- | --- |
| `PUSH` | 1 | (s + 1) − s = 1 | 1 + 1 = 2 |
|   |   | where s = # of objects initially |   |
| `POP` | 1 | (s − 1) − s = −1 | 1 − 1 = 0 |
| `MULTIPOP` | k′ = min(k, s) | (s − k′) − s = −k′ | k′ − k′ = 0 |

<a id="b23"></a>

Therefore, amortized cost of a sequence of n operations = O(n).

<a id="b24"></a>

### Binary counter

<a id="b25"></a>

Φ = b<sub>i</sub> = # of 1’s after ith `INCREMENT`

<a id="b26"></a>

Suppose ith operation resets t<sub>i</sub> bits to 0.

<a id="b27"></a>

c<sub>i</sub> ≤ t<sub>i</sub> + 1 (resets t<sub>i</sub> bits, sets ≤ 1 bit to 1)

<a id="b28"></a>

- If b<sub>i</sub> = 0, the ith operation reset all k bits and didn’t set one, so

<a id="b29"></a>

b<sub>i −1</sub> = t<sub>i</sub> = k ⇒ b<sub>i</sub> = b<sub>i −1</sub> − t<sub>i</sub>.

<a id="b30"></a>

- If b<sub>i</sub> &gt; 0, the ith operation reset t<sub>i</sub> bits, set one, so

<a id="b31"></a>

b<sub>i</sub> = b<sub>i −1</sub> − t<sub>i</sub> + 1.

<a id="b32"></a>

- Either way, b<sub>i</sub> ≤ b<sub>i −1</sub> − t<sub>i</sub> + 1.

<a id="b33"></a>

- Therefore,

<a id="b34"></a>

$$
\begin{array}{l}\begin{aligned}\Delta\Phi(D_i)&\le(b_{i-1}-t_i+1)-b_{i-1}\\&=1-t_i.\end{aligned}\\[2pt]\begin{aligned}\hat c_i&=c_i+\Delta\Phi(D_i)\\&\le(t_i+1)+(1-t_i)\end{aligned}\end{array}
$$

<a id="b35"></a>

= 2.

<a id="b36"></a>

If counter starts at 0, Φ(D<sub>0</sub>) = 0.

<a id="b37"></a>

Therefore, amortized cost of n operations = O(n).
