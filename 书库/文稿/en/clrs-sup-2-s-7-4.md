# Solution to Problem 7-4

Source page 168 · [中文](../zh/clrs-sup-2-s-7-4.md) · [目录](../目录.md)

[Question](clrs-7-problems.md#b32)

<a id="b0"></a>

<strong><em>a.</em></strong> We first demonstrate that we always have p ≤ r in line 1, so that if line 2 executes, then the greater element moves to a higher index. In the initial call, n ≥ 1, so that p = 1 ≤ n = r. Now, consider any recursive call. Recursive calls occur only if line 3 finds that p + 1 &lt; r, so that the subarray A\[p: r\] has r − p + 1 ≥ 3 elements. The value of k computed in line 4 is at least 1 and at most (r − p + 1)/3 and so we have that p &lt; r − k in lines 5 and 7 and that p + k &lt; r in line 6. Therefore, all three recursive calls have the second parameter strictly less than the third parameter.

<a id="b1"></a>

Note that by computing k as the floor of (r − p + 1)/3, rather than the ceiling, if the size of the subarray A\[p: r\] is not an exact multiple of 3, then the subarray sizes in the recursive calls are for subarrays of size ⌈2(r − p + 1)/3⌉, so that lines 5–7 are calls on subarrays at least 2/3 as large.

<a id="b2"></a>

So now we need merely argue that sorting the first two-thirds, sorting the last two-thirds, and sorting the first two-thirds again suffices to sort the entire subarray. Denote the subarray size by n. Where can the ⌊n/3⌋ largest elements be after the first recursive call? They were either in the rightmost ⌊n/3⌋ positions, in which case they have not moved, or they were in the leftmost ⌈2n/3⌉ positions, in which case they are in the rightmost positions within the leftmost ⌈2n/3⌉. That is, they are in the middle ⌊n/3⌋ positions. The second recursive call guarantees that the largest ⌊n/3⌋ elements are in the rightmost ⌊n/3⌋ positions, and that they are sorted. All that remains is to sort the smallest ⌈2n/3⌉ elements, which is taken care of by the third recursive call.

<a id="b3"></a>

<strong><em>b.</em></strong> The recurrence is T(n) = 3T(2n/3) + Θ(1). We solve this recurrence by the master theorem with a = 3, b = 3/2, and f(n) = Θ(1) = Θ(n<sup>0</sup>). We need to determine log<sub>3/2</sub> 3, and it is approximately 2.71. Since f(n) = $O(n^{\log_{3/2}3-\epsilon})$ for ϵ = 2.7, this recurrence falls into case 1, with the solution

<a id="b4"></a>

$$
T(n)=\Theta\left(n^{\log_{\frac{3}{2}}3}\right) .
$$

<a id="b5"></a>

<strong><em>c.</em></strong> The running time of `STOOGE-SORT` is asymptotically greater than the worst-case running times of each of the four sorting methods in the question. No tenure for Professors Howard, Fine, and Howard. They should go back to teaching “Swingin’ the Alphabet.”<sup>1</sup>
