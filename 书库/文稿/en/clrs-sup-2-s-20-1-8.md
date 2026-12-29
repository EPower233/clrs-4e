# Solution to Exercise 20.1-8

Source page 503 · [中文](../zh/clrs-sup-2-s-20-1-8.md) · [目录](../目录.md)

[Question](clrs-20-1.md#b28)

<a id="b0"></a>

By [Theorems 11.1](clrs-11-2.md#b33) and [11.2](clrs-11-2.md#b37), the expected search time is Θ(1 + α), where α is the load factor of the hash table. If α is a constant, then so is the expected search time.

<a id="b1"></a>

Using a hash table creates a couple of disadvantages. First, the worst-case search time for a neighbor of vertex u is Θ(degree(u)). Second, creating a hash table for each vertex requires significant extra space compared with plain adjaency lists.

<a id="b2"></a>

One way to reduce the worst-case search time is to sort each linked list in a hash-table slot. Then, by using binary search, the worst-case search time for a neighbor of vertex u is Θ(lg degree(u)). Alternatively, the neighbors of a vertex can be stored in a balanced binary search tree, again giving a worst-case search time for a neighbor of vertex u as Θ(lg degree(u)). The expected search time would no longer be constant, however.
