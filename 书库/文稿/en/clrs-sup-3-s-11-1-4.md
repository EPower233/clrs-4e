# Solution to Exercise 11.1-4

Source page 141 · [中文](../zh/clrs-sup-3-s-11-1-4.md) · [目录](../目录.md)

[Question](clrs-11-1.md#b13)

<a id="b0"></a>

We denote the huge array by T and, taking the hint from the book, we also have a stack implemented by an array S. The size of S equals the number of keys actually stored, so that S should be allocated at the dictionary’s maximum size. The stack has an attribute S.top, so that only entries S\[1: S.top\] are valid.

<a id="b1"></a>

The idea of this scheme is that entries of T and S validate each other. If key k is actually stored in T, then T\[k\] contains the index, say j, of a valid entry in S, and S\[j\] contains the value k. Let us call this situation, in which 1 ≤ T\[k\] ≤ S.top, S\[T\[k\]\] = k, and T \[S\[j\]\] = j, a <strong><em>validating cycle</em></strong>.

<a id="b2"></a>

Assuming that we also need to store pointers to objects in our direct-address table, we can store them in an array that is parallel to either T or S. Since S is smaller than T, we’ll use an array S′, allocated to be the same size as S, for these pointers. Thus, if the dictionary contains an object x with key k, then there is a validating cycle and S′\[T\[k\]\] points to x.

<a id="b3"></a>

The operations on the dictionary work as follows:

<a id="b4"></a>

- Initialization: Simply set S.top = 0, so that there are no valid entries in the stack.

<a id="b5"></a>

- `SEARCH`: Given key k, check whether key k is in a validating cycle, i.e., whether 1 ≤ T\[k\] ≤ S.top and S\[T\[k\]\] = k. If so, return S′\[T\[k\]\]; otherwise, return `NIL`.

<a id="b6"></a>

- `INSERT`: To insert object x with key k, assuming that this object is not already in the dictionary, increment S.top, set S\[S.top\] = k, set S′\[S.top\] = x, and set T\[k\] = S.top.

<a id="b7"></a>

- `DELETE`: To delete object x with key k, assuming that this object is in the dictionary, we need to break the validating cycle. The trick is to also ensure that we don’t leave a “hole” in the stack, and we solve this problem by moving the top entry of the stack into the position being vacated—and then fixing up <em>that</em> entry’s validating cycle. That is, execute the following sequence of assignments:

<a id="b8"></a>

$$
S[T[k]] = S[S.\mathrm{top}] S'[T[k]] = S'[S.\mathrm{top}]
$$

<a id="b9"></a>

$$
T[S[T[k]]] = T[k]
$$

<a id="b10"></a>

T\[k\] = `NIL` S.top = S.top − 1

<a id="b11"></a>

Each of these operations—initialization, `SEARCH`, `INSERT`, and `DELETE`—takes O(1) time.
