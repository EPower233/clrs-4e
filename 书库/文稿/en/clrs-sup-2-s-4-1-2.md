# Solution to Exercise 4.1-2

Source page 80 · [中文](../zh/clrs-sup-2-s-4-1-2.md) · [目录](../目录.md)

[Question](clrs-4-1.md#b33)

<a id="b0"></a>

For both parts of the question, divide the matrices into k submatrices, each n × n. A kn × n matrix consists of a column of k submatrices, and an n × kn matrix consists of a row of k submatrices.

<a id="b1"></a>

Multiplying a kn × n matrix by an n × kn matrix produces a kn × kn matrix, which has k rows and k columns of n × n submatrices. Each submatrix is the result of mulitplying two n × n submatrices. Since there are k<sup>2</sup> submatrices to compute and each one takes Θ(n<sup>3</sup>) time, the total running time is Θ(k<sup>2</sup>n<sup>3</sup>).

<a id="b2"></a>

Multiplying an n × kn matrix by a kn × n matrix produces an n × n matrix, which you can compute by multiplying the respective submatrices and adding the results together. Multiplying takes Θ(kn<sup>3</sup>) time and adding takes Θ(kn<sup>2</sup>) time, for a total time of Θ(kn<sup>3</sup>).
