# The heapsort algorithm

Source pages 131–132 · [中文](../zh/clrs-sup-2-l-6-5.md) · [目录](../目录.md)

[Textbook](clrs-6-4.md#b0)

<a id="b0"></a>

Given an input array, the heapsort algorithm acts as follows:

<a id="b1"></a>

- Builds a max-heap from the array.

<a id="b2"></a>

- Starting with the root (the maximum element), the algorithm places the maximum element into the correct place in the array by swapping it with the element in the last position in the array.

<a id="b3"></a>

- “Discard” this last node (knowing that it is in its correct place) by decreasing the heap size, and calling `MAX-HEAPIFY` on the new (possibly incorrectly-placed) root.

<a id="b4"></a>

- Repeat this “discarding” process until only one node (the smallest element) remains, and therefore is in the correct place in the array.

<a id="b5"></a>

```
HEAPSORT(A, n)
  BUILD-MAX-HEAP(A, n)
  for i = n downto 2
    exchange A[1] with A[i]
    A.heap-size = A.heap-size − 1
    MAX-HEAPIFY(A, 1)
```

<a id="b6"></a>

#### Example

<a id="b7"></a>

Sort an example heap on the board. \[Nodes with heavy outline are no longer in the heap.\]

<a id="b8"></a>

![Diagram from The heapsort algorithm](../../assets/supfig/c017.svg)

<a id="b9"></a>

### Analysis

<a id="b10"></a>

- `BUILD-MAX-HEAP`: O(n)

<a id="b11"></a>

- <strong>for</strong> loop: n − 1 times

<a id="b12"></a>

- exchange elements: O(1)

<a id="b13"></a>

- `MAX-HEAPIFY`: O(lg n)

<a id="b14"></a>

Total time: O(n lg n).

<a id="b15"></a>

Though heapsort is a great algorithm, a well-implemented quicksort usually beats it in practice.
