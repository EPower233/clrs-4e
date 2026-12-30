# Introduction

Source pages 224–228 · [中文](../zh/clrs-part-ii.md) · [目录](../目录.md)

<a id="b0"></a>

This part presents several algorithms that solve the following <strong><em>sorting problem</em></strong>:

<a id="b1"></a>

<strong>Input:</strong> A sequence of <em>n</em> numbers 〈<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>〉.

<a id="b2"></a>

<strong>Output:</strong> A permutation (reordering) 〈a′<sub>1</sub>, a′<sub>2</sub>, …, a′<sub>n</sub>〉 of the input sequence such that a′<sub>1</sub> ≤ a′<sub>2</sub> ≤ ⋯ ≤ a′<sub>n</sub>.

<a id="b3"></a>

The input sequence is usually an <em>n</em>-element array, although it may be represented in some other fashion, such as a linked list.

<a id="b4"></a>

### The structure of the data

<a id="b5"></a>

In practice, the numbers to be sorted are rarely isolated values. Each is usually part of a collection of data called a <strong><em>record</em></strong>. Each record contains a <strong><em>key</em></strong>, which is the value to be sorted. The remainder of the record consists of <strong><em>satellite data</em></strong>, which are usually carried around with the key. In practice, when a sorting algorithm permutes the keys, it must permute the satellite data as well. If each record includes a large amount of satellite data, it often pays to permute an array of pointers to the records rather than the records themselves in order to minimize data movement.

<a id="b6"></a>

In a sense, it is these implementation details that distinguish an algorithm from a full-blown program. A sorting algorithm describes the <em>method</em> to determine the sorted order, regardless of whether what’s being sorted are individual numbers or large records containing many bytes of satellite data. Thus, when focusing on the problem of sorting, we typically assume that the input consists only of numbers. Translating an algorithm for sorting numbers into a program for sorting records is conceptually straightforward, although in a given engineering situation other subtleties may make the actual programming task a challenge.

<a id="b7"></a>

### Why sorting?

<a id="b8"></a>

Many computer scientists consider sorting to be the most fundamental problem in the study of algorithms. There are several reasons:

<a id="b9"></a>

- Sometimes an application inherently needs to sort information. For example, in order to prepare customer statements, banks need to sort checks by check number.

<a id="b10"></a>

- Algorithms often use sorting as a key subroutine. For example, a program that renders graphical objects which are layered on top of each other might have to sort the objects according to an “above” relation so that it can draw these objects from bottom to top. We will see numerous algorithms in this text that use sorting as a subroutine.

<a id="b11"></a>

- We can draw from among a wide variety of sorting algorithms, and they employ a rich set of techniques. In fact, many important techniques used throughout algorithm design appear in sorting algorithms that have been developed over the years. In this way, sorting is also a problem of historical interest.

<a id="b12"></a>

- We can prove a nontrivial lower bound for sorting (as we’ll do in [Chapter 8](clrs-8.md)). Since the best upper bounds match the lower bound asymptotically, we can conclude that certain of our sorting algorithms are asymptotically optimal. Moreover, we can use the lower bound for sorting to prove lower bounds for various other problems.

<a id="b13"></a>

- Many engineering issues come to the fore when implementing sorting algorithms. The fastest sorting program for a particular situation may depend on many factors, such as prior knowledge about the keys and satellite data, the memory hierarchy (caches and virtual memory) of the host computer, and the software environment. Many of these issues are best dealt with at the algorithmic level, rather than by “tweaking” the code.

<a id="b14"></a>

### Sorting algorithms

<a id="b15"></a>

We introduced two algorithms that sort <em>n</em> real numbers in [Chapter 2](clrs-2.md). Insertion sort takes Θ(<em>n</em><sup>2</sup>) time in the worst case. Because its inner loops are tight, however, it is a fast sorting algorithm for small input sizes. Moreover, unlike merge sort, it sorts <strong><em>in place</em></strong>, meaning that at most a constant number of elements of the input array are ever stored outside the array, which can be advantageous for space efficiency. Merge sort has a better asymptotic running time, Θ(<em>n</em> lg <em>n</em>), but the MERGE procedure it uses does not operate in place. (We’ll see a parallelized version of merge sort in [Section 26.3](clrs-26-3.md).)

<a id="b16"></a>

This part introduces two more algorithms that sort arbitrary real numbers. Heapsort, presented in [Chapter 6](clrs-6.md), sorts <em>n</em> numbers in place in <em>O</em>(<em>n</em> lg <em>n</em>) time. It uses an important data structure, called a heap, which can also implement a priority queue.

<a id="b17"></a>

Quicksort, in [Chapter 7](clrs-7.md), also sorts <em>n</em> numbers in place, but its worst-case running time is Θ(<em>n</em><sup>2</sup>). Its expected running time is Θ(<em>n</em> lg <em>n</em>), however, and it generally outperforms heapsort in practice. Like insertion sort, quicksort has tight code, and so the hidden constant factor in its running time is small. It is a popular algorithm for sorting large arrays.

