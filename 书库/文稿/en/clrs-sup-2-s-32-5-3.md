# Solution to Exercise 32.5-3

Source page 713 · [中文](../zh/clrs-sup-2-s-32-5-3.md) · [目录](../目录.md)

[Question](clrs-32-5.md#b53)

<a id="b0"></a>

Let `@` be a character that appears in neither T<sub>1</sub> nor T<sub>2</sub>. Construct the text T as the concatenation of T<sub>1</sub>, `@`, and T<sub>2</sub>. Create the suffix array and <em>LCP</em> array for T, which takes O(n lg n) time. Find the entries with the maximum <em>LCP</em> value <em>LCP</em>\[i\] such that either <em>SA</em>\[i − 1\] ≤ n<sub>1</sub> and <em>SA</em>\[i\] &gt; n<sub>1</sub> or <em>SA</em>\[i − 1\] &gt; n<sub>1</sub> and <em>SA</em>\[i\] ≤ n<sub>1</sub>. (If boolean values can be compared, the condition can be expressed as (<em>SA</em>\[i − 1\] ≤ n<sub>1</sub>) ≠ (<em>SA</em>\[i\] &gt; n<sub>1</sub>). For each such index i, one of the longest substrings appearing in both T<sub>1</sub> and T<sub>2</sub> is T\[<em>SA</em>\[i\]: <em>SA</em>\[i\] + <em>LCP</em>\[i\] − 1\]. It takes Θ(n) time to find such indices and Θ(kl) time to produce the common substrings.

> 校注　原页括号内的布尔式与前面列举的两种情况相反。用 ≠ 比较两个布尔值时，左右应采用同一判断，即 (SA\[i − 1\] ≤ n₁) ≠ (SA\[i\] ≤ n₁)。
