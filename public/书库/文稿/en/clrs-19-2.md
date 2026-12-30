# 19.2 Linked-list representation of disjoint sets

Source pages 687–692 · [中文](../zh/clrs-19-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-19-3.md#b0) · [Manual](clrs-sup-2-l-19-3.md#b0)

参校 · 中文第 3 版 · 21.2 不相交集合的链表表示 · 第 340 页

<a id="b0"></a>

[Figure 19.2](clrs-19-2.md#b2)(a) shows a simple way to implement a disjoint-set data structure: each set is represented by its own linked list. The object for each set has attributes <em>head</em>, pointing to the first object in the list, and <em>tail</em>, pointing to the last object. Each object in the list contains a set member, a pointer to the next object in the list, and a pointer back to the set object. Within each linked list, the objects may appear in any order. The representative is the set member in the first object in the list.

<a id="b1"></a>

With this linked-list representation, both MAKE-SET and FIND-SET require only <em>O</em>(1) time. To carry out MAKE-SET(<em>x</em>), create a new linked list whose only object is <em>x</em>. For FIND-SET(<em>x</em>), just follow the pointer from <em>x</em> back to its set object and then return the member in the object that <em>head</em> points to. For example, in [Figure 19.2](clrs-19-2.md#b2)(a), the call FIND-SET(<em>g</em>) returns <em>f</em>.

<a id="b2"></a>

![Figure 19.2 (a) Linked-list representations of two sets. Set S1 contains members d, f, …](../../assets/credC2/fig-19-2.svg)

<a id="b3"></a>

<strong>[Figure 19.2](clrs-19-2.md#b2) (a)</strong> Linked-list representations of two sets. Set <em>S</em><sub>1</sub> contains members <em>d</em>, <em>f</em>, and <em>g</em>, with representative <em>f</em>, and set <em>S</em><sub>2</sub> contains members <em>b</em>, <em>c</em>, <em>e</em>, and <em>h</em>, with representative <em>c</em>. Each object in the list contains a set member, a pointer to the next object in the list, and a pointer back to the set object. Each set object has pointers <em>head</em> and <em>tail</em> to the first and last objects, respectively. <strong>(b)</strong> The result of UNION(<em>g</em>, <em>e</em>), which appends the linked list containing <em>e</em> to the linked list containing <em>g</em>. The representative of the resulting set is <em>f</em>. The set object for <em>e</em>’s list, <em>S</em><sub>2</sub>, is destroyed.

<a id="b4"></a>

### A simple implementation of union

<a id="b5"></a>

The simplest implementation of the UNION operation using the linked-list set representation takes significantly more time than MAKE-SET or FIND-SET. As [Figure 19.2](clrs-19-2.md#b2)(b) shows, the operation UNION(<em>x</em>, <em>y</em>) appends <em>y</em>’s list onto the end of <em>x</em>’s list. The representative of <em>x</em>’s list becomes the representative of the resulting set. To quickly find where to append <em>y</em>’s list, use the <em>tail</em> pointer for <em>x</em>’s list. Because all members of <em>y</em>’s list join <em>x</em>’s list, the UNION operation destroys the set object for <em>y</em>’s list. The UNION operation is where this implementation pays the price for FIND-SET taking constant time: UNION must also update the pointer to the set object for each object originally on <em>y</em>’s list, which takes time linear in the length of <em>y</em>’s list. In [Figure 19.2](clrs-19-2.md#b2), for example, the operation UNION(<em>g</em>, <em>e</em>) causes pointers to be updated in the objects for <em>b</em>, <em>c</em>, <em>e</em>, and <em>h</em>.

<a id="b6"></a>

In fact, we can construct a sequence of <em>m</em> operations on <em>n</em> objects that requires Θ(<em>n</em><sup>2</sup>) time. Starting with objects <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>, execute the sequence of <em>n</em> MAKE-SET operations followed by <em>n</em> − 1 UNION operations shown in [Figure 19.3](clrs-19-2.md#b7), so that <em>m</em> = 2<em>n</em>−1. The <em>n</em> MAKE-SET operations take Θ(<em>n</em>) time. Because the <em>i</em>th UNION operation updates <em>i</em> objects, the total number of objects updated by all <em>n</em>−1 UNION operations forms an arithmetic series:

<a id="b7"></a>

| Operation | Number of objects updated |
| --- | --- |
| MAKE-SET(x<sub>1</sub>) | 1 |
| MAKE-SET(x<sub>2</sub>) | 1 |
| ⋮ | ⋮ |
| MAKE-SET(x<sub>n</sub>) | 1 |
| UNION(x<sub>2</sub>, x<sub>1</sub>) | 1 |
| UNION(x<sub>3</sub>, x<sub>2</sub>) | 2 |
| UNION(x<sub>4</sub>, x<sub>3</sub>) | 3 |
| ⋮ | ⋮ |
| UNION(x<sub>n</sub>, x<sub>n−1</sub>) | n − 1 |

<a id="b8"></a>

<strong>[Figure 19.3](clrs-19-2.md#b7)</strong> A sequence of 2<em>n</em> − 1 operations on <em>n</em> objects that takes Θ(<em>n</em><sup>2</sup>) time, or Θ(<em>n</em>) time per operation on average, using the linked-list set representation and the simple implementation of UNION.

<a id="b9"></a>

$$
\sum_{i=1}^{n-1}i=\Theta(n^2)\,.
$$

<a id="b10"></a>

The total number of operations is 2<em>n</em>−1, and so each operation on average requires Θ(<em>n</em>) time. That is, the amortized time of an operation is Θ(<em>n</em>).

<a id="b11"></a>

### A weighted-union heuristic

<a id="b12"></a>

In the worst case, the above implementation of UNION requires an average of Θ(<em>n</em>) time per call, because it might be appending a longer list onto a shorter list, and the procedure must update the pointer to the set object for each member of the longer list. Suppose instead that each list also includes the length of the list (which can be maintained straightforwardly with constant overhead) and that the UNION procedure always appends the shorter list onto the longer, breaking ties arbitrarily. With this simple <strong><em>weighted-union heuristic</em></strong>, a single UNION operation can still take Ω(<em>n</em>) time if both sets have Ω(<em>n</em>) members. As the following theorem shows, however, a sequence of <em>m</em> MAKE-SET, UNION, and FIND-SET operations, <em>n</em> of which are MAKE-SET operations, takes <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>) time.

<a id="b13"></a>

> <strong><em>Theorem 19.1</em></strong>

<a id="b14"></a>

Using the linked-list representation of disjoint sets and the weighted-union heuristic, a sequence of <em>m</em> MAKE-SET, UNION, and FIND-SET operations, <em>n</em> of which are MAKE-SET operations, takes <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>) time.

<a id="b15"></a>

<strong><em>Proof</em></strong> Because each UNION operation unites two disjoint sets, at most <em>n</em> − 1 UNION operations occur over all. We now bound the total time taken by these UNION operations. We start by determining, for each object, an upper bound on the number of times the object’s pointer back to its set object is updated. Consider a particular object <em>x</em>. Each time <em>x</em>’s pointer is updated, <em>x</em> must have started in the smaller set. The first time <em>x</em>’s pointer is updated, therefore, the resulting set must have at least 2 members. Similarly, the next time <em>x</em>’s pointer is updated, the resulting set must have had at least 4 members. Continuing on, for any <em>k</em> ≤ <em>n</em>, after <em>x</em>’s pointer has been updated ⌈lg <em>k</em>⌉ times, the resulting set must have at least <em>k</em> members. Since the largest set has at most <em>n</em> members, each object’s pointer is updated at most ⌈lg <em>n</em>⌉ times over all the UNION operations. Thus the total time spent updating object pointers over all UNION operations is <em>O</em>(<em>n</em> lg <em>n</em>). We must also account for updating the <em>tail</em> pointers and the list lengths, which take only Θ(1) time per UNION operation. The total time spent in all UNION operations is thus <em>O</em>(<em>n</em> lg <em>n</em>).

<a id="b16"></a>

The time for the entire sequence of <em>m</em> operations follows. Each MAKE-SET and FIND-SET operation takes <em>O</em>(1) time, and there are <em>O</em>(<em>m</em>) of them. The total time for the entire sequence is thus <em>O</em>(<em>m</em> + <em>n</em> lg <em>n</em>). ▪

<a id="b17"></a>

### Exercises

<a id="b18"></a>

<strong>19.2-1</strong> Write pseudocode for MAKE-SET, FIND-SET, and UNION using the linked-list representation and the weighted-union heuristic. Make sure to specify the attributes that you assume for set objects and list objects.

[Solution](clrs-sup-3-s-19-2-1.md#b0) · [Manual](clrs-sup-2-s-19-2-1.md#b0)

<a id="b19"></a>

<strong>19.2-2</strong> Show the data structure that results and the answers returned by the FIND-SET operations in the following program. Use the linked-list representation with the weighted-union heuristic. Assume that if the sets containing <em>x</em><sub><em>i</em></sub> and <em>x</em><sub><em>j</em></sub> have the same size, then the operation UNION(<em>x</em><sub><em>i</em></sub>, <em>x</em><sub><em>j</em></sub>) appends <em>x</em><sub><em>j</em></sub>’s list onto <em>x</em><sub><em>i</em></sub>’s list.

[Solution](clrs-sup-3-s-19-2-2.md#b0) · [Manual](clrs-sup-2-s-19-2-2.md#b0)

<a id="b20"></a>

```
 1  for i = 1 to 16
 2      MAKE-SET(x_{i})
 3  for i = 1 to 15 by 2
 4      UNION(x_{i}, x_{i+1})
 5  for i = 1 to 13 by 4
 6      UNION(x_{i}, x_{i+2})
 7  UNION(x₁, x₅)
 8  UNION(x₁₁, x₁₃)
 9  UNION(x₁, x₁₀)
10  FIND-SET(x₂)
11  FIND-SET(x₉)
```

<a id="b21"></a>

<strong>19.2-3</strong> Adapt the aggregate proof of [Theorem 19.1](clrs-19-2.md#b13) to obtain amortized time bounds of <em>O</em>(1) for MAKE-SET and FIND-SET and <em>O</em>(lg <em>n</em>) for UNION using the linked-list representation and the weighted-union heuristic.

[Solution](clrs-sup-3-s-19-2-3.md#b0) · [Manual](clrs-sup-2-s-19-2-3.md#b0)

<a id="b22"></a>

<strong>19.2-4</strong> Give a tight asymptotic bound on the running time of the sequence of operations in [Figure 19.3](clrs-19-2.md#b7) assuming the linked-list representation and the weighted-union heuristic.

[Solution](clrs-sup-3-s-19-2-4.md#b0) · [Manual](clrs-sup-2-s-19-2-4.md#b0)

<a id="b23"></a>

<strong>19.2-5</strong> Professor Gompers suspects that it might be possible to keep just one pointer in each set object, rather than two (<em>head</em> and <em>tail</em>), while keeping the number of pointers in each list element at two. Show that the professor’s suspicion is well founded by describing how to represent each set by a linked list such that each operation has the same running time as the operations described in this section. Describe also how the operations work. Your scheme should allow for the weighted-union heuristic, with the same effect as described in this section. (<em>Hint</em>: Use the tail of a linked list as its set’s representative.)

[Solution](clrs-sup-3-s-19-2-5.md#b0) · [Manual](clrs-sup-2-s-19-2-5.md#b0)

<a id="b24"></a>

<strong>19.2-6</strong> Suggest a simple change to the UNION procedure for the linked-list representation that removes the need to keep the <em>tail</em> pointer to the last object in each list. Regardless of whether the weighted-union heuristic is used, your change should not change the asymptotic running time of the UNION procedure. (<em>Hint</em>: Rather than appending one list to another, splice them together.)

[Solution](clrs-sup-3-s-19-2-6.md#b0) · [Manual](clrs-sup-2-s-19-2-6.md#b0)
