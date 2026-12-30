# Linked list representation

Source pages 466–468 · [中文](../zh/clrs-sup-2-l-19-3.md) · [目录](../目录.md)

[Textbook](clrs-19-2.md#b0)

<a id="b0"></a>

- Each set is a singly linked list, represented by an object with attributes

<a id="b1"></a>

- <em>head</em>: the first element in the list, assumed to be the set’s representative, and

<a id="b2"></a>

- <em>tail</em>: the last element in the list.

<a id="b3"></a>

Objects may appear within the list in any order.

<a id="b4"></a>

- Each object in the list has attributes for

<a id="b5"></a>

- the set member,

<a id="b6"></a>

- pointer to the set object, and

<a id="b7"></a>

- next.

<a id="b8"></a>

`MAKE-SET`: create a singleton list.

<a id="b9"></a>

`FIND-SET`: follow the pointer back to the list object, and then follow the <em>head</em> pointer to the representative.

<a id="b10"></a>

`UNION`: a couple of ways to do it.

<a id="b11"></a>

1\. `UNION`(x, y): append y’s list onto end of x’s list. Use x’s tail pointer to find the end.

<a id="b12"></a>

![Diagram from Linked list representation](../../assets/supfig/c084.svg)

<a id="b13"></a>

> \[The top part of the figure shows two sets before the operation `UNION`(S<sub>1</sub>, S<sub>2</sub>). The bottom part shows the result of the `UNION` operation.\]

<a id="b14"></a>

- Need to update the pointer back to the set object for every node on y’s list.

<a id="b15"></a>

- If appending a large list onto a small list, it can take a while.

<a id="b16"></a>

| Operation | # objects updated |
| --- | --- |
| `UNION`(x<sub>2</sub>, x<sub>1</sub>) | 1 |
| `UNION`(x<sub>3</sub>, x<sub>2</sub>) | 2 |
| `UNION`(x<sub>4</sub>, x<sub>3</sub>) | 3 |
| `UNION`(x<sub>5</sub>, x<sub>4</sub>) | 4 |
| ⋮ | ⋮ |
| `UNION`(x<sub>n</sub>, x<sub>n−1</sub>) | n − 1 |
|   | Θ(n<sup>2</sup>) total |

<a id="b17"></a>

Amortized time per operation = Θ(n).

<a id="b18"></a>

2\. <strong><em>Weighted-union heuristic:</em></strong> Always append the smaller list to the larger list. (Break ties arbitrarily.)

<a id="b19"></a>

A single union can still take Ω(n) time, e.g., if both sets have n/2 members.

<a id="b20"></a>

#### Theorem

<a id="b21"></a>

With weighted union, a sequence of m operations on n elements takes O(m + n lg n) time.

<a id="b22"></a>

<strong><em>Sketch of proof</em></strong> Each `MAKE-SET` and `FIND-SET` still takes O(1). How many times can each object’s representative pointer be updated? It must be in the smaller set each time.

<a id="b23"></a>

| times updated | size of resulting set |
| --- | --- |
| 1 | ≥ 2 |
| 2 | ≥ 4 |
| 3 | ≥ 8 |
| ⋮ | ⋮ |
| k | ≥ 2<sup>k</sup> |
| ⋮ | ⋮ |
| lg n | ≥ n |

<a id="b24"></a>

Therefore, each representative is updated ≤ lg n times. (theorem) ∎

<a id="b25"></a>

Seems pretty good, but we can do much better.
