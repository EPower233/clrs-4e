# Solution to Exercise 8.4-5

Source page 103 · [中文](../zh/clrs-sup-3-s-8-4-5.md) · [目录](../目录.md)

[Question](clrs-8-4.md#b26)

<a id="b0"></a>

Define n + 1 concentric disks with radius $\sqrt{i/n}$ for i = 0, 1, …, n. Define ring i to contain the area inside the disk with radius $\sqrt{i/n}$ but not the area inside the disk with radius $\sqrt{(i-1)/n}$. Disk 0 and ring 0 are just the origin. Ring i has area π(i/n − (i − 1)/n) = π/n. Because the area of ring i does not depend on i, each ring has the same area. Make n + 1 buckets, and put the points that fall into ring i into bucket i. Then use `BUCKET-SORT`.
