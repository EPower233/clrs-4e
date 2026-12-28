# The DFT and FFT

Source pages 682–687 · [中文](../zh/clrs-sup-2-l-30-3.md) · [目录](../目录.md)

<a id="b0"></a>

### Complex roots of unity

<a id="b1"></a>

A <strong><em>complex</em></strong> n<strong><em>th root of unity</em></strong> is a complex number ω such that ω<sup>n</sup> = 1.

<a id="b2"></a>

- There are exactly n complex nth roots of unity: e<sup>2πik/n</sup> for k = 0, 1, …, n − 1.

<a id="b3"></a>

- To interpret the above formula, use the definition of the exponential of a complex number: e<sup>iu</sup> = cos(u) + i sin(u).

<a id="b4"></a>

- As the figure below illustrates, the n complex roots of unity are equally spaced around the circle of unit radius centered at the origin of the complex plane.

<a id="b5"></a>

- The <strong><em>principal</em></strong> n<strong><em>th root of unity</em></strong> is ω<sub>n</sub> = e<sup>2πi/n</sup>. \[Many FFT treatments define ω<sub>n</sub> = e <sup>−2πi/n</sup>, especially for signal processing. The underlying mathematics is essentially the same either way.\]

<a id="b6"></a>

- All other complex nth roots of unity are powers of ω<sub>n</sub>.

<a id="b7"></a>

The values of ω<sup>0</sup><sub>8</sub>, ω<sup>1</sup><sub>8</sub>, …, ω<sup>7</sup><sub>8</sub> in the complex plane, where ω<sub>8</sub> = e<sup>2πi/8</sup> is the principal 8th root of unity:

<a id="b8"></a>

![Diagram from The DFT and FFT](../../assets/supfig/c127.svg)

<a id="b9"></a>

The n complex nth roots of unity, ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub>, form a group under multiplication. This group has the same structure as the additive group (ℤ<sub>n</sub>, +) modulo n, since ω<sup>n</sup><sub>n</sub> = ω<sup>0</sup><sub>n</sub> = 1 implies that ω<sup>j</sup><sub>n</sub>ω<sup>k</sup><sub>n</sub> = ω<sup>j +k</sup><sub>n</sub> = ω<sup>(j +k)modn</sup><sub>n</sub>. Similarly,

<a id="b10"></a>

$$
\omega  ^{-1}_{n} = \omega ^{n-1}_{n} .
$$

<a id="b11"></a>

The following lemmas establish some essential properties of the complex nth roots of unity. \[You might want to omit some of the proofs.\]

<a id="b12"></a>

#### Lemma (Cancellation lemma)

<a id="b13"></a>

For any integers n ≥ 0, k ≥ 0, and d &gt; 0, ω<sup>dk</sup><sub>dn</sub> = ω<sup>k</sup><sub>n</sub>.

<a id="b14"></a>

#### Proof

<a id="b15"></a>

$$
\begin{aligned}\omega_{dn}^{dk}&=\left(e^{\frac{2\pi i}{dn}}\right)^{dk}\\&=\left(e^{\frac{2\pi i}{n}}\right)^k\\&=\omega_n^k.\qquad\qquad\blacksquare\end{aligned}
$$

<a id="b16"></a>

#### Corollary

<a id="b17"></a>

For any even integer n &gt; 0, ω<sup>n/2</sup><sub>n</sub> = ω<sub>2</sub> = −1.

<a id="b18"></a>

