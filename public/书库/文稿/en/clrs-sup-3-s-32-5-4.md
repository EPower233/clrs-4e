# Solution to Exercise 32.5-4

Source page 403 · [中文](../zh/clrs-sup-3-s-32-5-4.md) · [目录](../目录.md)

[Question](clrs-32-5.md#b54)

<a id="b0"></a>

`addcbdd` causes the method to fail. In T′, there are four suffixes beginning with the longest palindrome `dd`. They appear in the suffix array in the order `dd@ddbcdda`, `dda`, `ddbcdda`, `ddcbdd@ddbcdda`. The trouble is that the first and third of these, `dd@ddbcdda` and `ddbcdda`, match up, as do the second and fourth, `dda` and `ddcbdd@ddbcdda`. The suffixes that match up do not appear in consecutive positions of the suffix array, and therefore Professor Markram’s method misses them.
