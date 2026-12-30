# Solution to Exercise 11.3-1

Source page 264 · [中文](../zh/clrs-sup-2-s-11-3-1.md) · [目录](../目录.md)

[Question](clrs-11-3.md#b104)

<a id="b0"></a>

Use the hash value of each element as a quick way to reject it. That is, if the hash value of an element does not equal the hash value of key k, then reject the element. If the hash values are equal, then compare the strings in the element and the key.