> Proof is [Exercise 30.2-1](clrs-30-2.md#b91) and uses the cancellation lemma:

<a id="b19"></a>

$$
\begin{aligned}\omega_n^{\frac n2}&=\omega_{2n}^{\frac{2n}2}=\omega_{2n}^n\\&=\omega_2=e^{\frac{2\pi i}2}=e^{\pi i}=-1.\end{aligned}
$$

<a id="b20"></a>

#### Lemma (Halving lemma)

<a id="b21"></a>

If n &gt; 0 is even, then the squares of the n complex nth roots of unity are the n/2 complex (n/2)th roots of unity.

<a id="b22"></a>

<strong><em>Proof</em></strong> \[This is the alternative proof given in the textbook.\]

<a id="b23"></a>

$$
\omega ^{\frac{n}{2}}_{n} = -1 ⇒ \omega ^{k +\frac{n}{2}}_{n} = \omega ^{k}_{n}\omega ^{\frac{n}{2}}_{n} = -\omega ^{k}_{n} ⇒ \left(\omega ^{k +\frac{n}{2}}_{n} \right)^{2} = (-\omega ^{k}_{n})^{2} = (\omega ^{k}_{n})^{2} . \blacksquare
$$

<a id="b24"></a>

#### Lemma (Summation lemma)

<a id="b25"></a>

For any integer n ≥ 1 and nonzero integer k not divisible by n, $\sum_{j=0}^{n-1}\left(\omega_n^k\right)^j=0$.

<a id="b26"></a>

<strong><em>Proof</em></strong> The summation formula for a geometric series applies to complex numbers as well as to reals ⇒

<a id="b27"></a>

$$
\begin{aligned}\sum_{j=0}^{n-1}\left(\omega_n^k\right)^j&=\frac{(\omega_n^k)^n-1}{\omega_n^k-1}\\&=\frac{(\omega_n^n)^k-1}{\omega_n^k-1}\\&=\frac{(1)^k-1}{\omega_n^k-1}\end{aligned}
$$

<a id="b28"></a>

$$
= 0.
$$

<a id="b29"></a>

ω<sup>k</sup><sub>n</sub> = 1 only when k is divisible by n, which the lemma statement prohibits ⇒ denominator is not 0. ∎

<a id="b30"></a>

### The DFT

<a id="b31"></a>

<strong><em>Goal:</em></strong> Evaluate a polynomial

<a id="b32"></a>

$$
A(x)=\sum^{n-1}_{j=0}a_{j}x^{j}
$$

<a id="b33"></a>

of degree-bound n at ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, ω<sup>2</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub> (at the n complex nth roots of unity). Given in coefficient form: a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>).

<a id="b34"></a>

<strong><em>Results:</em></strong> y<sub>k</sub>, for k = 0, 1, …, n − 1:

<a id="b35"></a>

$$
\begin{aligned}y_k&=A(\omega_n^k)\\&=\sum_{j=0}^{n-1}a_j\omega_n^{kj}.\end{aligned}
$$

<a id="b36"></a>

Vector y = (y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n−1</sub>) is the <strong><em>discrete Fourier transform (DFT)</em></strong> of the coefficient vector a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>). Denote y = DFT<sub>n</sub>(a).

<a id="b37"></a>

### The FFT

<a id="b38"></a>

<strong><em>Fast Fourier transform (FFT)</em></strong> uses properties of the complex roots of unity to compute DFT<sub>n</sub>(a) in time Θ(n lg n).

<a id="b39"></a>

> \[Assume throughout that n is an exact power of 2. Strategies for dealing with non-power-of-2 sizes exist, but they are not discussed in the textbook.\]

<a id="b40"></a>

Use a divide-and conquer strategy: separate the even-indexed and odd-indexed coefficients of A(x) to define the two new polynomials A<sup>even</sup>(x) and A<sup>odd</sup>(x) of degree-bound n/2:

<a id="b41"></a>

$$
\begin{aligned}A^{\mathrm{even}}(x)&=a_0+a_2 x+a_4 x^2+\cdots+a_{n-2}x^{\frac{n}{2}-1},\\A^{\mathrm{odd}}(x)&=a_1+a_3 x+a_5 x^2+\cdots+a_{n-1}x^{\frac{n}{2}-1}.\end{aligned}
$$

<a id="b42"></a>

- A<sup>even</sup> contains all the coefficients of A where the binary representation of the index ends in 0.

<a id="b43"></a>

- A<sup>odd</sup> contains all the coefficients where the binary representation of the index ends in 1.

<a id="b44"></a>

$$
A(x) = A^{\mathrm{even}}(x^{2}) + xA^{\mathrm{odd}}(x^{2}),\allowbreak
$$

<a id="b45"></a>

so that evaluating A(x) at ω<sup>0</sup><sub>n</sub>, ω<sup>1</sup><sub>n</sub>, …, ω<sup>n−1</sup><sub>n</sub> becomes

<a id="b46"></a>

1\. Evaluate the degree-bound n/2 polynomials A<sup>even</sup>(x) and A<sup>odd</sup>(x) at the points

<a id="b47"></a>

$$
(\omega ^{0}_{n})^{2},\allowbreak  (\omega ^{1}_{n})^{2},\allowbreak  \ldots ,\allowbreak  (\omega ^{n-1}_{n})^{2} .
$$

