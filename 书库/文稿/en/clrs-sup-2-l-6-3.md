# Maintaining the heap property

Source pages 128–130 · [中文](../zh/clrs-sup-2-l-6-3.md) · [目录](../目录.md)

[Textbook](clrs-6-2.md#b0)

<a id="b0"></a>

`MAX-HEAPIFY` is important for manipulating max-heaps. It is used to maintain the max-heap property.

<a id="b1"></a>

- Before `MAX-HEAPIFY`, A\[i\] may be smaller than its children.

<a id="b2"></a>

- Assume that left and right subtrees of i are max-heaps. (No violations of max-heap property within the left and right subtrees. The only violation within the subtree rooted at i could be between i and its children.)

<a id="b3"></a>

- After `MAX-HEAPIFY`, subtree rooted at i is a max-heap.

<a id="b4"></a>

```
MAX-HEAPIFY(A, i)
  l = LEFT(i)
  r = RIGHT(i)
  if l ≤ A.heap-size and A[l] > A[i]
    largest = l
  else largest = i
  if r ≤ A.heap-size and A[r] > A[largest]
    largest = r
  if largest ≠ i
    exchange A[i] with A[largest]
    MAX-HEAPIFY(A, largest)
```

<a id="b5"></a>

The way `MAX-HEAPIFY` works:

<a id="b6"></a>

- Compare A\[i\], A\[`LEFT`(i)\], and A\[`RIGHT`(i)\].

<a id="b7"></a>

- If necessary, swap A\[i\] with the larger of the two children to preserve heap property.

<a id="b8"></a>

- Continue this process of comparing and swapping down the heap, until subtree rooted at i is max-heap. If we hit a leaf, then the subtree rooted at the leaf is trivially a max-heap.

<a id="b9"></a>

Run `MAX-HEAPIFY` on the following heap example.

<a id="b10"></a>

![Diagram from Maintaining the heap property](../../assets/supfig/c015.svg)

<a id="b11"></a>

- Node 2 violates the max-heap property.

<a id="b12"></a>

- Compare node 2 with its children, and then swap it with the larger of the two children.

<a id="b13"></a>

- Continue down the tree, swapping until the value is properly placed at the root of a subtree that is a max-heap. In this case, the max-heap is a leaf.

<a id="b14"></a>

#### Time

<a id="b15"></a>

$$
O(\lg  n) .
$$

<a id="b16"></a>

#### Analysis

<a id="b17"></a>

> \[Instead of book’s formal analysis with recurrence, just come up with O(lg n) intuitively.\] Heap is almost-complete binary tree, hence must process O(lg n) levels, with constant work at each level (comparing 3 items and maybe swapping 2).
