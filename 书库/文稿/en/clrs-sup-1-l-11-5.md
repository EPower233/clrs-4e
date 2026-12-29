# Open addressing

Source pages 120–126 · [中文](../zh/clrs-sup-1-l-11-5.md) · [目录](../目录.md)

[Textbook](clrs-11-4.md#b0)

<a id="b0"></a>

An alternative to chaining for handling collisions.

<a id="b1"></a>

#### Idea

<a id="b2"></a>

- Store all elements in the hash table itself.

<a id="b3"></a>

- Each slot contains either an element or `NIL`.

<a id="b4"></a>

- The hash table can fill up, but the load factor can never be &gt; 1.

<a id="b5"></a>

- How to handle collisions during insertion:

<a id="b6"></a>

- Determine the element’s “first-choice” location in the hash table.

<a id="b7"></a>

- If the first-choice location is unoccupied, put the element there.

<a id="b8"></a>

- Otherwise, determine the element’s “second-choice” location. If unoccupied, put the element there.

<a id="b9"></a>

- Otherwise, try the “third-choice” location. And so on, until an unoccupied location is found.

<a id="b10"></a>

- Different elements have different preference orders.

<a id="b11"></a>

- How to search:

<a id="b12"></a>

- Same idea as for insertion.

<a id="b13"></a>

- But upon finding an unoccupied slot in the hash table, conclude that the element being searched for is not present.

<a id="b14"></a>

- Open addressing avoids the pointers needed for chaining. You can use the extra space to make the hash table larger.

<a id="b15"></a>

More specifically, to search for key k:

<a id="b16"></a>

- Compute h(k) and examine slot h(k). Examining a slot is known as a <strong><em>probe</em></strong>.

<a id="b17"></a>

- If slot h(k) contains key k, the search is successful. If this slot contains `NIL`, the search is unsuccessful.

<a id="b18"></a>

- If slot h(k) contains a key that is not k, compute the index of some other slot, based on k and on which probe (count from 0: 0th, 1st, 2nd, etc.).

<a id="b19"></a>

- Keep probing until either find key k (successful search) or find a slot holding `NIL` (unsuccessful search).

<a id="b20"></a>

- Need the sequence of slots probed to be a permutation of the slot numbers ⟨0, 1, …, m − 1⟩ (so that all slots are examined if necessary, and so that no slot is examined more than once).

<a id="b21"></a>

$$
\bullet\quad\text{Thus, the hash function is }h:U\times\underbrace{\{0,1,\ldots,m-1\}}_{\text{probe number}}\to\underbrace{\{0,1,\ldots,m-1\}}_{\text{slot number}}.
$$

<a id="b22"></a>

- The requirement that the sequence of slots be a permutation of ⟨0, 1, …, m − 1⟩ is equivalent to requiring that the <strong><em>probe sequence</em></strong> ⟨h(k, 0), h(k, 1), …, h(k, m − 1)⟩ be a permutation of ⟨0, 1, …, m − 1⟩.

<a id="b23"></a>

- To insert, act as though searching, and insert at the first `NIL` slot encountered.

<a id="b24"></a>

#### Pseudocode for insertion

<a id="b25"></a>

`HASH-INSERT` either returns the slot number where the new key k goes or flags an error because the table is full.

<a id="b26"></a>

```
HASH-INSERT(T, k)
  i = 0
  repeat
    q = h(k, i)
    if T[q] == NIL
      T[q] = k
      return q
    else i = i + 1
  until i == m
  error “hash table overflow”
```

<a id="b27"></a>

#### Pseudocode for searching

<a id="b28"></a>

`HASH-SEARCH` returns either the slot number where the key k resides or `NIL` if key k is not in the table.

<a id="b29"></a>

```
HASH-SEARCH(T, k)
  i = 0
  repeat
    q = h(k, i)
    if T[q] == k
      return q
    i = i + 1
  until T[q] == NIL or i == m
  return NIL
```

<a id="b30"></a>

#### Deletion

<a id="b31"></a>

Cannot just put `NIL` into the slot containing the key to be deleted.

<a id="b32"></a>

- Suppose key k in slot q is inserted.

<a id="b33"></a>

- And suppose that sometime after inserting key k, key k′ was inserted into slot q′, and during this insertion slot q (which contained key k) was probed.

<a id="b34"></a>

- And suppose that key k was deleted by storing `NIL` into slot q.

<a id="b35"></a>

- And then a search for key k′ occurs.

<a id="b36"></a>

- The search would probe slot q <em>before</em> probing slot q′, which contains key k′.

<a id="b37"></a>

- Thus, the search would be unsuccessful, even though key k′ is in the table.

<a id="b38"></a>

<strong><em>Solution:</em></strong> Use a special value `DELETED` instead of `NIL` when marking a slot as empty during deletion.

<a id="b39"></a>

- Search should treat `DELETED` as though the slot holds a key that does not match the one being searched for.

<a id="b40"></a>

- Insertion should treat `DELETED` as though the slot were empty, so that it can be reused.

<a id="b41"></a>

The disadvantage of using `DELETED` is that now search time is no longer dependent on the load factor α.

<a id="b42"></a>

A simple special case of open addressing, called linear probing, avoids having to mark slots with `DELETED`. \[Deletion with linear probing will be covered later in this chapter.\]

<a id="b43"></a>

### How to compute probe sequences

<a id="b44"></a>

The ideal situation is <strong><em>independent uniform permutation hashing</em></strong> (also known as <strong><em>uniform hashing</em></strong>): each key is equally likely to have any of the m! permutations of ⟨0, 1, …, m − 1⟩ as its probe sequence. (This generalizes independent uniform hashing for a hash function that produces a whole probe sequence rather than just a single number.)

<a id="b45"></a>

It’s hard to implement true independent uniform permutation hashing. Instead, approximate it with techniques that at least guarantee that the probe sequence is a permutation of ⟨0, 1, …, m − 1⟩. None of these techniques can produce all m! probe sequences. Double hashing can generate at most m<sup>2</sup> probe sequences, and linear probing can generate only m. They will make use of <strong><em>auxiliary hash functions</em></strong>, which map U → {0, 1, …, m − 1}.

<a id="b46"></a>

#### Double hashing

<a id="b47"></a>

Uses auxiliary hash functions h<sub>1</sub>, h<sub>2</sub> and probe number i:

<a id="b48"></a>

$$
h(k,\allowbreak  i) = (h_{1}(k) + ih_{2}(k)) \bmod  m.
$$

<a id="b49"></a>

The first probe goes to slot h<sub>1</sub>(k) (because i starts at 0). Successive probes are offset from previous slots by h<sub>2</sub>(k) modulo m ⇒ the probe sequence depends on the key in two ways.

<a id="b50"></a>

<strong><em>Example:</em></strong> m = 13, h<sub>1</sub>(k) = k mod 13, h<sub>2</sub>(k) = 1 + (k mod 11), inserting key k = 14. First probe is to slot 1 (14 mod 13 = 1), which is occupied. Second probe is to slot 5 (((14 mod 13) +(1 +(14 mod 11))) mod 13 = (1 + 4) mod 13 = 5), which is occupied. Third probe is to slot 9 (offset from slot 5 by 4), which is free, so key 14 goes there.

<a id="b51"></a>

1 → 5 → 9

| Slot | Key | Next probe |
| --- | --- | --- |
| 0 |   |   |
| 1 | 79 | → 5 |
| 2 |   |   |
| 3 |   |   |
| 4 | 69 |   |
| 5 | 98 | → 9 |
| 6 |   |   |
| 7 | 72 |   |
| 8 |   |   |
| 9 | 14 |   |
| 10 |   |   |
| 11 | 50 |   |
| 12 |   |   |

<a id="b52"></a>

Must have h<sub>2</sub>(k) be relatively prime to m (no factors in common other than 1) in order to guarantee that the probe sequence is a full permutation of ⟨0, 1, …, m − 1⟩.

<a id="b53"></a>

- Could choose m to be a power of 2 and h<sub>2</sub> to always produce an odd number.

<a id="b54"></a>

- Could let m be prime and have 1 &lt; h<sub>2</sub>(k) &lt; m.

<a id="b55"></a>

<strong><em>Example:</em></strong> h<sub>1</sub>(k) = k mod m, h<sub>2</sub>(k) = 1 + (k mod m′) (as in the example above, with m = 13, m′ = 11).

<a id="b56"></a>

#### Linear probing

<a id="b57"></a>

Special case of double hashing.

<a id="b58"></a>

Given auxiliary hash function h′, the probe sequence starts at slot h′(k) and continues sequentially through the table, wrapping after slot m − 1 to slot 0.

<a id="b59"></a>

Given key k and probe number i (0 ≤ i &lt; m), h(k, i) = (h′(k) + i) mod m.

<a id="b60"></a>

The initial probe determines the entire sequence ⇒ only m possible sequences.

<a id="b61"></a>

> \[Will revisit linear probing later in the chapter and in these notes.\]

<a id="b62"></a>

### Analysis of open-address hashing

<a id="b63"></a>

#### Assumptions

<a id="b64"></a>

- Analysis is in terms of load factor α. Assume that the table never completely fills, so always have 0 ≤ n &lt; m ⇒ 0 ≤ α &lt; 1.

<a id="b65"></a>

- Assume independent uniform permutation hashing.

<a id="b66"></a>

- No deletion.

<a id="b67"></a>

- In a successful search, each key is equally likely to be searched for.

<a id="b68"></a>

#### Theorem

<a id="b69"></a>

The expected number of probes in an unsuccessful search is at most 1/(1 − α).

<a id="b70"></a>

<strong><em>Intuition behind the proof:</em></strong> The first probe always occurs. The first probe finds an occupied slot with probability (approximately) α, so that a second probe happens. With probability (approximately) α<sup>2</sup>, the first two slots are occupied, so that a third probe occurs. Get the geometric series 1 + α + α<sup>2</sup> + α<sup>3</sup> + ⋯ = 1/(1 − α) (since α &lt; 1).

<a id="b71"></a>

<strong><em>Proof</em></strong> Since the search is unsuccessful, every probe is to an occupied slot, except for the last probe, which is to an empty slot.

<a id="b72"></a>

Define random variable X = # of probes made in an unsuccessful search.

<a id="b73"></a>

Define events A<sub>i</sub>, for i = 1, 2, …, to be the event that there is an ith probe and that it’s to an occupied slot.

<a id="b74"></a>

X ≥ i if and only if probes 1, 2, …, i − 1 are made and are to occupied slots ⇒

<a id="b75"></a>

$$
\Pr  \{ X \ge  i\}  = \Pr  \{ A_{1} ∩ A_{2} ∩ \cdots  ∩ A_{i -1}\} .
$$

<a id="b76"></a>

By [Exercise C.2-5](clrs-c-2.md#b62),

<a id="b77"></a>

$$
\begin{aligned}\Pr\{A_1\cap A_2\cap\cdots\cap A_{i-1}\}&=\Pr\{A_1\}\cdot\Pr\{A_2\mid A_1\}\cdot\Pr\{A_3\mid A_1\cap A_2\}\cdots\\&\qquad\Pr\{A_{i-1}\mid A_1\cap A_2\cap\cdots\cap A_{i-2}\}.\end{aligned}
$$

<a id="b78"></a>

#### Claim

<a id="b79"></a>

Pr {A<sub>j</sub> | A<sub>1</sub> ∩ A<sub>2</sub> ∩ ⋯ ∩ A<sub>j −1</sub>} = (n − j + 1)/(m − j + 1). Boundary case: j = 1

<a id="b80"></a>

$$
⇒ \Pr \{ A_{1}\} = \frac{n}{m} .
$$

<a id="b81"></a>

<strong><em>Proof of claim</em></strong> For the boundary case j = 1, there are n stored keys and m slots, so the probability that the first probe is to an occupied slot is n/m.

<a id="b82"></a>

Given that j − 1 probes were made, all to occupied slots, the assumption of independent uniform permutation hashing says that the probe sequence is a permutation of ⟨0, 1, …, m − 1⟩, which in turn implies that the next probe is to a slot that has not yet been probed. There are m − j + 1 slots remaining, n − j + 1 of which are occupied. Thus, the probability that the j th probe is to an occupied slot is (n − j + 1)/(m − j + 1). (claim) ∎

<a id="b83"></a>

Using this claim,

<a id="b84"></a>

$$
\Pr\{X\ge i\}=\underbrace{\frac{n}{m}\cdot\frac{n-1}{m-1}\cdot\frac{n-2}{m-2}\cdots\frac{n-i+2}{m-i+2}}.
$$

<a id="b85"></a>

i − 1 factors

<a id="b86"></a>

n &lt; m ⇒ (n − j)/(m − j) ≤ n/m for j ≥ 0, which implies

<a id="b87"></a>

$$
\begin{aligned}\Pr\{X\ge i\}&\le\left(\frac nm\right)^{i-1}\\&=\alpha^{i-1}.\end{aligned}
$$

<a id="b88"></a>

By equation (C.28),

<a id="b89"></a>

$$
\begin{aligned}\mathrm{E}[X]&=\sum_{i=1}^\infty\Pr\{X\ge i\}\\&=\sum_{i=1}^{n+1}\Pr\{X\ge i\}+\sum_{i>n+1}\Pr\{X\ge i\}\\&\qquad\qquad(\text{the }(n+1)\text{st probe must be to an empty slot})\\&\le\sum_{i=1}^\infty\alpha^{i-1}+0\\&=\sum_{i=0}^\infty\alpha^i\end{aligned}
$$

<a id="b90"></a>

$$
=\frac{1}{1-\alpha}.
$$

(theorem) ∎

<a id="b91"></a>

#### Interpretation

<a id="b92"></a>

If α is constant, an unsuccessful search takes O(1) time.

<a id="b93"></a>

- If α = 0.5, then an unsuccessful search takes an average of 1/(1 − 0.5) = 2 probes.

<a id="b94"></a>

- If α = 0.9, takes an average of 1/(1 − 0.9) = 10 probes.

<a id="b95"></a>

#### Corollary

<a id="b96"></a>

The expected number of probes to insert is at most 1/(1 − α).

<a id="b97"></a>

<strong><em>Proof</em></strong> Since there is no deletion, insertion uses the same probe sequence as an unsuccessful search. ∎

<a id="b98"></a>

#### Theorem

<a id="b99"></a>

The expected number of probes in a successful search is at most $\frac{1}{\alpha}\ln\frac{1}{1-\alpha}$.

<a id="b100"></a>

<strong><em>Proof</em></strong> A successful search for key k follows the same probe sequence as when key k was inserted.

<a id="b101"></a>

By the previous corollary, if k was the (i + 1)st key inserted, then α equaled i/m at the time. Thus, the expected number of probes made in a search for k is at most

<a id="b102"></a>

$$
\frac{1}{\left(1 - \frac{i}{m}\right)} = \frac{m}{(m - i)} .
$$

<a id="b103"></a>

That was assuming that k was the (i + 1)st key inserted. We need to average over all n keys:

<a id="b104"></a>

$$
\frac1n\sum_{i=0}^{n-1}\frac{m}{m-i}=\frac{m}{n}\sum_{i=0}^{n-1}\frac{1}{m-i}
$$

<a id="b105"></a>

$$
\begin{aligned}&=\frac1\alpha\sum_{k=m-n+1}^{m}\frac1k\\&\le\frac1\alpha\int_{m-n}^{m}\left(\frac{1}{x}\right)\,dx\qquad\text{(by inequality (A.19))}\\&=\frac1\alpha\ln\frac m{m-n}\\&=\frac1\alpha\ln\frac{1}{1-\alpha}\qquad\qquad\qquad\qquad\blacksquare\end{aligned}
$$
