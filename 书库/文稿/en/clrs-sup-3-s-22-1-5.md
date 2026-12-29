# Solution to Exercise 22.1-5

Source page 319 · [中文](../zh/clrs-sup-3-s-22-1-5.md) · [目录](../目录.md)

[Question](clrs-22-1.md#b33)

<a id="b0"></a>

The <strong>for</strong> loops of lines 3–4 and 5–7 iterate through all the edges, so that they each take O(E) time to go through all |E| edges. The <strong>for</strong> loop of lines 2–4 then runs in O(VE) time.

<a id="b1"></a>

If the input graph is represented with adjacency lists, convert the adjacency lists to a single list of edges, taking O(V + E) time, and then do as described above. The resulting procedure runs in O(V + E + VE) = O(VE) time.