<a id="b48"></a>

2\. Combine the results according to A(x) = A<sup>even</sup>(x<sup>2</sup>) + xA<sup>odd</sup>(x<sup>2</sup>).

<a id="b49"></a>

FFT procedure idea:

<a id="b50"></a>

- By the halving lemma, the list of values (ω<sup>0</sup><sub>n</sub>)<sup>2</sup>, (ω<sup>1</sup><sub>n</sub>)<sup>2</sup>, …, (ω<sup>n−1</sup><sub>n</sub>)<sup>2</sup> consists not of n distinct values but only of the n/2 complex (n/2)th roots of unity, with each root occurring exactly twice.

<a id="b51"></a>

- FFT recursively evaluates the polynomials A<sup>even</sup> and A<sup>odd</sup> of degree-bound n/2 at the n/2 complex (n/2)th roots of unity.

<a id="b52"></a>

- These subproblems have exactly the same form as the original problem, but are half the size, dividing an n-element DFT<sub>n</sub> computation into two n/2-element DFT<sub>n/2</sub> computations.

<a id="b53"></a>

- This decomposition is the basis for the FFT procedure, which computes the DFT of an n-element vector a = (a<sub>0</sub>, a<sub>1</sub>, …, a<sub>n−1</sub>), where n is a power of 2.

<a id="b54"></a>

### FFT procedure

<a id="b55"></a>

```
FFT(a, n)
  if n == 1
    return a  // DFT of 1 element is the element itself
  ω_{n} = e^{2πi/n}
  ω = 1
  a^{even} = (a₀, a₂, …, a_{n−2})
  a^{odd} = (a₁, a₃, …, a_{n−1})
  y^{even} = FFT(a^{even}, n/2)
  y^{odd} = FFT(a^{odd}, n/2)
  for k = 0 to n/2 − 1  // at this point, ω = ω^{k}_{n}
    y_{k} = y^{even}_{k}  + ω y^{odd}_{k}
    y_{k +(n/2)} = y^{even}_{k}  − ω y^{odd}_{k}
    ω = ω ω_{n}
  return y
```

<a id="b56"></a>

#### Procedure description:

<a id="b57"></a>

- First two lines are the base case of the recursion, as the DFT of one element is the element itself.

<a id="b58"></a>

- The lines a<sup>even</sup> = (a<sub>0</sub>, a<sub>2</sub>, …, a<sub>n−2</sub>) and a<sup>odd</sup> = (a<sub>1</sub>, a<sub>3</sub>, …, a<sub>n−1</sub>) define coefficient vectors for the polynomials A<sup>even</sup> and A<sup>odd</sup>.

<a id="b59"></a>

- The lines ω<sub>n</sub> = e<sup>2πi/n</sup>, ω = 1, and ω = ω ω<sub>n</sub> update ω properly.

<a id="b60"></a>

- The lines y<sup>even</sup> = `RECURSIVE-FFT`(a<sup>even</sup>) y<sup>odd</sup> = `RECURSIVE-FFT`(a<sup>odd</sup>) perform the recursive DFT<sub>n/2</sub> computations.

<a id="b61"></a>

$$
\begin{aligned}\Rightarrow\quad y^{\mathrm{even}}_k&=A^{\mathrm{even}}(\omega_{\frac{n}{2}}^k)\\\text{and}\quad y^{\mathrm{odd}}_k&=A^{\mathrm{odd}}(\omega_{\frac{n}{2}}^k).\end{aligned}
$$

<a id="b62"></a>

- The lines y<sub>k</sub> = y<sup>even</sup><sub>k</sub> + ω y<sup>odd</sup><sub>k</sub> and y<sub>k +(n/2)</sub> = y<sup>even</sup><sub>k</sub> − ω y<sup>odd</sup><sub>k</sub> combine the results of the recursive DFT<sub>n/2</sub> calculations.

<a id="b63"></a>

By the cancellation lemma, ω<sup>k</sup><sub>n/2</sub> = ω<sup>2k</sup><sub>n</sub>, so that y<sup>even</sup><sub>k</sub> = A<sup>even</sup>(ω<sup>k</sup><sub>n/2</sub>) = A<sup>even</sup>(ω<sup>2k</sup><sub>n</sub>),

<a id="b64"></a>

