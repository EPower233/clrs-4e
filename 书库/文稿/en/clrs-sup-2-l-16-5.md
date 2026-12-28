# Dynamic tables

Source pages 422–428 · [中文](../zh/clrs-sup-2-l-16-5.md) · [目录](../目录.md)

<a id="b0"></a>

A nice use of amortized analysis.

<a id="b1"></a>

### Scenario

<a id="b2"></a>

- Have a table—maybe a hash table.

<a id="b3"></a>

- Don’t know in advance how many objects will be stored in it.

<a id="b4"></a>

- When it fills, must reallocate with a larger size, copying all objects into the new, larger table.

<a id="b5"></a>

- When it gets sufficiently small, <em>might</em> want to reallocate with a smaller size.

<a id="b6"></a>

Details of table organization not important.

<a id="b7"></a>

### Goals

<a id="b8"></a>

1\. O(1) amortized time per operation.

<a id="b9"></a>

2\. Unused space always ≤ constant fraction of allocated space.

<a id="b10"></a>

<strong><em>Load factor</em></strong> α = <em>num</em>/size, where <em>num</em> = # items stored, size = allocated size.

<a id="b11"></a>

If size = 0, then <em>num</em> = 0. Call α = 1.

<a id="b12"></a>

Never allow α &gt; 1.

<a id="b13"></a>

Keep α &gt; a constant fraction ⇒ goal (2).

<a id="b14"></a>

### Table expansion

<a id="b15"></a>

Consider only insertion.

<a id="b16"></a>

- When the table becomes full, double its size and reinsert all existing items.

<a id="b17"></a>

- Guarantees that α ≥ 1/2.

<a id="b18"></a>

- Each time an item is inserted into a table, it’s an <strong><em>elementary insertion</em></strong>.

<a id="b19"></a>

```
TABLE-INSERT(T, x)
  if T.size == 0
    allocate T.table with 1 slot
    T.size = 1
  if T.num == T.size  // expand?
    allocate new-table with 2 ⋅ T.size slots
    insert all items in T.table into new-table  // T.num elem insertions
    free T.table
    T.table = new-table
    T.size = 2 ⋅ T.size
  insert x into T.table  // 1 elem insertion
  T.num = T.num + 1
```

<a id="b20"></a>

Initially, T.num = T.size = 0.

<a id="b21"></a>

#### Running time

<a id="b22"></a>

Charge 1 per elementary insertion. Count only elementary insertions, since all other costs together are constant per call.

<a id="b23"></a>

c<sub>i</sub> = actual cost of ith operation

<a id="b24"></a>

- If not full, c<sub>i</sub> = 1.

<a id="b25"></a>

- If full, have i − 1 items in the table at the start of the ith operation. Have to copy all i − 1 existing items, then insert ith item ⇒ c<sub>i</sub> = i.

<a id="b26"></a>

n operations ⇒ c<sub>i</sub> = O(n) ⇒ O(n<sup>2</sup>) time for n operations.

<a id="b27"></a>

Of course, not every operation triggers an expansion:

<a id="b28"></a>

$$
c_i=\begin{cases}i&\text{if }i-1\text{ is exact power of }2,\\1&\text{otherwise}.\end{cases}
$$

<a id="b29"></a>

$$
\begin{aligned}\text{Total cost}&=\sum_{i=1}^n c_i\\&\le n+\sum_{j=0}^{\lfloor\lg n\rfloor}2^j\\&=n+\frac{2^{\lfloor\lg n\rfloor+1}-1}{2-1}\\&<n+2n\end{aligned}
$$

<a id="b30"></a>

= 3n

<a id="b31"></a>

Therefore, <strong>aggregate analysis</strong> says amortized cost per operation = 3.

<a id="b32"></a>

### Accounting method

<a id="b33"></a>

Charge $3 per insertion of x.

<a id="b34"></a>

- $1 pays for x’s insertion.

<a id="b35"></a>

