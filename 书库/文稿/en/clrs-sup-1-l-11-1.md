# Chapter 11 overview

Source page 109 · [中文](../zh/clrs-sup-1-l-11-1.md) · [目录](../目录.md)

[Textbook](clrs-11.md#b0)

<a id="b0"></a>

Many applications require a dynamic set that supports only the <strong><em>dictionary opera</em><em>tions</em></strong> `INSERT`, `SEARCH`, and `DELETE`. Example: a symbol table in a compiler.

<a id="b1"></a>

A hash table is effective for implementing a dictionary.

<a id="b2"></a>

- The expected time to search for an element in a hash table is O(1), under some reasonable assumptions.

<a id="b3"></a>

- Worst-case search time is Θ(n), however.

<a id="b4"></a>

A hash table is a generalization of an ordinary array.

<a id="b5"></a>

- With an ordinary array, store the element whose key is k in position k of the array.

<a id="b6"></a>

- Given a key k, to find the element whose key is k, just look in the kth position of the array. This is called <strong><em>direct addressing</em></strong>.

<a id="b7"></a>

- Direct addressing is applicable when you can afford to allocate an array with one position for every possible key.

<a id="b8"></a>

Use a hash table when do not want to (or cannot) allocate an array with one position per possible key.

<a id="b9"></a>

- Use a hash table when the number of keys actually stored is small relative to the number of possible keys.

<a id="b10"></a>

- A hash table is an array, but it typically uses a size proportional to the number of keys to be stored (rather than the number of possible keys).

<a id="b11"></a>

- Given a key k, don’t just use k as the index into the array.

<a id="b12"></a>

- Instead, compute a function of k, and use that value to index into the array. We call this function a <strong><em>hash function</em></strong>.

<a id="b13"></a>

Issues that we’ll explore in hash tables:

<a id="b14"></a>

- How to compute hash functions. We’ll look at several approaches.

<a id="b15"></a>

- What to do when the hash function maps multiple keys to the same table entry. We’ll look at chaining and open addressing.
