# Problems

Source pages 219–221 · [中文](../zh/clrs-5-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>5-1 Probabilistic counting</em></strong>

[Solution](clrs-sup-3-s-5-1.md#b0) · [Manual](clrs-sup-2-s-5-1.md#b0)

<a id="b1"></a>

With a <em>b</em>-bit counter, we can ordinarily only count up to 2<sup><em>b</em></sup> – 1. With R. Morris’s <strong><em>probabilistic counting</em></strong>, we can count up to a much larger value at the expense of some loss of precision.

<a id="b2"></a>

We let a counter value of <em>i</em> represent a count of <em>n</em><sub><em>i</em></sub> for <em>i</em> = 0, 1, … , 2<sup><em>b</em></sup> – 1, where the <em>n</em><sub><em>i</em></sub> form an increasing sequence of nonnegative values. We assume that the initial value of the counter is 0, representing a count of <em>n</em><sub>0</sub> = 0. The INCREMENT operation works on a counter containing the value <em>i</em> in a probabilistic manner. If <em>i</em> = 2<sup><em>b</em></sup> – 1, then the operation reports an overflow error. Otherwise, the INCREMENT operation increases the counter by 1 with probability 1/(<em>n</em><sub><em>i</em> + 1</sub> – <em>n</em><sub><em>i</em></sub>), and it leaves the counter unchanged with probability 1 – 1/(<em>n</em><sub><em>i</em> + 1</sub> – <em>n</em><sub><em>i</em></sub>).

<a id="b3"></a>

If we select <em>n</em><sub><em>i</em></sub> = <em>i</em> for all <em>i</em> ≥ 0, then the counter is an ordinary one. More interesting situations arise if we select, say, <em>n</em><sub><em>i</em></sub> = 2<sup><em>i</em> – 1</sup> for <em>i</em> &gt; 0 or <em>n</em><sub><em>i</em></sub> = <em>F</em><sub><em>i</em></sub> (the <em>i</em>th Fibonacci number—see equation (3.31) on page 69).

<a id="b4"></a>

For this problem, assume that n<sub>2<sup>b</sup>−1</sub> is large enough that the probability of an overflow error is negligible.

<a id="b5"></a>

<strong><em>a.</em></strong> Show that the expected value represented by the counter after <em>n</em> INCREMENT operations have been performed is exactly <em>n</em>.

<a id="b6"></a>

<strong><em>b.</em></strong> The analysis of the variance of the count represented by the counter depends on the sequence of the <em>n</em><sub><em>i</em></sub>. Let us consider a simple case: <em>n</em><sub><em>i</em></sub> = 100<em>i</em> for all <em>i</em> ≥ 0. Estimate the variance in the value represented by the register after <em>n</em> INCREMENT operations have been performed.

<a id="b7"></a>

<strong><em>5-2 Searching an unsorted array</em></strong>

[Solution](clrs-sup-3-s-5-2.md#b0) · [Manual](clrs-sup-2-s-5-2.md#b0)

<a id="b8"></a>

This problem examines three algorithms for searching for a value <em>x</em> in an unsorted array <em>A</em> consisting of <em>n</em> elements.

<a id="b9"></a>

Consider the following randomized strategy: pick a random index <em>i</em> into <em>A</em>. If <em>A</em>\[<em>i</em>\] = <em>x</em>, then terminate; otherwise, continue the search by picking a new random index into <em>A</em>. Continue picking random indices into <em>A</em> until you find an index <em>j</em> such that <em>A</em>\[<em>j</em>\] = <em>x</em> or until every element of <em>A</em> has been checked. This strategy may examine a given element more than once, because it picks from the whole set of indices each time.

<a id="b10"></a>

<strong><em>a.</em></strong> Write pseudocode for a procedure RANDOM-SEARCH to implement the strategy above. Be sure that your algorithm terminates when all indices into <em>A</em> have been picked.

<a id="b11"></a>

<strong><em>b.</em></strong> Suppose that there is exactly one index <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the expected number of indices into <em>A</em> that must be picked before <em>x</em> is found and RANDOM-SEARCH terminates?

<a id="b12"></a>

<strong><em>c.</em></strong> Generalizing your solution to part (b), suppose that there are <em>k</em> ≥ 1 indices <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the expected number of indices into <em>A</em> that must be picked before <em>x</em> is found and RANDOM-SEARCH terminates? Your answer should be a function of <em>n</em> and <em>k</em>.

<a id="b13"></a>

<strong><em>d.</em></strong> Suppose that there are no indices <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the expected number of indices into <em>A</em> that must be picked before all elements of <em>A</em> have been checked and RANDOM-SEARCH terminates?

<a id="b14"></a>

Now consider a deterministic linear search algorithm. The algorithm, which we call DETERMINISTIC-SEARCH, searches <em>A</em> for <em>x</em> in order, considering <em>A</em>\[1\], <em>A</em>\[2\], <em>A</em>\[3\], … , <em>A</em>\[<em>n</em>\] until either it finds <em>A</em>\[<em>i</em>\] = <em>x</em> or it reaches the end of the array. Assume that all possible permutations of the input array are equally likely.

<a id="b15"></a>

<strong><em>e.</em></strong> Suppose that there is exactly one index <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the average-case running time of DETERMINISTIC-SEARCH? What is the worst-case running time of DETERMINISTIC-SEARCH?

<a id="b16"></a>

<strong><em>f.</em></strong> Generalizing your solution to part (e), suppose that there are <em>k</em> ≥ 1 indices <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the average-case running time of DETERMINISTIC-SEARCH? What is the worst-case running time of DETERMINISTIC-SEARCH? Your answer should be a function of <em>n</em> and <em>k</em>.

<a id="b17"></a>

<strong><em>g.</em></strong> Suppose that there are no indices <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>. What is the average-case running time of DETERMINISTIC-SEARCH? What is the worst-case running time of DETERMINISTIC-SEARCH?

<a id="b18"></a>

Finally, consider a randomized algorithm SCRAMBLE-SEARCH that first randomly permutes the input array and then runs the deterministic linear search given above on the resulting permuted array.

<a id="b19"></a>

<strong><em>h.</em></strong> Letting <em>k</em> be the number of indices <em>i</em> such that <em>A</em>\[<em>i</em>\] = <em>x</em>, give the worst-case and expected running times of SCRAMBLE-SEARCH for the cases in which <em>k</em> = 0 and <em>k</em> = 1. Generalize your solution to handle the case in which <em>k</em> ≥ 1.

<a id="b20"></a>

<strong><em>i.</em></strong> Which of the three searching algorithms would you use? Explain your answer.
