# Solution to Exercise 20.2-7

Source page 282 · [中文](../zh/clrs-sup-3-s-20-2-7.md) · [目录](../目录.md)

[Question](clrs-20-2.md#b72)

<a id="b0"></a>

Create a graph G where each vertex represents a wrestler and each edge represents a rivalry. The graph contains n vertices and r edges.

<a id="b1"></a>

Perform as many BFS’s as needed to visit all vertices. Assign all wrestlers whose distance is even to be faces and all wrestlers whose distance is odd to be heels (or vice-versa). Then check each edge to verify that it goes between a face and a heel. This solution takes O(n + r) time for the BFS, O(n) time to designate each wrestler as a face or heel, and O(r) time to check edges, which is O(n + r) time overall.
