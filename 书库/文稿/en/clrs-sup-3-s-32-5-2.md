# Solution to Exercise 32.5-2

Source page 402 · [中文](../zh/clrs-sup-3-s-32-5-2.md) · [目录](../目录.md)

[Question](clrs-32-5.md#b52)

<a id="b0"></a>

Once the <em>left</em>-<em>rank</em> values are unique, the sorted order will never change. Have `MAKE-RANKS` return the highest rank value it assigns. If `MAKE-RANKS` returns n, `COMPUTE-SUFFIX-ARRAY` can break out of the <strong>while</strong> loop. An input that would allow `COMPUTE-SUFFIX-ARRAY` to make just one call of `MAKE-RANKS` would have n unique characters. An input that would force `COMPUTE-SUFFIX-ARRAY` to make the maximum number of iterations would be one character repeated n times.
