# Solution to Exercise 11.2-3

Source page 142 · [中文](../zh/clrs-sup-3-s-11-2-3.md) · [目录](../目录.md)

[Question](clrs-11-2.md#b57)

<a id="b0"></a>

Keeping the lists in sorted order does not help much. We cannot use binary search on a linked list to speed up searching. The time for a successful search, therefore, does not change. An unsuccessful search for key k can terminate once an element whose value is greater than k is found. Insertion can now take as long as the length of the list, instead of O(1). Deletion is unchanged.
