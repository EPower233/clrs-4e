# Solution to Exercise 10.1-1

Source page 130 · [中文](../zh/clrs-sup-3-s-10-1-1.md) · [目录](../目录.md)

[Question](clrs-10-1.md#b37)

<a id="b0"></a>

We can construct the binary representation of the (lg m + lg n)-bit index as

<a id="b1"></a>

$$
\langle i_{\mathrm{lgm}-1},\allowbreak  j_{\lg  n-1},\allowbreak  i_{\mathrm{lgm}-2},\allowbreak  \ldots ,\allowbreak  i_{0},\allowbreak  j_{\lg  n-2},\allowbreak  \ldots ,\allowbreak  j_{0}\rangle .
$$

<a id="b2"></a>

The two most significant bits in block order correspond to the block row and column. These bits come from the most significant bits of the row and column numbers i and j. The relative orderings within each block remain the same as in the full matrix, so that the rest of the bits are the lg m − 1 least significant bits of i followed by the lg n − 1 least significant bits of j.
