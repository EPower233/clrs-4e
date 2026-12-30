# Solution to Exercise 17.1-8

Source pages 454–455 · [中文](../zh/clrs-sup-2-s-17-1-8.md) · [目录](../目录.md)

[Question](clrs-17-1.md#b45)

<a id="b0"></a>

Start by using an O(n lg n)-time algorithm to sort the endpoints of the chords according to the angles at which they intersect the circle, relative to the positive x-axis that starts at the circle’s center. Then go around the circle, starting from the rightmost point on the circle until arriving back at the starting point. (Either direction works; assume counterclockwise.) The trip around the circle encounters both endpoints of each chord. Number the chords according to the first time the trip encounters an endpoint of the chord. Call the first endpoint encountered of the ith chord a<sub>i</sub>, and call the second endpoint encountered of this chord b<sub>i</sub>. Two chords i and j, where i &lt; j, intersect if and only if their endpoints are encountered in the order a<sub>i</sub> a<sub>j</sub> b<sub>i</sub> b<sub>j</sub>.

<a id="b1"></a>

Here’s an example:

<a id="b2"></a>

![Diagram from Solution to Exercise 17.1-8](../../assets/supfig/c165.svg)

<a id="b3"></a>

For example, chords 4 and 6 intersect because, going counterclockwise starting from the rightmost point on the circle, their endpoints are encountered in the order

<a id="b4"></a>

$$
a_{4} a_{6} b_{4} b_{6} .
$$

<a id="b5"></a>

To count the intersections, keep an order-statistic tree T whose keys are the numbers of the chords. Also keep track of how many nodes are in T at all times; call this number c. Initialize the number x of intersections to 0. Upon encountering the first endpoint a<sub>i</sub> of chord i, insert i into T and increment c. Upon encountering the second endpoint b<sub>i</sub> of chord i, determine how many chords with numbers greater than i are currently in T, and add this number into x. If j &gt; i is in T upon encountering b<sub>i</sub>, then the endpoints of chords i and j were encountered in the order a<sub>i</sub> a<sub>j</sub> b<sub>i</sub>, with b<sub>j</sub> to be encountered at some time in the future. Therefore, chords i and j intersect. The number of chords with numbers greater than i currently in T equals c − `OS-RANK`(T, i). Add this number into x, delete i from T, and decrement c. Once all endpoints of all chords have been encountered, the total number of intersections is x.

<a id="b6"></a>

In our example, here is what happens upon encountering each endpoint b<sub>i</sub>, with x starting at 0:

<a id="b7"></a>

| b<sub>i</sub> | chords in T | c | `OS-RANK`(T, i) | new value of x |
| --- | --- | --- | --- | --- |
| b<sub>2</sub> | 1 2 3 4 | 4 | 2 | 2 |
| b<sub>5</sub> | 1 3 4 5 | 4 | 4 | 2 |
| b<sub>3</sub> | 1 3 4 | 3 | 2 | 3 |
| b<sub>1</sub> | 1 4 6 | 3 | 1 | 5 |
| b<sub>4</sub> | 4 6 | 2 | 1 | 6 |
| b<sub>6</sub> | 6 7 | 2 | 1 | 7 |
| b<sub>7</sub> | 7 | 1 | 1 | 7 |

<a id="b8"></a>

There are n `INSERT` operations, n `DELETE` operations, and n `OS-RANK` operations. Along with the sorting time, the total time is O(n lg n).