$$
\text{and}\quad y^{\mathrm{odd}}_k=A^{\mathrm{odd}}(\omega_{\frac n2}^k)=A^{\mathrm{odd}}(\omega_n^{2k}).
$$

<a id="b65"></a>

For the first n/2 results y<sub>0</sub>, y<sub>1</sub>, …, y<sub>n/2−1</sub>, the line y<sub>k</sub> = y<sup>even</sup><sub>k</sub> + ω y<sup>odd</sup><sub>k</sub> gives

<a id="b66"></a>

$$
\begin{aligned}y_{k}&=y^{\text{even}}_{k}+\omega^{k}_{n}y^{\text{odd}}_{k}\\&=A^{\text{even}}(\omega^{2k}_{n})+\omega^{k}_{n}A^{\text{odd}}(\omega^{2k}_{n})\\&=A(\omega^{k}_{n}).\end{aligned}
$$

<a id="b67"></a>

For y<sub>n/2</sub>, y<sub>n/2+1</sub>, …, y<sub>n−1</sub>, letting k = 0, 1, …, n/2 − 1, the line y<sub>k +(n/2)</sub> = y<sup>even</sup><sub>k</sub> − ω y<sup>odd</sup><sub>k</sub> yields

<a id="b68"></a>

$$
y_{k +\left(\frac{n}{2}\right)} = y^{\mathrm{even}}_{k} - \omega ^{k}_{n}y^{\mathrm{odd}}_{k}
$$

<a id="b69"></a>

= y<sup>even</sup><sub>k</sub> + ω<sup>k +(n/2)</sup><sub>n</sub> y<sup>odd</sup><sub>k</sub> (since ω<sup>k +(n/2)</sup><sub>n</sub> = −ω<sup>k</sup><sub>n</sub>)

<a id="b70"></a>

$$
= A^{\mathrm{even}}(\omega ^{2k}_{n}) + \omega ^{k +\left(\frac{n}{2}\right)}_{n} A^{\mathrm{odd}}(\omega ^{2k}_{n})
$$

<a id="b71"></a>

= A<sup>even</sup>(ω<sup>2k +n</sup><sub>n</sub>) + ω<sup>k +(n/2)</sup><sub>n</sub> A<sup>odd</sup>(ω<sup>2k +n</sup><sub>n</sub>) (since ω<sup>2k +n</sup><sub>n</sub> = ω<sup>2k</sup><sub>n</sub>)

<a id="b72"></a>

$$
= A\left(\omega ^{k +\left(\frac{n}{2}\right)}_{n} \right).
$$

<a id="b73"></a>

Thus, the vector y returned by FFT is the DFT of the input vector a.

<a id="b74"></a>

Factors ω<sup>k</sup><sub>n</sub> are <strong><em>twiddle factors</em></strong>, since each factor ω<sup>k</sup><sub>n</sub> appears in both its positive and negative forms.

<a id="b75"></a>

<strong><em>Running time:</em></strong> The <strong>for</strong> loop takes Θ(n) time. There are two recursive calls, each on an input of size n/2. ⇒ Recurrence for the running time is T(n) = 2T(n/2) + Θ(n). By case 2 of the master theorem, the running time is Θ(n lg n).

<a id="b76"></a>

### Interpolation at the complex roots of unity

<a id="b77"></a>

For polynomial multiplication, need to convert from coefficient form to point-value form by evaluating the polynomial at the complex roots of unity, pointwise multiply, then convert from point-value form back to coefficient form by interpolating. How to interpolate?

<a id="b78"></a>

To interpolate, write the DFT as a matrix equation y = V<sub>n</sub>a, where V<sub>n</sub> is a Vandermonde matrix containing the appropriate powers of ω<sub>n</sub>:

<a id="b79"></a>

$$
\begin{bmatrix}y_0\\y_1\\y_2\\y_3\\\vdots\\y_{n-1}\end{bmatrix}=\begin{bmatrix}1&1&1&1&\cdots&1\\1&\omega_n&\omega_n^2&\omega_n^3&\cdots&\omega_n^{n-1}\\1&\omega_n^2&\omega_n^4&\omega_n^6&\cdots&\omega_n^{2(n-1)}\\1&\omega_n^3&\omega_n^6&\omega_n^9&\cdots&\omega_n^{3(n-1)}\\\vdots&\vdots&\vdots&\vdots&\ddots&\vdots\\1&\omega_n^{n-1}&\omega_n^{2(n-1)}&\omega_n^{3(n-1)}&\cdots&\omega_n^{(n-1)(n-1)}\end{bmatrix}\begin{bmatrix}a_0\\a_1\\a_2\\a_3\\\vdots\\a_{n-1}\end{bmatrix}.
$$

