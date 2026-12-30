# Priority queues

Source pages 133–136 · [中文](../zh/clrs-sup-2-l-6-6.md) · [目录](../目录.md)

[Textbook](clrs-6-5.md#b0)

<a id="b0"></a>

Heaps efficiently implement priority queues. These notes will deal with max-priority queues implemented with max-heaps. Min-priority queues are implemented with min-heaps similarly.

<a id="b1"></a>

A heap gives a good compromise between fast insertion but slow extraction and vice versa. Both operations take O(lg n) time.

<a id="b2"></a>

### Priority queue

<a id="b3"></a>

- Maintains a dynamic set S of elements.

<a id="b4"></a>

- Each set element has a <strong><em>key</em></strong>—an associated value.

<a id="b5"></a>

- Max-priority queue supports dynamic-set operations:

<a id="b6"></a>

- `INSERT`(S, x, k): inserts element x with key k into set S.

<a id="b7"></a>

- `MAXIMUM`(S): returns element of S with largest key.

<a id="b8"></a>

- `EXTRACT-MAX`(S): removes and returns element of S with largest key.

<a id="b9"></a>

- `INCREASE-KEY`(S, x, k): increases value of element x’s key to k. Assumes k ≥ x’s current key value.

<a id="b10"></a>

- Example max-priority queue application: schedule jobs on shared computer. Scheduler adds new jobs to run by calling `INSERT` and runs the job with the highest priority among those pending by calling `EXTRACT-MAX`.

<a id="b11"></a>

- Min-priority queue supports similar operations:

<a id="b12"></a>

- `INSERT`(S, x, k): inserts element x with key k into set S.

<a id="b13"></a>

- `MINIMUM`(S): returns element of S with smallest key.

<a id="b14"></a>

- `EXTRACT-MIN`(S): removes and returns element of S with smallest key.

<a id="b15"></a>

- `DECREASE-KEY`(S, x, k): decreases value of element x’s key to k. Assumes k ≤ x’s current key value.

<a id="b16"></a>

- Example min-priority queue application: event-driven simulator. Events are simulated in order of time of occurrence by calling `EXTRACT-MIN`.

<a id="b17"></a>

Elements in the priority queue correspond to objects in the application that uses the priority queue. Each object contains a key. Need to be able to map between application objects and array indices in the heap. Two suggested ways:

<a id="b18"></a>

- Each heap element has a <strong><em>handle</em></strong> that allows access to an object in the application, and each object in the application has a handle (likely an array index) to access the heap element. Good software engineering practice is to make the handles opaque to the surrounding code.

<a id="b19"></a>

- Store within the priority queue a mapping from application objects to array indices in the heap.

<a id="b20"></a>

Advantage: application objects don’t need to use handles.

<a id="b21"></a>

Disadvantage: need to establish and maintain the mapping.

<a id="b22"></a>

One option would be to use a hash table (see [Chapter 11](clrs-11.md)) \[which is how Python dictionaries are implemented\].

<a id="b23"></a>

Will examine how to implement max-priority queue operations.

<a id="b24"></a>

### Finding the maximum element

<a id="b25"></a>

Getting the maximum element is easy: it’s the root. First, check that the heap is not empty.

<a id="b26"></a>

```
MAX-HEAP-MAXIMUM(A)
  if A.heap-size < 1
    error “heap underflow”
  return the element in A[1]
```

<a id="b27"></a>

#### Time

<a id="b28"></a>

$$
\Theta (1) .
$$

<a id="b29"></a>

### Extracting the maximum element

<a id="b30"></a>

Given the array A:

<a id="b31"></a>

- Identify the maximum element by calling `MAX-HEAP-MAXIMUM`.

<a id="b32"></a>

- Make the last node in the tree the new root.

<a id="b33"></a>

- Remove the last node from the heap by decrementing <em>heap</em>-<em>size</em>.

<a id="b34"></a>

- Re-heapify the heap by calling `MAX-HEAPIFY`. Implicitly assume that `MAX-HEAPIFY` compares objects based on keys, and also that it updates the mapping between objects and array indices as necessary.

<a id="b35"></a>

- Return the copy of the maximum element.

<a id="b36"></a>

```
MAX-HEAP-EXTRACT-MAX(A)
  max = MAX-HEAP-MAXIMUM(A)
  A[1] = A[A.heap-size]
  A.heap-size = A.heap-size − 1
  MAX-HEAPIFY(A, 1)  // remakes heap
  return max
```

<a id="b37"></a>

#### Analysis

<a id="b38"></a>

Constant-time assignments plus time for `MAX-HEAPIFY`.

<a id="b39"></a>

#### Time

<a id="b40"></a>

$$
O(\lg  n) .
$$

<a id="b41"></a>

#### Example

<a id="b42"></a>

Run `HEAP-EXTRACT-MAX` on first heap example.

<a id="b43"></a>

- Take 16 out of node 1.

<a id="b44"></a>

- Move 1 from node 10 to node 1.

<a id="b45"></a>

- Erase node 10.

<a id="b46"></a>

- `MAX-HEAPIFY` from the root to preserve max-heap property.

<a id="b47"></a>

- Note that successive extractions will remove items in reverse sorted order.

<a id="b48"></a>

### Increasing the value of an object’s key

<a id="b49"></a>

Given set S, object x, and new key value k:

<a id="b50"></a>

- Make sure k ≥ x’s current key.

<a id="b51"></a>

- Update x’s key value to k.

<a id="b52"></a>

- Find where in the array where x occurs.

<a id="b53"></a>

- Traverse the tree upward comparing the key to its parent’s key and swapping keys if necessary, until the node’s key is smaller than its parent’s key or reach the root. Update the mapping between objects and array indices as necessary.

<a id="b54"></a>

```
MAX-HEAP-INCREASE-KEY(A, x, k)
  if k < x.key
    error “new key is smaller than current key”
  x.key = k
  find the index i in array A where object x occurs
  while i > 1 and A[PARENT(i)].key < A[i].key
    exchange A[i] with A[PARENT(i)], updating the information that maps
      priority queue objects to array indices
    i = PARENT(i)
```

<a id="b55"></a>

#### Analysis

<a id="b56"></a>

Upward path from node i has length O(lg n) in an n-element heap.

<a id="b57"></a>

#### Time

<a id="b58"></a>

$$
O(\lg  n) .
$$

<a id="b59"></a>

#### Example

<a id="b60"></a>

Increase key of node 9 in first heap example to have value 15. Exchange keys of nodes 4 and 9, then of nodes 2 and 4.

<a id="b61"></a>

### Inserting into the heap

<a id="b62"></a>

Given an object x to insert into the heap:

<a id="b63"></a>

- Check that the heap has space for a new object.

<a id="b64"></a>

- Add a new node to the heap by incrementing <em>heap</em>-<em>size</em>.

<a id="b65"></a>

- Insert a new node in the last position in the heap, with key −∞.

<a id="b66"></a>

- Save the value of x’s key in the variable k, and set x’s key to −∞.

<a id="b67"></a>

- Make x be the last node in the heap, updating the mapping between objects and array indices as necessary.

<a id="b68"></a>

- Increase the −∞ key to k using the `HEAP-INCREASE-KEY` procedure defined above.

<a id="b69"></a>

```
MAX-HEAP-INSERT(A, x, n)
  if A.heap-size == n
    error “heap overflow”
  A.heap-size = A.heap-size + 1
  k = x.key
  x.key = −∞
  A[A.heap-size] = x
  map x to index heap-size in the array
  MAX-HEAP-INCREASE-KEY(A, x, k)
```

<a id="b70"></a>

#### Analysis

<a id="b71"></a>

Constant time assignments + time for `HEAP-INCREASE-KEY`.

<a id="b72"></a>

#### Time

<a id="b73"></a>

$$
O(\lg  n) .
$$

<a id="b74"></a>

Min-priority queue operations are implemented similarly with min-heaps.
