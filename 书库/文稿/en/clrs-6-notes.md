# Chapter notes

原版第 253–254 页 · [中文](../zh/clrs-6-notes.md) · [目录](../目录.md)

<a id="b0"></a>

The heapsort algorithm was invented by Williams [\[456\]](clrs-bibliography-451.md#b5), who also described how to implement a priority queue with a heap. The BUILD-MAX-HEAP procedure was suggested by Floyd [\[145\]](clrs-bibliography-101.md#b44). Schaffer and Sedgewick [\[395\]](clrs-bibliography-351.md#b44) showed that in the best case, the number of times elements move in the heap during heapsort is approximately (<em>n</em>/2) lg <em>n</em> and that the average number of moves is approximately <em>n</em> lg <em>n</em>.

<a id="b1"></a>

We use min-heaps to implement min-priority queues in Chapters 15, 21, and 22. Other, more complicated, data structures give better time bounds for certain min-priority queue operations. Fredman and Tarjan [\[156\]](clrs-bibliography-151.md#b5) developed Fibonacci heaps, which support INSERT and DECREASE-KEY in <em>O</em>(1) amortized time (see [Chapter 16](clrs-16.md)). That is, the average worst-case running time for these operations is <em>O</em>(1). Brodal, Lagogiannis, and Tarjan [\[73\]](clrs-bibliography-51.md#b22) subsequently devised strict Fibonacci heaps, which make these time bounds the actual running times. If the keys are unique and drawn from the set {0, 1, … , <em>n</em> – 1} of nonnegative integers, van Emde Boas trees \[440, 441\] support the operations INSERT, DELETE, SEARCH, MINIMUM, MAXIMUM, PREDECESSOR, and SUCCESSOR in <em>O</em>(lg lg <em>n</em>) time.

<a id="b2"></a>

If the data are <em>b</em>-bit integers, and the computer memory consists of addressable <em>b</em>-bit words, Fredman and Willard [\[157\]](clrs-bibliography-151.md#b6) showed how to implement MINIMUM in <em>O</em>(1) time and INSERT and EXTRACT-MIN in O(√(lg n)) time. Thorup [\[436\]](clrs-bibliography-401.md#b35) has improved the O(√(lg n)) bound to <em>O</em>(lg lg <em>n</em>) time by using randomized hashing, requiring only linear space.

<a id="b3"></a>

An important special case of priority queues occurs when the sequence of EXTRACT-MIN operations is <strong><em>monotone</em></strong>, that is, the values returned by successive EXTRACT-MIN operations are monotonically increasing over time. This case arises in several important applications, such as Dijkstra’s single-source shortest-paths algorithm, which we discuss in [Chapter 22](clrs-22.md), and in discrete-event simulation. For Dijkstra’s algorithm it is particularly important that the DECREASE-KEY operation be implemented efficiently. For the monotone case, if the data are integers in the range 1, 2, … , <em>C</em>, Ahuja, Mehlhorn, Orlin, and Tarjan [\[8\]](clrs-bibliography.md#b7) describe how to implement EXTRACT-MIN and INSERT in <em>O</em>(lg <em>C</em>) amortized time ([Chapter 16](clrs-16.md) presents amortized analysis) and DECREASE-KEY in <em>O</em>(1) time, using a data structure called a radix heap. The <em>O</em>(lg <em>C</em>) bound can be improved to O(√(lg C)) using Fibonacci heaps in conjunction with radix heaps. Cherkassky, Goldberg, and Silverstein [\[90\]](clrs-bibliography-51.md#b39) further improved the bound to <em>O</em>(lg<sup>1/3+<em>ϵ</em></sup> <em>C</em>) expected time by combining the multilevel bucketing structure of Denardo and Fox [\[112\]](clrs-bibliography-101.md#b11) with the heap of Thorup mentioned earlier. Raman [\[375\]](clrs-bibliography-351.md#b24) further improved these results to obtain a bound of <em>O</em>(min {lg<sup>1/4+<em>ϵ</em></sup> <em>C</em>, lg<sup>1/3+<em>ϵ</em></sup> <em>n</em>}), for any fixed <em>ϵ</em> &gt; 0.

<a id="b4"></a>

Many other variants of heaps have been proposed. Brodal [\[72\]](clrs-bibliography-51.md#b21) surveys some of these developments.

<a id="b5"></a>

> [<sup>1</sup>](../../original/0.pdf#page=245) In Python, dictionaries are implemented with hash tables.
