# 8.3 Radix sort

Source pages 292–297 · [中文](../zh/clrs-8-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-8-3.md#b22) · [Manual](clrs-sup-2-l-8-3.md#b22)

参校 · 中文第 3 版 · 8.3 基数排序 · 第 124 页

<a id="b0"></a>

<strong><em>Radix sort</em></strong> is the algorithm used by the card-sorting machines you now find only in computer museums. The cards have 80 columns, and in each column a machine can punch a hole in one of 12 places. The sorter can be mechanically “programmed” to examine a given column of each card in a deck and distribute the card into one of 12 bins depending on which place has been punched. An operator can then gather the cards bin by bin, so that cards with the first place punched are on top of cards with the second place punched, and so on.

<a id="b1"></a>

| Input | → 1 | → 2 | → 3 |
| --- | --- | --- | --- |
| 329 | 72<mark>0</mark> | 7<mark>2</mark>0 | <mark>3</mark>29 |
| 457 | 35<mark>5</mark> | 3<mark>2</mark>9 | <mark>3</mark>55 |
| 657 | 43<mark>6</mark> | 4<mark>3</mark>6 | <mark>4</mark>36 |
| 839 | 45<mark>7</mark> | 8<mark>3</mark>9 | <mark>4</mark>57 |
| 436 | 65<mark>7</mark> | 3<mark>5</mark>5 | <mark>6</mark>57 |
| 720 | 32<mark>9</mark> | 4<mark>5</mark>7 | <mark>7</mark>20 |
| 355 | 83<mark>9</mark> | 6<mark>5</mark>7 | <mark>8</mark>39 |

<a id="b2"></a>

<strong>[Figure 8.3](clrs-8-3.md#b1)</strong> The operation of radix sort on seven 3-digit numbers. The leftmost column is the input. The remaining columns show the numbers after successive sorts on increasingly significant digit positions. Tan shading indicates the digit position sorted on to produce each list from the previous one.

<a id="b3"></a>

For decimal digits, each column uses only 10 places. (The other two places are reserved for encoding nonnumeric characters.) A <em>d</em>-digit number occupies a field of <em>d</em> columns. Since the card sorter can look at only one column at a time, the problem of sorting <em>n</em> cards on a <em>d</em>-digit number requires a sorting algorithm.

<a id="b4"></a>

Intuitively, you might sort numbers on their <em>most significant</em> (leftmost) digit, sort each of the resulting bins recursively, and then combine the decks in order. Unfortunately, since the cards in 9 of the 10 bins must be put aside to sort each of the bins, this procedure generates many intermediate piles of cards that you would have to keep track of. (See [Exercise 8.3-6](clrs-8-3.md#b26).)

<a id="b5"></a>

Radix sort solves the problem of card sorting—counterintuitively—by sorting on the <em>least significant</em> digit first. The algorithm then combines the cards into a single deck, with the cards in the 0 bin preceding the cards in the 1 bin preceding the cards in the 2 bin, and so on. Then it sorts the entire deck again on the second-least significant digit and recombines the deck in a like manner. The process continues until the cards have been sorted on all <em>d</em> digits. Remarkably, at that point the cards are fully sorted on the <em>d</em>-digit number. Thus, only <em>d</em> passes through the deck are required to sort. [Figure 8.3](clrs-8-3.md#b1) shows how radix sort operates on a “deck” of seven 3-digit numbers.

<a id="b6"></a>

In order for radix sort to work correctly, the digit sorts must be stable. The sort performed by a card sorter is stable, but the operator must be careful not to change the order of the cards as they come out of a bin, even though all the cards in a bin have the same digit in the chosen column.

<a id="b7"></a>

In a typical computer, which is a sequential random-access machine, we sometimes use radix sort to sort records of information that are keyed by multiple fields. For example, we might wish to sort dates by three keys: year, month, and day. We could run a sorting algorithm with a comparison function that, given two dates, compares years, and if there is a tie, compares months, and if another tie occurs, compares days. Alternatively, we could sort the information three times with a stable sort: first on day (the “least significant” part), next on month, and finally on year.

<a id="b8"></a>

The code for radix sort is straightforward. The RADIX-SORT procedure assumes that each element in array <em>A</em>\[1 : <em>n</em>\] has <em>d</em> digits, where digit 1 is the lowest-order digit and digit <em>d</em> is the highest-order digit.

<a id="b9"></a>

```
RADIX-SORT(A, n, d)
1  for i = 1 to d
2      use a stable sort to sort array A[1 : n] on digit i
```

<a id="b10"></a>

Although the pseudocode for RADIX-SORT does not specify which stable sort to use, COUNTING-SORT is commonly used. If you use COUNTING-SORT as the stable sort, you can make RADIX-SORT a little more efficient by revising COUNTING-SORT to take a pointer to the output array as a parameter, having RADIX-SORT preallocate this array, and alternating input and output between the two arrays in successive iterations of the <strong>for</strong> loop in RADIX-SORT.

<a id="b11"></a>

> <strong><em>Lemma 8.3</em></strong>

<a id="b12"></a>

Given <em>n</em> <em>d</em>-digit numbers in which each digit can take on up to <em>k</em> possible values, RADIX-SORT correctly sorts these numbers in Θ(<em>d</em>(<em>n</em> + <em>k</em>)) time if the stable sort it uses takes Θ(<em>n</em> + <em>k</em>) time.

<a id="b13"></a>

<strong><em>Proof</em></strong> The correctness of radix sort follows by induction on the column being sorted (see [Exercise 8.3-3](clrs-8-3.md#b23)). The analysis of the running time depends on the stable sort used as the intermediate sorting algorithm. When each digit lies in the range 0 to <em>k</em> – 1 (so that it can take on <em>k</em> possible values), and <em>k</em> is not too large, counting sort is the obvious choice. Each pass over <em>n</em> <em>d</em>-digit numbers then takes Θ(<em>n</em> + <em>k</em>) time. There are <em>d</em> passes, and so the total time for radix sort is Θ(<em>d</em>(<em>n</em> + <em>k</em>)). ▪

<a id="b14"></a>

When <em>d</em> is constant and <em>k</em> = <em>O</em>(<em>n</em>), we can make radix sort run in linear time. More generally, we have some flexibility in how to break each key into digits.

<a id="b15"></a>

> <strong><em>Lemma 8.4</em></strong>

<a id="b16"></a>

Given <em>n</em> <em>b</em>-bit numbers and any positive integer <em>r</em> ≤ <em>b</em>, RADIX-SORT correctly sorts these numbers in Θ((<em>b</em>/<em>r</em>)(<em>n</em> + 2<sup><em>r</em></sup>)) time if the stable sort it uses takes Θ(<em>n</em> + <em>k</em>) time for inputs in the range 0 to <em>k</em>.

<a id="b17"></a>

<strong><em>Proof</em></strong> For a value <em>r</em> ≤ <em>b</em>, view each key as having <em>d</em> = ⌈<em>b</em>/<em>r</em>⌉ digits of <em>r</em> bits each. Each digit is an integer in the range 0 to 2<sup><em>r</em></sup> – 1, so that we can use counting sort with <em>k</em> = 2<sup><em>r</em></sup> – 1. (For example, we can view a 32-bit word as having four 8-bit digits, so that <em>b</em> = 32, <em>r</em> = 8, <em>k</em> = 2<sup><em>r</em></sup> – 1 = 255, and <em>d</em> = <em>b</em>/<em>r</em> = 4.) Each pass of counting sort takes Θ(<em>n</em> + <em>k</em>) = Θ(<em>n</em> + 2<sup><em>r</em></sup>) time and there are <em>d</em> passes, for a total running time of Θ(<em>d</em>(<em>n</em> + 2<sup><em>r</em></sup>)) = Θ((<em>b</em>/<em>r</em>) (<em>n</em> + 2<sup><em>r</em></sup>)). ▪

<a id="b18"></a>

Given <em>n</em> and <em>b</em>, what value of <em>r</em> ≤ <em>b</em> minimizes the expression (<em>b</em>/<em>r</em>)(<em>n</em> + 2<sup><em>r</em></sup>)? As <em>r</em> decreases, the factor <em>b</em>/<em>r</em> increases, but as <em>r</em> increases so does 2<sup><em>r</em></sup>. The answer depends on whether <em>b</em> &lt; ⌊lg <em>n</em>⌋. If <em>b</em> &lt; ⌊lg <em>n</em>⌋, then <em>r</em> ≤ <em>b</em> implies (<em>n</em> + 2<sup><em>r</em></sup>) = Θ(<em>n</em>). Thus, choosing <em>r</em> = <em>b</em> yields a running time of (<em>b</em>/<em>b</em>)(<em>n</em> + 2<sup><em>b</em></sup>) = Θ(<em>n</em>), which is asymptotically optimal. If <em>b</em> ≥ ⌊lg <em>n</em>⌋, then choosing <em>r</em> = ⌊lg <em>n</em>⌋ gives the best running time to within a constant factor, which we can see as follows.[<sup>1</sup>](clrs-8-notes.md#b5) Choosing <em>r</em> = ⌊lg <em>n</em>⌋ yields a running time of Θ(<em>bn</em>/lg <em>n</em>). As <em>r</em> increases above ⌊lg <em>n</em>⌋, the 2<sup><em>r</em></sup> term in the numerator increases faster than the <em>r</em> term in the denominator, and so increasing <em>r</em> above ⌊lg <em>n</em>⌋ yields a running time of Ω(<em>bn</em> / lg <em>n</em>). If instead <em>r</em> were to decrease below ⌊lg <em>n</em>⌋, then the <em>b</em>/<em>r</em> term increases and the <em>n</em> + 2<sup><em>r</em></sup> term remains at Θ(<em>n</em>).

<a id="b19"></a>

Is radix sort preferable to a comparison-based sorting algorithm, such as quicksort? If <em>b</em> = <em>O</em>(lg <em>n</em>), as is often the case, and <em>r</em> ≈ lg <em>n</em>, then radix sort’s running time is Θ(<em>n</em>), which appears to be better than quicksort’s expected running time of Θ(<em>n</em> lg <em>n</em>). The constant factors hidden in the Θ-notation differ, however. Although radix sort may make fewer passes than quicksort over the <em>n</em> keys, each pass of radix sort may take significantly longer. Which sorting algorithm to prefer depends on the characteristics of the implementations, of the underlying machine (e.g., quicksort often uses hardware caches more effectively than radix sort), and of the input data. Moreover, the version of radix sort that uses counting sort as the intermediate stable sort does not sort in place, which many of the Θ(<em>n</em> lg <em>n</em>)-time comparison sorts do. Thus, when primary memory storage is at a premium, an in-place algorithm such as quicksort could be the better choice.

<a id="b20"></a>

### Exercises

<a id="b21"></a>

<strong>8.3-1</strong> Using [Figure 8.3](clrs-8-3.md#b1) as a model, illustrate the operation of RADIX-SORT on the following list of English words: COW, DOG, SEA, RUG, ROW, MOB, BOX, TAB, BAR, EAR, TAR, DIG, BIG, TEA, NOW, FOX.

<a id="b22"></a>

<strong>8.3-2</strong> Which of the following sorting algorithms are stable: insertion sort, merge sort, heapsort, and quicksort? Give a simple scheme that makes any comparison sort stable. How much additional time and space does your scheme entail?

[Solution](clrs-sup-3-s-8-3-2.md#b0) · [Manual](clrs-sup-2-s-8-3-2.md#b0)

<a id="b23"></a>

<strong>8.3-3</strong> Use induction to prove that radix sort works. Where does your proof need the assumption that the intermediate sort is stable?

[Solution](clrs-sup-3-s-8-3-3.md#b0) · [Manual](clrs-sup-2-s-8-3-3.md#b0)

<a id="b24"></a>

<strong>8.3-4</strong> Suppose that COUNTING-SORT is used as the stable sort within RADIX-SORT. If RADIX-SORT calls COUNTING-SORT <em>d</em> times, then since each call of COUNTING-SORT makes two passes over the data (lines 4–5 and 11–13), altogether 2<em>d</em> passes over the data occur. Describe how to reduce the total number of passes to <em>d</em> + 1.

[Solution](clrs-sup-3-s-8-3-4.md#b0) · [Manual](clrs-sup-2-s-8-3-4.md#b0)

<a id="b25"></a>

<strong>8.3-5</strong> Show how to sort <em>n</em> integers in the range 0 to <em>n</em><sup>3</sup> – 1 in <em>O</em>(<em>n</em>) time.

[Solution](clrs-sup-3-s-8-3-5.md#b0) · [Manual](clrs-sup-2-s-8-3-5.md#b0)

<a id="b26"></a>

<strong>★ 8.3-6</strong> In the first card-sorting algorithm in this section, which sorts on the most significant digit first, exactly how many sorting passes are needed to sort <em>d</em>-digit decimal numbers in the worst case? How many piles of cards does an operator need to keep track of in the worst case?
