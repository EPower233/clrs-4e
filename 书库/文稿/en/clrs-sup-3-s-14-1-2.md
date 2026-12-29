# Solution to Exercise 14.1-2

Source page 180 · [中文](../zh/clrs-sup-3-s-14-1-2.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b66)

<a id="b0"></a>

Here is a counterexample for the “greedy” strategy:

<a id="b1"></a>

| length i | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| price p<sub>i</sub> | 1 | 20 | 33 | 36 |
| p<sub>i</sub>/i | 1 | 10 | 11 | 9 |

<a id="b2"></a>

Let the given rod length be 4. According to a greedy strategy, we first cut out a rod of length 3 for a price of 33, which leaves us with a rod of length 1 of price 1. The total price for the rod is 34. The optimal way is to cut it into two rods of length 2 each fetching us 40 dollars.
