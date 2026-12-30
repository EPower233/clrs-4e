# Solution to Exercise 15.2-4

Source page 224 · [中文](../zh/clrs-sup-3-s-15-2-4.md) · [目录](../目录.md)

[Question](clrs-15-2.md#b36)

<a id="b0"></a>

The optimal strategy is the obvious greedy one. Starting with both bottles full, Professor Gekko should go to the westernmost place that he can refill his bottles within m miles of Grand Forks. Fill up there. Then go to the westernmost refilling location he can get to within m miles of where he filled up, fill up there, and so on.

<a id="b1"></a>

Looked at another way, at each refilling location, Professor Gekko should check whether he can make it to the next refilling location without stopping at this one. If he can, skip this one. If he cannot, then fill up. Professor Gekko doesn’t need to know how much water he has or how far the next refilling location is to implement this approach, since at each fillup, he can determine which is the next location at which he’ll need to stop.

<a id="b2"></a>

This problem has optimal substructure. Suppose there are n possible refilling locations. Consider an optimal solution with s refilling locations and whose first stop is at the kth location. Then the rest of the optimal solution must be an optimal solution to the subproblem of the remaining n − k stations. Otherwise, if there were a better solution to the subproblem, i.e., one with fewer than s − 1 stops, we could use it to come up with a solution with fewer than s stops for the full problem, contradicting our supposition of optimality.

<a id="b3"></a>

This problem also has the greedy-choice property. Suppose there are k refilling locations beyond the start that are within m miles of the start. The greedy solution chooses the kth location as its first stop. No station beyond the kth works as a first stop, since Professor Gekko would run out of water first. If a solution chooses a location j &lt; k as its first stop, then Professor Gekko could choose the kth location instead, having at least as much water when he leaves the kth location as if he’d chosen the j th location. Therefore, he would get at least as far without filling up again if he had chosen the kth location.

<a id="b4"></a>

If there are n refilling locations on the map, Professor Gekko needs to inspect each one just once. The running time is O(n).
