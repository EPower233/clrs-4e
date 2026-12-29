# Solution to Problem 32-2

Source pages 714–715 · [中文](../zh/clrs-sup-2-s-32-2.md) · [目录](../目录.md)

[Question](clrs-32-problems.md#b6)

<a id="b0"></a>

<strong><em>a.</em></strong> First, we show that the order of suffixes of P is the same as the order of its nonempty suffixes. We use lowercase Greek letters to denote a substring, possibly empty, of P, and individual lowercase letters to denote single metacharacters of P. Each metacharacter of P is a triple of characters from T.

<a id="b1"></a>

If the metacharacters of P are unique, then the result is obvious, because the rank of a suffix is then determined by its first character.

<a id="b2"></a>

Now, assume that P has duplicate metacharacters, so that it has at least two suffixes with some common prefix. Let these two suffixes be αbβ and αcγ, where the common prefix α has at least one metacharacter and, since any two distinct suffixes of a string must differ in at least one character, b ≠ c. There are three cases, depending on whether each suffix starts in P<sub>1</sub> or in P<sub>2</sub>.

<a id="b3"></a>

- If both suffixes start in P<sub>1</sub>, then let z be the metacharacter in P<sub>1</sub> in which at least one ∅ appears. By the definition of P<sub>1</sub>, it must contain such a metacharacter. Rewrite αbβ as αbδzP<sub>2</sub>, and rewrite αcγ as αcλzP<sub>2</sub>, where b or c could be z, in which case δ or λ is an empty string. With these suffixes rewritten, αbβ is lexicographically less than αcγ if and only if b is lexicographically less than c. The substring P<sub>2</sub> does not affect the comparison, so that the order of the suffixes of P is the same as the order of its nonempty suffixes.

<a id="b4"></a>

- If both suffixes start in P<sub>2</sub>, then they are, by definition, nonempty suffixes. In this case, therefore, the order of the suffixes of P must be the same as the order of its nonempty suffixes.

<a id="b5"></a>

- If one suffix starts in P<sub>1</sub> and the other starts in P<sub>2</sub>, then without loss of generality, let αbβ start in P<sub>1</sub> and αcγ start in P<sub>2</sub>. As in the first case, let z be the metacharacter of P<sub>1</sub> containing at least one ∅. Rewrite αbβ as αbδzλαcγ, where b could be z, in which case δ is empty. As in the second case, because αcγ starts in P<sub>2</sub>, it is a nonempty suffix. The nonempty suffix of αbβ is αbδz. Since αbβ is lexicographically less than αcγ if and only if b is lexicographically less than c, and since b is part of the nonempty suffix of αbβ, once again the order of the suffixes of P must be the same as the order of its nonempty suffixes.

<a id="b6"></a>

Since, not counting the ∅ metacharacters, the nonempty suffixes of P correspond to the sample suffixes of T, the order of suffixes of P gives the order of sample suffixes of T.

<a id="b7"></a>

<strong><em>b.</em></strong> Use radix sort. Initially, the size of the underlying encoding is independent of n. In the recursive invocations of substep step:SA-P’, each metacharacter comprises three integers, each of which is at most n. In either case, you can run counting sort on each of the three-character encodings in Θ(n) time.

<a id="b8"></a>

<strong><em>c.</em></strong> Because the ranks r<sub>i</sub> are unique, even if two characters in the tuples are equal, the tuples will be unique. Again, use radix sort.

<a id="b9"></a>

<strong><em>d.</em></strong> First, observe that because T\[j:\] is a nonsample suffix, it must be the case that j mod 3 = 0, which in turn means that (j + 1) mod 3 = 1. Therefore,

<a id="b10"></a>

$$
r_{j +1} \ne  \square .
$$

<a id="b11"></a>

Taking a cue from the hint, consider first the case in which i mod 3 = 1. Since i mod 3 = 1, we also have (i + 1) mod 3 = 2, so that r<sub>i +1</sub> ≠ □. Therefore, you can determine whether T\[i:\] is lexicographically smaller than T\[j:\] by comparing the tuples (T\[i\], r<sub>i +1</sub>) and (T\[j\], r<sub>j +1</sub>).

<a id="b12"></a>

Now, suppose that i mod 3 = 2. In this case, (i + 1) mod 3 = 0, so that r<sub>i +1</sub> = □. But we also have that (i + 2) mod 3 = 1, so that r<sub>i +2</sub> ≠ □. Therefore, you can determine whether T\[i:\] is lexicographically smaller than T\[j:\] by comparing the tuples (T\[i\], T\[i + 1\], r<sub>i +2</sub>) and (T\[j\], T\[j + 1\], r<sub>j +2</sub>).

<a id="b13"></a>

Therefore, merging the sorted sets of suffixes can be done in linear time. One set of sorted suffixes contains suffixes T\[i:\], where i mod 3 equals either 1 or 2, and the other set contains suffixes T sj, where j mod 3 = 0. When merging, determine whether the suffix from the first sorted set has i mod 3 = 1 or i mod 3 = 2, and compare with the suffix from the second sorted set according to the above tuple comparisons.

<a id="b14"></a>

<strong><em>e.</em></strong> Each of the substeps takes Θ(n) time, except for substep when it has to recursively compute <em>SA</em><sub>P</sub>′. When this substep recurses, it is on a subproblem of size at most 2n/3 + 2. Therefore, the recurrence for the running time is T(n) ≤ T(2n/3 + 2) + Θ(n). We can ignore the + 2 in the argument, and this recurrence falls into case 3 of the master theorem ([Theorem 4.1](clrs-4-5.md#b8)) with the solution T(n) = O(n). (Because the recurrence uses “≤” instead of “=” the solution is O(n) rather than Θ(n). The entire input must be examined, however, so that the running time is Θ(n).
