# Hash tables

Source pages 241–246 · [中文](../zh/clrs-sup-2-l-11-3.md) · [目录](../目录.md)

[Textbook](clrs-11-2.md#b0)

<a id="b0"></a>

The problem with direct addressing is if the universe U is large, storing a table of size |U | may be impractical or impossible.

<a id="b1"></a>

Often, the set K of keys actually stored is small, compared to U, so that most of the space allocated for T is wasted.

<a id="b2"></a>

- When K is much smaller than U, a hash table requires much less space than a direct-address table.

<a id="b3"></a>

- Can reduce storage requirements to Θ(|K|).

<a id="b4"></a>

- Can still get O(1) search time, but in the <em>average case</em>, not the <em>worst case</em>.

<a id="b5"></a>

#### Idea

<a id="b6"></a>

Instead of storing an element with key k in slot k, use a function h and store the element in slot h(k).

<a id="b7"></a>

- We call h a <strong><em>hash function</em></strong> and T a <strong><em>hash table</em></strong>.

<a id="b8"></a>

- h: U → {0, 1, …, m − 1}, so that h(k) is a legal slot number in T.

<a id="b9"></a>

- We say that k <strong><em>hashes</em></strong> to slot h(k).

<a id="b10"></a>

#### Collision

<a id="b11"></a>

When two or more keys hash to the same slot.

<a id="b12"></a>

- Can happen when there are more possible keys than slots (|U | &gt; m).

<a id="b13"></a>

- For a given set K of keys with |K| ≤ m, may or may not happen. Definitely happens if |K| &gt; m.

<a id="b14"></a>

- Therefore, must be prepared to handle collisions in all cases.

<a id="b15"></a>

- Use two methods: chaining and open addressing. We’ll examine both.

<a id="b16"></a>

#### Independent uniform hashing

<a id="b17"></a>

- Ideally, h(k) would be randomly and independently chosen uniformly from {0, 1, …, m − 1}. Once h(k) is chosen, each subsequent evalution of h(k) must yield the same result.

<a id="b18"></a>

- Such an idea hash function is an <strong><em>independent uniform hash function</em></strong>, or <strong><em>ran</em><em>dom oracle</em></strong>.

<a id="b19"></a>

- It’s an ideal theoretical abstraction. Cannot be reasonably implemented in practice. Use it to analyze hashing behavior, and find practical approximations to the ideal.

<a id="b20"></a>

### Collision resolution by chaining

<a id="b21"></a>

Like a nonrecursive type of divide-and-conquer: use the hash function to divide the n elements randomly into m subsets, each with approximately |n/m| elements. Manage each subset independently as a linked list.

<a id="b22"></a>

![Diagram from Hash tables](../../assets/supfig/c033.svg)

<a id="b23"></a>

> \[This figure shows singly linked lists. If needed to delete elements, it’s better to use doubly linked lists.\]

<a id="b24"></a>

- Slot j contains a pointer to the head of the list of all stored elements that hash to j \[or to the sentinel if using a circular, doubly linked list with a sentinel\],

<a id="b25"></a>

- If there are no such elements, slot j contains `NIL`.

<a id="b26"></a>

How to implement dictionary operations with chaining:

<a id="b27"></a>

- <strong><em>Insertion:</em></strong>

<a id="b28"></a>

```
CHAINED-HASH-INSERT(T, x)
  LIST-PREPEND(T[h(x.key)], x)
```

<a id="b29"></a>

- Worst-case running time is O(1).

<a id="b30"></a>

- Assumes that the element being inserted isn’t already in the list.

<a id="b31"></a>

- It would take an additional search to check if it was already inserted.

<a id="b32"></a>

- <strong><em>Search:</em></strong>

<a id="b33"></a>

```
CHAINED-HASH-SEARCH(T, k)
  return LIST-SEARCH(T[h(k)], k)
```

<a id="b34"></a>

Worst-case running time is proportional to the length of the list of elements in slot h(k).

<a id="b35"></a>

- <strong><em>Deletion:</em></strong>

<a id="b36"></a>

```
CHAINED-HASH-DELETE(T, x)
  LIST-DELETE(T[h(x.key)], x)
```

<a id="b37"></a>

- Given pointer x to the element to delete, so no search is needed to find this element.

<a id="b38"></a>

- Worst-case running time is O(1) time if the lists are doubly linked.

<a id="b39"></a>

- If the lists are singly linked, then deletion takes as long as searching, because need to find x’s predecessor in its list in order to correctly update <em>next</em> pointers.

<a id="b40"></a>

### Analysis of hashing with chaining

<a id="b41"></a>

Given a key, how long does it take to find an element with that key, or to determine that there is no element with that key?

<a id="b42"></a>

- Analysis is in terms of the <strong><em>load factor</em></strong> α = n/m:

<a id="b43"></a>

- n = # of elements in the table.

<a id="b44"></a>

- m = # of slots in the table = # of (possibly empty) linked lists.

<a id="b45"></a>

- Load factor is average number of elements per linked list.

<a id="b46"></a>

- Can have α &lt; 1, α = 1, or α &gt; 1.

<a id="b47"></a>

- Worst case is when all n keys hash to the same slot ⇒ get a single list of length n ⇒ worst-case time to search is Θ(n), plus time to compute hash function.

<a id="b48"></a>

- Average case depends on how well the hash function distributes the keys among the slots.

<a id="b49"></a>

Focus on average-case performance of hashing with chaining.

<a id="b50"></a>

- Assume <strong><em>independent uniform hashing</em></strong>: any given element is equally likely to hash into any of the m slots, independent of where any other elements hash to.

<a id="b51"></a>

- Independent uniform hashing is <strong><em>universal</em></strong>: probability that any two distinct keys collide is 1/m.

<a id="b52"></a>

- For j = 0, 1, …, m − 1, denote the length of list T\[j\] by n<sub>j</sub>, so that

<a id="b53"></a>

$$
n = n_{0} + n_{1} + \cdots  + n_{m-1} .
$$

<a id="b54"></a>

- Expected value of n<sub>j</sub> is E \[n<sub>j</sub>\] = α = n/m.

<a id="b55"></a>

- Assume that the hash function takes O(1) time to compute, so that the time required to search for the element with key k depends on the length n<sub>h(k)</sub> of the list T\[h(k)\].

<a id="b56"></a>

We consider two cases:

<a id="b57"></a>

- If the hash table contains no element with key k, then the search is unsuccessful.

<a id="b58"></a>

- If the hash table does contain an element with key k, then the search is successful.

<a id="b59"></a>

> \[In the theorem statements that follow, we omit the assumptions that we’re resolving collisions by chaining and that independent uniform hashing applies. The theorems in the book spell out these assumptions.\]

<a id="b60"></a>

#### Unsuccessful search

<a id="b61"></a>

#### Theorem

<a id="b62"></a>

An unsuccessful search takes average-case time Θ(1 + α).

<a id="b63"></a>

<strong><em>Proof</em></strong> Independent uniform hashing ⇒ any key not already in the table is equally likely to hash to any of the m slots.

<a id="b64"></a>

To search unsuccessfully for any key k, need to search to the end of list T\[h(k)\]. This list has expected length E \[n<sub>h(k)</sub>\] = α. Therefore, the expected number of elements examined in an unsuccessful search is α.

<a id="b65"></a>

Adding in the time to compute the hash function, the total time required is

<a id="b66"></a>

$$
\Theta (1 + \alpha ) .  \blacksquare
$$

<a id="b67"></a>

#### Successful search

<a id="b68"></a>

- The average-case time for a successful search is also Θ(1 + α).

<a id="b69"></a>

- The circumstances are slightly different from an unsuccessful search.

<a id="b70"></a>

- The probability that each list is searched is proportional to the number of elements it contains.

<a id="b71"></a>

#### Theorem

<a id="b72"></a>

A successful search takes expected time Θ(1 + α).

<a id="b73"></a>

<strong><em>Proof</em></strong> Assume that the element x being searched for is equally likely to be any of the n elements stored in the table.

<a id="b74"></a>

The number of elements examined during a successful search for x is one more than the number of elements that appear before x in x’s list. These are the elements inserted <em>after</em> x was inserted (because elements are inserted at the head of the list).

<a id="b75"></a>

So we need to find the average, over the n elements x in the table, of how many elements were inserted into x’s list after x was inserted.

<a id="b76"></a>

For i = 1, 2, …, n, let x<sub>i</sub> be the ith element inserted into the table, and let k<sub>i</sub> = x<sub>i</sub>.key.

<a id="b77"></a>

For each slot q and each pair of distinct keys k<sub>i</sub> and k<sub>j</sub>, define indicator random variable X<sub>ijq</sub> = I {the search is for x<sub>i</sub> and h(k<sub>i</sub>) = h(k<sub>j</sub>) = q}. X<sub>ijq</sub> = 1 when k<sub>i</sub> and k<sub>j</sub> collide at slot q and the search is for k<sub>i</sub>.

<a id="b78"></a>

Pr {the search is for x<sub>i</sub>} = 1/n,

<a id="b79"></a>

$$
\begin{aligned}\Pr\{h(k_{i})&=q\}=\frac{1}{m},\\\Pr\{h(k_{j})&=q\}=\frac{1}{m},\end{aligned}
$$

<a id="b80"></a>

and these events are all independent

<a id="b81"></a>

$$
⇒ \Pr \{ X_{\mathrm{ijq}} = 1\} = \frac{1}{nm^{2}}
$$

<a id="b82"></a>

$$
\Rightarrow\mathrm{E}[X_{ijq}]=\frac{1}{nm^2}
$$

(by [Lemma 5.1](clrs-5-2.md#b7)).

<a id="b83"></a>

For each element x<sub>j</sub>, define indicator random variable

<a id="b84"></a>

Y<sub>j</sub> = I {x<sub>j</sub> appears in a list prior to the element being searched for}

<a id="b85"></a>

$$
=\sum^{m-1}_{q=0}\sum^{j-1}_{i=1}X_{ijq}.
$$

<a id="b86"></a>

At most one of the X<sub>ijq</sub> equals 1, which occurs when x<sub>i</sub> is being searched for, x<sub>j</sub> is in the same list as x<sub>i</sub>, slot q points to this list, and i &lt; j so that x<sub>j</sub> appears before x<sub>i</sub> in the list.

<a id="b87"></a>

One more random variable: $Z=\sum^{n}_{j=1}Y_{j}$ counts how many elements appear in the list prior to the element being searched for. Counting the element being searched for plus all the elements appearing before it in its list, we want E \[Z + 1\]:

<a id="b88"></a><a id="b89"></a>

$$
\begin{aligned}\mathrm E[Z+1]&=\mathrm E\left[1+\sum_{j=1}^nY_j\right]\\&=1+\mathrm E\left[\sum_{j=1}^n\sum_{q=0}^{m-1}\sum_{i=1}^{j-1}X_{ijq}\right]\\&=1+\mathrm E\left[\sum_{q=0}^{m-1}\sum_{j=1}^n\sum_{i=1}^{j-1}X_{ijq}\right]\end{aligned}
$$

<a id="b90"></a>

$$
=1+\sum_{q=0}^{m-1}\sum_{j=1}^n\sum_{i=1}^{j-1}\mathrm{E}[X_{ijq}]
$$

(linearity of expectation)

<a id="b91"></a>

$$
\begin{aligned}&=1+\sum_{q=0}^{m-1}\sum_{j=1}^n\sum_{i=1}^{j-1}\frac{1}{nm^2}\\&=1+m\cdot\binom{n}{2}\cdot\frac{1}{nm^2}\\&=1+\frac{n(n-1)}{2}\cdot\frac{1}{nm}\\&=1+\frac{n-1}{2m}\\&=1+\frac{n}{2m}-\frac{1}{2m}\\&=1+\frac{\alpha}{2}-\frac{\alpha}{2n}.\end{aligned}
$$

<a id="b92"></a>

Adding in the time for computing the hash function, we get that the expected total time for a successful search is Θ(2 + α/2 − α/2n) = Θ(1 + α). ∎

<a id="b93"></a>

#### Interpretation

<a id="b94"></a>

If n = O(m), then α = n/m = O(m)/m = O(1), which means that searching takes constant time on average.

<a id="b95"></a>

Since insertion takes O(1) worst-case time and deletion takes O(1) worst-case time when the lists are doubly linked, all dictionary operations take O(1) time on average.
