# Solution to Exercise 14.4-4

Source pages 355–356 · [中文](../zh/clrs-sup-2-s-14-4-4.md) · [目录](../目录.md)

[Question](clrs-14-4.md#b40)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

When computing a particular row of the c table, no rows before the previous row are needed. Thus only two rows—2n entries—need to be kept in memory at a time. (Note: Each row of c actually has n + 1 entries, but we don’t need to store the column of 0s—instead we can make the program “know” that those entries are 0.) With this idea, we need only 2 ⋅ min {m, n} entries if we always call `LCS-LENGTH` with the shorter sequence as the Y argument.

<a id="b2"></a>

We can thus do away with the c table as follows:

<a id="b3"></a>

- Use two arrays of length min {m, n}, <em>previous</em>-<em>row</em> and <em>current</em>-<em>row</em>, to hold the appropriate rows of c.

<a id="b4"></a>

- Initialize <em>previous</em>-<em>row</em> to all 0 and compute <em>current</em>-<em>row</em> from left to right.

<a id="b5"></a>

- When <em>current</em>-<em>row</em> is filled, if there are still more rows to compute, copy <em>current</em>-<em>row</em> into <em>previous</em>-<em>row</em> and compute the new <em>current</em>-<em>row</em>.

<a id="b6"></a>

Actually only a little more than one row’s worth of c entries—min {m, n} + 1 entries—are needed during the computation. The only entries needed in the table when it is time to compute c\[i, j\] are c\[i, k\] for k ≤ j − 1 (i.e., earlier entries in the current row, which will be needed to compute the next row), and c\[i − 1, k\] for k ≥ j − 1 (i.e., entries in the previous row that are still needed to compute the rest of the current row). This is one entry for each k from 1 to min {m, n} except that there are two entries with k = j − 1, hence the additional entry needed besides the one row’s worth of entries.

<a id="b7"></a>

We can thus do away with the c table as follows:

<a id="b8"></a>

- Use an array a of length min {m, n} + 1 to hold the appropriate entries of c. At the time c\[i, j\] is to be computed, a holds the following entries:

<a id="b9"></a>

- a\[k\] = c\[i, k\] for 1 ≤ k &lt; j − 1 (i.e., earlier entries in the current “row”),

<a id="b10"></a>

- a\[k\] = c\[i − 1, k\] for k ≥ j − 1 (i.e., entries in the previous “row”),

<a id="b11"></a>

- a\[0\] = c\[i, j − 1\] (i.e., the previous entry computed, which couldn’t be put into the “right” place in a without erasing the still-needed c\[i − 1, j − 1\]).

<a id="b12"></a>

- Initialize a to all 0 and compute the entries from left to right.

<a id="b13"></a><a id="b14"></a>

- Note that the three values needed to compute c\[i, j\] for j &gt; 1 are in a\[0\] = c\[i, j − 1\], a\[j − 1\] = c\[i − 1, j − 1\], and a\[j\] = c\[i − 1, j\].

<a id="b15"></a>

- When c\[i, j\] has been computed, move a\[0\] (c\[i, j − 1\]) to its “correct” place, a\[j − 1\], and put c\[i, j\] in a\[0\].
