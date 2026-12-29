# Heaps

Source pages 127–128 · [中文](../zh/clrs-sup-2-l-6-2.md) · [目录](../目录.md)

[Textbook](clrs-6-1.md#b0)

<a id="b0"></a>

### Heap data structure

<a id="b1"></a>

- A heap (<em>not</em> garbage-collected storage) is a nearly complete binary tree.

<a id="b2"></a>

- <strong><em>Height</em></strong> of node = # of edges on a longest simple path from the node down to a leaf.

<a id="b3"></a>

- <strong><em>Height</em></strong> of heap = height of root = Θ(lg n).

<a id="b4"></a>

- A heap can be stored as an array A.

<a id="b5"></a>

- Root of tree is A\[1\].

<a id="b6"></a>

- Parent of A\[i\] = A\[⌊i/2⌋\].

<a id="b7"></a>

- Left child of A\[i\] = A\[2i\].

<a id="b8"></a>

- Right child of A\[i\] = A\[2i + 1\].

<a id="b9"></a>

```
PARENT(i)
  return ⌊i/2⌋
```

<a id="b10"></a>

```
LEFT(i)
  return 2i
```

<a id="b11"></a>

```
RIGHT(i)
  return 2i + 1
```

<a id="b12"></a>

- Computing is fast with binary representation implementation.

<a id="b13"></a>

- Attribute A.heap-<em>size</em> says how many elements are stored in A. Only the elements in A\[1: A.heap-size\] are in the heap.

<a id="b14"></a>

#### Example

<a id="b15"></a>

Of a max-heap in array with <em>heap</em>-size = 10. \[Arcs above and below the array on the right go between parents and children. There is no significance to whether an arc is drawn above or below the array.\]

<a id="b16"></a>

![Diagram from Heaps](../../assets/supfig/c014.svg)

<a id="b17"></a>

### Heap property

<a id="b18"></a>

- For max-heaps (largest element at root), <strong><em>max-heap property:</em></strong> for all nodes i, excluding the root, A\[`PARENT`(i)\] ≥ A\[i\].

<a id="b19"></a>

- For min-heaps (smallest element at root), <strong><em>min-heap property:</em></strong> for all nodes i, excluding the root, A\[`PARENT`(i)\] ≤ A\[i\].

<a id="b20"></a>

By induction and transitivity of ≤, the max-heap property guarantees that the maximum element of a max-heap is at the root. Similar argument for min-heaps.

<a id="b21"></a>

The heapsort algorithm we’ll show uses max-heaps.

<a id="b22"></a>

> \[In general, heaps can be k-ary trees instead of binary trees.\]