<a id="b18"></a>

Insertion sort, merge sort, heapsort, and quicksort are all comparison sorts: they determine the sorted order of an input array by comparing elements. [Chapter 8](clrs-8.md) begins by introducing the decision-tree model in order to study the performance limitations of comparison sorts. Using this model, we prove a lower bound of Ω(<em>n</em> lg <em>n</em>) on the worst-case running time of any comparison sort on <em>n</em> inputs, thus showing that heapsort and merge sort are asymptotically optimal comparison sorts.

<a id="b19"></a>

[Chapter 8](clrs-8.md) then goes on to show that we might be able to beat this lower bound of Ω(<em>n</em> lg <em>n</em>) if an algorithm can gather information about the sorted order of the input by means other than comparing elements. The counting sort algorithm, for example, assumes that the input numbers belong to the set {0, 1, … , <em>k</em>}. By using array indexing as a tool for determining relative order, counting sort can sort <em>n</em> numbers in Θ(<em>k</em> + <em>n</em>) time. Thus, when <em>k</em> = <em>O</em>(<em>n</em>), counting sort runs in time that is linear in the size of the input array. A related algorithm, radix sort, can be used to extend the range of counting sort. If there are <em>n</em> integers to sort, each integer has <em>d</em> digits, and each digit can take on up to <em>k</em> possible values, then radix sort can sort the numbers in Θ(<em>d</em>(<em>n</em> + <em>k</em>)) time. When <em>d</em> is a constant and <em>k</em> is <em>O</em>(<em>n</em>), radix sort runs in linear time. A third algorithm, bucket sort, requires knowledge of the probabilistic distribution of numbers in the input array. It can sort <em>n</em> real numbers uniformly distributed in the half-open interval \[0, 1) in average-case <em>O</em>(<em>n</em>) time.

<a id="b20"></a>

The [table](clrs-part-ii.md#b21) summarizes the running times of the sorting algorithms from [Chapters 2](clrs-2.md) and 6–8. As usual, <em>n</em> denotes the number of items to sort. For counting sort, the items to sort are integers in the set {0, 1, … , <em>k</em>}. For radix sort, each item is a <em>d</em>-digit number, where each digit takes on <em>k</em> possible values. For bucket sort, we assume that the keys are real numbers uniformly distributed in the half-open interval \[0, 1). The rightmost column gives the average-case or expected running time, indicating which one it gives when it differs from the worst-case running time. We omit the average-case running time of heapsort because we do not analyze it in this book.

<a id="b21"></a>

| Algorithm | Worst-case running time | Average-case/expected running time |
| --- | --- | --- |
| Insertion sort | Θ(<em>n</em><sup>2</sup>) | Θ(<em>n</em><sup>2</sup>) |
| Merge sort | Θ(<em>n</em> lg <em>n</em>) | Θ(<em>n</em> lg <em>n</em>) |
| Heapsort | <em>O</em>(<em>n</em> lg <em>n</em>) | — |
| Quicksort | Θ(<em>n</em><sup>2</sup>) | Θ(<em>n</em> lg <em>n</em>) (expected) |
| Counting sort | Θ(<em>k</em> + <em>n</em>) | Θ(<em>k</em> + <em>n</em>) |
| Radix sort | Θ(<em>d</em>(<em>n</em> + <em>k</em>)) | Θ(<em>d</em>(<em>n</em> + <em>k</em>)) |
| Bucket sort | Θ(<em>n</em><sup>2</sup>) | Θ(<em>n</em>) (average-case) |

<a id="b22"></a>

### Order statistics

<a id="b23"></a>

The <em>i</em>th order statistic of a set of <em>n</em> numbers is the <em>i</em>th smallest number in the set. You can, of course, select the <em>i</em>th order statistic by sorting the input and indexing the <em>i</em>th element of the output. With no assumptions about the input distribution, this method runs in Ω(<em>n</em> lg <em>n</em>) time, as the lower bound proved in [Chapter 8](clrs-8.md) shows.

<a id="b24"></a>

[Chapter 9](clrs-9.md) shows how to find the <em>i</em>th smallest element in <em>O</em>(<em>n</em>) time, even when the elements are arbitrary real numbers. We present a randomized algorithm with tight pseudocode that runs in Θ(<em>n</em><sup>2</sup>) time in the worst case, but whose expected running time is <em>O</em>(<em>n</em>). We also give a more complicated algorithm that runs in <em>O</em>(<em>n</em>) worst-case time.

<a id="b25"></a>

### Background

<a id="b26"></a>

Although most of this part does not rely on difficult mathematics, some sections do require mathematical sophistication. In particular, analyses of quicksort, bucket sort, and the order-statistic algorithm use probability, which is reviewed in [Appendix C](clrs-c.md), and the material on probabilistic analysis and randomized algorithms in [Chapter 5](clrs-5.md).
