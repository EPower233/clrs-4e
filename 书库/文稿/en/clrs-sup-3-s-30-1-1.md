# Solution to Exercise 30.1-1

Source page 394 · [中文](../zh/clrs-sup-3-s-30-1-1.md) · [目录](../目录.md)

<a id="b0"></a>

We are given that A(x) = 7x<sup>3</sup> − x<sup>2</sup> + x − 10 and B(x) = 8x<sup>3</sup> − 6x + 3. Using the equations (30.1) and (30.2), calculate the coefficients as follows:

<a id="b1"></a>

- c<sub>0</sub> = a<sub>0</sub>b<sub>0</sub> = −10 ⋅ 3 = −30.

<a id="b2"></a>

- c<sub>1</sub> = a<sub>0</sub>b<sub>1</sub> + a<sub>1</sub>b<sub>0</sub> = −10 ⋅ −6 + 1 ⋅ 3 = 63.

<a id="b3"></a>

- c<sub>2</sub> = a<sub>0</sub>b<sub>2</sub> + a<sub>1</sub>b<sub>1</sub> + a<sub>2</sub>b<sub>0</sub> = −10 ⋅ 0 + 1 ⋅ −6 + −1 ⋅ 3 = −9.

<a id="b4"></a>

- c<sub>3</sub> = a<sub>0</sub>b<sub>3</sub> + a<sub>1</sub>b<sub>2</sub> + a<sub>2</sub>b<sub>1</sub> + a<sub>3</sub>b<sub>0</sub> = −10 ⋅ 8 + 1 ⋅ 0 + −1 ⋅ −6 + 7 ⋅ 3 =

<a id="b5"></a>

−80 + 6 + 21 = −53.

<a id="b6"></a>

- c<sub>4</sub> = a<sub>0</sub>b<sub>4</sub> + a<sub>1</sub>b<sub>3</sub> + a<sub>2</sub>b<sub>2</sub> + a<sub>3</sub>b<sub>1</sub> + a<sub>4</sub>b<sub>0</sub> = −10 ⋅ 0 + 1 ⋅ 8 + −1 ⋅ 0 + 7 ⋅ −6 + 0 ⋅ 3 = −34.

<a id="b7"></a>

- c<sub>5</sub> = a<sub>0</sub>b<sub>5</sub> + a<sub>1</sub>b<sub>4</sub> + a<sub>2</sub>b<sub>3</sub> + a<sub>3</sub>b<sub>2</sub> + a<sub>4</sub>b<sub>1</sub> + a<sub>5</sub>b<sub>0</sub> = −10 ⋅ 0 + 1 ⋅ 0 + −1 ⋅ 8

<a id="b8"></a>

\+ 7 ⋅ 0 + 0 ⋅ −6 + 0 ⋅ 3 = −8.

<a id="b9"></a>

- c<sub>6</sub> = a<sub>0</sub>b<sub>6</sub> + a<sub>1</sub>b<sub>5</sub> + a<sub>2</sub>b<sub>4</sub> + a<sub>3</sub>b<sub>3</sub> + a<sub>4</sub>b<sub>2</sub> + a<sub>5</sub>b<sub>1</sub> + a<sub>6</sub>b<sub>0</sub> = −10 ⋅ 0 + 1 ⋅ 0 +

<a id="b10"></a>

−1 ⋅ 0 + 7 ⋅ 8 + 0 ⋅ 0 + 0 ⋅ −6 + 0 ⋅ 3 = 56.

<a id="b11"></a>

Therefore, the product C(x) is 56x<sup>6</sup> − 8x<sup>5</sup> − 34x<sup>4</sup> − 53x<sup>3</sup> − 9x<sup>2</sup> + 63x − 30.
