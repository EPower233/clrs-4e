# 优先队列

原版第 133–136 页 · [English](../en/clrs-sup-2-l-6-6.md) · [目录](../目录.md)

[教材](clrs-6-5.md#b0)

<a id="b0"></a>

用堆可以高效地实现优先队列。这份讲义讨论用最大堆实现的最大优先队列。最小优先队列可以用最小堆类似地实现。

<a id="b1"></a>

插入快则提取慢，反之亦然。堆在二者之间取得了很好的平衡，两种操作都只需 O(lg n) 时间。

<a id="b2"></a>

### 优先队列

<a id="b3"></a>

- 维护由若干元素构成的动态集合 S。

<a id="b4"></a>

- 集合中的每个元素都有一个与之关联的值，称为键。

<a id="b5"></a>

- 最大优先队列支持下列动态集合操作：

<a id="b6"></a>

- `INSERT` (S, x, k)：将键为 k 的元素 x 插入集合 S。

<a id="b7"></a>

- `MAXIMUM` (S)：返回 S 中键最大的元素。

<a id="b8"></a>

- `EXTRACT-MAX` (S)：删除并返回 S 中键最大的元素。

<a id="b9"></a>

- `INCREASE-KEY` (S, x, k)：将元素 x 的键增大到 k。假定 k ≥ x 的当前键值。

<a id="b10"></a>

- 最大优先队列的应用举例：在共享计算机上调度作业。调度程序调用 `INSERT` 添加待运行的新作业，调用 `EXTRACT-MAX` 取出等待中的最高优先级作业并运行它。

<a id="b11"></a>

- 最小优先队列支持类似的操作：

<a id="b12"></a>

- `INSERT` (S, x, k)：将键为 k 的元素 x 插入集合 S。

<a id="b13"></a>

- `MINIMUM` (S)：返回 S 中键最小的元素。

<a id="b14"></a>

- `EXTRACT-MIN` (S)：删除并返回 S 中键最小的元素。

<a id="b15"></a>

- `DECREASE-KEY` (S, x, k)：将元素 x 的键减小到 k。假定 k ≤ x 的当前键值。

<a id="b16"></a>

- 最小优先队列的应用举例：事件驱动模拟器。通过调用 `EXTRACT-MIN`，按事件发生的时间顺序进行模拟。

<a id="b17"></a>

优先队列中的元素与使用该队列的应用程序中的对象一一对应。每个对象都包含一个键。需要能够在应用程序的对象和堆的数组下标之间进行映射。建议采用以下两种方法之一：

<a id="b18"></a>

- 每个堆元素都有一个用于访问应用程序中相应对象的句柄，应用程序中的每个对象也都有一个用于访问相应堆元素的句柄（很可能是数组下标）。良好的软件工程实践是让外围代码看不到句柄的内部细节。

<a id="b19"></a>

- 在优先队列内部存储从应用程序对象到堆的数组下标的映射。

<a id="b20"></a>

优点：应用程序中的对象无须使用句柄。

<a id="b21"></a>

缺点：需要建立并维护映射。

<a id="b22"></a>

一种选择是使用散列表（见[第 11 章](clrs-11.md)）［Python 字典就是这样实现的］。

<a id="b23"></a>

下面考察如何实现最大优先队列的各项操作。

<a id="b24"></a>

### 查找最大元素

<a id="b25"></a>

获取最大元素很容易，它就在根结点处。首先检查堆是否非空。

<a id="b26"></a>

```
MAX-HEAP-MAXIMUM(A)
  if A.heap-size < 1
    error “heap underflow”
  return the element in A[1]
```

<a id="b27"></a>

#### 时间

<a id="b28"></a>

$$
\Theta (1) .
$$

<a id="b29"></a>

### 提取最大元素

<a id="b30"></a>

给定数组 A：

<a id="b31"></a>

- 调用 `MAX-HEAP-MAXIMUM` 找出最大元素。

<a id="b32"></a>

- 将树中的最后一个结点作为新的根结点。

<a id="b33"></a>

- 将 heap-size 减 1，从堆中移除最后一个结点。

<a id="b34"></a>

- 调用 `MAX-HEAPIFY`，重新使堆满足堆性质。这里隐含地假定 `MAX-HEAPIFY` 根据键来比较对象，并在必要时更新对象与数组下标之间的映射。

<a id="b35"></a>

- 返回最大元素的副本。

<a id="b36"></a>

```
MAX-HEAP-EXTRACT-MAX(A)
  max = MAX-HEAP-MAXIMUM(A)
  A[1] = A[A.heap-size]
  A.heap-size = A.heap-size − 1
  MAX-HEAPIFY(A, 1)  // 恢复堆性质
  return max
```

<a id="b37"></a>

#### 分析

<a id="b38"></a>

常数时间的赋值操作加上 `MAX-HEAPIFY` 的运行时间。

<a id="b39"></a>

#### 时间

<a id="b40"></a>

$$
O(\lg  n) .
$$

<a id="b41"></a>

#### 例

<a id="b42"></a>

在第一个示例堆上运行 `HEAP-EXTRACT-MAX`。

<a id="b43"></a>

- 从结点 1 中取出 16。

<a id="b44"></a>

- 将 1 从结点 10 移到结点 1。

<a id="b45"></a>

- 删除结点 10。

<a id="b46"></a>

- 从根结点开始执行 `MAX-HEAPIFY`，以保持最大堆性质。

<a id="b47"></a>

- 注意，连续执行提取操作会按降序移除各元素。

<a id="b48"></a>

### 增大对象的键值

<a id="b49"></a>

给定集合 S、对象 x 和新键值 k：

<a id="b50"></a>

- 确保 k ≥ x 的当前键值。

<a id="b51"></a>

- 将 x 的键值更新为 k。

<a id="b52"></a>

- 找出 x 在数组中的位置。

<a id="b53"></a>

- 沿树向上遍历，将当前结点的键与父结点的键比较，必要时交换这两个键，直到当前结点的键小于父结点的键或到达根结点。必要时，更新对象与数组下标之间的映射。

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

#### 分析

<a id="b56"></a>

在一个含 n 个元素的堆中，从结点 i 向上的路径长度为 O(lg n)。

<a id="b57"></a>

#### 时间

<a id="b58"></a>

$$
O(\lg  n) .
$$

<a id="b59"></a>

#### 例

<a id="b60"></a>

将第一个示例堆中结点 9 的键增大到 15。先交换结点 4 和 9 的键，再交换结点 2 和 4 的键。

<a id="b61"></a>

### 向堆中插入元素

<a id="b62"></a>

给定要插入堆中的对象 x：

<a id="b63"></a>

- 检查堆中是否有空间容纳新对象。

<a id="b64"></a>

- 将 heap-size 增加 1，向堆中添加一个新结点。

<a id="b65"></a>

- 在堆的最后一个位置插入一个键为 −∞ 的新结点。

<a id="b66"></a>

- 将 x 的键值保存在变量 k 中，并将 x 的键设为 −∞。

<a id="b67"></a>

- 让 x 成为堆中的最后一个结点，必要时更新对象与数组下标之间的映射。

<a id="b68"></a>

- 用上面定义的过程 `HEAP-INCREASE-KEY` 将键从 −∞ 增大到 k。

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

#### 分析

<a id="b71"></a>

常数时间的赋值操作 + `HEAP-INCREASE-KEY` 的运行时间。

<a id="b72"></a>

#### 时间

<a id="b73"></a>

$$
O(\lg  n) .
$$

<a id="b74"></a>

用最小堆可以类似地实现最小优先队列的各项操作。