<a id="b80"></a>

The (k, j) entry of V<sub>n</sub> is ω<sup>kj</sup><sub>n</sub>, for j, k = 0, 1, …, n − 1. The exponents of the entries of V<sub>n</sub> form a multiplication table for factors 0 to n − 1.

<a id="b81"></a>

For the inverse operation, a = DFT<sup>−1</sup><sub>n</sub>(y), multiply y by the matrix V <sup>−1</sup><sub>n</sub>, the inverse of V<sub>n</sub>.

<a id="b82"></a>

#### Theorem

<a id="b83"></a>

For j, k = 0, 1, …, n − 1, the (j, k) entry of V <sup>−1</sup><sub>n</sub> is ω <sup>−jk</sup><sub>n</sub> /n.

<a id="b84"></a>

<strong><em>Proof</em></strong> Just need to show that V <sup>−1</sup><sub>n</sub> V<sub>n</sub> = I (the n × n identity matrix).

<a id="b85"></a>

The (k, k′) entry of V <sup>−1</sup><sub>n</sub> V<sub>n</sub> is

<a id="b86"></a>

$$
\begin{aligned}{}[V_n^{-1}V_n]_{kk'}&=\sum_{j=0}^{n-1}\left(\frac{\omega_n^{-jk}}{n}\right)(\omega_n^{jk'})\\&=\sum_{j=0}^{n-1}\frac{\omega_n^{j(k'-k)}}{n}.\end{aligned}
$$

<a id="b87"></a>

By the summation lemma, this summation is 0 if k′ ≠ k. Note that if k′ ≠ k, then −(n − 1) ≤ k′ − k &lt; 0 or 0 &lt; k′ − k ≤ n − 1, so that the summation lemma applies. If k′ = k, then

<a id="b88"></a>

$$
\sum^{n-1}_{j=0}\frac{\omega^{j(k^{\prime}-k)}_{n}}{n}=\sum^{n-1}_{j=0}\frac{\omega^{0}_{n}}{n}
$$

<a id="b89"></a>

$$
\begin{aligned}&=\sum_{j=0}^{n-1}\frac{1}{n}\\&=n\cdot\left(\frac{1}{n}\right)\\&=1.\qquad\qquad\blacksquare\end{aligned}
$$

<a id="b90"></a>

With the inverse matrix V <sup>−1</sup><sub>n</sub> defined, DFT<sup>−1</sup><sub>n</sub>(y) is given by

<a id="b91"></a>

$$
\begin{array}{l}\begin{aligned}a_j&=\sum_{k=0}^{n-1}y_k\frac{\omega^{-jk}}{n}\\&=\frac1n\sum_{k=0}^{n-1}y_k\omega_n^{-kj}\end{aligned}\\\text{for }j=0,1,\ldots,n-1.\end{array}
$$

<a id="b92"></a>

Comparing the equations $y_{k}=\sum^{n-1}_{j=0}a_{j}\omega^{kj}_{n}$ and $a_{j}=(1/n)\sum^{n-1}_{k=0}y_{k}\omega^{-kj}_{n}$, if the FFT algorithm is modified to switch the roles of a and y, ω<sub>n</sub> is replaced by ω <sup>−1</sup><sub>n</sub>, and each element of the result is divided by n, the result is the inverse DFT. Therefore, DFT<sup>−1</sup><sub>n</sub> is computable in Θ(n lg n) time.

<a id="b93"></a>

By using the FFT and the inverse FFT, it takes just Θ(n lg n) time to transform a polynomial of degree-bound n back and forth between its coefficient representation and a point-value representation:

<a id="b94"></a>

#### Theorem (Convolution theorem)

<a id="b95"></a>

For any two vectors a and b of length n, where n is a power of 2,

<a id="b96"></a>

a ⊗ b = DFT<sup>−1</sup><sub>2n</sub>(DFT<sub>2n</sub>(a) ⋅ DFT<sub>2n</sub>(b)),

<a id="b97"></a>

where the vectors a and b are padded with 0s to length 2n and ⋅ denotes the componentwise product of two 2n-element vectors. ∎