- $1 pays for x to be moved in the future.

<a id="b36"></a>

- $1 pays for some other item to be moved.

<a id="b37"></a>

Suppose the table has just expanded, size = <em>num</em> = m just before the expansion, and size = 2m and <em>num</em> = m just after the expansion. The next expansion occurs when size = <em>num</em> = 2m.

<a id="b38"></a>

- Assume that the expansion used up all the credit, so that there’s no credit stored after the expansion.

<a id="b39"></a>

- Will expand again after another m insertions.

<a id="b40"></a>

- Each insertion will put $1 on one of the m items that were in the table just after expansion and will put $1 on the item inserted.

<a id="b41"></a>

- Have $2m of credit by next expansion, when there are 2m items to move. Just enough to pay for the expansion, with no credit left over!

<a id="b42"></a>

<strong><em>Example:</em></strong> Table with size = 8 and <em>num</em> = 4, so that it has no stored credit.

<a id="b43"></a>

<table><tbody><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor">$1</td><td colspan="8" aria-hidden="true" style="border:0;background:var(--page)"></td></tr><tr><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .13em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td><td style="padding:.28em;min-width:1.9em;height:2.2em;text-align:center;box-shadow:inset 0 0 0 .025em currentColor"></td></tr></tbody></table>

<a id="b44"></a>

> \[A slot has an item stored in it only if it is drawn with a heavy outline.\]

<a id="b45"></a>

Each insertion costs $1, puts $1 on the item just inserted, and puts $1 on some other item. By the time table fills (<em>num</em> = size = 8), each item has $1 stored on it ⇒ enough to pay to reinsert all the items after doubling the table size.

<a id="b46"></a>

### Potential method

<a id="b47"></a>

Think of potential being 0 just after an expansion—when <em>num</em> = size/2. (Just as the accounting method had no stored credit just after an expansion.)

<a id="b48"></a>

As elementary insertions occur, the table needs to build enough potential to pay to reinsert all the items at the next expansion. The next expansion occurs when <em>num</em> = size, which is after size/2 insertions. The potential needs to be <em>size</em> at that time. ⇒ Over size/2 insertions, potential needs to go from 0 to <em>size</em>. ⇒ Potential increase per insertion is

<a id="b49"></a>

$$
\frac{\mathit{size}}{\mathit{size}/2}=2.
$$

<a id="b50"></a>

Use the potential function

<a id="b51"></a>

Φ(T) = 2(T.num − T.size/2).

<a id="b52"></a>

> \[Since the potential is defined on a table T, now using attribute notation: T.num and T.size instead of just <em>num</em> and <em>size</em>.\]

<a id="b53"></a>

The potential equals 0 just after expansion, when T.num = T.size/2. The potential equals T.size when the table fills, when T.num = T.size.

<a id="b54"></a>

Initial potential is 0, and the potential is always nonnegative ⇒ sum of the amortized costs gives an upper bound on the sum of the actual costs.

<a id="b55"></a>

> \[Previous editions of the text used the potential function Φ(T) = 2 ⋅ T.num − T.size, which works out the same as above. It’s more convenient to think of how far T.num is from T.size/2 when building up potential, which is why we use the version above in the fourth edition.\]

<a id="b56"></a>

Φ<sub>i</sub> = potential after the ith operation ,

<a id="b57"></a>

ΔΦ<sub>i</sub> = change in potential due to the ith operation ,

<a id="b58"></a>

$$
\hat{c}_{i}=c_{i}+\Delta\Phi_{i}.
$$

<a id="b59"></a>

#### When the i th insertion does not trigger expansion

<a id="b60"></a>

