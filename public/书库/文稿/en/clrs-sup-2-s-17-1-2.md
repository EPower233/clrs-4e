# Solution to Exercise 17.1-2

Source page 452 · [中文](../zh/clrs-sup-2-s-17-1-2.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b39)

<a id="b0"></a>

Entering the <strong>while</strong> loop, r = 1 and y points to the node with key 35. The first iteration of the loop leaves r unchanged and makes y point to the node with key 38. The second iteration sets r = 3 and makes y point to the node with key 30. The third iteration makes y point to the node with key 41. The fourth iteration sets r = 16 and makes y point to the root, with key 26. The loop terminates and the rank r = 16 is returned.
