# 16.4 Dynamic tables

Source pages 608–622 · [中文](../zh/clrs-16-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-16-5.md#b0) · [Manual](clrs-sup-2-l-16-5.md#b0)

参校 · 中文第 3 版 · 17.4 动态表 · 第 278 页

<a id="b0"></a>

When you design an application that uses a table, you do not always know in advance how many items the table will hold. You might allocate space for the table, only to find out later that it is not enough. The program must then reallocate the table with a larger size and copy all items stored in the original table over into the new, larger table. Similarly, if many items have been deleted from the table, it might be worthwhile to reallocate the table with a smaller size. This section studies this problem of dynamically expanding and contracting a table. Amortized analyses will show that the amortized cost of insertion and deletion is only <em>O</em>(1), even though the actual cost of an operation is large when it triggers an expansion or a contraction. Moreover, you’ll see how to guarantee that the unused space in a dynamic table never exceeds a constant fraction of the total space.

<a id="b1"></a>

Let’s assume that the dynamic table supports the operations TABLE-INSERT and TABLE-DELETE. TABLE-INSERT inserts into the table an item that occupies a single <strong><em>slot</em></strong>, that is, a space for one item. Likewise, TABLE-DELETE removes an item from the table, thereby freeing a slot. The details of the data-structuring method used to organize the table are unimportant: it could be a stack ([Section 10.1.3](clrs-10-1.md#b16)), a heap ([Chapter 6](clrs-6.md)), a hash table ([Chapter 11](clrs-11.md)), or something else.

<a id="b2"></a>

It is convenient to use a concept introduced in [Section 11.2](clrs-11-2.md), where we analyzed hashing. The <strong><em>load factor</em></strong> <em>α</em>(<em>T</em>) of a nonempty table <em>T</em> is defined as the number of items stored in the table divided by the size (number of slots) of the table. An empty table (one with no slots) has size 0, and its load factor is defined to be 1. If the load factor of a dynamic table is bounded below by a constant, the unused space in the table is never more than a constant fraction of the total amount of space.

<a id="b3"></a>

We start by analyzing a dynamic table that allows only insertion and then move on to the more general case that supports both insertion and deletion.

<a id="b4"></a>

### 16.4.1 Table expansion

<a id="b5"></a>

Let’s assume that storage for a table is allocated as an array of slots. A table fills up when all slots have been used or, equivalently, when its load factor is 1.[<sup>1</sup>](clrs-16-notes.md#b2) In some software environments, upon an attempt to insert an item into a full table, the only alternative is to abort with an error. The scenario in this section assumes, however, that the software environment, like many modern ones, provides a memory-management system that can allocate and free blocks of storage on request. Thus, upon inserting an item into a full table, the system can <strong><em>expand</em></strong> the table by allocating a new table with more slots than the old table had. Because the table must always reside in contiguous memory, the system must allocate a new array for the larger table and then copy items from the old table into the new table.

<a id="b6"></a>

A common heuristic allocates a new table with twice as many slots as the old one. If the only table operations are insertions, then the load factor of the table is always at least 1/2, and thus the amount of wasted space never exceeds half the total space in the table.

<a id="b7"></a>

The [TABLE-INSERT](clrs-16-4.md#b10) procedure assumes that <em>T</em> is an object representing the table. The attribute <em>T</em>.<em>table</em> contains a pointer to the block of storage representing the table, <em>T</em>.<em>num</em> contains the number of items in the table, and <em>T</em>.<em>size</em> gives the total number of slots in the table. Initially, the table is empty: <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em> = 0.

<a id="b8"></a>

There are two types of insertion here: the TABLE-INSERT procedure itself and the <strong><em>elementary insertion</em></strong> into a table in lines 6 and 10.

<a id="b9"></a>

We can analyze the running time of TABLE-INSERT in terms of the number of elementary insertions by assigning a cost of 1 to each elementary insertion. In most computing environments, the overhead for allocating an initial table in line 2 is constant and the overhead for allocating and freeing storage in lines 5 and 7 is dominated by the cost of transfer-ring items in line 6. Thus, the actual running time of TABLE-INSERT is linear in the number of elementary insertions. An <strong><em>expansion</em></strong> occurs when lines 5–9 execute.

<a id="b10"></a>

```
TABLE-INSERT(T, x)
 1  if T.size == 0
 2      allocate T.table with 1 slot
 3      T.size = 1
 4  if T.num == T.size
 5      allocate new-table with 2 · T.size slots
 6      insert all items in T.table into new-table
 7      free T.table
 8      T.table = new-table
 9      T.size = 2 · T.size
10  insert x into T.table
11  T.num = T.num + 1
```

<a id="b11"></a>

Now, we’ll use all three amortized analysis techniques to analyze a sequence of <em>n</em> TABLE-INSERT operations on an initially empty table. First, we need to determine the actual cost <em>c</em><sub><em>i</em></sub> of the <em>i</em>th operation. If the current table has room for the new item (or if this is the first operation), then <em>c</em><sub><em>i</em></sub> = 1, since the only elementary insertion performed is the one in line 10. If the current table is full, however, and an expansion occurs, then <em>c</em><sub><em>i</em></sub> = <em>i</em>: the cost is 1 for the elementary insertion in line 10 plus <em>i</em> − 1 for the items copied from the old table to the new table in line 6. For <em>n</em> operations, the worst-case cost of an operation is <em>O</em>(<em>n</em>), which leads to an upper bound of <em>O</em>(<em>n</em><sup>2</sup>) on the total running time for <em>n</em> operations.

<a id="b12"></a>

This bound is not tight, because the table rarely expands in the course of <em>n</em> TABLE-INSERT operations. Specifically, the <em>i</em>th operation causes an expansion only when <em>i</em> − 1 is an exact power of 2. The amortized cost of an operation is in fact <em>O</em>(1), as an aggregate analysis shows. The cost of the <em>i</em>th operation is

<a id="b13"></a>

$$
c_i=\begin{cases}i&\text{if }i-1\text{ is an exact power of }2\,,\\1&\text{otherwise}\,.\end{cases}
$$

<a id="b14"></a>

The total cost of <em>n</em> TABLE-INSERT operations is therefore

<a id="b15"></a>

$$
\begin{aligned}\sum_{i=1}^n c_i&\le n+\sum_{j=0}^{\lfloor\lg n\rfloor}2^j\\&<n+2n&&\text{(by equation (A.6) on page 1142)}\\&=3n\,,\end{aligned}
$$

<a id="b16"></a>

because at most <em>n</em> operations cost 1 each and the costs of the remaining operations form a geometric series. Since the total cost of <em>n</em> TABLE-INSERT operations is bounded by 3<em>n</em>, the amortized cost of a single operation is at most 3.

<a id="b17"></a>

<table><tbody><tr><th scope="row">(a)</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(b)</th><td>$1</td><td></td><td></td><td></td><td>$1</td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(c)</th><td>$1</td><td>$1</td><td></td><td></td><td>$1</td><td>$1</td><td></td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(d)</th><td>$1</td><td>$1</td><td>$1</td><td></td><td>$1</td><td>$1</td><td>$1</td><td></td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(e)</th><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td>$1</td><td colspan="8"></td></tr><tr><td colspan="17"></td></tr><tr><th scope="row">(f)</th><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr></tbody></table>

<a id="b18"></a>

<strong>[Figure 16.3](clrs-16-4.md#b17)</strong> Analysis of table expansion by the accounting method. Each call of TABLE-INSERT charges $3 as follows: $1 to pay for the elementary insertion, $1 on the item inserted as prepayment for it to be reinserted later, and $1 on an item that was already in the table, also as prepayment for reinsertion. <strong>(a)</strong> The table immediately after an expansion, with 8 slots, 4 items (tan slots), and no stored credit. <strong>(b)–(e)</strong> After each of 4 calls to TABLE-INSERT, the table has one more item, with $1 stored on the new item and $1 stored on one of the 4 items that were present immediately after the expansion. Slots with these new items are blue. <strong>(f)</strong> Upon the next call to TABLE-INSERT, the table is full, and so it expands again. Each item had $1 to pay for it to be reinserted. Now the table looks as it did in part (a), with no stored credit but 16 slots and 8 items.

<a id="b19"></a>

The accounting method can provide some intuition for why the amortized cost of a TABLE-INSERT operation should be 3. You can think of each item paying for three elementary insertions: inserting itself into the current table, moving itself the next time that the table expands, and moving some other item that was already in the table the next time that the table expands. For example, suppose that the size of the table is <em>m</em> immediately after an expansion, as shown in [Figure 16.3](clrs-16-4.md#b17) for <em>m</em> = 8. Then the table holds <em>m</em>/2 items, and it contains no credit. Each call of TABLE-INSERT charges $3. The elementary insertion that occurs immediately costs $1. Another $1 resides on the item inserted as credit. The third $1 resides as credit on one of the <em>m</em>/2 items already in the table. The table will not fill again until another <em>m</em>/2 − 1 items have been inserted, and thus, by the time the table contains <em>m</em> items and is full, each item has $1 on it to pay for it to be reinserted it during the expansion.

<a id="b20"></a>

Now, let’s see how to use the potential method. We’ll use it again in [Section 16.4.2](clrs-16-4.md#b33) to design a TABLE-DELETE operation that has an <em>O</em>(1) amortized cost as well. Just as the accounting method had no stored credit immediately after an expansion—that is, when <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>/2—let’s define the potential to be 0 when <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>/2. As elementary insertions occur, the potential needs to increase enough to pay for all the reinsertions that will happen when the table next expands. The table fills after another <em>T</em>.<em>size</em>/2 calls of TABLE-INSERT, when <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>. The next call of TABLE-INSERT after these <em>T</em>.<em>size</em>/2 calls triggers an expansion with a cost of <em>T</em>.<em>size</em> to reinsert all the items. Therefore, over the course of <em>T</em>.<em>size</em>/2 calls of TABLE-INSERT, the potential must increase from 0 to <em>T</em>.<em>size</em>. To achieve this increase, let’s design the potential so that each call of TABLE-INSERT increases it by

<a id="b21"></a>

$$
\frac{T.\mathit{size}}{\frac{T.\mathit{size}}{2}}=2\,,
$$

<a id="b22"></a>

until the table expands. You can see that the potential function

<a id="b23"></a>

$$
\Phi (T) = 2\left(T.\mathrm{num} - \frac{T.\mathrm{size}}{2}\right)\tag{16.4}
$$

<a id="b24"></a>

equals 0 immediately after the table expands, when <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>/2, and it increases by 2 upon each insertion until the table fills. Once the table fills, that is, when <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>, the potential Φ(<em>T</em>) equals <em>T</em>.<em>size</em>. The initial value of the potential is 0, and since the table is always at least half full, <em>T</em>.<em>num</em> ≥ <em>T</em>.<em>size</em>/2, which implies that Φ(<em>T</em>) is always nonnegative. Thus, the sum of the amortized costs of <em>n</em> TABLE-INSERT operations gives an upper bound on the sum of the actual costs.

<a id="b25"></a>

To analyze the amortized costs of table operations, it is convenient to think in terms of the change in potential due to each operation. Letting Φ<sub><em>i</em></sub> denote the potential after the <em>i</em>th operation, we can rewrite equation (16.2) as

<a id="b26"></a>

<em>ĉ</em><sub><em>i</em></sub> = <em>c</em><sub><em>i</em></sub> + Φ<sub><em>i</em></sub> − Φ<sub><em>i</em>−1</sub> = <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>, where ΔΦ<sub><em>i</em></sub> is the change in potential due to the <em>i</em>th operation. First, consider the case when the <em>i</em>th insertion does not cause the table to expand. In this case, ΔΦ<sub><em>i</em></sub> is 2. Since the actual cost <em>c</em><sub><em>i</em></sub> is 1, the amortized cost is

<a id="b27"></a>

$$
\begin{aligned}ĉ_{i} &= c_{i} + \Delta \Phi _{i}\\&= 1 + 2\\&= 3.\end{aligned}
$$

<a id="b28"></a>

Now, consider the change in potential when the table does expand during the <em>i</em>th insertion because it was full immediately before the insertion. Let <em>num</em><sub><em>i</em></sub> denote the number of items stored in the table after the <em>i</em>th operation and <em>size</em><sub><em>i</em></sub> denote the total size of the table after the <em>i</em>th operation, so that <em>size</em><sub><em>i</em>−1</sub> = <em>num</em><sub><em>i</em>−1</sub> = <em>i</em> − 1 and therefore Φ<sub><em>i</em>−1</sub> = 2(<em>size</em><sub><em>i</em>−1</sub> − <em>size</em><sub><em>i</em>−1</sub>/2) = <em>size</em><sub><em>i</em>−1</sub> = <em>i</em> − 1. Immediately after the expansion, the potential goes down to 0, and then the new item is inserted, causing the potential to increase to Φ<sub><em>i</em></sub> = 2. Thus, when the <em>i</em>th insertion triggers an expansion, ΔΦ<sub><em>i</em></sub> = 2 − (<em>i</em> − 1) = 3 − <em>i</em>. When the table expands in the <em>i</em>th TABLE-INSERT operation, the actual cost <em>c</em><sub><em>i</em></sub> equals <em>i</em> (to reinsert <em>i</em> − 1 items and insert the <em>i</em>th item), giving an amortized cost of

<a id="b29"></a>

$$
\begin{aligned}ĉ_{i} &= c_{i} + \Delta \Phi _{i}\\&= i + (3 - i)\\&= 3.\end{aligned}
$$

<a id="b30"></a>

[Figure 16.4](clrs-16-4.md#b31) plots the values of <em>num</em><sub><em>i</em></sub>, <em>size</em><sub><em>i</em></sub>, and Φ<sub><em>i</em></sub> against <em>i</em>. Notice how the potential builds to pay for expanding the table.

<a id="b31"></a>

![Figure 16.4 · Successive insertions in a dynamic table](../../assets/art4/i9309-en.svg)

<a id="b32"></a>

<strong>[Figure 16.4](clrs-16-4.md#b31)</strong> The effect of a sequence of <em>n</em> TABLE-INSERT operations on the number <em>num</em><sub><em>i</em></sub> of items in the table (the brown line), the number <em>size</em><sub><em>i</em></sub> of slots in the table (the blue line), and the potential Φ<sub><em>i</em></sub> = 2(<em>num</em><sub><em>i</em></sub> − <em>size</em><sub><em>i</em></sub>/2) (the red line), each being measured after the <em>i</em>th operation. Immediately before an expansion, the potential has built up to the number of items in the table, and therefore it can pay for moving all the items to the new table. Afterward, the potential drops to 0, but it immediately increases by 2 upon insertion of the item that caused the expansion.

<a id="b33"></a>

### 16.4.2 Table expansion and contraction

<a id="b34"></a>

To implement a TABLE-DELETE operation, it is simple enough to remove the specified item from the table. In order to limit the amount of wasted space, however, you might want to <strong><em>contract</em></strong> the table when the load factor becomes too small. Table contraction is analogous to table expansion: when the number of items in the table drops too low, allocate a new, smaller table and then copy the items from the old table into the new one. You can then free the storage for the old table by returning it to the memory-management system. In order to not waste space, yet keep the amortized costs low, the insertion and deletion procedures should preserve two properties:

<a id="b35"></a>

- the load factor of the dynamic table is bounded below by a positive constant, as well as above by 1, and

<a id="b36"></a>

- the amortized cost of a table operation is bounded above by a constant.

<a id="b37"></a>

The actual cost of each operation equals the number of elementary insertions or deletions.

<a id="b38"></a>

You might think that if you double the table size upon inserting an item into a full table, then you should halve the size when deleting an item that would cause the table to become less than half full. This strategy does indeed guarantee that the load factor of the table never drops below 1/2. Unfortunately, it can also cause the amortized cost of an operation to be quite large. Consider the following scenario. Perform <em>n</em> operations on a table <em>T</em> of size <em>n</em>/2, where <em>n</em> is an exact power of 2. The first <em>n</em>/2 operations are insertions, which by our previous analysis cost a total of Θ(<em>n</em>). At the end of this sequence of insertions, <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em> = <em>n</em>/2. For the second <em>n</em>/2 operations, perform the following sequence:

<a id="b39"></a>

> insert, delete, delete, insert, insert, delete, delete, insert, insert, ….

<a id="b40"></a>

The first insertion causes the table to expand to size <em>n</em>. The two deletions that follow cause the table to contract back to size <em>n</em>/2. Two further insertions cause another expansion, and so forth. The cost of each expansion and contraction is Θ(<em>n</em>), and there are Θ(<em>n</em>) of them. Thus, the total cost of the <em>n</em> operations is Θ(<em>n</em><sup>2</sup>), making the amortized cost of an operation Θ(<em>n</em>).

<a id="b41"></a>

The problem with this strategy is that after the table expands, not enough deletions occur to pay for a contraction. Likewise, after the table contracts, not enough insertions take place to pay for an expansion.

<a id="b42"></a>

How can we solve this problem? Allow the load factor of the table to drop below 1/2. Specifically, continue to double the table size upon inserting an item into a full table, but halve the table size when deleting an item causes the table to become less than 1/4 full, rather than 1/2 full as before. The load factor of the table is therefore bounded below by the constant 1/4, and the load factor is 1/2 immediately after a contraction.

<a id="b43"></a>

An expansion or contraction should exhaust all the built-up potential, so that immediately after expansion or contraction, when the load factor is 1/2, the table’s potential is 0. [Figure 16.5](clrs-16-4.md#b44) shows the idea. As the load factor deviates from 1/2, the potential increases so that by the time an expansion or contraction occurs, the table has garnered sufficient potential to pay for copying all the items into the newly allocated table. Thus, the potential function should grow to <em>T</em>.<em>num</em> by the time that the load factor has either increased to 1 or decreased to 1/4. Immediately after either expanding or contracting the table, the load factor goes back to 1/2 and the table’s potential reduces back to 0.

<a id="b44"></a>

<table><thead><tr><th scope="col"><i>T.num</i></th><th scope="col"></th><th scope="col">α</th><th scope="col">Φ</th><th scope="col">ΔΦ per operation</th></tr></thead><tbody><tr><th scope="row"><i>T.size</i></th><td></td><td>1</td><td><i>T.size</i></td><td></td></tr><tr><td></td><td>↑<br><i>T.size</i>/2<br>↓</td><td colspan="2"></td><td>↑ +2 per insertion<br>↓ −2 per deletion</td></tr><tr><th scope="row"><i>T.size</i>/2</th><td></td><td>1/2</td><td>0</td><td></td></tr><tr><td></td><td>↕ <i>T.size</i>/4</td><td colspan="2"></td><td>↑ −1 per insertion<br>↓ +1 per deletion</td></tr><tr><th scope="row"><i>T.size</i>/4</th><td rowspan="2"></td><td>1/4</td><td><i>T.size</i>/4</td><td></td></tr><tr><th scope="row">0</th><td colspan="3"></td></tr></tbody></table>

<a id="b45"></a>

<strong>[Figure 16.5](clrs-16-4.md#b44)</strong> How to think about the potential function Φ for table insertion and deletion. When the load factor <em>α</em> is 1/2, the potential is 0. In order to accumulate sufficient potential to pay for reinserting all <em>T</em>.<em>size</em> items when the table fills, the potential needs to increase by 2 upon each insertion when <em>α</em> ≥ 1/2. Correspondingly, the potential decreases by 2 upon each deletion that leaves <em>α</em> ≥ 1/2. In order to accrue enough potential to cover the cost of reinserting all <em>T</em>.<em>size</em>/4 items when the table contracts, the potential needs to increase by 1 upon each deletion when <em>α</em> &lt; 1/2, and correspondingly the potential decreases by 1 upon each insertion that leaves <em>α</em> &lt; 1/2. The red area represents load factors less than 1/4, which are not allowed.

<a id="b46"></a>

We omit the code for TABLE-DELETE, since it is analogous to TABLE-INSERT. We assume that if a contraction occurs during TABLE-DELETE, it occurs after the item is deleted from the table. The analysis assumes that whenever the number of items in the table drops to 0, the table occupies no storage. That is, if <em>T</em>.<em>num</em> = 0, then <em>T</em>.<em>size</em> = 0.

<a id="b47"></a>

How do we design a potential function that gives constant amortized time for both insertion and deletion? When the load factor is at least 1/2, the same potential function, Φ(<em>T</em>) = 2(<em>T</em>.<em>num</em> − <em>T</em>.<em>size</em>/2), that we used for insertion still works. When the table is at least half full, each insertion increases the potential by 2 if the table does not expand, and each deletion reduces the potential by 2 if it does not cause the load factor to drop below 1/2.

<a id="b48"></a>

What about when the load factor is less than 1/2, that is, when 1/4 ≤ <em>α</em>(<em>T</em>) &lt; 1/2? As before, when <em>α</em>(<em>T</em>) = 1/2, so that <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>/2, the potential Φ(<em>T</em>) should be 0. To get the load factor from 1/2 down to 1/4, <em>T</em>.<em>size</em>/4 deletions need to occur, at which time <em>T</em>.<em>num</em> = <em>T</em>.<em>size</em>/4. To pay for all the reinsertions, the potential must increase from 0 to <em>T</em>.<em>size</em>/4 over these <em>T</em>.<em>size</em>/4 deletions. Therefore, for each call of TABLE-DELETE until the table contracts, the potential should increase by

<a id="b49"></a>

$$
\frac{\frac{T.\mathit{size}}{4}}{\frac{T.\mathit{size}}{4}}=1\,.
$$

<a id="b50"></a>

Likewise, when <em>α</em> &lt; 1/2, each call of TABLE-INSERT should decrease the potential by 1. When 1/4 ≤ <em>α</em>(<em>T</em>) &lt; 1/2, the potential function

<a id="b51"></a>

$$
\Phi(T)=\frac{T.\mathit{size}}2-T.\mathit{num}
$$

<a id="b52"></a>

produces this desired behavior.

<a id="b53"></a>

Putting the two cases together, we get the potential function

<a id="b54"></a>

$$
\Phi(T)=\begin{cases}2\left(T.\mathit{num}-\frac{T.\mathit{size}}{2}\right)&\text{if }\alpha(T)\ge \frac{1}{2}\,,\\\frac{T.\mathit{size}}{2}-T.\mathit{num}&\text{if }\alpha(T)<\frac{1}{2}\,.\end{cases}\tag{16.5}
$$

<a id="b55"></a>

The potential of an empty table is 0 and the potential is never negative. Thus, the total amortized cost of a sequence of operations with respect to Φ provides an upper bound on the actual cost of the sequence. [Figure 16.6](clrs-16-4.md#b61) illustrates how the potential function behaves over a sequence of insertions and deletions.

<a id="b56"></a>

Now, let’s determine the amortized costs of each operation. As before, let <em>num</em><sub><em>i</em></sub> denote the number of items stored in the table after the <em>i</em>th operation, <em>size</em><sub><em>i</em></sub> denote the total size of the table after the <em>i</em>th operation, <em>α</em><sub><em>i</em></sub> = <em>num</em><sub><em>i</em></sub>/<em>size</em><sub><em>i</em></sub> denote the load factor after the <em>i</em>th operation, Φ<sub><em>i</em></sub> denote the potential after the <em>i</em>th operation, and ΔΦ<sub><em>i</em></sub> denote the change in potential due to the <em>i</em>th operation. Initially, <em>num</em><sub>0</sub> = 0, <em>size</em><sub>0</sub> = 0, and Φ<sub>0</sub> = 0.

<a id="b57"></a>

The cases in which the table does not expand or contract and the load factor does not cross <em>α</em> = 1/2 are straightforward. As we have seen, if <em>α</em><sub><em>i</em>−1</sub> ≥ 1/2 and the <em>i</em>th operation is an insertion that does not cause the table to expand, then ΔΦ<sub><em>i</em></sub> = 2. Likewise, if the <em>i</em>th operation is a deletion and <em>α</em><sub><em>i</em></sub> ≥ 1/2, then ΔΦ<sub><em>i</em></sub> = −2. Furthermore, if <em>α</em><sub><em>i</em>−1</sub> &lt; 1/2 and the <em>i</em>th operation is a deletion that does not trigger a contraction, then ΔΦ<sub><em>i</em></sub> = 1, and if the <em>i</em>th operation is an insertion and <em>α</em><sub><em>i</em></sub> &lt; 1/2, then ΔΦ<sub><em>i</em></sub> = −1. In other words, if no expansion or contraction occurs and the load factor does not cross <em>α</em> = 1/2, then

<a id="b58"></a>

- if the load factor stays at or above 1/2, then the potential increases by 2 for an insertion and decreases by 2 for a deletion, and

<a id="b59"></a>

- if the load factor stays below 1/2, then the potential increases by 1 for a deletion and decreases by 1 for an insertion.

<a id="b60"></a>

In each of these cases, the actual cost <em>c</em><sub><em>i</em></sub> of the <em>i</em>th operation is just 1, and so

<a id="b61"></a>

![Figure 16.6 · Insertions and deletions in a dynamic table](../../assets/art4/i9325-en.svg)

<a id="b62"></a>

<strong>[Figure 16.6](clrs-16-4.md#b61)</strong> The effect of a sequence of <em>n</em> TABLE-INSERT and TABLE-DELETE operations on the number <em>num</em><sub><em>i</em></sub> of items in the table (the brown line), the number <em>size</em><sub><em>i</em></sub> of slots in the table (the blue line), and the potential (the red line)

<a id="b63"></a>

$$
\Phi_i=\begin{cases}2\left(\mathit{num}_i-\frac{\mathit{size}_i}{2}\right)&\text{if }\alpha_i\ge\frac{1}{2}\,,\\\frac{\mathit{size}_i}{2}-\mathit{num}_i&\text{if }\alpha_i<\frac{1}{2}\,,\end{cases}
$$

<a id="b64"></a>

where <em>α</em><sub><em>i</em></sub> = <em>num</em><sub><em>i</em></sub>/<em>size</em><sub><em>i</em></sub>, each measured after the <em>i</em>th operation. Immediately before an expansion or contraction, the potential has built up to the number of items in the table, and therefore it can pay for moving all the items to the new table.

<a id="b65"></a>

- if the <em>i</em>th operation is an insertion, its amortized cost <em>ĉ</em><sub><em>i</em></sub> is <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>, which is 1 + 2 = 3 if the load factor stays at or above 1/2, and 1 + (−1) = 0 if the load factor stays below 1/2, and

<a id="b66"></a>

- if the <em>i</em>th operation is a deletion, its amortized cost <em>ĉ</em><sub><em>i</em></sub> is <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub>, which is 1 + (−2) = −1 if the load factor stays at or above 1/2, and 1 + 1 = 2 if the load factor stays below 1/2.

<a id="b67"></a>

Four cases remain: an insertion that takes the load factor from below 1/2 to 1/2, a deletion that takes the load factor from 1/2 to below 1/2, a deletion that causes the table to contract, and an insertion that causes the table to expand. We analyzed that last case at the end of [Section 16.4.1](clrs-16-4.md#b4) to show that its amortized cost is 3.

<a id="b68"></a>

When the <em>i</em>th operation is a deletion that causes the table to contract, we have <em>num</em><sub><em>i</em>−1</sub> = <em>size</em><sub><em>i</em>−1</sub>/4 before the contraction, then the item is deleted, and finally <em>num</em><sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − 1 after the contraction. Thus, by equation (16.5) we have

<a id="b69"></a>

$$
\begin{aligned}\Phi_{i-1}&=\frac{\mathit{size}_{i-1}}2-\mathit{num}_{i-1}\\&=\frac{\mathit{size}_{i-1}}2-\frac{\mathit{size}_{i-1}}4\\&=\frac{\mathit{size}_{i-1}}4,\end{aligned}
$$

<a id="b70"></a>

which also equals the actual cost <em>c</em><sub><em>i</em></sub> of deleting one item and copying <em>size</em><sub><em>i</em>−1</sub>/4 − 1 items into the new, smaller table. Since <em>num</em><sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − 1 after the operation has completed, <em>α</em><sub><em>i</em></sub> &lt; 1/2, and so

<a id="b71"></a>

$$
\begin{aligned}\Phi_i&=\frac{\mathit{size}_i}2-\mathit{num}_i\\&=1,\end{aligned}
$$

<a id="b72"></a>

giving ΔΦ<sub><em>i</em></sub> = 1 − <em>size</em><sub><em>i</em>−1</sub>/4. Therefore, when the <em>i</em>th operation is a deletion that triggers a contraction, its amortized cost is

<a id="b73"></a>

$$
\begin{aligned}ĉ_{i} &= c_{i} + \Delta \Phi _{i}\\&= \frac{\mathrm{size}_{i-1}}{4} + \left(1 - \frac{\mathrm{size}_{i-1}}{4}\right)\\&= 1 .\end{aligned}
$$

<a id="b74"></a>

Finally, we handle the cases where the load factor fits one case of equation (16.5) before the operation and the other case afterward. We start with deletion, where we have <em>num</em><sub><em>i</em>−1</sub> = <em>size</em><sub><em>i</em>−1</sub>/2, so that <em>α</em><sub><em>i</em>−1</sub> = 1/2, beforehand, and <em>num</em><sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2−1, so that <em>α</em><sub><em>i</em></sub> &lt; 1/2 afterward. Because <em>α</em><sub><em>i</em>−1</sub> = 1/2, we have Φ<sub><em>i</em>−1</sub> = 0, and because <em>α</em><sub><em>i</em></sub> &lt; 1/2, we have Φ<sub><em>i</em></sub> = <em>size</em><sub><em>i</em></sub>/2 − <em>num</em><sub><em>i</em></sub> = 1. Thus we get that ΔΦ<sub><em>i</em></sub> = 1 − 0 = 1. Since the <em>i</em>th operation is a deletion that does not cause a contraction, the actual cost <em>c</em><sub><em>i</em></sub> equals 1, and the amortized cost <em>ĉ</em><sub><em>i</em></sub> is <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub> = 1 + 1 = 2.

<a id="b75"></a>

Conversely, if the <em>i</em>th operation is an insertion that takes the load factor from below 1/2 to equaling 1/2, the change in potential ΔΦ<sub><em>i</em></sub> equals −1. Again, the actual cost <em>c</em><sub><em>i</em></sub> is 1, and now the amortized cost <em>ĉ</em><sub><em>i</em></sub> is <em>c</em><sub><em>i</em></sub> + ΔΦ<sub><em>i</em></sub> = 1 + (−1) = 0.

<a id="b76"></a>

In summary, since the amortized cost of each operation is bounded above by a constant, the actual time for any sequence of <em>n</em> operations on a dynamic table is <em>O</em>(<em>n</em>).

<a id="b77"></a>

### Exercises

<a id="b78"></a>

<strong>16.4-1</strong> Using the potential method, analyze the amortized cost of the first table insertion.

[Solution](clrs-sup-3-s-16-4-1.md#b0) · [Manual](clrs-sup-2-s-16-4-1.md#b0)

<a id="b79"></a>

<strong>16.4-2</strong> You wish to implement a dynamic, open-address hash table. Why might you consider the table to be full when its load factor reaches some value <em>α</em> that is strictly less than 1? Describe briefly how to make insertion into a dynamic, open-address hash table run in such a way that the expected value of the amortized cost per insertion is <em>O</em>(1). Why is the expected value of the actual cost per insertion not necessarily <em>O</em>(1) for all insertions?

[Solution](clrs-sup-3-s-16-4-2.md#b0) · [Manual](clrs-sup-2-s-16-4-2.md#b0)

<a id="b80"></a>

<strong>16.4-3</strong> Discuss how to use the accounting method to analyze both the insertion and deletion operations, assuming that the table doubles in size when its load factor exceeds 1 and the table halves in size when its load factor goes below 1/4.

[Solution](clrs-sup-3-s-16-4-3.md#b0) · [Manual](clrs-sup-2-s-16-4-3.md#b0)

<a id="b81"></a>

<strong>16.4-4</strong> Suppose that instead of contracting a table by halving its size when its load factor drops below 1/4, you contract the table by multiplying its size by 2/3 when its load factor drops below 1/3. Using the potential function

[Solution](clrs-sup-3-s-16-4-4.md#b0) · [Manual](clrs-sup-2-s-16-4-4.md#b0)

<a id="b82"></a>

$$
\Phi(T)=\left|2\left(T.\mathit{num}-\frac{T.\mathit{size}}{2}\right)\right|,
$$

<a id="b83"></a>

show that the amortized cost of a TABLE-DELETE that uses this strategy is bounded above by a constant.