<math style="font-family:Cambria Math,math;font-size:1em"><msub><mi>c</mi><mi>i</mi></msub><mo>=</mo><mn>1</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mspace width=".22em"></mspace><mtext>and</mtext><mspace width=".15em"></mspace><mi mathvariant="normal">Δ</mi><msub><mi mathvariant="normal">Φ</mi><mi>i</mi></msub><mo>=</mo><mn>2</mn></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">⇒</mo><msub><mover accent="true"><mi>c</mi><mo>^</mo></mover><mi>i</mi></msub><mo>=</mo><msub><mi>c</mi><mi>i</mi></msub><mo>+</mo><mi mathvariant="normal">Δ</mi><msub><mi mathvariant="normal">Φ</mi><mi>i</mi></msub></math><math style="font-family:Cambria Math,math;font-size:1em"><mo form="infix">=</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>=</mo><mn>3</mn><mo>.</mo></math>

<a id="b61"></a>

#### When the i th insertion triggers an expansion

<a id="b62"></a>

<em>num</em><sub>i</sub> = number of items in the table after the ith operation ,

<a id="b63"></a>

size<sub>i</sub> = size of the table after the ith operation .

<a id="b64"></a>

Before insertion: size<sub>i −1</sub> = <em>num</em><sub>i −1</sub> = i − 1 ⇒

<a id="b65"></a>

Φ<sub>i −1</sub> = 2(size<sub>i −1</sub> − size<sub>i −1</sub>/2)

<a id="b66"></a>

= size<sub>i −1</sub>

<a id="b67"></a>

= i − 1.

<a id="b68"></a>

After expansion: Φ = 0. After inserting the new item: Φ = 2.

<a id="b69"></a>

⇒ ΔΦ<sub>i</sub> = 2 − (i − 1) = 3 − i.

<a id="b70"></a>

Actual cost c<sub>i</sub> = i (i − 1 reinsertions + 1 insertion of new item) ⇒ amortized cost is

<a id="b71"></a>

$$
\begin{aligned}\hat{c}_{i}&=c_{i}+\Delta\Phi_{i}\\&=i+(3-i)\end{aligned}
$$

<a id="b72"></a>

= 3,

<a id="b73"></a>

so that the amortized cost of an insertion is O(1).

<a id="b74"></a>

