# Simple array-based data structures: arrays, matrices, stacks, and queues

Source pages 220–224 · [中文](../zh/clrs-sup-2-l-10-2.md) · [目录](../目录.md)

<a id="b0"></a>

### Arrays

<a id="b1"></a>

Arrays store elements contiguously in memory.

<a id="b2"></a>

- If

<a id="b3"></a>

- the first element of an array has index s,

<a id="b4"></a>

- the array starts at memory address a, and

<a id="b5"></a>

- each element occupies b bytes,

<a id="b6"></a>

then the ith element occupies bytes a + b(i − s) through a + b(i + 1 − s) − 1.

<a id="b7"></a>

The most common values for s are 0 and 1.

<a id="b8"></a>

- s = 0 ⇒ a + bi through a + b(i + 1) − 1.

<a id="b9"></a>

- s = 1 ⇒ a + b(i − 1) through a + bi − 1.

<a id="b10"></a>

- The computer can access any array element in constant time (assuming that the computer can access all memory locations in same amount of time).

<a id="b11"></a>

- If elements of an array occupy different numbers of bytes, elements might be accessed incorrectly or not in constant time. Therefore, most programming languages require that each element of an array must be the same size. Sometimes, pointers to objects are stored instead of objects themselves in order to meet this requirement.

<a id="b12"></a>

### Matrices

<a id="b13"></a>

Notation: an m × n matrix has m rows and n columns.

<a id="b14"></a>

We represent a matrix with one or more arrays.

<a id="b15"></a>

Two common ways to store a matrix:

<a id="b16"></a>

- <strong><em>Row-major</em></strong>: matrix is stored row by row.

<a id="b17"></a>

- <strong><em>Column-major</em></strong>: matrix is stored column by column.

<a id="b18"></a>

<strong><em>Example:</em></strong> Consider the 2 × 3 matrix

<a id="b19"></a>

$$
M=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}.\qquad(\ast)
$$

<a id="b20"></a>

Row-major order: store two rows 1 2 3 and 4 5 6

<a id="b21"></a>

Column-major order: store three columns 1 4; 2 5; and 3 6.

<a id="b22"></a>

There are many ways to store M. Shown below, from left to right, are four possible ways:

<a id="b23"></a>

1\. In row-major order, single array.

<a id="b24"></a>

2\. In column-major order, single array.

<a id="b25"></a>

3\. In row-major order, one array per row with a single array of pointers to the row arrays.

<a id="b26"></a>

4\. In column-major order, one array per column with a single array of pointers to the column arrays.

<a id="b27"></a>

1\. Row-major order, one array

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | 3 | 4 | 5 | 6 |



2. Column-major order, one array

|   |   |   |   |   |   |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | 2 | 5 | 3 | 6 |



3. Pointers to row arrays

| → | 1 | 2 | 3 |
| --- | --- | --- | --- |
| → | 4 | 5 | 6 |



4. Pointers to column arrays

| → | 1 | 4 |
| --- | --- | --- |
| → | 2 | 5 |
| → | 3 | 6 |

<a id="b28"></a>

There are other ways to store matrices. In the <strong><em>block representation</em></strong>, divide a matrix into blocks and then store each block contiguously. For example, divide a 4 × 4 matrix into 2 × 2 blocks, such as

<a id="b29"></a>

$$
\left(\begin{array}{cc|cc}1&2&3&4\\5&6&7&8\\\hline 9&10&11&12\\13&14&15&16\end{array}\right)
$$

<a id="b30"></a>

and store the matrix in a single array in the order ⟨1, 2, 5, 6, 3, 4, 7, 8, 9, 10, 13, 14,

<a id="b31"></a>

$$
11,\allowbreak  12,\allowbreak  15,\allowbreak  16\rangle .
$$

<a id="b32"></a>

### Stacks and Queues

<a id="b33"></a>

Stacks and queues are dynamic sets in which the element removed from the set by the `DELETE` operation is prespecified.

<a id="b34"></a>

<strong><em>Stack</em></strong>: the element deleted is the one that was most recently inserted. Stacks use a <strong><em>last-in, first-out</em></strong>, or <strong><em>LIFO</em></strong>, policy.

<a id="b35"></a>

<strong><em>Queue</em></strong>: the element deleted is the one that has been in the set for the longest time. Queues use a <strong><em>first-in, first-out</em></strong>, or <strong><em>FIFO</em></strong>, policy.

<a id="b36"></a>

#### Stacks

<a id="b37"></a>

Implement a stack of at most n elements with an array S\[1: n\]. Attribute S.top indexes the most recently inserted element. The stack contains elements S\[1: S.top\], where S\[1\] is the element at the bottom of the stack and S\[S.top\] is the element at the top. Attribute S.size = n gives the size of the array.

<a id="b38"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $S$ | 15 | 6 | 2 | 9 |   |   |   |
|   |   |   |   | ↑<br>$S.\mathit{top}=4$ |   |   |   |



|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $S$ | 15 | 6 | 2 | 9 | 17 | 3 |   |
|   |   |   |   |   |   | ↑<br>$S.\mathit{top}=6$ |   |



|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $S$ | 15 | 6 | 2 | 9 | 17 | 3 |   |
|   |   |   |   |   | ↑<br>$S.\mathit{top}=5$ |   |   |

<a id="b39"></a>

