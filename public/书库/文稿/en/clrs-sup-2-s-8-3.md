# Solution to Problem 8-3

Source pages 188–190 · [中文](../zh/clrs-sup-2-s-8-3.md) · [目录](../目录.md)

[Question](clrs-8-problems.md#b19)

<a id="b0"></a>

<strong><em>a.</em></strong> The usual, unadorned radix sort algorithm will not solve this problem in the required time bound. The number of passes, d, would have to be the number of digits in the largest integer. Suppose that there are m integers; we always have m ≤ n. In the worst case, we would have one integer with n/2 digits and n/2 integers with one digit each. We assume that the range of a single digit is constant. Therefore, we would have d = n/2 and m = n/2 + 1, and so the running time would be Θ(dm) = Θ(n<sup>2</sup>).

<a id="b1"></a>

Let us assume without loss of generality that all the integers are positive and have no leading zeros. (If there are negative integers or 0, deal with the positive numbers, negative numbers, and 0 separately.) Under this assumption, we can observe that integers with more digits are always greater than integers with fewer digits. Thus, we can first sort the integers by number of digits (using counting sort), and then use radix sort to sort each group of integers with the same length. Noting that each integer has between 1 and n digits, let m<sub>i</sub> be the number of integers with i digits, for i = 1, 2, …, n. Since there are n digits altogether, we have $\sum^{n}_{i=1}i\cdot m_{i}=n$.

<a id="b2"></a>

It takes O(n) time to compute how many digits all the integers have and, once the numbers of digits have been computed, it takes O(m + n) = O(n) time to group the integers by number of digits. To sort the group with m<sub>i</sub> digits by radix sort takes Θ(i ⋅ m<sub>i</sub>) time. The time to sort all groups, therefore, is

<a id="b3"></a>

$$
\begin{aligned}\sum_{i=1}^{n}\Theta(i\cdot m_i)&=\Theta\left(\sum_{i=1}^{n}i\cdot m_i\right)\\&=\Theta(n).\end{aligned}
$$

<a id="b4"></a>

<strong><em>b.</em></strong> One way to solve this problem is by a radix sort from right to left. Since the strings have varying lengths, however, we have to pad out all strings that are shorter than the longest string. The padding is on the right end of the string, and it’s with a special character that is lexicographically less than any other character (e.g., in C, the character `’\0’` with ASCII value 0). Of course, we don’t have to actually change any string; if we want to know the j th character of a string whose length is k, then if j &gt; k, the j th character is the pad character.

<a id="b5"></a>

Unfortunately, this scheme does not always run in the required time bound. Suppose that there are m strings and that the longest string has d characters. In the worst case, one string has n/2 characters and, before padding, n/2 strings have one character each. As in part (a), we would have d = n/2 and m = n/2 + 1. We still have to examine the pad characters in each pass of radix sort, even if we don’t actually create them in the strings. Assuming that the range of a single character is constant, the running time of radix sort would be

<a id="b6"></a>

$$
\Theta (dm) = \Theta (n^{2}) .
$$

<a id="b7"></a>

To solve the problem in O(n) time, we use the property that, if the first letter of string x is lexicographically less that the first letter of string y, then x is lexicographically less than y, regardless of the lengths of the two strings. We take advantage of this property by sorting the strings on the first letter, using counting sort. We take an empty string as a special case and put it first. We gather together all strings with the same first letter as a group. Then we recurse, <em>within each group</em>, based on each string with the first letter removed.

<a id="b8"></a>

The correctness of this algorithm is straightforward. Analyzing the running time is a bit trickier. Let us count the number of times that each string is sorted by a call of counting sort. Suppose that the ith string, s<sub>i</sub>, has length l<sub>i</sub>. Then s<sub>i</sub> is sorted by at most l<sub>i</sub> + 1 counting sorts. (The “+1” is because it may have to be sorted as an empty string at some point; for example, `ab` and `a` end up in the same group in the first pass and are then ordered based on `b` and the empty string in the second pass. The string `a` is sorted its length, 1, time plus one more time.) A call of counting sort on t strings takes Θ(t) time (remembering that the number of different characters on which we are sorting is a constant.) Thus, the total time for all calls of counting sort is

<a id="b9"></a>

$$
\begin{aligned}O\left(\sum_{i=1}^{m}(l_i+1)\right)&=O\left(\sum_{i=1}^{m}l_i+m\right)\\&=O(n+m)\\&=O(n),\end{aligned}
$$

<a id="b10"></a>

where the second line follows from $\sum^{m}_{i=1}l_{i}=n$, and the last line is because m ≤ n.
