# Problems

原版第 1283–1291 页 · [中文](../zh/clrs-32-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>32-1 String matching based on repetition factors</em></strong>

<a id="b1"></a>

Let <em>y</em><sup><em>i</em></sup> denote the concatenation of string <em>y</em> with itself <em>i</em> times. For example, (`ab`)<sup>3</sup> = `ababab`. We say that a string <em>x</em> ∈ Σ<sup>\*</sup> has <strong><em>repetition factor</em></strong> <em>r</em> if <em>x</em> = <em>y</em><sup><em>r</em></sup> for some string <em>y</em> ∈ Σ<sup>\*</sup> and some <em>r</em> &gt; 0. Let <em>ρ</em>(<em>x</em>) denote the largest <em>r</em> such that <em>x</em> has repetition factor <em>r</em>.

<a id="b2"></a>

<strong><em>a.</em></strong> Give an efficient algorithm that takes as input a pattern <em>P</em>\[1:<em>m</em>\] and computes the value <em>ρ</em>(<em>P</em>\[:<em>i</em>\]) for <em>i</em> = 1, 2, …, <em>m</em>. What is the running time of your algorithm?

<a id="b3"></a>

<strong><em>b.</em></strong> For any pattern <em>P</em>\[1:<em>m</em>\], let <em>ρ</em><sup>\*</sup>(<em>P</em>) be defined as max {<em>ρ</em>(<em>P</em>\[:<em>i</em>\]) : 1 ≤ <em>i</em> ≤ <em>m</em>}. Prove that if the pattern <em>P</em> is chosen randomly from the set of all binary strings of length <em>m</em>, then the expected value of <em>ρ</em><sup>\*</sup>(<em>P</em>) is <em>O</em>(1).

<a id="b4"></a>

<strong><em>c.</em></strong> Argue that the procedure REPETITION-MATCHER correctly finds all occurrences of pattern <em>P</em>\[1:<em>m</em>\] in text <em>T</em>\[1:<em>n</em>\] in <em>O</em>(<em>ρ</em><sup>\*</sup>(<em>P</em>)<em>n</em> + <em>m</em>) time. (This algorithm is due to Galil and Seiferas. By extending these ideas greatly, they obtained a linear-time string-matching algorithm that uses only <em>O</em>(1) storage beyond what is required for <em>P</em> and <em>T</em>.)

<a id="b5"></a>

```
REPETITION-MATCHER(T, P, n, m)
 1  k = 1 + ρ^{*}(P)
 2  q = 0
 3  s = 0
 4  while s ≤ n – m
 5      if T[s + q + 1] == P[q + 1]
 6          q = q + 1
 7          if q == m
 8              print “Pattern occurs with shift” s
 9      if q == m or T[s + q + 1] ≠ P[q + 1]
10          s = s + max {1, ⌈q/k⌉}
11          q = 0
```

<a id="b6"></a>

<strong><em>32-2 A linear-time suffix-array algorithm</em></strong>

[答案](clrs-sup-3-s-32-2.md#b0) · [手册](clrs-sup-2-s-32-2.md#b0)

<a id="b7"></a>

In this problem, you will develop and analyze a linear-time divide-and-conquer algorithm to compute the suffix array of a text <em>T</em>\[1:<em>n</em>\]. As in [Section 32.5](clrs-32-5.md), assume that each character in the text is represented by an underlying encoding, which is a positive integer.

<a id="b8"></a>

The idea behind the linear-time algorithm is to compute the suffix array for the suffixes starting at 2/3 of the positions in the text, recursing as needed, use the resulting information to sort the suffixes starting at the remaining 1/3 of the positions, and then merge the sorted information in linear time to produce the full suffix array.

<a id="b9"></a>

For <em>i</em> = 1, 2, …, <em>n</em>, if <em>i</em> mod 3 equals 1 or 2, then <em>i</em> is a <strong><em>sample position</em></strong>, and the suffixes starting at such positions are <strong><em>sample suffixes</em></strong>. Positions 3, 6, 9, … are <strong><em>nonsample positions</em></strong>, and the suffixes starting at <strong><em>nonsample</em></strong> positions are <strong><em>nonsample suffixes</em></strong>.

<a id="b10"></a>

The algorithm sorts the sample suffixes, sorts the nonsample suffixes (aided by the result of sorting the sample suffixes), and merges the sorted sample and nonsample suffixes. Using the example text <em>T</em> = `bippityboppityboo`, here is the algorithm in detail, listing substeps of each of the above steps:

<a id="b11"></a>

1\. The sample suffixes comprise about 2/3 of the suffixes. Sort them by the following substeps, which work with a heavily modified version of <em>T</em> and may require recursion. In part (a) of this problem on page 999, you will show that the orders of the suffixes of <em>T</em> and the suffixes of the modified version of <em>T</em> are the same.

<a id="b12"></a>

A. Construct two texts <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> made up of “metacharacters” that are actually substrings of three consecutive characters from <em>T</em>. We delimit each such metacharacter with parentheses. Construct

<a id="b13"></a>

<em>P</em><sub>1</sub> = (<em>T</em>\[1:3\])(<em>T</em>\[4:6\])(<em>T</em>\[7:9\]) ⋯ (<em>T</em>\[<em>n</em>′:<em>n</em>′ + 2\]),

<a id="b14"></a>

where <em>n</em>′ is the largest integer congruent to 1, modulo 3, that is less than or equal to <em>n</em> and <em>T</em> is extended beyond position <em>n</em> with the special character Ø, with encoding 0. With the example text <em>T</em> = `bippityboppityboo`, we get that

<a id="b15"></a>

<em>P</em><sub>1</sub> = (`bip`) (`pit`) (`ybo`) (`ppi`) (`tyb`) (`ooØ`).

<a id="b16"></a>

Similarly, construct

<a id="b17"></a>

<em>P</em><sub>2</sub> = (<em>T</em>\[2:4\])(<em>T</em>\[5:7\])(<em>T</em>\[8:10\]) ⋯ (<em>T</em>\[<em>n</em>″:<em>n</em>″ + 2\]),

<a id="b18"></a>

where <em>n</em>″ is the largest integer congruent to 2, modulo 3, that is less than or equal to <em>n</em>. For our example, we have

<a id="b19"></a>

<em>P</em><sub>2</sub> = (`ipp`) (`ity`) (`bop`) (`pit`) (`ybo`) (`oØØ`).

<a id="b20"></a>

| position in T | 1 | 4 | 7 | 10 | 13 | 16 | 2 | 5 | 8 | 11 | 14 | 17 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| metacharacter in P | (bip) | (pit) | (ybo) | (ppi) | (tyb) | (oo∅) | (ipp) | (ity) | (bop) | (pit) | (ybo) | (o∅∅) |
| character in P′ | 1 | 7 | 10 | 8 | 9 | 6 | 3 | 4 | 2 | 7 | 10 | 5 |
| position in P′ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| SA<sub>P′</sub> | 1 | 9 | 7 | 8 | 12 | 6 | 10 | 2 | 4 | 5 | 11 | 3 |
| positions in T of sorted sample suffixes of T | 1 | 8 | 2 | 5 | 17 | 16 | 11 | 4 | 10 | 13 | 14 | 7 |

<a id="b21"></a>

<strong>[Figure 32.15](clrs-32-problems.md#b20)</strong> Computed values when sorting the sample suffixes of the linear-time suffix-array algorithm for the text <em>T</em> = `bippityboppityboo`.

<a id="b22"></a>

If <em>n</em> is a multiple of 3, append the metacharacter (ØØØ) to the end of <em>P</em><sub>1</sub>. In this way, <em>P</em><sub>1</sub> is guaranteed to end with a metacharacter containing Ø. (This property helps in part (a) of this problem.) The text <em>P</em><sub>2</sub> may or may not end with a metacharacter containing Ø.

<a id="b23"></a>

B. Concatenate <em>P</em><sub>1</sub> and <em>P</em><sub>2</sub> to form a new text <em>P</em>. [Figure 32.15](clrs-32-problems.md#b20) shows <em>P</em> for our example, along with the corresponding positions of <em>T</em>.

<a id="b24"></a>

C. Sort and rank the unique metacharacters of <em>P</em>, with ranks starting from 1. In the example, <em>P</em> has 10 unique metacharacters: in sorted order, they are (`bip`), (`bop`), (`ipp`), (`ity`), (`oØØ`), (`ooØ`), (`pit`), (`ppi`), (`tyb`), (`ybo`). The metacharacters (`pit`) and (`ybo`) each appear twice.

<a id="b25"></a>

D. As [Figure 32.15](clrs-32-problems.md#b20) shows, construct a new “text” <em>P</em>′ by renaming each metacharacter in <em>P</em> by its rank. If <em>P</em> contains <em>k</em> unique metacharacters, then each “character” in <em>P</em>′ is an integer from 1 to <em>k</em>. The suffix arrays for <em>P</em> and <em>P</em>′ are identical.

<a id="b26"></a>

E. Compute the suffix array <em>SA</em><sub><em>P</em>′</sub> of <em>P</em>′. If the characters of <em>P</em>′ (i.e., the ranks of metacharacters in <em>P</em>) are unique, then you can compute its suffix array directly, since the ordering of the individual characters gives the suffix array. Otherwise, recurse to compute the suffix array of <em>P</em>′, treating the ranks in <em>P</em>′ as the input characters in the recursive call. [Figure 32.15](clrs-32-problems.md#b20) shows the suffix array <em>SA</em><sub><em>P</em>′</sub> for our example. Since the number of metacharacters in <em>P</em>, and hence the length of <em>P</em>′, is approximately 2<em>n</em>/3, this recursive subproblem is smaller than the current problem.

<a id="b27"></a>

F. From <em>SA</em><sub><em>P</em>′</sub> and the positions in <em>T</em> corresponding to the sample positions, compute the list of positions of the sorted sample suffixes of the original text <em>T</em>. [Figure 32.15](clrs-32-problems.md#b20) shows the list of positions in <em>T</em> of the sorted sample suffixes in our example.

<a id="b28"></a>

2\. The nonsample suffixes comprise about 1/3 of the suffixes. Using the sorted sample suffixes, sort the nonsample suffixes by the following substeps.

<a id="b29"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T\[i\] | b | i | p | p | i | t | y | b | o | p | p | i | t | y | b | o | o | ∅ | ∅ |
| r<sub>i</sub> | 1 | 3 | □ | 8 | 4 | □ | 12 | 2 | □ | 9 | 7 | □ | 10 | 11 | □ | 6 | 5 | 0 | 0 |

<a id="b30"></a>

<strong>[Figure 32.16](clrs-32-problems.md#b29)</strong> The ranks <em>r</em><sub>1</sub> through <em>r</em><sub><em>n</em>+3</sub> for the text <em>T</em> = `bippityboppityboo` with <em>n</em> = 17.

<a id="b31"></a>

G. Extending the text <em>T</em> by the two special characters ØØ, so that <em>T</em> now has <em>n</em> + 2 characters, consider each suffix <em>T</em>\[<em>i</em>:\] for <em>i</em> = 1, 2, …, <em>n</em> + 2. Assign a rank <em>r</em><sub><em>i</em></sub> to each suffix <em>T</em>\[<em>i</em>:\]. For the two special characters ØØ, set <em>r</em><sub><em>n</em>+1</sub> = <em>r</em><sub><em>n</em>+2</sub> = 0. For the sample positions of <em>T</em>, base the rank on the list of sorted sample positions of <em>T</em>. The rank is currently undefined for the nonsample positions of <em>T</em>. For these positions, set <em>r</em><sub><em>i</em></sub> = ☐. [Figure 32.16](clrs-32-problems.md#b29) shows the ranks for <em>T</em> = `bippityboppityboo` with <em>n</em> = 17.

<a id="b32"></a>

H. Sort the nonsample suffixes by comparing tuples (<em>T</em>\[<em>i</em>\], <em>r</em><sub><em>i</em>+1</sub>). In our example, we get <em>T</em>\[15:\] &lt; <em>T</em>\[12:\] &lt; <em>T</em>\[9:\] &lt; <em>T</em>\[3:\] &lt; <em>T</em>\[6:\] because (`b`, 6) &lt; (`i`, 10) &lt; (`o`, 9) &lt; (`p`, 8) &lt; (`t`, 12).

<a id="b33"></a>

3\. Merge the sorted sets of suffixes. From the sorted set of suffixes, determine the suffix array of <em>T</em>.

<a id="b34"></a>

This completes the description of a linear-time algorithm for computing suffix arrays. The following parts of this problem ask you to show that certain steps of this algorithm are correct and to analyze the algorithm’s running time.

<a id="b35"></a>

<strong><em>a.</em></strong> Define a <strong><em>nonempty suffix</em></strong> at position <em>i</em> of the text <em>P</em> created in substep B as all metacharacters from position <em>i</em> of <em>P</em> up to and including the first metacharacter of <em>P</em> in which Ø appears or the end of <em>P</em>. In the example shown in [Figure 32.15](clrs-32-problems.md#b20), the nonempty suffixes of <em>P</em> starting at positions 1, 4, and 11 of <em>P</em> are (`bip`) (`pit`) (`ybo`) (`ppi`) (`tyb`) (`ooØ`), (`ppi`) (`tyb`) (`ooØ`), and (`ybo`) (`oØØ`), respectively. Prove that the order of suffixes of <em>P</em> is the same as the order of its nonempty suffixes. Conclude that the order of suffixes of <em>P</em> gives the order of the sample suffixes of <em>T</em>. (<em>Hint:</em> If <em>P</em> contains duplicate metacharacters, consider separately the cases in which two suffixes both start in <em>P</em><sub>1</sub>, both start in <em>P</em><sub>2</sub>, and one starts in <em>P</em><sub>1</sub> and the other starts in <em>P</em><sub>2</sub>. Use the property that Ø appears in the last metacharacter of <em>P</em><sub>1</sub>.)

<a id="b36"></a>

<strong><em>b.</em></strong> Show how to perform substep C in Θ(<em>n</em>) time, bearing in mind that in a recursive call, the characters in <em>T</em> are actually ranks in <em>P</em>′ in the caller.

<a id="b37"></a>

<strong><em>c.</em></strong> Argue that the tuples in substep H are unique. Then show how to perform this substep in Θ(<em>n</em>) time.

<a id="b38"></a>

<strong><em>d.</em></strong> Consider two suffixes <em>T</em>\[<em>i</em>:\] and <em>T</em>\[<em>j</em>:\], where <em>T</em>\[<em>i</em>:\] is a sample suffix and <em>T</em>\[<em>j</em>:\] is a nonsample suffix. Show how to determine in Θ(1) time whether <em>T</em>\[<em>i</em>:\] is lexicographically smaller than <em>T</em>\[<em>j</em>:\]. (<em>Hint:</em> Consider separately the cases in which <em>i</em> mod 3 = 1 and <em>i</em> mod 3 = 2. Compare tuples whose elements are characters in <em>T</em> and ranks as shown in [Figure 32.16](clrs-32-problems.md#b29). The number of elements per tuple may depend on whether <em>i</em> mod 3 equals 1 or 2.) Conclude that step 3 can be performed in Θ(<em>n</em>) time.

<a id="b39"></a>

<strong><em>e.</em></strong> Justify the recurrence <em>T</em>(<em>n</em>) ≤ <em>T</em> (2<em>n</em>/3 + 2) + Θ(<em>n</em>) for the running time of the full algorithm, and show that its solution is <em>O</em>(<em>n</em>). Conclude that the algorithm runs in Θ(<em>n</em>) time.

<a id="b40"></a>

<strong><em>32-3 Burrows-Wheeler transform</em></strong>

[答案](clrs-sup-3-s-32-3.md#b0) · [手册](clrs-sup-2-s-32-3.md#b0)

<a id="b41"></a>

The <strong><em>Burrows-Wheeler transform</em></strong>, or <strong><em>BWT</em></strong>, for a text <em>T</em> is defined as follows. First, append a new character that compares as lexicographically less than every character of <em>T</em>, and denote this character by `$` and the resulting string by <em>T</em>′. Letting <em>n</em> be the length of <em>T</em>′, create <em>n</em> rows of characters, where each row is one of the <em>n</em> cyclic rotations of <em>T</em>′. Next, sort the rows lexicographically. The BWT is then the string of <em>n</em> characters in the rightmost column, read top to bottom.

<a id="b42"></a>

For example, let <em>T</em> = `rutabaga`, so that <em>T</em>′ = `rutabaga$`. The cyclic rotations are

<a id="b43"></a>

`rutabaga$ utabaga$r tabaga$ru abaga$rut baga$ruta aga$rutab ga$rutaba a$rutabag $rutabaga`

<a id="b44"></a>

Sorting the rows and numbering the sorted rows gives

<a id="b45"></a>

1 `$rutabaga` 2 `a$rutabag` 3 `abaga$rut` 4 `aga$rutab` 5 `baga$ruta` 6 `ga$rutaba` 7 `rutabaga$` 8 `tabaga$ru` 9 `utabaga$r`

<a id="b46"></a>

The BWT is the rightmost column, `agtbaa$ur`. (The row numbering will be helpful in understanding how to compute the inverse BWT.)

<a id="b47"></a>

The BWT has applications in bioinformatics, and it can also be a step in text compression. That is because it tends to place identical characters together, as in the BWT of `rutabaga`, which places two of the instances of `a` together. When identical characters are placed together, or even nearby, additional means of compressing become available. Following the BWT, combinations of move-to-front encoding, run-length encoding, and Huffman coding (see [Section 15.3](clrs-15-3.md)) can provide significant text compression. Compression ratios with the BWT tend improve as the text length increases.

<a id="b48"></a>

<strong><em>a.</em></strong> Given the suffix array for <em>T</em>′, show how to compute the BWT in Θ(<em>n</em>) time.

<a id="b49"></a>

In order to decompress, the BWT must be invertible. Assuming that the alphabet size is constant, the inverse BWT can be computed in Θ(<em>n</em>) time from the BWT. Let’s look at the BWT of `rutabaga`, denoting it by <em>BWT</em>\[1:<em>n</em>\]. Each character in the BWT has a unique lexicographic rank from 1 to <em>n</em>. Denote the rank of <em>BWT</em>\[<em>i</em>\] by <em>rank</em>\[<em>i</em>\]. If a character appears multiple times in the BWT, each instance of the character has a rank 1 greater than the previous instance of the character. Here are <em>BWT</em> and <em>rank</em> for `rutabaga`:

<a id="b50"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BWT\[i\] | a | g | t | b | a | a |   | u | r |
| rank\[i\] | 2 | 6 | 8 | 5 | 3 | 4 | 1 | 9 | 7 |

<a id="b51"></a>

For example, <em>rank</em>\[1\] = 2 because <em>BWT</em>[\[1\]](clrs-bibliography.md#b0) = `a` and the only character that precedes the first a lexicographically is `$` (which we defined to precede all other characters, so that `$` has rank 1). Next, we have <em>rank</em>\[2\] = 6 because <em>BWT</em>[\[2\]](clrs-bibliography.md#b1) = `g` and five characters in the BWT precede `g` lexicographically: `$`, the three instances of `a`, and `b`. Jumping ahead to <em>rank</em>\[5\] = 3, that is because <em>BWT</em>[\[5\]](clrs-bibliography.md#b4) = `a`, and because this `a` is the second instance of `a` in the BWT, its <em>rank</em> value is 1 greater than the <em>rank</em> value for the previous instance of `a`, in position 1.

<a id="b52"></a>

There is enough information in <em>BWT</em> and <em>rank</em> to reconstruct <em>T</em>′ from back to front. Suppose that you know the rank <em>r</em> of a character <em>c</em> in <em>T</em>′. Then <em>c</em> is the first character in row <em>r</em> of the sorted cyclic rotations. The last character in row <em>r</em> must be the character that precedes <em>c</em> in <em>T</em>′. But you know which character is the last character in row <em>r</em>, because it is <em>BWT</em>\[<em>r</em>\]. To reconstruct <em>T</em>′ from back to front, start with `$`, which you can find in <em>BWT</em>. Then work backward using <em>BWT</em> and <em>rank</em> to reconstruct <em>T</em>′.

<a id="b53"></a>

Let’s see how this strategy works for `rutabaga`. The last character of <em>T</em>′, `$`, appears in position 7 of <em>BWT</em>. Since <em>rank</em>\[7\] = 1, row 1 of the sorted cyclic rotations of <em>T</em>′ begins with `$`. The character that precedes `$` in <em>T</em>′ is the last character in row 1, which is <em>BWT</em>[\[1\]](clrs-bibliography.md#b0): `a`. Now we know that the last two characters of <em>T</em>′ are `a$`. Looking up <em>rank</em>\[1\], it equals 2, so that row 2 of the sorted cyclic rotations of <em>T</em>′ begins with `a`. The last character in row 2 precedes a in <em>T</em>′, and that character is <em>BWT</em>[\[2\]](clrs-bibliography.md#b1) = `g`. Now we know that the last three characters of <em>T</em>′ are `ga$`. Continuing on, we have <em>rank</em>\[2\] = 6, so that row 6 of the sorted cyclic rotations begins with `g`. The character preceding `g` in <em>T</em>′ is <em>BWT</em>[\[6\]](clrs-bibliography.md#b5) = `a`, and so the last four characters of <em>T</em>′ are `aga$`. Because <em>rank</em>\[6\] = 4, `a` begins row 4 of the sorted cyclic rotations of <em>T</em>′. The character preceding `a` in <em>T</em>′ is the last character in row 4, <em>BWT</em>[\[4\]](clrs-bibliography.md#b3) = `b`, and the last five characters of <em>T</em>′ are `baga$`. And so on, until all <em>n</em> characters of <em>T</em>′ have been identified, from back to front.

<a id="b54"></a>

<strong><em>b.</em></strong> Given the array <em>BWT</em>\[1:<em>n</em>\], write pseudcode to compute the array <em>rank</em>\[1:<em>n</em>\] in Θ(<em>n</em>) time, assuming that the alphabet size is constant.

<a id="b55"></a>

<strong><em>c.</em></strong> Given the arrays <em>BWT</em>\[1:<em>n</em>\] and <em>rank</em>\[1:<em>n</em>\], write pseudocode to compute <em>T</em>′ in Θ(<em>n</em>) time.
