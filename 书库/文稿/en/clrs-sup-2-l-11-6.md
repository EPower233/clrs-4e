# Practical considerations

Source pages 257–259 · [中文](../zh/clrs-sup-2-l-11-6.md) · [目录](../目录.md)

[Textbook](clrs-11-5.md#b0)

<a id="b0"></a>

Modern CPUs have features that affect hashing:

<a id="b1"></a>

<strong>Memory hierarchies: <em>Caches</em></strong> are small, fast memory units closer to where instructions execute. They are organized in <strong><em>cache lines</em></strong> of a specific size (e.g., 64 bytes) of contiguous bytes from main memory. It’s much faster to reuse a cache line than to fetch from main memory. Iterating through a cache line is relatively fast.

<a id="b2"></a>

<strong>Advanced instruction sets:</strong> Advanced primitives for encryption and cryptography can also be used to compute hash functions.

<a id="b3"></a>

### Linear probing

<a id="b4"></a>

Linear probing performs poorly in the standard RAM model, but it does well in the presence of hierarchical memory because successive probes are likely to be within the same cache line.

<a id="b5"></a>

### Deletion

<a id="b6"></a>

Don’t need to use the `DELETED` marker with linear probing—can actually delete an element from the hash table.

<a id="b7"></a>

Uses inverse of the hash function for linear probing: g(k, q) takes the key k and slot number q and returns the probe number for slot q when searching for key k:

<a id="b8"></a>

$$
\begin{aligned}&h(k,i)=q\Rightarrow g(k,q)=i.\\&\begin{aligned}h(k,i)&=(h_1(k)+i)\bmod m,\\g(k,q)&=(q-h_1(k))\bmod m.\end{aligned}\\&h(k,g(k,q))=q.\end{aligned}
$$

<a id="b9"></a>

```
LINEAR-PROBING-HASH-DELETE(T, q)
  while TRUE
    T[q] = NIL  // make slot q empty
    q′ = q  // starting point for search
    repeat
      q′ = (q′ + 1) mod m  // next slot number with linear probing
      k′ = T[q′]  // next key to try to move
      if k′ == NIL
        return  // return when an empty slot is found
    until g(k′, q) < g(k′, q′)  // was empty slot q probed before q′?
    T[q] = k′  // move k′ into slot q
    q = q′  // free up slot q′
```

<a id="b10"></a>

<strong><em>How it works:</em></strong> First, deletes the key in position q by setting T\[q\] to `NIL`. Then searches for a slot q′ containing a key that should be moved to the slot just vacated. The test g(k′, q) &lt; g(k′, q′) asks whether the key k′ in slot q′ needs to be moved to the previosly vacated slot q to preserve that k′ can be found.

<a id="b11"></a>

If g(k′, q) &lt; g(k′, q′), then when k′ was inserted, slot q was checked and found to be occupied, but now slot q is empty. Move k′ there and continue with q being the slot that k′ had been in.

<a id="b12"></a>

<strong><em>Example:</em></strong> m = 10, h<sub>1</sub>(k) = k mod 10. Left: After inserting, in order, 74, 43, 93, 18, 82, 38, 92. Right: After deleting 43 from slot 3. 93 moves up to slot 3, 92 moves up to slot 5 where 93 had been.

<a id="b13"></a>

| Slot | Before deletion | After deletion |
| --- | --- | --- |
| 0 |   |   |
| 1 |   |   |
| 2 | 82 | 82 |
| 3 | 43 | 93 |
| 4 | 74 | 74 |
| 5 | 93 | 92 |
| 6 | 92 |   |
| 7 |   |   |
| 8 | 18 | 18 |
| 9 | 38 | 38 |

<a id="b14"></a>

### Analysis of linear probing

<a id="b15"></a>

Linear probing exhibits <strong><em>primary clustering</em></strong>: long runs of occupied sequences build up. And long runs tend to get longer, since an empty slot preceded by i full slots gets filled next with probability (i + 1)/m. Result is that the average search and insertion times increase.

<a id="b16"></a>

Primary clustering slows things down in the RAM model, but it helps in hierarchical memory because searching stays in the same cache line for as long as possible.

<a id="b17"></a>

#### Theorem

<a id="b18"></a>

If h<sub>1</sub> is 5-independent and α ≤ 2/3, then it takes expected constant time to search for, insert, or delete a key in a hash table using linear probing. ∎

<a id="b19"></a>

> \[Proof omitted in the book and these notes.\]

<a id="b20"></a>

> \[The book contains a starred subsection on hash functions for hierarchical memory models. It is omitted from these notes.\]