Stack operations: `PUSH`, `POP`, `STACK-EMPTY`.

<a id="b40"></a>

- `STACK-EMPTY`: When S.top = 0, the stack contains no elements and is empty.

<a id="b41"></a>

```
STACK-EMPTY(S)
  if S.top == 0
    return TRUE
  else return FALSE
```

<a id="b42"></a>

- `PUSH`: The `INSERT` operation on a stack. Like pushing a plate on top of a stack of plates in a cafeteria. Pushing onto a full stack causes an overflow.

<a id="b43"></a>

```
PUSH(S, x)
  if S.top == S.size
    error “overflow”
  else S.top = S.top + 1
    S[S.top] = x
```

<a id="b44"></a>

- `POP`: The `DELETE` operation on a stack. Like popping off the plate on the top the stack. Order in which plates are popped from the stack is reverse of order in which they were pushed. Popping an empty stack causes underflow.

<a id="b45"></a>

```
POP(S)
  if STACK-EMPTY(S)
    error “underflow”
  else S.top = S.top − 1
    return S[S.top + 1]
```

<a id="b46"></a>

All three stack operations take O(1) time.

<a id="b47"></a>

The figure above shows an array implementation of a stack S.

<a id="b48"></a>

- Left: Stack S has 4 elements. The top element is 9.

<a id="b49"></a>

- Middle: Stack S after the calls `PUSH`(S, 17) and `PUSH`(S, 3).

<a id="b50"></a>

- Right: Stack S after the call `POP`(S) has returned the element 3. Although element 3 still appears in the array, it is no longer in the stack; the top is element 17.

<a id="b51"></a>

#### Queues

<a id="b52"></a>

Inserting into a queue is <strong><em>enqueuing</em></strong>, and deleting from a queue is <strong><em>dequeuing</em></strong>.

<a id="b53"></a>

The FIFO property of a queue causes it to operate like a line of customers waiting for service. A queue has a <strong><em>head</em></strong> and a <strong><em>tail</em></strong>.

<a id="b54"></a>

- When an element is enqueued, it goes to the tail of the queue, just as a newly arriving customer takes a place at the end of the line.

<a id="b55"></a>

- The element dequeued is the one at the head of the queue, like the customer at the head of the line who has waited the longest.

<a id="b56"></a>

Implement a queue of at most n − 1 elements with an array Q\[1: n\].

<a id="b57"></a>

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $Q$ |   |   |   |   |   |   | 15 | 6 | 9 | 8 | 4 |   |
|   |   |   |   |   |   |   | ↑<br>$Q.\mathit{head}=7$ |   |   |   |   | ↑<br>$Q.\mathit{tail}=12$ |



|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $Q$ | 3 | 5 |   |   |   |   | 15 | 6 | 9 | 8 | 4 | 17 |
|   |   |   | ↑<br>$Q.\mathit{tail}=3$ |   |   |   | ↑<br>$Q.\mathit{head}=7$ |   |   |   |   |   |



|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $Q$ | 3 | 5 |   |   |   |   | 15 | 6 | 9 | 8 | 4 | 17 |
|   |   |   | ↑<br>$Q.\mathit{tail}=3$ |   |   |   |   | ↑<br>$Q.\mathit{head}=8$ |   |   |   |   |

<a id="b58"></a>

- Q.head indexes the head.

<a id="b59"></a>

- Q.tail indexes the next location at which at which a new element will be inserted into the queue.

<a id="b60"></a>

- Elements reside in Q.head, Q.head + 1, …, Q.tail − 1, wrapping around so that Q\[1\] follows Q\[n\].

<a id="b61"></a>

- Initially, Q.head = Q.tail = 1.

<a id="b62"></a>

- Q.head = Q.tail ⇒ queue is empty. Attempting to dequeue causes underflow.

<a id="b63"></a>

- Q.head = Q.tail + 1 or both Q.head = 1 and Q.tail = n ⇒ the queue is full. Attempting to enqueue causes overflow.

<a id="b64"></a>

- Attribute Q.size gives the size n of the array.

<a id="b65"></a>

> \[The `ENQUEUE` and `DEQUEUE` procedures here omit error checking for overflow and underflow. [Exercise 10.1-5](clrs-10-1.md#b41) in the book adds these checks.\]

<a id="b66"></a>

```
ENQUEUE(Q, x)
  Q[Q.tail] = x
  if Q.tail == Q.size
    Q.tail = 1
  else Q.tail = Q.tail + 1
```

<a id="b67"></a>

```
DEQUEUE(Q, n)
  x = Q[Q.head]
  if Q.head == Q.size
    Q.head = 1
  else Q.head = Q.head + 1
  return x
```

<a id="b68"></a>

The two queue operations take O(1) time.

<a id="b69"></a>

The figure above shows a queue implemented using an array Q\[1: 12\].

<a id="b70"></a>

- Top: Queue Q has 5 elements, in locations Q\[7: 11\].

<a id="b71"></a>

- Middle: Queue Q after the calls `ENQUEUE`(Q, 17), `ENQUEUE`(Q, 3), and `ENQUEUE`(Q, 5).

<a id="b72"></a>

- Bottom: Queue Q after the call `DEQUEUE`(Q) has returned the key value 15 formerly at the head. The new head has key 6. Although 15 is still in the array, it is not in the queue.
