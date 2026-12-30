# 11.2 Hash tables

Source pages 371–380 · [中文](../zh/clrs-11-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-11-3.md#b0) · [Manual](clrs-sup-2-l-11-3.md#b0)

参校 · 中文第 3 版 · 11.2 散列表 · 第 157 页

<a id="b0"></a>

The downside of direct addressing is apparent: if the universe <em>U</em> is large or infinite, storing a table <em>T</em> of size |<em>U</em>| may be impractical, or even impossible, given the memory available on a typical computer. Furthermore, the set <em>K</em> of keys <em>actually stored</em> may be so small relative to <em>U</em> that most of the space allocated for <em>T</em> would be wasted.

<a id="b1"></a>

When the set <em>K</em> of keys stored in a dictionary is much smaller than the universe <em>U</em> of all possible keys, a hash table requires much less storage than a direct-address table. Specifically, the storage requirement reduces to Θ(|<em>K</em>|) while maintaining the benefit that searching for an element in the hash table still requires only <em>O</em>(1) time. The catch is that this bound is for the <em>average-case time</em>,[<sup>1</sup>](clrs-11-notes.md#b4) whereas for direct addressing it holds for the <em>worst-case time</em>.

<a id="b2"></a>

With direct addressing, an element with key <em>k</em> is stored in slot <em>k</em>, but with hashing, we use a <strong><em>hash function</em></strong> <em>h</em> to compute the slot number from the key <em>k</em>, so that the element goes into slot <em>h</em>(<em>k</em>). The hash function <em>h</em> maps the universe <em>U</em> of keys into the slots of a <strong><em>hash table</em></strong> <em>T</em>\[0 : <em>m</em> − 1\]:

<a id="b3"></a>

$$
h : U → \{ 0,\allowbreak  1,\allowbreak  \ldots ,\allowbreak  m - 1\} ,\allowbreak
$$

<a id="b4"></a>

where the size <em>m</em> of the hash table is typically much less than |<em>U</em>|. We say that an element with key <em>k</em> <strong><em>hashes</em></strong> to slot <em>h</em>(<em>k</em>), and we also say that <em>h</em>(<em>k</em>) is the <strong><em>hash value</em></strong> of key <em>k</em>. [Figure 11.2](clrs-11-2.md#b7) illustrates the basic idea. The hash function reduces the range of array indices and hence the size of the array. Instead of a size of |<em>U</em>|, the array can have size <em>m</em>. An example of a simple, but not particularly good, hash function is <em>h</em>(<em>k</em>) = <em>k</em> mod <em>m</em>.

<a id="b5"></a>

There is one hitch, namely that two keys may hash to the same slot. We call this situation a <strong><em>collision</em></strong>. Fortunately, there are effective techniques for resolving the conflict created by collisions.

<a id="b6"></a>

Of course, the ideal solution is to avoid collisions altogether. We might try to achieve this goal by choosing a suitable hash function <em>h</em>. One idea is to make <em>h</em> appear to be “random,” thus avoiding collisions or at least minimizing their number. The very term “to hash,” evoking images of random mixing and chopping, captures the spirit of this approach. (Of course, a hash function <em>h</em> must be deterministic in that a given input <em>k</em> must always produce the same output <em>h</em>(<em>k</em>).) Because |<em>U</em>| &gt; <em>m</em>, however, there must be at least two keys that have the same hash value, and avoiding collisions altogether is impossible. Thus, although a well-designed, “random”-looking hash function can reduce the number of collisions, we still need a method for resolving the collisions that do occur.

<a id="b7"></a>

![Figure 11.2 · A collision in a hash table](../../assets/art4/i6424-en.svg)

<a id="b8"></a>

<strong>[Figure 11.2](clrs-11-2.md#b7)</strong> Using a hash function <em>h</em> to map keys to hash-table slots. Because keys <em>k</em><sub>2</sub> and <em>k</em><sub>5</sub> map to the same slot, they collide.

<a id="b9"></a>

The remainder of this section first presents a definition of “independent uniform hashing,” which captures the simplest notion of what it means for a hash function to be “random.” It then presents and analyzes the simplest collision resolution technique, called chaining. [Section 11.4](clrs-11-4.md) introduces an alternative method for resolving collisions, called open addressing.

<a id="b10"></a>

### Independent uniform hashing

<a id="b11"></a>

An “ideal” hashing function <em>h</em> would have, for each possible input <em>k</em> in the domain <em>U</em>, an output <em>h</em>(<em>k</em>) that is an element randomly and independently chosen uniformly from the range {0, 1, …, <em>m</em> − 1}. Once a value <em>h</em>(<em>k</em>) is randomly chosen, each subsequent call to <em>h</em> with the same input <em>k</em> yields the same output <em>h</em>(<em>k</em>).

<a id="b12"></a>

We call such an ideal hash function an <strong><em>independent uniform hash function</em></strong>. Such a function is also often called a <strong><em>random oracle</em></strong> [\[43\]](clrs-bibliography.md#b42). When hash tables are implemented with an independent uniform hash function, we say we are using <strong><em>independent uniform hashing</em></strong>.

<a id="b13"></a>

Independent uniform hashing is an ideal theoretical abstraction, but it is not something that can reasonably be implemented in practice. Nonetheless, we’ll analyze the efficiency of hashing under the assumption of independent uniform hashing and then present ways of achieving useful practical approximations to this ideal.

<a id="b14"></a>

![Figure 11.3 · Resolving collisions by chaining](../../assets/art4/i6428-en.svg)

<a id="b15"></a>

<strong>[Figure 11.3](clrs-11-2.md#b14)</strong> Collision resolution by chaining. Each nonempty hash-table slot <em>T</em>\[<em>j</em>\] points to a linked list of all the keys whose hash value is <em>j</em>. For example, <em>h</em>(<em>k</em><sub>1</sub>) = <em>h</em>(<em>k</em><sub>4</sub>) and <em>h</em>(<em>k</em><sub>5</sub>) = <em>h</em>(<em>k</em><sub>2</sub>) = <em>h</em>(<em>k</em><sub>7</sub>). The list can be either singly or doubly linked. We show it as doubly linked because deletion may be faster that way when the deletion procedure knows which list element (not just which key) is to be deleted.

<a id="b16"></a>

### Collision resolution by chaining

<a id="b17"></a>

At a high level, you can think of hashing with chaining as a nonrecursive form of divide-and-conquer: the input set of <em>n</em> elements is divided randomly into <em>m</em> subsets, each of approximate size <em>n</em>/<em>m</em>. A hash function determines which subset an element belongs to. Each subset is managed independently as a list.

<a id="b18"></a>

[Figure 11.3](clrs-11-2.md#b14) shows the idea behind <strong><em>chaining</em></strong>: each nonempty slot points to a linked list, and all the elements that hash to the same slot go into that slot’s linked list. Slot <em>j</em> contains a pointer to the head of the list of all stored elements with hash value <em>j</em>. If there are no such elements, then slot <em>j</em> contains NIL.

<a id="b19"></a>

When collisions are resolved by chaining, the dictionary operations are straightforward to implement. The procedures for [insertion](clrs-11-2.md#b20), [search](clrs-11-2.md#b21), and [deletion](clrs-11-2.md#b22) use the linked-list procedures from [Section 10.2](clrs-10-2.md). The worst-case running time for insertion is <em>O</em>(1). The insertion procedure is fast in part because it assumes that the element <em>x</em> being inserted is not already present in the table. To enforce this assumption, you can search (at additional cost) for an element whose key is <em>x</em><em>.</em><em>key</em> before inserting. For searching, the worst-case running time is proportional to the length of the list. (We’ll analyze this operation more closely below.) Deletion takes <em>O</em>(1) time if the lists are doubly linked, as in [Figure 11.3](clrs-11-2.md#b14). (Since CHAINED-HASH-DELETE takes as input an element <em>x</em> and not its key <em>k</em>, no search is needed. If the hash table supports deletion, then its linked lists should be doubly linked in order to delete an item quickly. If the lists were only singly linked, then by [Exercise 10.2-1](clrs-10-2.md#b31), deletion could take time proportional to the length of the list. With singly linked lists, both deletion and searching would have the same asymptotic running times.)

<a id="b20"></a>

```
CHAINED-HASH-INSERT(T, x)
1  LIST-PREPEND(T[h(x.key)], x)
```

<a id="b21"></a>

```
CHAINED-HASH-SEARCH(T, k)
1  return LIST-SEARCH(T[h(k)], k)
```

<a id="b22"></a>

```
CHAINED-HASH-DELETE(T, x)
1  LIST-DELETE(T[h(x.key)], x)
```

<a id="b23"></a>

### Analysis of hashing with chaining

<a id="b24"></a>

How well does hashing with chaining perform? In particular, how long does it take to search for an element with a given key?

<a id="b25"></a>

Given a hash table <em>T</em> with <em>m</em> slots that stores <em>n</em> elements, we define the <strong><em>load factor</em></strong> <em>α</em> for <em>T</em> as <em>n</em>/<em>m</em>, that is, the average number of elements stored in a chain. Our analysis will be in terms of <em>α</em>, which can be less than, equal to, or greater than 1.

<a id="b26"></a>

The worst-case behavior of hashing with chaining is terrible: all <em>n</em> keys hash to the same slot, creating a list of length <em>n</em>. The worst-case time for searching is thus Θ(<em>n</em>) plus the time to compute the hash function—no better than using one linked list for all the elements. We clearly don’t use hash tables for their worst-case performance.

<a id="b27"></a>

The average-case performance of hashing depends on how well the hash function <em>h</em> distributes the set of keys to be stored among the <em>m</em> slots, on the average (meaning with respect to the distribution of keys to be hashed and with respect to the choice of hash function, if this choice is randomized). [Section 11.3](clrs-11-3.md) discusses these issues, but for now we assume that any given element is equally likely to hash into any of the <em>m</em> slots. That is, the hash function is <strong><em>uniform</em></strong>. We further assume that where a given element hashes to is <em>independent</em> of where any other elements hash to. In other words, we assume that we are using <strong><em>independent uniform hashing</em></strong>.

<a id="b28"></a>

Because hashes of distinct keys are assumed to be independent, independent uniform hashing is <strong><em>universal</em></strong>: the chance that any two distinct keys <em>k</em><sub>1</sub> and <em>k</em><sub>2</sub> collide is at most 1/<em>m</em>. Universality is important in our analysis and also in the specification of universal families of hash functions, which we’ll see in [Section 11.3.2](clrs-11-3.md#b37).

<a id="b29"></a>

For <em>j</em> = 0, 1, …, <em>m</em> − 1, denote the length of the list <em>T</em>\[<em>j</em>\] by <em>n</em><sub><em>j</em></sub>, so that

<a id="b30"></a>

$$
n = n_{0} + n_{1} + \cdots  + n_{m-1},\allowbreak \tag{11.1}
$$

<a id="b31"></a>

and the expected value of <em>n</em><sub><em>j</em></sub> is E\[<em>n</em><sub><em>j</em></sub>\] = <em>α</em> = <em>n</em>/<em>m</em>.

<a id="b32"></a>

We assume that <em>O</em>(1) time suffices to compute the hash value <em>h</em>(<em>k</em>), so that the time required to search for an element with key <em>k</em> depends linearly on the length <em>n</em><sub><em>h</em>(<em>k</em>)</sub> of the list <em>T</em>\[<em>h</em>(<em>k</em>)\]. Setting aside the <em>O</em>(1) time required to compute the hash function and to access slot <em>h</em>(<em>k</em>), we’ll consider the expected number of elements examined by the search algorithm, that is, the number of elements in the list <em>T</em>\[<em>h</em>(<em>k</em>)\] that the algorithm checks to see whether any have a key equal to <em>k</em>. We consider two cases. In the first, the search is unsuccessful: no element in the table has key <em>k</em>. In the second, the search successfully finds an element with key <em>k</em>.

<a id="b33"></a>

> <strong><em>Theorem 11.1</em></strong>

<a id="b34"></a>

In a hash table in which collisions are resolved by chaining, an unsuccessful search takes Θ(1 + <em>α</em>) time on average, under the assumption of independent uniform hashing.

<a id="b35"></a>

<strong><em>Proof</em></strong> Under the assumption of independent uniform hashing, any key <em>k</em> not already stored in the table is equally likely to hash to any of the <em>m</em> slots. The expected time to search unsuccessfully for a key <em>k</em> is the expected time to search to the end of list <em>T</em>\[<em>h</em>(<em>k</em>)\], which has expected length E\[<em>n</em><sub><em>h</em>(<em>k</em>)</sub>\] = <em>α</em>. Thus, the expected number of elements examined in an unsuccessful search is <em>α</em>, and the total time required (including the time for computing <em>h</em>(<em>k</em>)) is Θ(1 + <em>α</em>). ▪

<a id="b36"></a>

The situation for a successful search is slightly different. An unsuccessful search is equally likely to go to any slot of the hash table. A successful search, however, cannot go to an empty slot, since it is for an element that is present in one of the linked lists. We assume that the element searched for is equally likely to be any one of the elements in the table, so the longer the list, the more likely that the search is for one of its elements. Even so, the expected search time still turns out to be Θ(1 + <em>α</em>).

<a id="b37"></a>

> <strong><em>Theorem 11.2</em></strong>

<a id="b38"></a>

In a hash table in which collisions are resolved by chaining, a successful search takes Θ(1 + <em>α</em>) time on average, under the assumption of independent uniform hashing.

<a id="b39"></a>

<strong><em>Proof</em></strong> We assume that the element being searched for is equally likely to be any of the <em>n</em> elements stored in the table. The number of elements examined during a successful search for an element <em>x</em> is 1 more than the number of elements that appear before <em>x</em> in <em>x</em>’s list. Because new elements are placed at the front of the list, elements before <em>x</em> in the list were all inserted after <em>x</em> was inserted. Let <em>x</em><sub><em>i</em></sub> denote the <em>i</em>th element inserted into the table, for <em>i</em> = 1, 2, …, <em>n</em>, and let <em>k</em><sub><em>i</em></sub> = <em>x</em><sub><em>i</em></sub><em>.</em><em>key</em>.

<a id="b40"></a>

Our analysis uses indicator random variables extensively. For each slot <em>q</em> in the table and for each pair of distinct keys <em>k</em><sub><em>i</em></sub> and <em>k</em><sub><em>j</em></sub>, we define the indicator random variable

<a id="b41"></a>

<em>X</em><sub><em>ijq</em></sub> = I {the search is for <em>x</em><sub><em>i</em></sub>, <em>h</em>(<em>k</em><sub><em>i</em></sub>) = <em>q</em>, and <em>h</em>(<em>k</em><sub><em>j</em></sub>) = <em>q</em>}.

<a id="b42"></a>

That is, <em>X</em><sub><em>ijq</em></sub> = 1 when keys <em>k</em><sub><em>i</em></sub> and <em>k</em><sub><em>j</em></sub> collide at slot <em>q</em> and the search is for element <em>x</em><sub><em>i</em></sub>. Because Pr{the search is for <em>x</em><sub><em>i</em></sub>} = 1/<em>n</em>, Pr{<em>h</em>(<em>k</em><sub><em>i</em></sub>) = <em>q</em>} = 1/<em>m</em>, Pr{<em>h</em>(<em>k</em><sub><em>j</em></sub>) = <em>q</em>} = 1/<em>m</em>, and these events are all independent, we have that Pr{<em>X</em><sub><em>ijq</em></sub> = 1} = 1/<em>nm</em><sup>2</sup>. [Lemma 5.1](clrs-5-2.md#b7) on page 130 gives E\[<em>X</em><sub><em>ijq</em></sub>\] = 1/<em>nm</em><sup>2</sup>.

<a id="b43"></a>

Next, we define, for each element <em>x</em><sub><em>j</em></sub>, the indicator random variable

<a id="b44"></a>

<em>Y</em><sub><em>j</em></sub> = I {<em>x</em><sub><em>j</em></sub> appears in a list prior to the element being searched for}

<a id="b45"></a>

$$
= {\sum_{q=0}^{m-1}\sum_{i=1}^{j-1} X_{ijq}\,,},\allowbreak
$$

<a id="b46"></a>

since at most one of the <em>X</em><sub><em>ijq</em></sub> equals 1, namely when the element <em>x</em><sub><em>i</em></sub> being searched for belongs to the same list as <em>x</em><sub><em>j</em></sub> (pointed to by slot <em>q</em>), and <em>i</em> &lt; <em>j</em> (so that <em>x</em><sub><em>i</em></sub> appears after <em>x</em><sub><em>j</em></sub> in the list).

<a id="b47"></a>

Our final random variable is <em>Z</em>, which counts how many elements appear in the list prior to the element being searched for:

<a id="b48"></a>

$$
Z=\sum_{j=1}^nY_j\,.
$$

<a id="b49"></a>

Because we must count the element being searched for as well as all those preceding it in its list, we wish to compute E\[<em>Z</em> + 1\]. Using linearity of expectation (equation (C.24) on page 1192), we have

<a id="b50"></a>

$$
\begin{aligned}\mathrm E[Z+1]&=\mathrm E\left[1+\sum_{j=1}^nY_j\right]\\&=1+\mathrm E\left[\sum_{j=1}^n\sum_{q=0}^{m-1}\sum_{i=1}^{j-1}X_{ijq}\right]\\&=1+\mathrm E\left[\sum_{q=0}^{m-1}\sum_{j=1}^n\sum_{i=1}^{j-1}X_{ijq}\right]\\&=1+\sum_{q=0}^{m-1}\sum_{j=1}^n\sum_{i=1}^{j-1}\mathrm E[X_{ijq}]&&\text{(by linearity of expectation)}\end{aligned}
$$

<a id="b51"></a>

Thus, the total time required for a successful search (including the time for computing the hash function) is Θ(2 + <em>α/</em>2 − <em>α/</em>2<em>n</em>) = Θ(1 + <em>α</em>). ▪

<a id="b52"></a>

What does this analysis mean? If the number of elements in the table is at most proportional to the number of hash-table slots, we have <em>n</em> = <em>O</em>(<em>m</em>) and, consequently, <em>α</em> = <em>n</em>/<em>m</em> = <em>O</em>(<em>m</em>)/<em>m</em> = <em>O</em>(1). Thus, searching takes constant time on average. Since insertion takes <em>O</em>(1) worst-case time and deletion takes <em>O</em>(1) worst-case time when the lists are doubly linked (assuming that the list element to be deleted is known, and not just its key), we can support all dictionary operations in <em>O</em>(1) time on average.

<a id="b53"></a>

The analysis in the preceding two theorems depends only on two essential properties of independent uniform hashing: uniformity (each key is equally likely to hash to any one of the <em>m</em> slots), and independence (so any two distinct keys collide with probability 1/<em>m</em>).

<a id="b54"></a>

### Exercises

<a id="b55"></a>

<strong>11.2-1</strong> You use a hash function <em>h</em> to hash <em>n</em> distinct keys into an array <em>T</em> of length <em>m</em>. Assuming independent uniform hashing, what is the expected number of collisions? More precisely, what is the expected cardinality of {{<em>k</em><sub>1</sub>, <em>k</em><sub>2</sub>} : <em>k</em><sub>1</sub> ≠ <em>k</em><sub>2</sub> and <em>h</em>(<em>k</em><sub>1</sub>) = <em>h</em>(<em>k</em><sub>2</sub>)}?

[Solution](clrs-sup-3-s-11-2-1.md#b0) · [Manual](clrs-sup-2-s-11-2-1.md#b0)

<a id="b56"></a>

<strong>11.2-2</strong> Consider a hash table with 9 slots and the hash function <em>h</em>(<em>k</em>) = <em>k</em> mod 9. Demonstrate what happens upon inserting the keys 5, 28, 19, 15, 20, 33, 12, 17, 10 with collisions resolved by chaining.

<a id="b57"></a>

<strong>11.2-3</strong> Professor Marley hypothesizes that he can obtain substantial performance gains by modifying the chaining scheme to keep each list in sorted order. How does the professor’s modification affect the running time for successful searches, unsuccessful searches, insertions, and deletions?

[Solution](clrs-sup-3-s-11-2-3.md#b0) · [Manual](clrs-sup-2-s-11-2-3.md#b0)

<a id="b58"></a>

<strong>11.2-4</strong> Suggest how to allocate and deallocate storage for elements within the hash table itself by creating a “free list”: a linked list of all the unused slots. Assume that one slot can store a flag and either one element plus a pointer or two pointers. All dictionary and free-list operations should run in <em>O</em>(1) expected time. Does the free list need to be doubly linked, or does a singly linked free list suffice?

[Solution](clrs-sup-3-s-11-2-4.md#b0) · [Manual](clrs-sup-2-s-11-2-4.md#b0)

<a id="b59"></a>

<strong>11.2-5</strong> You need to store a set of <em>n</em> keys in a hash table of size <em>m</em>. Show that if the keys are drawn from a universe <em>U</em> with |<em>U</em>| &gt; (<em>n</em> − 1)<em>m</em>, then <em>U</em> has a subset of size <em>n</em> consisting of keys that all hash to the same slot, so that the worst-case searching time for hashing with chaining is Θ(<em>n</em>).

[Solution](clrs-sup-3-s-11-2-5.md#b0) · [Manual](clrs-sup-2-s-11-2-5.md#b0)

<a id="b60"></a>

<strong>11.2-6</strong> You have stored <em>n</em> keys in a hash table of size <em>m</em>, with collisions resolved by chaining, and you know the length of each chain, including the length <em>L</em> of the longest chain. Describe a procedure that selects a key uniformly at random from among the keys in the hash table and returns it in expected time <em>O</em>(<em>L</em> · (1 + 1/<em>α</em>)).

[Solution](clrs-sup-3-s-11-2-6.md#b0) · [Manual](clrs-sup-2-s-11-2-6.md#b0)
