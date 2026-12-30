# Solution to Exercise 2.3-8

Source pages 38–39 · [中文](../zh/clrs-sup-2-s-2-3-8.md) · [目录](../目录.md)

[Question](clrs-2-3.md#b62)

<a id="b0"></a>

The following algorithm solves the problem. First, observe that since S is a set, if x/2 ∈ S, then x/2 appears just once, and so it cannot be a solution. Therefore, if x/2 ∈ S, first remove it from S. Then do the following:

<a id="b1"></a>

1\. Sort the elements in S.

<a id="b2"></a>

2\. Form the set S′ = {z: z = x − y for some y ∈ S}.

<a id="b3"></a>

3\. Sort the elements in S′.

<a id="b4"></a>

4\. Merge the two sorted sets S and S′.

<a id="b5"></a>

5\. There exist two elements in S whose sum is exactly x if and only if the same value appears in consecutive positions in the merged output.

<a id="b6"></a>

To justify the claim in step 5, first observe that if any value appears twice in the merged output, it must appear in consecutive positions. Thus, we can restate the condition in step 5 as there exist two elements in S whose sum is exactly x if and only if the same value appears twice in the merged output.

<a id="b7"></a>

Suppose that some value w appears twice. Then w appeared once in S and once in S′. Because w appeared in S′, there exists some y ∈ S such that w = x − y, or x = w + y. Since w ∈ S, the elements w and y are in S and sum to x.

<a id="b8"></a>

Conversely, suppose that there are values w, y ∈ S such that w + y = x. Then, since x − y = w, the value w appears in S′. Thus, w is in both S and S′, and so it will appear twice in the merged output.

<a id="b9"></a>

Steps 1 and 3 require Θ(n lg n) steps. Steps 2, 4, and 5 require Θ(n) steps. Thus the overall running time is Θ(n lg n).

<a id="b10"></a>

A reader submitted a simpler solution that also runs in Θ(n lg n) worst-case time. First, sort the elements in S (again, first removing x/2 if need be), taking Θ(n lg n) time. Then, for each element y ∈ S, perform a binary search in S for x − y. Each binary search takes Θ(lg n) time in the worst case, and there are are most n of them, so that the worst-case time for all the binary searches is Θ(n lg n). The overall running time is Θ(n lg n).

<a id="b11"></a>

Here is yet another solution. Again, remove x/2 from S if need be and then sort S. Let’s assume that S is now represented as a sorted array S\[1: n\]. Maintain two indices into S, <em>low</em> and <em>high</em>, with the loop invariant that if S contains two values that sum to x, then they are in the subarray S\[low: high\]. Here is pseudocode:

<a id="b12"></a>

```
SUM-PAIR(S, x)
  sort S into S[1 : n]
  low = 1
  high = n
  while low < high
    sum = S[low] + S[high]
    if sum == x
      return (S[low], S[high])
    elseif sum < x
      low = low + 1
    else high = high − 1
  return “no pair sums to x”
```
