# 11.4 Open addressing

原版第 394–404 页 · [中文](../zh/clrs-11-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 11.4 开放寻址法](../../references/clrs.pdf#page=165)

<a id="b0"></a>

This section describes open addressing, a method for collision resolution that, unlike chaining, does not make use of storage outside of the hash table itself. In <strong><em>open addressing</em></strong>, all elements occupy the hash table itself. That is, each table entry contains either an element of the dynamic set or NIL. No lists or elements are stored outside the table, unlike in chaining. Thus, in open addressing, the hash table can “fill up” so that no further insertions can be made. One consequence is that the load factor <em>α</em> can never exceed 1.

<a id="b1"></a>

Collisions are handled as follows: when a new element is to be inserted into the table, it is placed in its “first-choice” location if possible. If that location is already occupied, the new element is placed in its “second-choice” location. The process continues until an empty slot is found in which to place the new element. Different elements have different preference orders for the locations.

<a id="b2"></a>

To search for an element, systematically examine the preferred table slots for that element, in order of decreasing preference, until either you find the desired element or you find an empty slot and thus verify that the element is not in the table.

<a id="b3"></a>

Of course, you could use chaining and store the linked lists inside the hash table, in the otherwise unused hash-table slots (see [Exercise 11.2-4](clrs-11-2.md#b58)), but the advantage of open addressing is that it avoids pointers altogether. Instead of following pointers, you compute the sequence of slots to be examined. The memory freed by not storing pointers provides the hash table with a larger number of slots in the same amount of memory, potentially yielding fewer collisions and faster retrieval.

<a id="b4"></a>

To perform insertion using open addressing, successively examine, or <strong><em>probe</em></strong>, the hash table until you find an empty slot in which to put the key. Instead of being fixed in the order 0, 1, …, <em>m</em> − 1 (which implies a Θ(<em>n</em>) search time), the sequence of positions probed depends upon the key being inserted. To determine which slots to probe, the hash function includes the probe number (starting from 0) as a second input. Thus, the hash function becomes

<a id="b5"></a>

<em>h</em> : <em>U</em> × {0, 1, …, <em>m</em> − 1} → {0, 1, …, <em>m</em> − 1}.

<a id="b6"></a>

Open addressing requires that for every key <em>k</em>, the <strong><em>probe sequence</em></strong> 〈<em>h</em>(<em>k</em>, 0), <em>h</em>(<em>k</em>, 1), …, <em>h</em>(<em>k</em>, <em>m</em> − 1)〉 be a permutation of 〈0, 1, …, <em>m</em> − 1〉, so that every hash-table position is eventually considered as a slot for a new key as the table fills up. The HASH-INSERT procedure on the following page assumes that the elements in the hash table <em>T</em> are keys with no satellite information: the key <em>k</em> is identical to the element containing key <em>k</em>. Each slot contains either a key or NIL (if the slot is empty). The HASH-INSERT procedure takes as input a hash table <em>T</em> and a key <em>k</em> that is assumed to be not already present in the hash table. It either returns the slot number where it stores key <em>k</em> or flags an error because the hash table is already full.

<a id="b7"></a>

```
HASH-INSERT(T, k)
1  i = 0
2  repeat
3      q = h(k, i)
4      if T[q] == NIL
5          T[q] = k
6          return q
7      else i = i + 1
8  until i == m
9  error “hash table overflow”
```

<a id="b8"></a>

```
HASH-SEARCH(T, k)
1  i = 0
2  repeat
3      q = h(k, i)
4      if T[q] == k
5          return q
6      i = i + 1
7  until T[q] == NIL or i == m
8  return NIL
```

<a id="b9"></a>

The algorithm for searching for key <em>k</em> probes the same sequence of slots that the insertion algorithm examined when key <em>k</em> was inserted. Therefore, the search can terminate (unsuccessfully) when it finds an empty slot, since <em>k</em> would have been inserted there and not later in its probe sequence. The procedure HASH-SEARCH takes as input a hash table <em>T</em> and a key <em>k</em>, returning <em>q</em> if it finds that slot <em>q</em> contains key <em>k</em>, or NIL if key <em>k</em> is not present in table <em>T</em>.

<a id="b10"></a>

Deletion from an open-address hash table is tricky. When you delete a key from slot <em>q</em>, it would be a mistake to mark that slot as empty by simply storing NIL in it. If you did, you might be unable to retrieve any key <em>k</em> for which slot <em>q</em> was probed and found occupied when <em>k</em> was inserted. One way to solve this problem is by marking the slot, storing in it the special value DELETED instead of NIL. The HASH-INSERT procedure then has to treat such a slot as empty so that it can insert a new key there. The HASH-SEARCH procedure passes over DELETED values while searching, since slots containing DELETED were filled when the key being searched for was inserted. Using the special value DELETED, however, means that search times no longer depend on the load factor <em>α</em>, and for this reason chaining is frequently selected as a collision resolution technique when keys must be deleted. There is a simple special case of open addressing, linear probing, that avoids the need to mark slots with DELETED. [Section 11.5.1](clrs-11-5.md#b5) shows how to delete from a hash table when using linear probing.

<a id="b11"></a>

In our analysis, we assume <strong><em>independent uniform permutation hashing</em></strong> (also confusingly known as <strong><em>uniform hashing</em></strong> in the literature): the probe sequence of each key is equally likely to be any of the <em>m</em>! permutations of 〈0, 1, …, <em>m</em> − 1〉. Independent uniform permutation hashing generalizes the notion of independent uniform hashing defined earlier to a hash function that produces not just a single slot number, but a whole probe sequence. True independent uniform permutation hashing is difficult to implement, however, and in practice suitable approximations (such as double hashing, defined below) are used.

<a id="b12"></a>

We’ll examine both double hashing and its special case, linear probing. These techniques guarantee that 〈<em>h</em>(<em>k</em>, 0), <em>h</em>(<em>k</em>, 1), …, <em>h</em>(<em>k</em>, <em>m</em> − 1)〉 is a permutation of 〈0, 1, …, <em>m</em> − 1〉 for each key <em>k</em>. (Recall that the second parameter to the hash function <em>h</em> is the probe number.) Neither double hashing nor linear probing meets the assumption of independent uniform permutation hashing, however. Double hashing cannot generate more than <em>m</em><sup>2</sup> different probe sequences (instead of the <em>m</em>! that independent uniform permutation hashing requires). Nonetheless, double hashing has a large number of possible probe sequences and, as you might expect, seems to give good results. Linear probing is even more restricted, capable of generating only <em>m</em> different probe sequences.

<a id="b13"></a>

### Double hashing

<a id="b14"></a>

Double hashing offers one of the best methods available for open addressing because the permutations produced have many of the characteristics of randomly chosen permutations. <strong><em>Double hashing</em></strong> uses a hash function of the form

<a id="b15"></a>

<em>h</em>(<em>k</em>, <em>i</em>) = (<em>h</em><sub>1</sub>(<em>k</em>) + <em>ih</em><sub>2</sub>(<em>k</em>)) mod <em>m</em>,

<a id="b16"></a>

where both <em>h</em><sub>1</sub> and <em>h</em><sub>2</sub> are <strong><em>auxiliary hash functions</em></strong>. The initial probe goes to position <em>T</em>\[<em>h</em><sub>1</sub>(<em>k</em>)\], and successive probe positions are offset from previous positions by the amount <em>h</em><sub>2</sub>(<em>k</em>), modulo <em>m</em>. Thus, the probe sequence here depends in two ways upon the key <em>k</em>, since the initial probe position <em>h</em><sub>1</sub>(<em>k</em>), the step size <em>h</em><sub>2</sub>(<em>k</em>), or both, may vary. [Figure 11.5](clrs-11-4.md#b18) gives an example of insertion by double hashing.

<a id="b17"></a>

In order for the entire hash table to be searched, the value <em>h</em><sub>2</sub>(<em>k</em>) must be relatively prime to the hash-table size <em>m</em>. (See [Exercise 11.4-5](clrs-11-4.md#b62).) A convenient way to ensure this condition is to let <em>m</em> be an exact power of 2 and to design <em>h</em><sub>2</sub> so that it always produces an odd number. Another way is to let <em>m</em> be prime and to design <em>h</em><sub>2</sub> so that it always returns a positive integer less than <em>m</em>. For example, you could choose <em>m</em> prime and let

<a id="b18"></a>

![Figure 11.5 Insertion by double hashing. The hash table has size 13 with h1(k) = k mod …](../../assets/credA/i6522.svg)

<a id="b19"></a>

<strong>[Figure 11.5](clrs-11-4.md#b18)</strong> Insertion by double hashing. The hash table has size 13 with <em>h</em><sub>1</sub>(<em>k</em>) = <em>k</em> mod 13 and <em>h</em><sub>2</sub>(<em>k</em>) = 1 + (<em>k</em> mod 11). Since 14 = 1 (mod 13) and 14 = 3 (mod 11), the key 14 goes into empty slot 9, after slots 1 and 5 are examined and found to be occupied.

<a id="b20"></a>

<em>h</em><sub>1</sub>(<em>k</em>) = <em>k</em> mod <em>m</em>,

<a id="b21"></a>

<em>h</em><sub>2</sub>(<em>k</em>) = 1 + (<em>k</em> mod <em>m</em>′),

<a id="b22"></a>

where <em>m</em>′ is chosen to be slightly less than <em>m</em> (say, <em>m</em> − 1). For example, if <em>k</em> = 123456, <em>m</em> = 701, and <em>m</em>′ = 700, then <em>h</em><sub>1</sub>(<em>k</em>) = 80 and <em>h</em><sub>2</sub>(<em>k</em>) = 257, so that the first probe goes to position 80, and successive probes examine every 257th slot (modulo <em>m</em>) until the key has been found or every slot has been examined.

<a id="b23"></a>

Although values of <em>m</em> other than primes or exact powers of 2 can in principle be used with double hashing, in practice it becomes more difficult to efficiently generate <em>h</em><sub>2</sub>(<em>k</em>) (other than choosing <em>h</em><sub>2</sub>(<em>k</em>) = 1, which gives linear probing) in a way that ensures that it is relatively prime to <em>m</em>, in part because the relative density <em>ϕ</em>(<em>m</em>)/<em>m</em> of such numbers for general <em>m</em> may be small (see equation (31.25) on page 921).

<a id="b24"></a>

When <em>m</em> is prime or an exact power of 2, double hashing produces Θ(<em>m</em><sup>2</sup>) probe sequences, since each possible (<em>h</em><sub>1</sub>(<em>k</em>), <em>h</em><sub>2</sub>(<em>k</em>)) pair yields a distinct probe sequence. As a result, for such values of <em>m</em>, double hashing appears to perform close to the “ideal” scheme of independent uniform permutation hashing.

<a id="b25"></a>

### Linear probing

<a id="b26"></a>

<strong><em>Linear probing</em></strong>, a special case of double hashing, is the simplest open-addressing approach to resolving collisions. As with double hashing, an auxiliary hash function <em>h</em><sub>1</sub> determines the first probe position <em>h</em><sub>1</sub>(<em>k</em>) for inserting an element. If slot <em>T</em>\[<em>h</em><sub>1</sub>(<em>k</em>)\] is already occupied, probe the next position <em>T</em>\[<em>h</em><sub>1</sub>(<em>k</em>) + 1\]. Keep going as necessary, on up to slot <em>T</em>\[<em>m</em> − 1\], and then wrap around to slots <em>T</em>\[0\], <em>T</em>\[1\], and so on, but never going past slot <em>T</em>\[<em>h</em><sub>1</sub>(<em>k</em>) − 1\]. To view linear probing as a special case of double hashing, just set the double-hashing step function <em>h</em><sub>2</sub> to be fixed at 1: <em>h</em><sub>2</sub>(<em>k</em>) = 1 for all <em>k</em>. That is, the hash function is

<a id="b27"></a>

h(k, i) = (h<sub>1</sub>(k) + i) mod m  (11.6)

<a id="b28"></a>

for <em>i</em> = 0, 1, …, <em>m</em> − 1. The value of <em>h</em><sub>1</sub>(<em>k</em>) determines the entire probe sequence, and so assuming that <em>h</em><sub>1</sub>(<em>k</em>) can take on any value in {0, 1, …, <em>m</em> − 1}, linear probing allows only <em>m</em> distinct probe sequences.

<a id="b29"></a>

We’ll revisit linear probing in [Section 11.5.1](clrs-11-5.md#b5).

<a id="b30"></a>

### Analysis of open-address hashing

<a id="b31"></a>

As in our analysis of chaining in [Section 11.2](clrs-11-2.md), we analyze open addressing in terms of the load factor <em>α</em> = <em>n</em>/<em>m</em> of the hash table. With open addressing, at most one element occupies each slot, and thus <em>n</em> ≤ <em>m</em>, which implies <em>α</em> ≤ 1. The analysis below requires <em>α</em> to be strictly less than 1, and so we assume that at least one slot is empty. Because deleting from an open-address hash table does not really free up a slot, we assume as well that no deletions occur.

<a id="b32"></a>

For the hash function, we assume independent uniform permutation hashing. In this idealized scheme, the probe sequence 〈<em>h</em>(<em>k</em>, 0), <em>h</em>(<em>k</em>, 1), …, <em>h</em>(<em>k</em>, <em>m</em> − 1)〉 used to insert or search for each key <em>k</em> is equally likely to be any permutation of 〈0, 1, …, <em>m</em> − 1〉. Of course, any given key has a unique fixed probe sequence associated with it. What we mean here is that, considering the probability distribution on the space of keys and the operation of the hash function on the keys, each possible probe sequence is equally likely.

<a id="b33"></a>

We now analyze the expected number of probes for hashing with open addressing under the assumption of independent uniform permutation hashing, beginning with the expected number of probes made in an unsuccessful search (assuming, as stated above, that <em>α</em> &lt; 1).

<a id="b34"></a>

The bound proven, of 1/(1 − <em>α</em>) = 1 + <em>α</em> + <em>α</em><sup>2</sup> + <em>α</em><sup>3</sup> + ⋯, has an intuitive interpretation. The first probe always occurs. With probability approximately <em>α</em>, the first probe finds an occupied slot, so that a second probe happens. With probability approximately <em>α</em><sup>2</sup>, the first two slots are occupied so that a third probe ensues, and so on.

<a id="b35"></a>

> <strong><em>Theorem 11.6</em></strong>

<a id="b36"></a>

Given an open-address hash table with load factor <em>α</em> = <em>n</em>/<em>m</em> &lt; 1, the expected number of probes in an unsuccessful search is at most 1/(1 − <em>α</em>), assuming independent uniform permutation hashing and no deletions.

<a id="b37"></a>

<strong><em>Proof</em></strong> In an unsuccessful search, every probe but the last accesses an occupied slot that does not contain the desired key, and the last slot probed is empty. Let the random variable <em>X</em> denote the number of probes made in an unsuccessful search, and define the event <em>A</em><sub><em>i</em></sub>, for <em>i</em> = 1, 2, …, as the event that an <em>i</em>th probe occurs and it is to an occupied slot. Then the event {<em>X</em> ≥ <em>i</em>} is the intersection of events <em>A</em><sub>1</sub> ⋂ <em>A</em><sub>2</sub> ⋂ ⋯ ⋂ <em>A</em><sub><em>i</em>−1</sub>. We bound Pr{<em>X</em> ≥ <em>i</em>} by bounding Pr{<em>A</em><sub>1</sub> ⋂ <em>A</em><sub>2</sub> ⋂ ⋯ ⋂ <em>A</em><sub><em>i</em>−1</sub>}. By [Exercise C.2-5](clrs-c-2.md#b62) on page 1190,

<a id="b38"></a>

Pr{<em>A</em><sub>1</sub> ⋂ <em>A</em><sub>2</sub> ⋂ ⋯ ⋂ <em>A</em><sub><em>i</em>−1</sub>} = Pr{<em>A</em><sub>1</sub>} · Pr{<em>A</em><sub>2</sub> | <em>A</em><sub>1</sub>} · Pr {<em>A</em><sub>3</sub> | <em>A</em><sub>1</sub> ⋂ <em>A</em><sub>2</sub>} ⋯

<a id="b39"></a>

Pr{<em>A</em><sub><em>i</em>−1</sub> | <em>A</em><sub>1</sub> ⋂ <em>A</em><sub>2</sub> ⋂ ⋯ ⋂ <em>A</em><sub><em>i</em>−2</sub>}.

<a id="b40"></a>

Since there are <em>n</em> elements and <em>m</em> slots, Pr{<em>A</em><sub>1</sub>} = <em>n</em>/<em>m</em>. For <em>j</em> &gt; 1, the probability that there is a <em>j</em>th probe and it is to an occupied slot, given that the first <em>j</em> − 1 probes were to occupied slots, is (<em>n</em> − <em>j</em> + 1)/(<em>m</em> − <em>j</em> + 1). This probability follows because the <em>j</em>th probe would be finding one of the remaining (<em>n</em> − (<em>j</em> − 1)) elements in one of the (<em>m</em> − (<em>j</em> − 1)) unexamined slots, and by the assumption of independent uniform permutation hashing, the probability is the ratio of these quantities. Since <em>n</em> &lt; <em>m</em> implies that (<em>n</em> − <em>j</em>)/(<em>m</em> − <em>j</em>) ≤ <em>n</em>/<em>m</em> for all <em>j</em> in the range 0 ≤ <em>j</em> &lt; <em>m</em>, it follows that for all <em>i</em> in the range 1 ≤ <em>i</em> ≤ <em>m</em>, we have

<a id="b41"></a>

$$
\begin{aligned}\Pr\{X\ge i\}&=\frac nm\cdot\frac{n-1}{m-1}\cdot\frac{n-2}{m-2}\cdots\frac{n-i+2}{m-i+2}\\&\le\left(\frac nm\right)^{i-1}\\&=\alpha^{i-1}\,.\end{aligned}
$$

<a id="b42"></a>

The product in the first line has <em>i</em> − 1 factors. When <em>i</em> = 1, the product is 1, the identity for multiplication, and we get Pr{<em>X</em> ≥ 1} = 1, which makes sense, since there must always be at least 1 probe. If each of the first <em>n</em> probes is to an occupied slot, then all occupied slots have been probed. Then, the (<em>n</em> + 1)st probe must be to an empty slot, which gives Pr{<em>X</em> ≥ <em>i</em>} = 0 for <em>i</em> &gt; <em>n</em> + 1. Now, we use equation (C.28) on page 1193 to bound the expected number of probes:

<a id="b43"></a>

$\begin{aligned}\mathrm E[X]&=\sum_{i=1}^\infty\Pr\{X\ge i\}\\&=\sum_{i=1}^{n+1}\Pr\{X\ge i\}+\sum_{i>n+1}\Pr\{X\ge i\}\\&\le\sum_{i=1}^\infty\alpha^{i-1}+0\\&=\sum_{i=0}^\infty\alpha^i\\&=\frac1{1-\alpha}&&\text{(by equation (A.7) on page 1142 because }0\le\alpha<1)\,.\end{aligned}$ ▪

<a id="b44"></a>

If <em>α</em> is a constant, [Theorem 11.6](clrs-11-4.md#b35) predicts that an unsuccessful search runs in <em>O</em>(1) time. For example, if the hash table is half full, the average number of probes in an unsuccessful search is at most 1/(1 − .5) = 2. If it is 90% full, the average number of probes is at most 1/(1 − .9) = 10.

<a id="b45"></a>

[Theorem 11.6](clrs-11-4.md#b35) yields almost immediately how well the HASH-INSERT procedure performs.

<a id="b46"></a>

> <strong><em>Corollary 11.7</em></strong>

<a id="b47"></a>

Inserting an element into an open-address hash table with load factor <em>α</em>, where <em>α</em> &lt; 1, requires at most 1/(1 − <em>α</em>) probes on average, assuming independent uniform permutation hashing and no deletions.

<a id="b48"></a>

<strong><em>Proof</em></strong> An element is inserted only if there is room in the table, and thus <em>α</em> &lt; 1. Inserting a key requires an unsuccessful search followed by placing the key into the first empty slot found. Thus, the expected number of probes is at most 1/(1 − <em>α</em>). ▪

<a id="b49"></a>

It takes a little more work to compute the expected number of probes for a successful search.

<a id="b50"></a>

> <strong><em>Theorem 11.8</em></strong>

<a id="b51"></a>

Given an open-address hash table with load factor <em>α</em> &lt; 1, the expected number of probes in a successful search is at most

<a id="b52"></a>

$$
\frac1\alpha\ln\frac1{1-\alpha}\,,
$$

<a id="b53"></a>

assuming independent uniform permutation hashing with no deletions and assuming that each key in the table is equally likely to be searched for.

<a id="b54"></a>

<strong><em>Proof</em></strong> A search for a key <em>k</em> reproduces the same probe sequence as when the element with key <em>k</em> was inserted. If <em>k</em> was the (<em>i</em> + 1)st key inserted into the hash table, then the load factor at the time it was inserted was <em>i</em>/<em>m</em>, and so by [Corollary 11.7](clrs-11-4.md#b46), the expected number of probes made in a search for <em>k</em> is at most 1/(1 − <em>i</em>/<em>m</em>) = <em>m</em>/(<em>m</em> − <em>i</em>). Averaging over all <em>n</em> keys in the hash table gives us the expected number of probes in a successful search:

<a id="b55"></a>

$\begin{aligned}\frac1n\sum_{i=0}^{n-1}\frac m{m-i}&=\frac mn\sum_{i=0}^{n-1}\frac1{m-i}\\&=\frac1\alpha\sum_{k=m-n+1}^m\frac1k\\&\le\frac1\alpha\int_{m-n}^m\frac1x\,dx&&\text{(by inequality (A.19) on page 1150)}\\&=\frac1\alpha(\ln m-\ln(m-n))\\&=\frac1\alpha\ln\frac m{m-n}\\&=\frac1\alpha\ln\frac1{1-\alpha}\,.\end{aligned}$ ▪

<a id="b56"></a>

If the hash table is half full, the expected number of probes in a successful search is less than 1.387. If the hash table is 90% full, the expected number of probes is less than 2.559. If <em>α</em> = 1, then in an unsuccessful search, all <em>m</em> slots must be probed. [Exercise 11.4-4](clrs-11-4.md#b61) asks you to analyze a successful search when <em>α</em> = 1.

<a id="b57"></a>

### Exercises

<a id="b58"></a>

<strong>11.4-1</strong> Consider inserting the keys 10, 22, 31, 4, 15, 28, 17, 88, 59 into a hash table of length <em>m</em> = 11 using open addressing. Illustrate the result of inserting these keys using linear probing with <em>h</em>(<em>k</em>, <em>i</em>) = (<em>k</em> + <em>i</em>) mod <em>m</em> and using double hashing with <em>h</em><sub>1</sub>(<em>k</em>) = <em>k</em> and <em>h</em><sub>2</sub>(<em>k</em>) = 1 + (<em>k</em> mod (<em>m</em> − 1)).

<a id="b59"></a>

<strong>11.4-2</strong> Write pseudocode for HASH-DELETE that fills the deleted key’s slot with the special value DELETED, and modify HASH-SEARCH and HASH-INSERT as needed to handle DELETED.

<a id="b60"></a>

<strong>11.4-3</strong> Consider an open-address hash table with independent uniform permutation hashing and no deletions. Give upper bounds on the expected number of probes in an unsuccessful search and on the expected number of probes in a successful search when the load factor is 3/4 and when it is 7/8.

[答案](clrs-sup-3-s-11-4-3.md#b0) · [手册](clrs-sup-2-s-11-4-3.md#b0)

<a id="b61"></a>

<strong>11.4-4</strong> Show that the expected number of probes required for a successful search when <em>α</em> = 1 (that is, when <em>n</em> = <em>m</em>), is <em>H</em><sub><em>m</em></sub>, the <em>m</em>th harmonic number.

<a id="b62"></a>

<strong>★ 11.4-5</strong> Show that, with double hashing, if <em>m</em> and <em>h</em><sub>2</sub>(<em>k</em>) have greatest common divisor <em>d</em> ≥ 1 for some key <em>k</em>, then an unsuccessful search for key <em>k</em> examines (1/<em>d</em>)th of the hash table before returning to slot <em>h</em><sub>1</sub>(<em>k</em>). Thus, when <em>d</em> = 1, so that <em>m</em> and <em>h</em><sub>2</sub>(<em>k</em>) are relatively prime, the search may examine the entire hash table. (<em>Hint:</em> See [Chapter 31](clrs-31.md).)

<a id="b63"></a>

<strong>★ 11.4-6</strong> Consider an open-address hash table with a load factor <em>α</em>. Approximate the nonzero value <em>α</em> for which the expected number of probes in an unsuccessful search equals twice the expected number of probes in a successful search. Use the upper bounds given by [Theorems 11.6](clrs-11-4.md#b35) and [11.8](clrs-11-4.md#b50) for these expected numbers of probes.
