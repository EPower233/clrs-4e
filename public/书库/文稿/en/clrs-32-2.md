# 32.2 The Rabin-Karp algorithm

Source pages 1240–1247 · [中文](../zh/clrs-32-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-32-3.md#b0) · [Manual](clrs-sup-2-l-32-3.md#b0)

参校 · 中文第 3 版 · 32.2 Rabin-Karp算法 · 第 594 页

<a id="b0"></a>

Rabin and Karp proposed a string-matching algorithm that performs well in practice and that also generalizes to other algorithms for related problems, such as two-dimensional pattern matching. The Rabin-Karp algorithm uses Θ(<em>m</em>) preprocessing time, and its worst-case running time is Θ((<em>n</em>−<em>m</em>+1)<em>m</em>). Based on certain assumptions, however, its average-case running time is better.

<a id="b1"></a>

This algorithm makes use of elementary number-theoretic notions such as the equivalence of two numbers modulo a third number. You might want to refer to [Section 31.1](clrs-31-1.md) for the relevant definitions.

<a id="b2"></a>

For expository purposes, let’s assume that Σ = {`0`, `1`, `2`, …, `9`}, so that each character is a decimal digit. (In the general case, you can assume that each character is a digit in radix-<em>d</em> notation, so that it has a numerical value in the range 0 to <em>d</em> – 1, where <em>d</em> = |Σ|.) You can then view a string of <em>k</em> consecutive characters as representing a length-<em>k</em> decimal number. For example, the character string `31415` corresponds to the decimal number 31,415. Because we interpret the input characters as both graphical symbols and digits, it will be convenient in this section to denote them as digits in standard text font.

<a id="b3"></a>

Given a pattern <em>P</em>\[1:<em>m</em>\], let <em>p</em> denote its corresponding decimal value. In a similar manner, given a text <em>T</em>\[1:<em>n</em>\], let <em>t</em><sub><em>s</em></sub> denote the decimal value of the length-<em>m</em> substring <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\], for <em>s</em> = 0, 1, …, <em>n</em> – <em>m</em>. Certainly, <em>t</em><sub><em>s</em></sub> = <em>p</em> if and only if <em>T</em> \[<em>s</em> + 1:<em>s</em> + <em>m</em>\] = <em>P</em>\[1:<em>m</em>\], and thus, <em>s</em> is a valid shift if and only if <em>t</em><sub><em>s</em></sub> = <em>p</em>. If you could compute <em>p</em> in Θ(<em>m</em>) time and all the <em>t</em><sub><em>s</em></sub> values in a total of Θ(<em>n</em> – <em>m</em> + 1) time,[<sup>2</sup>](clrs-32-notes.md#b3) then you could determine all valid shifts <em>s</em> in Θ(<em>m</em>)+Θ(<em>n</em> − <em>m</em> + 1) = Θ(<em>n</em>) time by comparing <em>p</em> with each of the <em>t</em><sub><em>s</em></sub> values. (For the moment, let’s not worry about the possibility that <em>p</em> and the <em>t</em><sub><em>s</em></sub> values might be very large numbers.)

<a id="b4"></a>

Indeed, you can compute <em>p</em> in Θ(<em>m</em>) time using Horner’s rule (see [Problem 2-3](clrs-2-problems.md#b16)):

<a id="b5"></a>

$$
p = P[m] + 10 (P[m - 1] + 10(P[m - 2] + \cdots  + 10(P[2] + 10P[1]) \cdots )).
$$

<a id="b6"></a>

Similarly, you can compute <em>t</em><sub>0</sub> from <em>T</em>\[1:<em>m</em>\] in Θ(<em>m</em>) time.

<a id="b7"></a>

To compute the remaining values <em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>, …, <em>t</em><sub><em>n</em>–<em>m</em></sub> in Θ(<em>n</em> – <em>m</em>) time, observe that you can compute <em>t</em><sub><em>s</em>+1</sub> from <em>t</em><sub><em>s</em></sub> in constant time, since

<a id="b8"></a>

$$
t_{s+1} = 10 (t_{s} - 10^{m-1}T[s + 1]) + T[s + m + 1].\tag{32.1}
$$

<a id="b9"></a>

Subtracting 10<sup><em>m</em>−1</sup><em>T</em> \[<em>s</em> + 1\] removes the high-order digit from <em>t</em><sub><em>s</em></sub>, multiplying the result by 10 shifts the number left by one digit position, and adding <em>T</em>\[<em>s</em> + <em>m</em> + 1\] brings in the appropriate low-order digit. For example, suppose that <em>m</em> = 5, <em>t</em><sub><em>s</em></sub> = 31415, and the new low-order digit is <em>T</em>\[<em>s</em> + 5 + 1\] = 2. The high-order digit to remove is <em>T</em>\[<em>s</em> + 1\] = 3, and so

<a id="b10"></a>

$$
\begin{aligned}t_{s+1} &= 10 (31415 - 10000 \cdot  3) + 2\\&= 14152.\end{aligned}
$$

<a id="b11"></a>

If you precompute the constant 10<sup><em>m</em>−1</sup> (which you can do in <em>O</em>(lg <em>m</em>) time using the techniques of [Section 31.6](clrs-31-6.md), although for this application a straightforward <em>O</em>(<em>m</em>)-time method suffices), then each execution of equation (32.1) takes a constant number of arithmetic operations. Thus, you can compute <em>p</em> in Θ(<em>m</em>) time, and you can compute all of <em>t</em><sub>0</sub>, <em>t</em><sub>1</sub>, …, <em>t</em><sub><em>n</em>−<em>m</em></sub> in Θ(<em>n</em> − <em>m</em> + 1) time. Therefore, you can find all occurrences of the pattern <em>P</em>\[1:<em>m</em>\] in the text <em>T</em>\[1: <em>n</em>\] with Θ(<em>m</em>) preprocessing time and Θ(<em>n</em> − <em>m</em> + 1) matching time.

<a id="b12"></a>

This scheme works well if <em>P</em> is short enough and the alphabet Σ is small enough that arithmetic operations on <em>p</em> and <em>t</em><sub><em>s</em></sub> take constant time. But what if <em>P</em> is long, or if the size of Σ means that instead of powers of 10 in equation (32.1) you have to use powers of a larger number (such as powers of 256 for the extended ASCII character set)? Then the values of <em>p</em> and <em>t</em><sub><em>s</em></sub> might be too large to work with in constant time. Fortunately, this problem can be solved, as [Figure 32.4](clrs-32-2.md#b14) shows: compute <em>p</em> and the <em>t</em><sub><em>s</em></sub> values modulo a suitable modulus <em>q</em>. You can compute <em>p</em> modulo <em>q</em> in Θ(<em>m</em>) time and all the <em>t</em><sub><em>s</em></sub> values modulo <em>q</em> in Θ(<em>n</em> − <em>m</em> + 1) time. With |Σ| = 10, if you choose the modulus <em>q</em> as a prime such that 10<em>q</em> just fits within one computer word, then you can perform all the necessary computations with single-precision arithmetic. In general, with a <em>d</em>-ary alphabet {0, 1, …, <em>d</em> – 1}, choose <em>q</em> so that <em>dq</em> fits within a computer word and adjust the recurrence equation (32.1) to work modulo <em>q</em>, so that it becomes

<a id="b13"></a>

$$
t_{s+1} = (d(t_{s} - T[s + 1]h) + T[s + m + 1]) \bmod  q,\allowbreak \tag{32.2}
$$

<a id="b14"></a>

<table><tbody><tr><td>2</td><td>3</td><td>5</td><td>9</td><td>0</td><td>2</td><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td><td>6</td><td>7</td><td>3</td><td>9</td><td>9</td><td>2</td><td>1</td></tr><tr><td colspan="6"></td><td colspan="5">↓</td><td colspan="3">mod 13</td><td colspan="5"></td></tr><tr><td colspan="8"></td><td>7</td><td colspan="10"></td></tr></tbody></table>

(a)

<table><thead><tr><th scope="col">1</th><th scope="col">2</th><th scope="col">3</th><th scope="col">4</th><th scope="col">5</th><th scope="col">6</th><th scope="col">7</th><th scope="col">8</th><th scope="col">9</th><th scope="col">10</th><th scope="col">11</th><th scope="col">12</th><th scope="col">13</th><th scope="col">14</th><th scope="col">15</th><th scope="col">16</th><th scope="col">17</th><th scope="col">18</th><th scope="col">19</th></tr></thead><tbody><tr><td>2</td><td>3</td><td>5</td><td>9</td><td>0</td><td>2</td><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td><td>6</td><td>7</td><td>3</td><td>9</td><td>9</td><td>2</td><td>1</td></tr><tr><td colspan="6"></td><td colspan="5">↓</td><td></td><td colspan="5">↓</td><td colspan="2">mod 13</td></tr><tr><td colspan="2"></td><td>↓</td><td>↓</td><td colspan="3">…</td><td colspan="2"></td><td colspan="3">…</td><td colspan="3"></td><td colspan="3">…</td><td></td></tr><tr><td colspan="2"></td><td>8</td><td>9</td><td>3</td><td>11</td><td>0</td><td>1</td><td>7</td><td>8</td><td>4</td><td>5</td><td>10</td><td>11</td><td>7</td><td>9</td><td>11</td><td colspan="2"></td></tr><tr><td colspan="7"></td><td colspan="3">valid<br>match</td><td colspan="3"></td><td colspan="3">spurious<br>hit</td><td colspan="3"></td></tr></tbody></table>

(b)

<table><tbody><tr><th scope="col" colspan="3">old high-order digit<br>↓</th><th scope="col" colspan="3">new low-order digit<br>↓</th></tr><tr><td>3</td><td>1</td><td>4</td><td>1</td><td>5</td><td>2</td></tr><tr><td colspan="5">↓</td><td></td></tr><tr><td></td><td colspan="5">↓</td></tr><tr><td colspan="2"></td><td>7</td><td>8</td><td colspan="2"></td></tr></tbody></table>

$\begin{aligned}14152&=(31415-\overset{\text{old high-order digit}\;\downarrow}{3}\cdot10000)\cdot\overset{\text{shift}\;\downarrow}{10}+\overset{\text{new low-order digit}\;\downarrow}{2}\pmod{13}\\&=(7-3\cdot3)\cdot10+2\pmod{13}\\&=8\pmod{13}\end{aligned}$(c)

<a id="b15"></a>

<strong>[Figure 32.4](clrs-32-2.md#b14)</strong> The Rabin-Karp algorithm. Each character is a decimal digit. Values are computed modulo 13. <strong>(a)</strong> A text string. A window of length 5 is shaded blue. The numerical value of the blue number, computed modulo 13, yields the value 7. <strong>(b)</strong> The same text string with values computed modulo 13 for each possible position of a length-5 window. Assuming the pattern <em>P</em> = 31415, look for windows whose value modulo 13 is 7, since 31415 = 7 (mod 13). The algorithm finds two such windows, shaded blue in the figure. The first, beginning at text position 7, is indeed an occurrence of the pattern. The second window, beginning at text position 13, is a spurious hit. <strong>(c)</strong> How to compute the value for a window in constant time, given the value for the previous window. The first window has value 31415. Dropping the high-order digit 3, shifting left (multiplying by 10), and then adding in the low-order digit 2 gives the new value 14152. Because all computations are performed modulo 13, the value for the first window is 7, and the value for the new window is 8.

<a id="b16"></a>

where <em>h</em> = <em>d</em><sup><em>m</em>−1</sup> mod <em>q</em> is the value of the digit “1” in the high-order position of an <em>m</em>-digit text window.

<a id="b17"></a>

The solution of working modulo <em>q</em> is not perfect, however: <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>) does not automatically mean that <em>t</em><sub><em>s</em></sub> = <em>p</em>. On the other hand, if <em>t</em><sub><em>s</em></sub> ≠ <em>p</em> (mod <em>q</em>), then you definitely know that <em>t</em><sub><em>s</em></sub> ≠ <em>p</em>, so that shift <em>s</em> is invalid. Thus you can use the test <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>) as a fast heuristic test to rule out invalid shifts. If <em>t</em><sub><em>s</em></sub> = <em>p</em> (mod <em>q</em>)—a <strong><em>hit</em></strong>—then you need to test further to see whether <em>s</em> is really valid or you just have a <strong><em>spurious hit</em></strong>. This additional test explicitly checks the condition <em>P</em>\[1:<em>m</em>\] = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\]. If <em>q</em> is large enough, then you would hope that spurious hits occur infrequently enough that the cost of the extra checking is low.

<a id="b18"></a>

The procedure [RABIN-KARP-MATCHER](clrs-32-2.md#b23) makes these ideas precise. The inputs to the procedure are the text <em>T</em>, the pattern <em>P</em>, their lengths <em>n</em> and <em>m</em>, the radix <em>d</em> to use (which is typically taken to be |Σ|), and the prime <em>q</em> to use. The procedure works as follows. All characters are interpreted as radix-<em>d</em> digits. The subscripts on <em>t</em> are provided only for clarity: the procedure works correctly if all the subscripts are dropped. Line 1 initializes <em>h</em> to the value of the high-order digit position of an <em>m</em>-digit window. Lines 2–6 compute <em>p</em> as the value of <em>P</em>\[1:<em>m</em>\] mod <em>q</em> and <em>t</em><sub>0</sub> as the value of <em>T</em>\[1:<em>m</em>\] mod <em>q</em>. The <strong>for</strong> loop of lines 7–12 iterates through all possible shifts <em>s</em>, maintaining the following invariant:

<a id="b19"></a>

Whenever line 8 is executed, <em>t</em><sub><em>s</em></sub> = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] mod <em>q</em>.

<a id="b20"></a>

If a hit occurs because <em>p</em> = <em>t</em><sub><em>s</em></sub> in line 8, then line 9 determines whether <em>s</em> is a valid shift or the hit was spurious via the test <em>P</em>\[1:<em>m</em>\] == <em>T</em>\[<em>s</em> +1:<em>s</em> +<em>m</em>\]. Line 10 prints out any valid shifts that are found. If <em>s</em> &lt; <em>n</em> – <em>m</em> (checked in line 11), then the <strong>for</strong> loop will iterate at least one more time, and so line 12 first executes to ensure that the loop invariant holds upon the next iteration. Line 12 computes the value of <em>t</em><sub><em>s</em>+1</sub> mod <em>q</em> from the value of <em>t</em><sub><em>s</em></sub> mod <em>q</em> in constant time using equation (32.2) directly.

<a id="b21"></a>

RABIN-KARP-MATCHER takes Θ(<em>m</em>) preprocessing time, and its matching time is Θ((<em>n</em> − <em>m</em> + 1)<em>m</em>) in the worst case, since (like the naive string-matching algorithm) the Rabin-Karp algorithm explicitly verifies every valid shift. If <em>P</em> = `a`<sup><em>m</em></sup> and <em>T</em> = `a`<sup><em>n</em></sup>, then verifying takes Θ((<em>n</em>−<em>m</em>+1)<em>m</em>) time, since each of the <em>n</em>−<em>m</em>+1 possible shifts is valid.

<a id="b22"></a>

In many applications, you expect few valid shifts—perhaps some constant <em>c</em> of them. In such applications, the expected matching time of the algorithm is only <em>O</em>((<em>n</em>−<em>m</em>+1)+<em>cm</em>) = <em>O</em>(<em>n</em>+<em>m</em>), plus the time required to process spurious hits. We can base a heuristic analysis on the assumption that reducing values modulo <em>q</em> acts like a random mapping from Σ<sup>\*</sup> to ℤ<sub><em>q</em></sub>. The expected number of spurious hits is then <em>O</em>(<em>n</em>/<em>q</em>), because we can estimate the chance that an arbitrary <em>t</em><sub><em>s</em></sub> will be equivalent to <em>p</em>, modulo <em>q</em>, as 1/<em>q</em>. Since there are <em>O</em>(<em>n</em>) positions at which the test of line 8 fails (actually, at most <em>n</em> − <em>m</em> + 1 positions) and checking each hit takes <em>O</em>(<em>m</em>) time in line 9, the expected matching time taken by the Rabin-Karp algorithm is

<a id="b23"></a>

```
RABIN-KARP-MATCHER(T, P, n, m, d, q)
 1  h = d^{m−1} mod q
 2  p = 0
 3  t₀ = 0
 4  for i = 1 to m   // preprocessing
 5      p = (dp + P[i]) mod q
 6      t₀ = (dt₀ + T[i]) mod q
 7  for s = 0 to n – m   // matching—try all possible shifts
 8      if p == t_{s}   // a hit?
 9          if P[1:m] == T[s + 1:s + m]   // valid shift?
10              print “Pattern occurs with shift” s
11      if s < n – m
12          t_{s+1} = (d(t_{s} − T[s + 1]h) + T[s + m + 1]) mod q
```

<a id="b24"></a>

$$
O(n) + O\left(m\left(v + \frac{n}{q}\right)\right) ,
$$

<a id="b25"></a>

where <em>v</em> is the number of valid shifts. This running time is <em>O</em>(<em>n</em>) if <em>v</em> = <em>O</em>(1) and you choose <em>q</em> ≥ <em>m</em>. That is, if the expected number of valid shifts is small (<em>O</em>(1)) and you choose the prime <em>q</em> to be larger than the length of the pattern, then you can expect the Rabin-Karp procedure to use only <em>O</em>(<em>n</em> + <em>m</em>) matching time. Since <em>m</em> ≤ <em>n</em>, this expected matching time is <em>O</em>(<em>n</em>).

<a id="b26"></a>

### Exercises

<a id="b27"></a>

<strong>32.2-1</strong> Working modulo <em>q</em> = 11, how many spurious hits does the Rabin-Karp matcher encounter in the text <em>T</em> = 3141592653589793 when looking for the pattern <em>P</em> = 26?

<a id="b28"></a>

<strong>32.2-2</strong> Describe how to extend the Rabin-Karp method to the problem of searching a text string for an occurrence of any one of a given set of <em>k</em> patterns. Start by assuming that all <em>k</em> patterns have the same length. Then generalize your solution to allow the patterns to have different lengths.

[Solution](clrs-sup-3-s-32-2-2.md#b0) · [Manual](clrs-sup-2-s-32-2-2.md#b0)

<a id="b29"></a>

<strong>32.2-3</strong> Show how to extend the Rabin-Karp method to handle the problem of looking for a given <em>m</em> × <em>m</em> pattern in an <em>n</em> × <em>n</em> array of characters. (The pattern may be shifted vertically and horizontally, but it may not be rotated.)

[Solution](clrs-sup-3-s-32-2-3.md#b0) · [Manual](clrs-sup-2-s-32-2-3.md#b0)

<a id="b30"></a>

<strong>32.2-4</strong> Alice has a copy of a long <em>n</em>-bit file <em>A</em> = 〈<em>a</em><sub><em>n</em>–1</sub>, <em>a</em><sub><em>n</em>–2</sub>, …, <em>a</em><sub>0</sub>〉, and Bob similarly has an <em>n</em>-bit file <em>B</em> = 〈<em>b</em><sub><em>n</em>–1</sub>, <em>b</em><sub><em>n</em>–2</sub>, …, <em>b</em><sub>0</sub>〉. Alice and Bob wish to know if their files are identical. To avoid transmitting all of <em>A</em> or <em>B</em>, they use the following fast probabilistic check. Together, they select a prime <em>q</em> &gt; 1000<em>n</em> and randomly select an integer <em>x</em> from {0, 1, …, <em>q</em> – 1}. Letting

[Solution](clrs-sup-3-s-32-2-4.md#b0) · [Manual](clrs-sup-2-s-32-2-4.md#b0)

<a id="b31"></a>

$$
A(x)=\left(\sum_{i=0}^{n-1}a_i x^i\right)\bmod q\quad\text{and}\quad B(x)=\left(\sum_{i=0}^{n-1}b_i x^i\right)\bmod q,
$$

<a id="b32"></a>

Alice evaluates <em>A</em>(<em>x</em>) and Bob evaluates <em>B</em>(<em>x</em>). Prove that if <em>A</em> ≠ <em>B</em>, there is at most one chance in 1000 that <em>A</em>(<em>x</em>) = <em>B</em>(<em>x</em>), whereas if the two files are the same, <em>A</em>(<em>x</em>) is necessarily the same as <em>B</em>(<em>x</em>). (<em>Hint:</em> See [Exercise 31.4-4](clrs-31-4.md#b52).)
