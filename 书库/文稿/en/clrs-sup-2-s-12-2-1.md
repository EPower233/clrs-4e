# Solution to Exercise 12.2-1

Source page 282 · [中文](../zh/clrs-sup-2-s-12-2-1.md) · [目录](../目录.md)

[Question](clrs-12-2.md#b25)

<a id="b0"></a>

As search for key k goes down a binary search tree, keys less than k must monotonically increase and keys greater than k must monotonically decrease. Sequences (c) and (e) do not have this property. In sequence (c), the keys greater than 363 go from 911 to 912. In sequence (e) the keys less than 363 go from 347 to 299.

<a id="b1"></a>

Each of the other three sequences obey the above rule:

<a id="b2"></a>

- In (a), keys less than 363 go 2, 252, 330, 344, and keys greater than 363 go

<a id="b3"></a>

$$
401,\allowbreak  398,\allowbreak  397 .
$$

<a id="b4"></a>

- In (b), keys less than 363 go 220, 244, 258, 362, and keys greater than 363 go

<a id="b5"></a>

$$
924,\allowbreak  911,\allowbreak  898 .
$$

<a id="b6"></a>

- In (d), keys less than 363 go 2, 219, 266, 278, and keys greater than 363 go

<a id="b7"></a>

$$
399,\allowbreak  387,\allowbreak  382,\allowbreak  381 .
$$
