# Sorting in linear time

Source pages 172–177 · [中文](../zh/clrs-sup-2-l-8-3.md) · [目录](../目录.md)

<a id="b0"></a>

Non-comparison sorts.

<a id="b1"></a>

### Counting sort

[Textbook](clrs-8-2.md#b0)

<a id="b2"></a>

Depends on a <em>key assumption</em>: numbers to be sorted are integers in {0, 1, …, k}.

<a id="b3"></a>

<strong>Input:</strong> A\[1: n\], where A\[j\] ∈ {0, 1, …, k} for j = 1, 2, …, n. Array A and values n and k are given as parameters.

<a id="b4"></a>

<strong>Output:</strong> B\[1: n\], sorted.

<a id="b5"></a>

### Auxiliary storage: C\[0: k\]

<a id="b6"></a>

```
COUNTING-SORT(A, n, k)
  let B[1 : n] and C[0 : k] be new arrays
  for i = 0 to k
    C[i] = 0
  for j = 1 to n
    C[A[j]] = C[A[j]] + 1
  // C[i] now contains the number of elements equal to i.
  for i = 1 to k
    C[i] = C[i] + C[i − 1]
  // C[i] now contains the number of elements less than or equal to i.
  // Copy A to B, starting from the end of A.
  for j = n downto 1
    B[C[A[j]]] = A[j]
    C[A[j]] = C[A[j]] − 1 // to handle duplicate values
  return B
```

<a id="b7"></a>

Do an example for A = ⟨2<sub>1</sub>, 5<sub>1</sub>, 3<sub>1</sub>, 0<sub>1</sub>, 2<sub>2</sub>, 3<sub>2</sub>, 0<sub>2</sub>, 3<sub>3</sub>⟩. \[Subscripts show original order of equal keys in order to demonstrate stability.\]

<a id="b8"></a>

| i | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| C\[i\] after second <strong>for</strong> loop | 2 | 0 | 2 | 3 | 0 | 1 |
| C\[i\] after third <strong>for</strong> loop | 2 | 2 | 4 | 7 | 7 | 8 |

<a id="b9"></a>

Sorted output is ⟨0<sub>1</sub>, 0<sub>2</sub>, 2<sub>1</sub>, 2<sub>2</sub>, 3<sub>1</sub>, 3<sub>2</sub>, 3<sub>3</sub>, 5<sub>1</sub>⟩.

<a id="b10"></a>

<strong><em>Idea:</em></strong> After the third <strong>for</strong> loop, C\[i\] counts how many keys are less than or equal to i. If all elements are distinct, then an element with value i should go into B\[C\[i\]\]. But if elements are not distinct, by examining values in A in reverse order, the last <strong>for</strong> loop puts A\[j\] into B\[C\[A\[j\]\]\] and then decrements C\[A\[j\]\] so that the next time it finds element with the same value as A\[j\], that element goes into the position of B just before A\[j\].

> 校注　这里的 B\[i\] 应读作 B\[C\[i\]\]。即使所有键都不相同，键值 i 也未必等于它在有序输出中的位置 C\[i\]。

<a id="b11"></a>

[Exercise 8.2-4](clrs-8-2.md#b17) is to prove this loop invariant:

<a id="b12"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the last <strong>for</strong> loop, the last element in A with value i that has not yet been copied into B belongs in B\[C\[i\]\].

<a id="b13"></a>

Counting sort is <strong><em>stable</em></strong> (keys with same value appear in same order in output as they did in input) because of how the last loop works.

<a id="b14"></a>

#### Analysis

<a id="b15"></a>

Θ(n + k), which is Θ(n) if k = O(n).

<a id="b16"></a>

How big a k is practical?

<a id="b17"></a>

- Good for sorting 32-bit values? No.

<a id="b18"></a>

- 16-bit? Probably not.

<a id="b19"></a>

- 8-bit? Maybe, depending on n.

<a id="b20"></a>

- 4-bit? Probably (unless n is really small).

<a id="b21"></a>

Counting sort will be used in radix sort.

<a id="b22"></a>

### Radix sort

[Textbook](clrs-8-3.md#b0)

<a id="b23"></a>

How IBM made its money. IBM made punch card readers for census tabulation in early 1900’s. Card sorters worked on one column at a time. It’s the algorithm for using the machine that extends the technique to multi-column sorting. The human operator was part of the algorithm!

<a id="b24"></a>

<strong><em>Key idea:</em></strong> Sort <em>least</em> significant digits first.

<a id="b25"></a>

To sort d digits:

<a id="b26"></a>

```
RADIX-SORT(A, n, d)
  for i = 1 to d
    use a stable sort to sort array A[1 : n] on digit i
```

<a id="b27"></a>

#### Example

<a id="b28"></a>

| Input | → Sorted by ones | → Sorted by tens | → Sorted by hundreds |
| --- | --- | --- | --- |
| 326 | 69<mark>0</mark> | 7<mark>0</mark>4 | <mark>3</mark>26 |
| 453 | 75<mark>1</mark> | 6<mark>0</mark>8 | <mark>4</mark>35 |
| 608 | 45<mark>3</mark> | 3<mark>2</mark>6 | <mark>4</mark>53 |
| 835 | 70<mark>4</mark> | 8<mark>3</mark>5 | <mark>6</mark>08 |
| 751 | 83<mark>5</mark> | 4<mark>3</mark>5 | <mark>6</mark>90 |
| 435 | 43<mark>5</mark> | 7<mark>5</mark>1 | <mark>7</mark>04 |
| 704 | 32<mark>6</mark> | 4<mark>5</mark>3 | <mark>7</mark>51 |
| 690 | 60<mark>8</mark> | 6<mark>9</mark>0 | <mark>8</mark>35 |

<a id="b29"></a>

#### Correctness

<a id="b30"></a>

- Induction on number of passes (i in pseudocode).

<a id="b31"></a>

- Assume digits 1, 2, …, i − 1 are sorted.

<a id="b32"></a>

- Show that a stable sort on digit i leaves digits 1, …, i sorted:

<a id="b33"></a>

- If two digits in position i are different, ordering by position i is correct, and positions 1, …, i − 1 are irrelevant.

<a id="b34"></a>

- If two digits in position i are equal, the numbers are already in the right order (by inductive hypothesis). The stable sort on digit i leaves them in the right order.

<a id="b35"></a>

This argument shows why it’s so important to use a stable sort for intermediate sort.

<a id="b36"></a>

#### Analysis

<a id="b37"></a>

Assume that we use counting sort as the intermediate sort.

<a id="b38"></a>

- Θ(n + k) per pass (digits in range 0, …, k)

<a id="b39"></a>

- d passes

<a id="b40"></a>

- Θ(d(n + k)) total

<a id="b41"></a>

- If k = O(n), time = Θ(dn).

<a id="b42"></a>

How to break each key into digits?

<a id="b43"></a>

- n words.

<a id="b44"></a>

- b bits/word.

<a id="b45"></a>

- Break into r-bit digits. Have d = ⌈b/r⌉.

<a id="b46"></a>

- Use counting sort, k = 2<sup>r</sup> − 1.

<a id="b47"></a><a id="b48"></a>

Example: 32-bit words, 8-bit digits. b = 32, r = 8, d = ⌈32/8⌉ = 4, $k = 2^{8} - 1 = 255$.

<a id="b49"></a>

•

$$
\text{Time}=\Theta\left(\frac br(n+2^r)\right).
$$

<a id="b50"></a>

How to choose r? Balance b/r and n + 2<sup>r</sup>: decreasing r causes b/r to increase, but increasing r causes 2<sup>r</sup> to increase.

<a id="b51"></a>

If b &lt; ⌊lg n⌋, then choose r = b ⇒ (b/r)(n + 2<sup>r</sup>) = Θ(n), which is optimal.

<a id="b52"></a>

If b ≥ ⌊lg n⌋, then choosing r ≈ lg n gives Θ((b/ lg n)(n + n)) = Θ(bn/ lg n).

<a id="b53"></a>

- Choosing r &lt; lg n ⇒ b/r &gt; b/ lg n, and n + 2<sup>r</sup> term doesn’t improve.

<a id="b54"></a>

- Choosing r &gt; lg n ⇒ n + 2<sup>r</sup> term gets big. Example:

<a id="b55"></a>

$$
\begin{aligned}r=2\lg n\quad\Rightarrow\quad 2^r&=2^{2\lg n}\\&=(2^{\lg n})^2\\&=n^2.\end{aligned}
$$

<a id="b56"></a>

So, to sort 2<sup>16</sup> 32-bit numbers, use r = lg 2<sup>16</sup> = 16 bits. ⌈b/r⌉ = 2 passes.

<a id="b57"></a>

Compare radix sort to merge sort and quicksort:

<a id="b58"></a>

- 1 million (2<sup>20</sup>) 32-bit integers.

<a id="b59"></a>

- Radix sort: ⌈32/20⌉ = 2 passes.

<a id="b60"></a>

- Merge sort/quicksort: lg n = 20 passes.

<a id="b61"></a>

- Remember, though, that each radix sort “pass” is really 2 passes—one to take census, and one to move data.

<a id="b62"></a>

How does radix sort violate the ground rules for a comparison sort?

<a id="b63"></a>

- Using counting sort allows us to gain information about keys by means other than directly comparing two keys.

<a id="b64"></a>

- Used keys as array indices.

<a id="b65"></a>

### Bucket sort

[Textbook](clrs-8-4.md#b0)

<a id="b66"></a>

Assumes that the input is generated by a random process that distributes elements uniformly and independently over \[0, 1).

<a id="b67"></a>

#### Idea

<a id="b68"></a>

- Divide \[0, 1) into n equal-sized <em>buckets</em>.

<a id="b69"></a>

- Distribute the n input values into the buckets. \[Can implement the buckets with linked lists; see [Section 10.2](clrs-10-2.md).\]

<a id="b70"></a>

- Sort each bucket.

<a id="b71"></a>

- Then go through buckets in order, listing elements in each one.

<a id="b72"></a>

<strong>Input:</strong> A\[1: n\], where 0 ≤ A\[i\] &lt; 1 for all i.

<a id="b73"></a>

<strong>Auxiliary array:</strong> B\[0: n − 1\] of linked lists, each list initially empty.

<a id="b74"></a>

```
BUCKET-SORT(A, n)
  let B[0 : n − 1] be a new array
  for i = 0 to n − 1
    make B[i] an empty list
  for i = 1 to n
    insert A[i] into list B[⌊n ⋅ A[i]⌋]
  for i = 0 to n − 1
    sort list B[i] with insertion sort
  concatenate lists B[0], B[1], …, B[n − 1] together in order
  return the concatenated lists
```

<a id="b75"></a>

#### Example

<a id="b76"></a>

| i | $A[i]$ | j | $B[j]$ linked list |
| --- | --- | --- | --- |
| 1 | .78 | 0 | ∕ |
| 2 | .17 | 1 | → .12 → .17 ∕ |
| 3 | .39 | 2 | → .21 → .23 → .26 ∕ |
| 4 | .26 | 3 | → .39 ∕ |
| 5 | .72 | 4 | ∕ |
| 6 | .94 | 5 | ∕ |
| 7 | .21 | 6 | → .68 ∕ |
| 8 | .12 | 7 | → .72 → .78 ∕ |
| 9 | .23 | 8 | ∕ |
| 10 | .68 | 9 | → .94 ∕ |

<a id="b77"></a>

> \[The buckets are shown after each has been sorted. Slashes indicate the end of each bucket.\]

<a id="b78"></a>

#### Correctness

<a id="b79"></a>

Consider A\[i\], A\[j\]. Assume without loss of generality that A\[i\] ≤ A\[j\]. Then ⌊n ⋅ A\[i\]⌋ ≤ ⌊n ⋅ A\[j\]⌋. So A\[i\] is placed into the same bucket as A\[j\] or into a bucket with a lower index.

<a id="b80"></a>

- If same bucket, insertion sort fixes up.

<a id="b81"></a>

- If earlier bucket, concatenation of lists fixes up.

<a id="b82"></a>

#### Analysis

<a id="b83"></a>

- Relies on no bucket getting too many values.

<a id="b84"></a>

- All lines of algorithm except insertion sorting take Θ(n) altogether.

<a id="b85"></a>

- Intuitively, if each bucket gets a constant number of elements, it takes O(1) time to sort each bucket ⇒ O(n) sort time for all buckets.

<a id="b86"></a>

- We “expect” each bucket to have few elements, since the average is 1 element per bucket.

<a id="b87"></a>

- But we need to do a careful analysis.

<a id="b88"></a>

Define a random variable:

<a id="b89"></a>

n<sub>i</sub> = the number of elements placed in bucket B\[i\].

<a id="b90"></a>

Because insertion sort runs in quadratic time, bucket sort time is

<a id="b91"></a>

$$
T(n)=\Theta(n)+\sum^{n-1}_{i=0}O(n^{2}_{i}).
$$

<a id="b92"></a>

Take expectations of both sides:

<a id="b93"></a>

$$
\begin{aligned}\mathrm{E}[T(n)]&=\mathrm{E}\left[\Theta(n)+\sum_{i=0}^{n-1}O(n_i^2)\right]\\&=\Theta(n)+\sum_{i=0}^{n-1}\mathrm{E}\left[O(n_i^2)\right]&&\text{(linearity of expectation)}\\&=\Theta(n)+\sum_{i=0}^{n-1}O(\mathrm{E}\left[n_i^2\right])&&(\mathrm{E}[aX]=a\mathrm{E}[X])\end{aligned}
$$

<a id="b94"></a>

#### Claim

<a id="b95"></a>

$$
\mathrm E[n_i^2]=2-\frac1n,\qquad i=0,\ldots,n-1.
$$

<a id="b96"></a>

<strong><em>Proof of claim</em></strong> \[The proof of this claim is new in the fourth edition.\]

<a id="b97"></a>

View each n<sub>i</sub> as number of successes in n Bernoulli trials (see [Section C.4](clrs-c-4.md)). Success occurs when an element goes into bucket B\[i\].

<a id="b98"></a>

- Probability p of success: p = 1/n.

<a id="b99"></a>

- Probability q of failure: q = 1 − 1/n.

<a id="b100"></a>

Binomial distribution counts number of successes in n trials: E \[n<sub>i</sub>\] = np = n(1/n) = 1 and Var \[n<sub>i</sub>\] = npq = 1 − 1/n (see equations (C.41) and (C.44)). By equation (C.31):

<a id="b101"></a><a id="b102"></a>

$$
\begin{aligned}\mathrm{E}[n_i^2]&=\operatorname{Var}[n_i]+\mathrm{E}^2[n_i]\\&= \left(1 - \frac{1}{n}\right) + 1^{2}\end{aligned}
$$

<a id="b103"></a>

$$
=2-\frac{1}{n}
$$

(claim) ∎

<a id="b104"></a>

Therefore:

<a id="b105"></a>

$$
\begin{aligned}\mathrm E[T(n)]&=\Theta(n)+\sum_{i=0}^{n-1}O\left(2-\frac{1}{n}\right)\\&=\Theta(n)+O(n)\\&=\Theta(n)\end{aligned}
$$

<a id="b106"></a>

- Again, not a comparison sort. Used a function of key values to index into an array.

<a id="b107"></a>

- This is a <strong><em>probabilistic analysis</em></strong>—we used probability to analyze an algorithm whose running time depends on the distribution of inputs.

<a id="b108"></a>

- Different from a <strong><em>randomized algorithm</em></strong>, where we use randomization to <em>impose</em> a distribution.

<a id="b109"></a>

- With bucket sort, if the input isn’t drawn from a uniform distribution on \[0, 1), the algorithm is still correct, but might not run in Θ(n) time. It runs in linear time as long as the sum of squares of bucket sizes is Θ(n).