> \[Figure showing size<sub>i</sub> (dashed line), <em>num</em><sub>i</sub> (thin solid line), and Φ<sub>i</sub> (thicker solid line. You might instead want to project [Figure 16.4](clrs-16-4.md#b31), available with all the figures in the text on the MIT Press website for the book.\]

<a id="b75"></a>

![Diagram from Dynamic tables](../../assets/supfig/c074.svg)

<a id="b76"></a>

### Table expansion and contraction

<a id="b77"></a>

Now supporting both insertion and deletion from the table.

<a id="b78"></a>

Want to limit wasted space in the table ⇒ contract the table when the load factor becomes too small. Allocate a new, smaller table and copy over the items.

<a id="b79"></a>

#### Requirements:

<a id="b80"></a>

- Bound the load factor from above by 1 and from below by some positive constant (we’ll use 1/4).

<a id="b81"></a>

- Bound the amortized cost of insertion and deletion by a constant.

<a id="b82"></a>

Actual cost of an operation is the number of elementary insertions or deletions.

<a id="b83"></a>

<strong><em>Bad approach:</em></strong> Since doubling the table size when it becomes full, try halving the size when the load factor drops below 1/2. This strategy can cause the amortized costs to be high:

<a id="b84"></a>

- Perform n operations on a table of size n/2, n is a power of 2.

<a id="b85"></a>

- The first n/2 are insertions. Total cost is Θ(n). Now have <em>num</em> = size = n/2.

<a id="b86"></a>

- The second n/2 operations are the sequence

<a id="b87"></a>

insert, delete, delete, insert, insert, delete, delete, insert, insert, ....

<a id="b88"></a>

- The first insertion in the sequence triggers an expansion. The second deletion triggers a contraction. Each pair of insertions then triggers an expansion, and each pair of deletions triggers a contraction.

<a id="b89"></a>

- Cost of each expansion or contraction is Θ(n), and there are Θ(n) of them ⇒ total cost is Θ(n<sup>2</sup>) ⇒ amortized cost of each operation is Θ(n), not constant.

<a id="b90"></a>

- The flaw in the strategy is that after expansion, not enough deletions occur to pay for a contraction. And after contraction, not enough insertions occur to pay for expansion.

<a id="b91"></a>

<strong><em>Solution:</em></strong> Allow the load factor to drop below 1/2, down to 1/4. Halve the table size when deletion causes the load factor to drop below 1/4 (instead of below 1/2) ⇒ load factor bounded from below by 1/4.

<a id="b92"></a>

<strong><em>Idea:</em></strong> An expansion or contraction should deplete all the built-up potential so that immediately after expansion or contraction, the load factor is 1/2 and the potential is 0.

<a id="b93"></a>

| $T.\mathit{num}$ | Span | $\alpha$ | $\Phi$ | $\Delta\Phi$ per operation |
| --- | --- | --- | --- | --- |
| $T.\mathit{size}$ |   | 1 | $T.\mathit{size}$ |   |
|   | $\updownarrow\ T.\mathit{size}/2$ |   |   | ↑ +2 per insertion<br>↓ −2 per deletion |
| $T.\mathit{size}/2$ |   | 1/2 | 0 |   |
|   | $\updownarrow\ T.\mathit{size}/4$ |   |   | ↑ −1 per insertion<br>↓ +1 per deletion |
| $T.\mathit{size}/4$ |   | 1/4 | $T.\mathit{size}/4$ |   |
|   | ╳ |   |   |   |
| 0 |   |   |   |   |

<a id="b94"></a>

As the load factor moves away from 1/2, the potential builds up to pay for copying all the items ⇒ the potential needs to increase to <em>num</em> by the time the load factor reaches either 1 or 1/4.

<a id="b95"></a>

#### How to design the potential function

<a id="b96"></a>

<strong><em>When the load factor is</em></strong> ≥ 1/2<strong><em>:</em></strong> Use the same potential function as for insertion only: Φ(T) = 2(T.num − T.size/2). Each insertion increases the potential by 2, and each deletion decreases the potential by 2.

<a id="b97"></a>

<strong><em>When the load factor is</em></strong> &lt; 1/2 <strong><em>(but always</em></strong> ≥ 1/4<strong><em>):</em></strong> Need size/4 deletions to get the load factor from 1/2 down to 1/4. The potential needs to be size/4 to pay for the size/4 reinsertions ⇒ potential increase per deletion (but only when load factor &lt; 1/2) is

<a id="b98"></a>

$$
\frac{\mathit{size}/4}{\mathit{size}/4}=1.
$$

<a id="b99"></a>

And when the load factor is &lt; 1/2, each insertion should decrease the potential by 1. For 1/4 ≤ α &lt; 1/2, use the potential function

<a id="b100"></a>

Φ(T) = T.size/2 − T.num.

<a id="b101"></a>

Each deletion increases the potential by 1, and each insertion decreases the potential by 1.

<a id="b102"></a>

#### Overall potential function:

<a id="b103"></a>

$$
\Phi(T)=\begin{cases}2(T.\mathit{num}-T.\mathit{size}/2)&\text{if }\alpha(T)\ge 1/2,\\T.\mathit{size}/2-T.\mathit{num}&\text{if }\alpha(T)<1/2.\end{cases}
$$

<a id="b104"></a>

<strong><em>Initially:</em></strong> <em>num</em><sub>0</sub> = 0, size<sub>0</sub> = 0, Φ<sub>0</sub> = 0.

<a id="b105"></a>

#### When no expansion or contraction occurs and the load factor does not cross 1/2

<a id="b106"></a>

Actual cost c<sub>i</sub> = 1. Amortized cost ĉ<sub>i</sub> = c<sub>i</sub> + ΔΦ<sub>i</sub>.

<a id="b107"></a>

- Insertion when α<sub>i −1</sub> ≥ 1/2: ΔΦ<sub>i</sub> = 2 ⇒ĉ<sub>i</sub> = 1 + 2 = 3.

<a id="b108"></a>

- Deletion when α<sub>i</sub> ≥ 1/2: ΔΦ = −2 ⇒ĉ<sub>i</sub> = 1 − 2 = −1.

<a id="b109"></a>

- Insertion when α<sub>i</sub> &lt; 1/2: ΔΦ = −1 ⇒ĉ<sub>i</sub> = 1 − 1 = 0.

<a id="b110"></a>

- Deletion when α<sub>i −1</sub> &lt; 1/2: ΔΦ = 1 ⇒ĉ<sub>i</sub> = 1 + 1 = 2.

<a id="b111"></a>

#### When expansion or contraction occurs

<a id="b112"></a>

An insertion that causes expansion is the same as when the only operation was insertion: ĉ<sub>i</sub> = 3.

<a id="b113"></a>

<strong><em>For a deletion that causes contraction:</em></strong> <em>num</em><sub>i −1</sub> = size<sub>i −1</sub>/4 beforehand ⇒

<a id="b114"></a>

Φ<sub>i −1</sub> = size<sub>i −1</sub>/2 − <em>num</em><sub>i −1</sub>

<a id="b115"></a>

= size<sub>i −1</sub>/2 − size<sub>i −1</sub>/4

<a id="b116"></a>

= size<sub>i −1</sub>/4.

<a id="b117"></a>

Then the item is deleted, then <em>num</em><sub>i</sub> = size/2 − 1 ⇒ α<sub>i</sub> &lt; 1/2 ⇒

<a id="b118"></a>

Φ<sub>i</sub> = size<sub>i</sub>/2 − <em>num</em><sub>i</sub>

<a id="b119"></a>

= 1

<a id="b120"></a>

⇒ ΔΦ<sub>i</sub> = 1 − size<sub>i −1</sub>/4. Actual cost c<sub>i</sub> = size<sub>i −1</sub>/4, for deleting 1 item and copying size<sub>i −1</sub>/4 − 1 items ⇒

<a id="b121"></a>

$$
\hat{c}_{i}=c_{i}+\Delta\Phi_{i}
$$

<a id="b122"></a>

= size<sub>i −1</sub>/4 + (1 − size<sub>i −1</sub>/4)

<a id="b123"></a>

= 1.

<a id="b124"></a>

#### When the load factor crosses 1/2

<a id="b125"></a>

<strong><em>Deletion:</em></strong> <em>num</em><sub>i −1</sub> = size<sub>i −1</sub>/2 and α<sub>i −1</sub> = 1/2 before. <em>num</em><sub>i</sub> = size<sub>i</sub>/2 − 1 and α<sub>i</sub> &lt; 1/2 after.

<a id="b126"></a>

α<sub>i −1</sub> = 1/2 ⇒ Φ<sub>i −1</sub> = 0.

<a id="b127"></a>

α<sub>i</sub> &lt; 1/2 ⇒ Φ<sub>i</sub> = size<sub>i</sub>/2 − <em>num</em><sub>i</sub> = 1. Therefore, ΔΦ<sub>i</sub> = 1 − 0 = 1. No contraction occurs ⇒ c<sub>i</sub> = 1

<a id="b128"></a>

$$
\Rightarrow\hat{c}_{i}=1+1=2.
$$

<a id="b129"></a>

<strong><em>Insertion:</em></strong> When the load factor goes from below 1/2 to 1/2, ΔΦ<sub>i</sub> is the opposite for the case of deletion ⇒ ΔΦ = −1. Actual cost c<sub>i</sub> = 1

<a id="b130"></a>

$$
\Rightarrow\hat{c}_{i}=1-1=0.
$$

<a id="b131"></a>

#### Summary

<a id="b132"></a>

In each case, the amortized cost of insertion or deletion is bounded by a constant ⇒ actual time for any sequence of n operations is O(n).
