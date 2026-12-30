# Solution to Exercise 8.3-3

Source page 182 · [中文](../zh/clrs-sup-2-s-8-3-3.md) · [目录](../目录.md)

[Question](clrs-8-3.md#b23)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

<strong>Basis:</strong> If d = 1, there’s only one digit, so sorting on that digit sorts the array.

<a id="b2"></a>

<strong>Inductive step:</strong> Assuming that radix sort works for d − 1 digits, we’ll show that it works for d digits.

<a id="b3"></a>

Radix sort sorts separately on each digit, starting from digit 1. Thus, radix sort of d digits, which sorts on digits 1, …, d is equivalent to radix sort of the low-order d − 1 digits followed by a sort on digit d. By our induction hypothesis, the sort of the low-order d − 1 digits works, so just before the sort on digit d, the elements are in order according to their low-order d − 1 digits.

<a id="b4"></a>

The sort on digit d will order the elements by their d th digit. Consider two elements, a and b, with d th digits a<sub>d</sub> and b<sub>d</sub> respectively.

<a id="b5"></a>

- If a<sub>d</sub> &lt; b<sub>d</sub>, the sort will put a before b, which is correct, since a &lt; b regardless of the low-order digits.

<a id="b6"></a>

- If a<sub>d</sub> &gt; b<sub>d</sub>, the sort will put a after b, which is correct, since a &gt; b regardless of the low-order digits.

<a id="b7"></a>

- If a<sub>d</sub> = b<sub>d</sub>, the sort will leave a and b in the same order they were in, because it is stable. But that order is already correct, since the correct order of a and b is determined by the low-order d − 1 digits when their d th digits are equal, and the elements are already sorted by their low-order d − 1 digits.

<a id="b8"></a>

If the intermediate sort were not stable, it might rearrange elements whose d th digits were equal—elements that <em>were</em> in the right order after the sort on their lower-order digits.
