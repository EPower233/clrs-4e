# Solution to Exercise 15.1-3

Source page 399 · [中文](../zh/clrs-sup-2-s-15-1-3.md) · [目录](../目录.md)

[Question](clrs-15-1.md#b43)

<a id="b0"></a>

- For the approach of selecting the activity of least duration from those that are compatible with previously selected activities:

<a id="b1"></a>

| i | 1 | 2 | 3 |
| --- | --- | --- | --- |
| s<sub>i</sub> | 0 | 2 | 3 |
| f<sub>i</sub> | 3 | 4 | 6 |
| duration | 3 | 2 | 3 |

<a id="b2"></a>

This approach selects just {a<sub>2</sub>}, but the optimal solution selects {a<sub>1</sub>, a<sub>3</sub>}.

<a id="b3"></a>

- For the approach of always selecting the compatible activity that overlaps the fewest other remaining activities:

<a id="b4"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| s<sub>i</sub> | 0 | 1 | 1 | 1 | 2 | 3 | 4 | 5 | 5 | 5 | 6 |
| f<sub>i</sub> | 2 | 3 | 3 | 3 | 4 | 5 | 6 | 7 | 7 | 7 | 8 |
| # of overlapping activities | 3 | 4 | 4 | 4 | 4 | 2 | 4 | 4 | 4 | 4 | 3 |

<a id="b5"></a>

This approach first selects a<sub>6</sub>, and after that choice it can select only two other activities (one of a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>, a<sub>4</sub> and one of a<sub>8</sub>, a<sub>9</sub>, a<sub>10</sub>, a<sub>11</sub>). An optimal solution is {a<sub>1</sub>, a<sub>5</sub>, a<sub>7</sub>, a<sub>11</sub>}.

<a id="b6"></a>

- For the approach of always selecting the compatible remaining activity with the earliest start time, just add one more activity with the interval \[0, 14) to the example in [Section 15.1](clrs-15-1.md). It will be the first activity selected, and no other activities are compatible with it.
