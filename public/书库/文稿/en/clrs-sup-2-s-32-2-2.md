# Solution to Exercise 32.2-2

Source page 709 · [中文](../zh/clrs-sup-2-s-32-2-2.md) · [目录](../目录.md)

[Question](clrs-32-2.md#b28)

<a id="b0"></a>

Let the patterns be P<sub>1</sub>, P<sub>2</sub>, …, P<sub>k</sub>.

<a id="b1"></a>

First, assume that the patterns all have length m. For each pattern P<sub>j</sub>, compute its numerical value p<sub>j</sub>, taking time Θ(km). Then, for each of the n − m + 1 shift amounts s, compare t<sub>s</sub> with each p<sub>j</sub>, and if they are equal, compare P<sub>j</sub> with the substring T\[s + 1: s + m\]. The total running time increases by a factor of k, to O((n − m + 1)km), the same as performing k distinct calls of `RABIN-KARP-MATCHER`.

<a id="b2"></a>

Now, suppose that the patterns have lengths l<sub>1</sub>, l<sub>2</sub>, …, l<sub>k</sub>. Instead of a single value t<sub>s</sub>, maintain k values t<sub>s, j</sub> for j = 1, 2, …, k, and compare p<sub>j</sub> with t<sub>s, j</sub>. If r = l<sub>1</sub> + l<sub>2</sub> + ⋯ + l<sub>k</sub> and w = min {l<sub>1</sub>, l<sub>2</sub>, …, l<sub>k</sub>} the running time is O((n − w + 1)(k + r)). (Each of n − w + 1 iterations might compare a total of r characters, and then each iteration makes k updates to the t<sub>s, j</sub> values.)
