# 16 Amortized Analysis

Source pages 593–594 · [中文](../zh/clrs-16.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-16-1.md#b0) · [Manual](clrs-sup-2-l-16-1.md#b0)

参校 · 中文第 3 版 · 第17章 摊还分析 · 第 272 页

<a id="b0"></a>

Imagine that you join Buff’s Gym. Buff charges a membership fee of $60 per month, plus $3 for every time you use the gym. Because you are disciplined, you visit Buff’s Gym every day during the month of November. On top of the $60 monthly charge for November, you pay another 3 × $30 = $90 that month. Although you can think of your fees as a flat fee of $60 and another $90 in daily fees, you can think about it in another way. All together, you pay $150 over 30 days, or an average of $5 per day. When you look at your fees in this way, you are <strong><em>amortizing</em></strong> the monthly fee over the 30 days of the month, spreading it out at $2 per day.

<a id="b1"></a>

You can do the same thing when you analyze running times. In an <strong><em>amortized analysis</em></strong>, you average the time required to perform a sequence of data-structure operations over all the operations performed. With amortized analysis, you show that if you average over a sequence of operations, then the average cost of an operation is small, even though a single operation within the sequence might be expensive. Amortized analysis differs from average-case analysis in that probability is not involved. An amortized analysis guarantees the <em>average performance of each operation in the worst case</em>.

<a id="b2"></a>

The first three sections of this chapter cover the three most common techniques used in amortized analysis. [Section 16.1](clrs-16-1.md) starts with aggregate analysis, in which you determine an upper bound <em>T</em> (<em>n</em>) on the total cost of a sequence of <em>n</em> operations. The average cost per operation is then <em>T</em> (<em>n</em>)/<em>n</em>. You take the average cost as the amortized cost of each operation, so that all operations have the same amortized cost.

<a id="b3"></a>

[Section 16.2](clrs-16-2.md) covers the accounting method, in which you determine an amortized cost of each operation. When there is more than one type of operation, each type of operation may have a different amortized cost. The accounting method overcharges some operations early in the sequence, storing the overcharge as “prepaid credit” on specific objects in the data structure. Later in the sequence, the credit pays for operations that are charged less than they actually cost.

<a id="b4"></a>

[Section 16.3](clrs-16-3.md) discusses the potential method, which is like the accounting method in that you determine the amortized cost of each operation and may overcharge operations early on to compensate for undercharges later. The potential method maintains the credit as the “potential energy” of the data structure as a whole instead of associating the credit with individual objects within the data structure.

<a id="b5"></a>

We’ll use use two examples in this chapter to examine each of these three methods. One is a stack with the additional operation MULTIPOP, which pops several objects at once. The other is a binary counter that counts up from 0 by means of the single operation INCREMENT.

<a id="b6"></a>

While reading this chapter, bear in mind that the charges assigned during an amortized analysis are for analysis purposes only. They need not—and should not—appear in the code. If, for example, you assign a credit to an object <em>x</em> when using the accounting method, you have no need to assign an appropriate amount to some attribute, such as <em>x</em>.<em>credit</em>, in the code.

<a id="b7"></a>

When you perform an amortized analysis, you often gain insight into a particular data structure, and this insight can help you optimize the design. For example, [Section 16.4](clrs-16-4.md) will use the potential method to analyze a dynamically expanding and contracting table.
