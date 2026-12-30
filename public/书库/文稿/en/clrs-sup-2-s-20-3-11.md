# Solution to Exercise 20.3-11

Source pages 511–512 · [中文](../zh/clrs-sup-2-s-20-3-11.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b71)

<a id="b0"></a>

To compute a path in connected, undirected graph G = (V, E) that traverses each edge exactly once in each direction, first perform a depth-first search of G. Since G is connected and undirected, it doesn’t matter which vertex is passed to the call of `DFS-VISIT`. A single depth-first tree, let’s say T, is produced. (For the first part of this question, a breadth-first search and breadth-first tree would do just as well, but not for the second part of this question.) Then perform a full walk of T, where a full walk is as defined in the proof of [Theorem 35.2](clrs-35-2.md#b16) on page 1112: it lists the vertices when they are first visited and also whenever they are returned to after a visit to a subtree. When visiting vertex v from vertex u in the full walk, append edge (u, v) to the path.

<a id="b1"></a>

To find your way out of a maze given a large supply of pennies, you emulate the `DFS-VISIT` procedure to perform a full walk of the depth-first tree. (You cannot necessarily navigate through a maze using breadth-first search, which is why the first part of the problem couched the solution in terms of DFS.) Each junction in the maze is a vertex in the graph, and each hallway is an edge. When you reach a junction, you need to know whether you have already visited each of the hallways it connects and which hallway got you to that junction so that you can backtrack. One way to record this information is when you arrive at a junction for which none of the hallways have pennies, lay down two pennies in the hallway that you just came through, so that you can see them from the junction. When you start down a hallway, lay down one penny so that you can see it from the junction. That way, when you arrive at a junction, you know whether it connects to any unexplored hallways, because they don’t have pennies. If you have explored all the connecting hallways, then backtrack through the one hallway where you had laid down two pennies.
