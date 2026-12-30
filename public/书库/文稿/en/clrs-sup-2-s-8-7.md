# Solution to Problem 8-7

Source pages 192–193 · [中文](../zh/clrs-sup-2-s-8-7.md) · [目录](../目录.md)

[Question](clrs-8-problems.md#b45)

<a id="b0"></a>

<strong><em>a.</em></strong> A\[q\] must go the wrong place, because it goes where A\[p\] should go. Since A\[p\] is the smallest value in array A that goes to the wrong array location, A\[p\] must be smaller than A\[q\].

<a id="b1"></a>

<strong><em>b.</em></strong> From how we have defined the array B, we have that if A\[i\] ≤ A\[j\] then B\[i\] ≤ B\[j\]. Therefore, algorithm X performs the same sequence of exchanges on array B as it does on array A. The output produced on array A is of the form $\ldots A[q]\allowbreak\ldots A[p]\ldots$, and so the output produced on array B is of the form $\ldots B[q]\allowbreak\ldots B[p]\ldots$, or …1…0…. Hence algorithm X fails to sort array B correctly.

<a id="b2"></a>

<strong><em>c.</em></strong> The even steps perform fixed permutations. The odd steps sort each column by some sorting algorithm, which might not be an oblivious compare-exchange algorithm. But the result of sorting each column would be the same as if we did use an oblivious compare-exchange algorithm.

<a id="b3"></a>

<strong><em>d.</em></strong> After step 1, each column has 0s on top and 1s on the bottom, with at most one transition between 0s and 1s, and it is a 0 → 1 transition. (As we read the array in column-major order, all 1 → 0 transitions occur between adjacent columns.) After step 2, therefore, each consecutive group of r/s rows, read in row-major order, has at most one transition, and again it is a 0 → 1 transition. All 1 → 0 transitions occur at the end of a group of r/s rows. Since there are s groups of r/s rows, there are at most s dirty rows, and the rest of the rows are clean. Step 3 moves the 0s to the top rows and the 1s to the bottom rows. The s dirty rows are somewhere in the middle.

<a id="b4"></a>

<strong><em>e.</em></strong> The dirty area after step 3 is at most s rows high and s columns wide, and so its area is at most s<sup>2</sup>. Step 4 turns the clean 0s in the top rows into a clean area on the left, the clean 1s in the bottom rows into a clean area on the right, and the dirty area of size s<sup>2</sup> is between the two clean areas.

<a id="b5"></a>

<strong><em>f.</em></strong> First, we argue that if the dirty area after step 4 has size at most r/2, then steps 5–8 complete the sorting. If the dirty area has size at most r/2 (half a column), then it either resides entirely in one column or it resides in the bottom half of one column and the top half of the next column. In the former case, step 5 sorts the column containing the dirty area, and steps 6–8 maintain that the array is sorted. In the latter case, step 5 cannot increase the size of the dirty area, step 6 moves the entire dirty area into the same column, step 7 sorts it, and step 8 moves it back.

<a id="b6"></a>

Second, we argue that the dirty area after step 4 has size at most r/2. But that follows immediately from the requirement that r ≥ 2s<sup>2</sup> and the property that after step 4, the dirty area has size at most s<sup>2</sup>.

<a id="b7"></a>

<strong><em>g.</em></strong> If s does not divide r, then after step 2, we can see up to s 0 → 1 transitions and s − 1 1 → 0 transitions in the rows. After step 3, we would have up to 2s − 1 dirty rows, for a dirty area size of at most 2s<sup>2</sup> − s. To push the correctness proof through, we need 2s<sup>2</sup> − s ≤ r/2, or r ≥ 4s<sup>2</sup> − 2s.

<a id="b8"></a>

<strong><em>h.</em></strong> We can reduce the number of transitions in the rows after step 2 back down to at most s by sorting every other column in reverse order in step 1. Now if we have a transition (either 1 → 0 or 0 → 1) between columns after step 1, then either one of the columns had all 1s or the other had all 0s, in which case we would not have a transition within one of the columns.
