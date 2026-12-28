# Problems

Source pages 1229–1231 · [中文](../zh/clrs-31-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>31-1 Binary gcd algorithm</em></strong>

<a id="b1"></a>

Most computers can perform the operations of subtraction, testing the parity (odd or even) of a binary integer, and halving more quickly than computing remainders. This problem investigates the <strong><em>binary gcd algorithm</em></strong>, which avoids the remainder computations used in Euclid’s algorithm.

<a id="b2"></a>

<strong><em>a.</em></strong> Prove that if <em>a</em> and <em>b</em> are both even, then gcd(<em>a</em>, <em>b</em>) = 2 · gcd(<em>a</em>/2, <em>b</em>/2).

<a id="b3"></a>

<strong><em>b.</em></strong> Prove that if <em>a</em> is odd and <em>b</em> is even, then gcd(<em>a</em>, <em>b</em>) = gcd(<em>a</em>, <em>b</em>/2).

<a id="b4"></a>

<strong><em>c.</em></strong> Prove that if <em>a</em> and <em>b</em> are both odd, then gcd(<em>a</em>, <em>b</em>) = gcd((<em>a</em> – <em>b</em>)/2, <em>b</em>).

<a id="b5"></a>

<strong><em>d.</em></strong> Design an efficient binary gcd algorithm for input integers <em>a</em> and <em>b</em>, where <em>a</em> ≥ <em>b</em>, that runs in <em>O</em>(lg <em>a</em>) time. Assume that each subtraction, parity test, and halving takes unit time.

<a id="b6"></a>

<strong><em>31-2 Analysis of bit operations in Euclid’s algorithm</em></strong>

<a id="b7"></a>

<strong><em>a.</em></strong> Consider the ordinary “paper and pencil” algorithm for long division: dividing <em>a</em> by <em>b</em>, which yields a quotient <em>q</em> and remainder <em>r</em>. Show that this method requires <em>O</em>((1 + lg <em>q</em>)lg <em>b</em>) bit operations.

<a id="b8"></a>

<strong><em>b.</em></strong> Define <em>μ</em>(<em>a</em>, <em>b</em>) = (1 + lg <em>a</em>)(1 + lg <em>b</em>). Show that the number of bit operations performed by EUCLID in reducing the problem of computing gcd(<em>a</em>, <em>b</em>) to that of computing gcd(<em>b</em>, <em>a</em> mod <em>b</em>) is at most <em>c</em>(<em>μ</em>(<em>a</em>, <em>b</em>) – <em>μ</em>(<em>b</em>, <em>a</em> mod <em>b</em>)) for some sufficiently large constant <em>c</em> &gt; 0.

<a id="b9"></a>

<strong><em>c.</em></strong> Show that EUCLID(<em>a</em>, <em>b</em>) requires <em>O</em>(<em>μ</em>(<em>a</em>, <em>b</em>)) bit operations in general and <em>O</em>(<em>β</em><sup>2</sup>) bit operations when applied to two <em>β</em>-bit inputs.

<a id="b10"></a>

<strong><em>31-3 Three algorithms for Fibonacci numbers</em></strong>

<a id="b11"></a>

This problem compares the efficiency of three methods for computing the <em>n</em>th Fibonacci number <em>F</em><sub><em>n</em></sub>, given <em>n</em>. Assume that the cost of adding, subtracting, or multiplying two numbers is <em>O</em>(1), independent of the size of the numbers.

<a id="b12"></a>

<strong><em>a.</em></strong> Show that the running time of the straightforward recursive method for computing <em>F</em><sub><em>n</em></sub> based on recurrence (3.31) on page 69 is exponential in <em>n</em>. (See, for example, the FIB procedure on page 751.)

<a id="b13"></a>

<strong><em>b.</em></strong> Show how to compute <em>F</em><sub><em>n</em></sub> in <em>O</em>(<em>n</em>) time using memoization.

<a id="b14"></a>

<strong><em>c.</em></strong> Show how to compute <em>F</em><sub><em>n</em></sub> in <em>O</em>(lg <em>n</em>) time using only integer addition and multiplication. (<em>Hint:</em> Consider the matrix $\begin{bmatrix}0&1\\1&1\end{bmatrix}$ and its powers.)

<a id="b15"></a>

<strong><em>d.</em></strong> Assume now that adding two <em>β</em>-bit numbers takes Θ(<em>β</em>) time and that multiplying two <em>β</em>-bit numbers takes Θ(<em>β</em><sup>2</sup>) time. What is the running time of these three methods under this more reasonable cost measure for the elementary arithmetic operations?

<a id="b16"></a>

<strong><em>31-4 Quadratic residues</em></strong>

<a id="b17"></a>

Let <em>p</em> be an odd prime. A number a ∈ ℤ<sub>p</sub><sup>\*</sup> is a <strong><em>quadratic residue</em></strong> modulo <em>p</em>, if the equation <em>x</em><sup>2</sup> = <em>a</em> (mod <em>p</em>) has a solution for the unknown <em>x</em>.

<a id="b18"></a>

<strong><em>a.</em></strong> Show that there are exactly (<em>p</em> – 1)/2 quadratic residues, modulo <em>p</em>.

<a id="b19"></a>

<strong><em>b.</em></strong> If <em>p</em> is prime, we define the <strong><em>Legendre symbol</em></strong> $\left(\frac{a}{p}\right)$, for a ∈ ℤ<sub>p</sub><sup>\*</sup>, to be 1 if <em>a</em> is a quadratic residue, modulo <em>p</em>, and –1 otherwise. Prove that if a ∈ ℤ<sub>p</sub><sup>\*</sup>, then

<a id="b20"></a>

$$
\left(\frac{a}{p}\right)=a^{\frac{(p-1)}{2}}\pmod p.
$$

<a id="b21"></a>

Give an efficient algorithm that determines whether a given number <em>a</em> is a quadratic residue, modulo <em>p</em>. Analyze the efficiency of your algorithm.

<a id="b22"></a>

<strong><em>c.</em></strong> Prove that if <em>p</em> is a prime of the form 4<em>k</em> + 3 and <em>a</em> is a quadratic residue in ℤ<sub>p</sub><sup>\*</sup>, then <em>a</em><sup><em>k</em>+1</sup> mod <em>p</em> is a square root of <em>a</em>, modulo <em>p</em>. How much time is required to find the square root of a quadratic residue <em>a</em>, modulo <em>p</em>?

<a id="b23"></a>

<strong><em>d.</em></strong> Describe an efficient randomized algorithm for finding a nonquadratic residue, modulo an arbitrary prime <em>p</em>, that is, a member of ℤ<sub>p</sub><sup>\*</sup> that is not a quadratic residue. How many arithmetic operations does your algorithm require on average?
