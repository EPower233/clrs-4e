# 10.1 Simple array-based data structures: arrays, matrices, stacks, queues

Source pages 344–352 · [中文](../zh/clrs-10-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-10-2.md#b0) · [Manual](clrs-sup-2-l-10-2.md#b0)

参校 · 中文第 3 版 · 10.1 栈和队列 · 第 143 页

<a id="b0"></a>

### 10.1.1 Arrays

<a id="b1"></a>

We assume that, as in most programming languages, an array is stored as a contiguous sequence of bytes in memory. If the first element of an array has index <em>s</em> (for example, in an array with 1-origin indexing, <em>s</em> = 1), the array starts at memory address <em>a</em>, and each array element occupies <em>b</em> bytes, then the <em>i</em>th element occupies bytes <em>a</em> + <em>b</em>(<em>i</em> – <em>s</em>) through <em>a</em> + <em>b</em>(<em>i</em> – <em>s</em> + 1) – 1. Since most of the arrays in this book are indexed starting at 1, and a few starting at 0, we can simplify these formulas a little. When <em>s</em> = 1, the <em>i</em>th element occupies bytes <em>a</em> + <em>b</em>(<em>i</em> – 1) through <em>a</em> + <em>bi</em> – 1, and when <em>s</em> = 0, the <em>i</em>th element occupies bytes <em>a</em> + <em>bi</em> through <em>a</em> + <em>b</em>(<em>i</em> + 1) – 1.

<a id="b2"></a>

Assuming that the computer can access all memory locations in the same amount of time (as in the RAM model described in [Section 2.2](clrs-2-2.md)), it takes constant time to access any array element, regardless of the index.

<a id="b3"></a>

Most programming languages require each element of a particular array to be the same size. If the elements of a given array might occupy different numbers of bytes, then the above formulas fail to apply, since the element size <em>b</em> is not a constant. In such cases, the array elements are usually objects of varying sizes, and what actually appears in each array element is a pointer to the object. The number of bytes occupied by a pointer is typically the same, no matter what the pointer references, so that to access an object in an array, the above formulas give the address of the pointer to the object and then the pointer must be followed to access the object itself.

<a id="b4"></a>

![Figure 10.1 Four ways to store the 2 × 3 matrix M from equation (10.1). (a) In row-majo…](../../assets/credC1/fig-10-1.svg)

<a id="b5"></a>

<strong>[Figure 10.1](clrs-10-1.md#b4)</strong> Four ways to store the 2 × 3 matrix <em>M</em> from equation (10.1). <strong>(a)</strong> In row-major order, in a single array. <strong>(b)</strong> In column-major order, in a single array. <strong>(c)</strong> In row-major order, with one array per row (tan) and a single array (blue) of pointers to the row arrays. <strong>(d)</strong> In column-major order, with one array per column (tan) and a single array (blue) of pointers to the column arrays.

<a id="b6"></a>

### 10.1.2 Matrices

<a id="b7"></a>

We typically represent a matrix or two-dimensional array by one or more one-dimensional arrays. The two most common ways to store a matrix are row-major and column-major order. Let’s consider an <em>m</em> × <em>n</em> matrix—a matrix with <em>m</em> rows and <em>n</em> columns. In <strong><em>row-major order</em></strong>, the matrix is stored row by row, and in <strong><em>column-major order</em></strong>, the matrix is stored column by column. For example, consider the 2 × 3 matrix

<a id="b8"></a>

$$
M=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}\,.\tag{10.1}
$$

<a id="b9"></a>

Row-major order stores the two rows 1 2 3 and 4 5 6, whereas column-major order stores the three columns 1 4; 2 5; and 3 6.

<a id="b10"></a>

Parts (a) and (b) of [Figure 10.1](clrs-10-1.md#b4) show how to store this matrix using a single one-dimensional array. It’s stored in row-major order in part (a) and in column-major order in part (b). If the rows, columns, and the single array all are indexed starting at <em>s</em>, then <em>M</em> \[<em>i</em>, <em>j</em>\]—the element in row <em>i</em> and column <em>j</em>—is at array index <em>s</em> + (<em>n</em>(<em>i</em> – <em>s</em>)) + (<em>j</em> – <em>s</em>) with row-major order and <em>s</em> + (<em>m</em>(<em>j</em> – <em>s</em>)) + (<em>i</em> – <em>s</em>) with column-major order. When <em>s</em> = 1, the single-array indices are <em>n</em>(<em>i</em> – 1) + <em>j</em> with row-major order and <em>i</em> + <em>m</em>(<em>j</em> – 1) with column-major order. When <em>s</em> = 0, the single-array indices are simpler: <em>ni</em> + <em>j</em> with row-major order and <em>i</em> + <em>mj</em> with column-major order. For the example matrix <em>M</em> with 1-origin indexing, element <em>M</em> \[2, 1\] is stored at index 3(2 – 1) + 1 = 4 in the single array using row-major order and at index 2 + 2(1 – 1) = 2 using column-major order.

<a id="b11"></a>

Parts (c) and (d) of [Figure 10.1](clrs-10-1.md#b4) show multiple-array strategies for storing the example matrix. In part (c), each row is stored in its own array of length <em>n</em>, shown in tan. Another array, with <em>m</em> elements, shown in blue, points to the <em>m</em> row arrays. If we call the blue array <em>A</em>, then <em>A</em>\[<em>i</em>\] points to the array storing the entries for row <em>i</em> of <em>M</em>, and array element <em>A</em>\[<em>i</em>\] \[<em>j</em>\] stores matrix element <em>M</em> \[<em>i</em>, <em>j</em>\]. Part (d) shows the column-major version of the multiple-array representation, with <em>n</em> arrays, each of length <em>m</em>, representing the <em>n</em> columns. Matrix element <em>M</em> \[<em>i</em>, <em>j</em>\] is stored in array element <em>A</em>\[<em>j</em>\] \[<em>i</em>\].

<a id="b12"></a>

Single-array representations are typically more efficient on modern machines than multiple-array representations. But multiple-array representations can sometimes be more flexible, for example, allowing for “ragged arrays,” in which the rows in the row-major version may have different lengths, or symmetrically for the column-major version, where columns may have different lengths.

<a id="b13"></a>

Occasionally, other schemes are used to store matrices. In the <strong><em>block representation</em></strong>, the matrix is divided into blocks, and each block is stored contiguously. For example, a 4 × 4 matrix that is divided into 2 × 2 blocks, such as

<a id="b14"></a>

$$
\left[\begin{array}{cc|cc}1&2&3&4\\5&6&7&8\\\hline9&10&11&12\\13&14&15&16\end{array}\right]
$$

<a id="b15"></a>

might be stored in a single array in the order 〈1, 2, 5, 6, 3, 4, 7, 8, 9, 10, 13, 14, 11, 12, 15, 16〉.

<a id="b16"></a>

### 10.1.3 Stacks and queues

<a id="b17"></a>

Stacks and queues are dynamic sets in which the element removed from the set by the DELETE operation is prespecified. In a <strong><em>stack</em></strong>, the element deleted from the set is the one most recently inserted: the stack implements a <strong><em>last-in</em>, <em>first-out</em></strong>, or <strong><em>LIFO</em></strong>, policy. Similarly, in a <strong><em>queue</em></strong>, the element deleted is always the one that has been in the set for the longest time: the queue implements a <strong><em>first-in, first-out</em></strong>, or <strong><em>FIFO</em></strong>, policy. There are several efficient ways to implement stacks and queues on a computer. Here, you will see how to use an array with attributes to store them.

<a id="b18"></a>

### Stacks

<a id="b19"></a>

The INSERT operation on a stack is often called PUSH, and the DELETE operation, which does not take an element argument, is often called POP. These names are allusions to physical stacks, such as the spring-loaded stacks of plates used in cafeterias. The order in which plates are popped from the stack is the reverse of the order in which they were pushed onto the stack, since only the top plate is accessible.

<a id="b20"></a>

[Figure 10.2](clrs-10-1.md#b21) shows how to implement a stack of at most <em>n</em> elements with an array <em>S</em>\[1 : <em>n</em>\]. The stack has attributes <em>S</em><em>.</em><em>top</em>, indexing the most recently inserted element, and <em>S</em><em>.</em><em>size</em>, equaling the size <em>n</em> of the array. The stack consists of elements <em>S</em>\[1 : <em>S.top</em>\], where <em>S</em>\[1\] is the element at the bottom of the stack and <em>S</em>\[<em>S.top</em>\] is the element at the top.

<a id="b21"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>S</em> | 15 | 6 | 2 | 9 |   |   |   |
|   |   |   |   | ↑<em>S.top</em> = 4 |   |   |   |

(a)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>S</em> | 15 | 6 | 2 | 9 | 17 | 3 |   |
|   |   |   |   |   |   | ↑<em>S.top</em> = 6 |   |

(b)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>S</em> | 15 | 6 | 2 | 9 | 17 | 3 |   |
|   |   |   |   |   | ↑<em>S.top</em> = 5 |   |   |

(c)

<a id="b22"></a>

<strong>[Figure 10.2](clrs-10-1.md#b21)</strong> An array implementation of a stack <em>S</em>. Stack elements appear only in the tan positions. <strong>(a)</strong> Stack <em>S</em> has 4 elements. The top element is 9. <strong>(b)</strong> Stack <em>S</em> after the calls PUSH(<em>S</em>, 17) and PUSH(<em>S</em>, 3). <strong>(c)</strong> Stack <em>S</em> after the call POP(<em>S</em>) has returned the element 3, which is the one most recently pushed. Although element 3 still appears in the array, it is no longer in the stack. The top is element 17.

<a id="b23"></a>

When <em>S</em><em>.</em><em>top</em> = 0, the stack contains no elements and is <strong><em>empty</em></strong>. We can test whether the stack is empty with the query operation STACK-EMPTY. Upon an attempt to pop an empty stack, the stack <strong><em>underflows</em></strong>, which is normally an error. If <em>S</em><em>.</em><em>top</em> exceeds <em>S</em><em>.</em><em>size</em>, the stack <strong><em>overflows</em></strong>.

<a id="b24"></a>

The procedures STACK-EMPTY, PUSH, and POP implement each of the stack operations with just a few lines of code. [Figure 10.2](clrs-10-1.md#b21) shows the effects of the modifying operations PUSH and POP. Each of the three stack operations takes <em>O</em>(1) time.

<a id="b25"></a>

```
STACK-EMPTY(S)
1  if S.top == 0
2      return TRUE
3  else return FALSE
```

<a id="b26"></a>

```
PUSH(S, x)
1  if S.top == S.size
2      error “overflow”
3  else S.top = S.top + 1
4      S[S.top] = x
```

<a id="b27"></a>

```
POP(S)
1  if STACK-EMPTY(S)
2      error “underflow”
3  else S.top = S.top – 1
4      return S[S.top + 1]
```

<a id="b28"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>Q</em> |   |   |   |   |   |   | 15 | 6 | 9 | 8 | 4 |   |
|   |   |   |   |   |   |   | ↑<em>Q.head</em> = 7 |   |   |   |   | ↑<em>Q.tail</em> = 12 |

(a)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>Q</em> | 3 | 5 |   |   |   |   | 15 | 6 | 9 | 8 | 4 | 17 |
|   |   |   | ↑<em>Q.tail</em> = 3 |   |   |   | ↑<em>Q.head</em> = 7 |   |   |   |   |   |

(b)

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <em>Q</em> | 3 | 5 |   |   |   |   | 15 | 6 | 9 | 8 | 4 | 17 |
|   |   |   | ↑<em>Q.tail</em> = 3 |   |   |   |   | ↑<em>Q.head</em> = 8 |   |   |   |   |

(c)

<a id="b29"></a>

<strong>[Figure 10.3](clrs-10-1.md#b28)</strong> A queue implemented using an array <em>Q</em>\[1 : 12\]. Queue elements appear only in the tan positions. <strong>(a)</strong> The queue has 5 elements, in locations <em>Q</em>\[7 : 11\]. <strong>(b)</strong> The configuration of the queue after the calls ENQUEUE(<em>Q</em>, 17), ENQUEUE(<em>Q</em>, 3), and ENQUEUE(<em>Q</em>, 5). <strong>(c)</strong> The configuration of the queue after the call DEQUEUE(<em>Q</em>) returns the key value 15 formerly at the head of the queue. The new head has key 6.

<a id="b30"></a>

### Queues

<a id="b31"></a>

We call the INSERT operation on a queue ENQUEUE, and we call the DELETE operation DEQUEUE. Like the stack operation POP, DEQUEUE takes no element argument. The FIFO property of a queue causes it to operate like a line of customers waiting for service. The queue has a <strong><em>head</em></strong> and a <strong><em>tail</em></strong>. When an element is enqueued, it takes its place at the tail of the queue, just as a newly arriving customer takes a place at the end of the line. The element dequeued is always the one at the head of the queue, like the customer at the head of the line, who has waited the longest.

<a id="b32"></a>

[Figure 10.3](clrs-10-1.md#b28) shows one way to implement a queue of at most <em>n</em> – 1 elements using an array <em>Q</em>\[1 : <em>n</em>\], with the attribute <em>Q</em><em>.</em><em>size</em> equaling the size <em>n</em> of the array. The queue has an attribute <em>Q</em><em>.</em><em>head</em> that indexes, or points to, its head. The attribute <em>Q</em><em>.</em><em>tail</em> indexes the next location at which a newly arriving element will be inserted into the queue. The elements in the queue reside in locations <em>Q</em><em>.</em><em>head</em>, <em>Q</em><em>.</em><em>head</em> + 1, … , <em>Q</em><em>.</em><em>tail</em> – 1, where we “wrap around” in the sense that location 1 immediately follows location <em>n</em> in a circular order. When <em>Q</em><em>.</em><em>head</em> = <em>Q</em><em>.</em><em>tail</em>, the queue is empty. Initially, we have <em>Q</em><em>.</em><em>head</em> = <em>Q</em><em>.</em><em>tail</em> = 1. An attempt to dequeue an element from an empty queue causes the queue to underflow. When <em>Q</em><em>.</em><em>head</em> = <em>Q</em><em>.</em><em>tail</em> + 1 or both <em>Q</em><em>.</em><em>head</em> = 1 and <em>Q</em><em>.</em><em>tail</em> = <em>Q</em><em>.</em><em>size</em>, the queue is full, and an attempt to enqueue an element causes the queue to overflow.

<a id="b33"></a>

In the procedures ENQUEUE and DEQUEUE, we have omitted the error checking for underflow and overflow. ([Exercise 10.1-5](clrs-10-1.md#b41) asks you to supply these checks.) [Figure 10.3](clrs-10-1.md#b28) shows the effects of the ENQUEUE and DEQUEUE operations. Each operation takes <em>O</em>(1) time.

<a id="b34"></a>

```
ENQUEUE(Q, x)
1  Q[Q.tail] = x
2  if Q.tail == Q.size
3      Q.tail = 1
4  else Q.tail = Q.tail + 1
```

<a id="b35"></a>

```
DEQUEUE(Q)
1  x = Q[Q.head]
2  if Q.head == Q.size
3      Q.head = 1
4  else Q.head = Q.head + 1
5  return x
```

<a id="b36"></a>

### Exercises

<a id="b37"></a>

<strong>10.1-1</strong> Consider an <em>m</em> × <em>n</em> matrix in row-major order, where both <em>m</em> and <em>n</em> are powers of 2 and rows and columns are indexed from 0. We can represent a row index <em>i</em> in binary by the lg <em>m</em> bits 〈<em>i</em><sub>lg <em>m</em> – 1</sub>, <em>i</em><sub>lg <em>m</em> – 2</sub>, … , <em>i</em><sub>0</sub>〉 and a column index <em>j</em> in binary by the lg <em>n</em> bits 〈<em>j</em><sub>lg <em>n</em> – 1</sub>, <em>j</em><sub>lg <em>n</em> – 2</sub>, … , <em>j</em><sub>0</sub>〉. Suppose that this matrix is a 2 × 2 block matrix, where each block has <em>m</em>/2 rows and <em>n</em>/2 columns, and it is to be represented by a single array with 0-origin indexing. Show how to construct the binary representation of the (lg <em>m</em> + lg <em>n</em>)-bit index into the single array from the binary representations of <em>i</em> and <em>j</em>.

[Solution](clrs-sup-3-s-10-1-1.md#b0) · [Manual](clrs-sup-2-s-10-1-1.md#b0)

<a id="b38"></a>

<strong>10.1-2</strong> Using [Figure 10.2](clrs-10-1.md#b21) as a model, illustrate the result of each operation in the sequence PUSH(<em>S</em>, 4), PUSH(<em>S</em>, 1), PUSH(<em>S</em>, 3), POP(<em>S</em>), PUSH(<em>S</em>, 8), and POP(<em>S</em>) on an initially empty stack <em>S</em> stored in array <em>S</em>\[1 : 6\]

<a id="b39"></a>

<strong>10.1-3</strong> Explain how to implement two stacks in one array <em>A</em>\[1 : <em>n</em>\] in such a way that neither stack overflows unless the total number of elements in both stacks together is <em>n</em>. The PUSH and POP operations should run in <em>O</em>(1) time.

[Solution](clrs-sup-3-s-10-1-3.md#b0) · [Manual](clrs-sup-2-s-10-1-3.md#b0)

<a id="b40"></a>

<strong>10.1-4</strong> Using [Figure 10.3](clrs-10-1.md#b28) as a model, illustrate the result of each operation in the sequence ENQUEUE(<em>Q</em>, 4), ENQUEUE(<em>Q</em>, 1), ENQUEUE(<em>Q</em>, 3), DEQUEUE(<em>Q</em>), ENQUEUE(<em>Q</em>, 8), and DEQUEUE(<em>Q</em>) on an initially empty queue <em>Q</em> stored in array <em>Q</em>\[1 : 6\].

<a id="b41"></a>

<strong>10.1-5</strong> Rewrite ENQUEUE and DEQUEUE to detect underflow and overflow of a queue.

[Solution](clrs-sup-3-s-10-1-5.md#b0) · [Manual](clrs-sup-2-s-10-1-5.md#b0)

<a id="b42"></a>

<strong>10.1-6</strong> Whereas a stack allows insertion and deletion of elements at only one end, and a queue allows insertion at one end and deletion at the other end, a <strong><em>deque</em></strong> (double-ended queue, pronounced like “deck”) allows insertion and deletion at both ends. Write four <em>O</em>(1)-time procedures to insert elements into and delete elements from both ends of a deque implemented by an array.

<a id="b43"></a>

<strong>10.1-7</strong> Show how to implement a queue using two stacks. Analyze the running time of the queue operations.

[Solution](clrs-sup-3-s-10-1-7.md#b0) · [Manual](clrs-sup-2-s-10-1-7.md#b0)

<a id="b44"></a>

<strong>10.1-8</strong> Show how to implement a stack using two queues. Analyze the running time of the stack operations.

[Solution](clrs-sup-3-s-10-1-8.md#b0) · [Manual](clrs-sup-2-s-10-1-8.md#b0)
