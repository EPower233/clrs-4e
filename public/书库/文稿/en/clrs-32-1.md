# 32.1 The naive string-matching algorithm

Source pages 1237–1240 · [中文](../zh/clrs-32-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-32-2.md#b0) · [Manual](clrs-sup-2-l-32-2.md#b0)

参校 · 中文第 3 版 · 32.1 朴素字符串匹配算法 · 第 592 页

<a id="b0"></a>

The NAIVE-STRING-MATCHER procedure finds all valid shifts using a loop that checks the condition <em>P</em>\[1:<em>m</em>\] = <em>T</em>\[<em>s</em>+1:<em>s</em>+<em>m</em>\] for each of the <em>n</em>−<em>m</em>+1 possible values of <em>s</em>.

<a id="b1"></a>

```
NAIVE-STRING-MATCHER(T, P, n, m)
1  for s = 0 to n – m
2      if P[1:m] == T[s + 1:s + m]
3          print “Pattern occurs with shift” s
```

<a id="b2"></a>

[Figure 32.3](clrs-32-1.md#b5) portrays the naive string-matching procedure as sliding a “template” containing the pattern over the text, noting for which shifts all of the characters on the template equal the corresponding characters in the text. The <strong>for</strong> loop of lines 1–3 considers each possible shift explicitly. The test in line 2 determines whether the current shift is valid. This test implicitly loops to check corresponding character positions until all positions match successfully or a mismatch is found. Line 3 prints out each valid shift <em>s</em>.

<a id="b3"></a>

Procedure NAIVE-STRING-MATCHER takes <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) time, and this bound is tight in the worst case. For example, consider the text string `a`<sup><em>n</em></sup> (a string of <em>n</em>`a`’s) and the pattern `a`<sup><em>m</em></sup>. For each of the <em>n</em>−<em>m</em>+1 possible values of the shift <em>s</em>, the implicit loop on line 2 to compare corresponding characters must execute <em>m</em> times to validate the shift. The worst-case running time is thus Θ((<em>n</em> − <em>m</em> + 1)<em>m</em>), which is Θ(<em>n</em><sup>2</sup>) if <em>m</em> = ⌊<em>n</em>/2⌋. Because it requires no preprocessing, NAIVE-STRING-MATCHER’s running time equals its matching time.

<a id="b4"></a>

NAIVE-STRING-MATCHER is far from an optimal procedure for this problem. Indeed, this chapter will show that the Knuth-Morris-Pratt algorithm is much better in the worst case. The naive string-matcher is inefficient because it entirely ignores information gained about the text for one value of <em>s</em> when it considers other values of <em>s</em>. Such information can be quite valuable, however. For example, if <em>P</em> = `aaab` and <em>s</em> = 0 is valid, then none of the shifts 1, 2, or 3 are valid, since <em>T</em>\[4\] = `b`. The following sections examine several ways to make effective use of this sort of information.

<a id="b5"></a>

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td></td><td></td><td></td><td colspan="4"></td></tr><tr><td>s = 0</td><td>a</td><td>a</td><td>b</td><td colspan="3"></td></tr></tbody></table>

(a)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="2"></td><td></td><td colspan="4"></td></tr><tr><td colspan="2">s = 1 →</td><td>a</td><td>a</td><td>b</td><td colspan="2"></td></tr></tbody></table>

(b)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="3"></td><td></td><td></td><td></td><td></td></tr><tr><td colspan="3">s = 2 →</td><td>a</td><td>a</td><td>b</td><td></td></tr></tbody></table>

(c)

<table><tbody><tr><td></td><td>a</td><td>c</td><td>a</td><td>a</td><td>b</td><td>c</td></tr><tr><td colspan="4"></td><td></td><td></td><td></td></tr><tr><td colspan="4">s = 3 →</td><td>a</td><td>a</td><td>b</td></tr></tbody></table>

(d)

<a id="b6"></a>

<strong>[Figure 32.3](clrs-32-1.md#b5)</strong> The operation of the NAIVE-STRING-MATCHER procedure for the pattern <em>P</em> = `aab` and the text <em>T</em> = `acaabc`. Imagine the pattern <em>P</em> as a template that slides next to the text. <strong>(a)–(d)</strong> The four successive alignments tried by the naive string matcher. In each part, vertical lines connect corresponding regions found to match (shown in blue), and a red jagged line connects the first mismatched character found, if any. The algorithm finds one occurrence of the pattern, at shift <em>s</em> = 2, shown in part (c).

<a id="b7"></a>

### Exercises

<a id="b8"></a>

<strong>32.1-1</strong> Show the comparisons the naive string matcher makes for the pattern <em>P</em> = `0001` in the text <em>T</em> = `000010001010001`.

<a id="b9"></a>

<strong>32.1-2</strong> Suppose that all characters in the pattern <em>P</em> are different. Show how to accelerate NAIVE-STRING-MATCHER to run in <em>O</em>(<em>n</em>) time on an <em>n</em>-character text <em>T</em>.

[Solution](clrs-sup-3-s-32-1-2.md#b0) · [Manual](clrs-sup-2-s-32-1-2.md#b0)

<a id="b10"></a>

<strong>32.1-3</strong> Suppose that pattern <em>P</em> and text <em>T</em> are <em>randomly</em> chosen strings of length <em>m</em> and <em>n</em>, respectively, from the <em>d</em>-ary alphabet Σ<sub><em>d</em></sub> = {0, 1, …, <em>d</em> – 1}, where <em>d</em> ≥ 2. Show that the <em>expected</em> number of character-to-character comparisons made by the implicit loop in line 2 of the naive algorithm is

[Solution](clrs-sup-3-s-32-1-3.md#b0) · [Manual](clrs-sup-2-s-32-1-3.md#b0)

<a id="b11"></a>

$$
(n-m+1)\frac{1-d^{-m}}{1-d^{-1}}\le2(n-m+1)
$$

<a id="b12"></a>

over all executions of this loop. (Assume that the naive algorithm stops comparing characters for a given shift once it finds a mismatch or matches the entire pattern.) Thus, for randomly chosen strings, the naive algorithm is quite efficient.

<a id="b13"></a>

<strong>32.1-4</strong> Suppose that the pattern <em>P</em> may contain occurrences of a <strong><em>gap character</em></strong> ♢ that can match an <em>arbitrary</em> string of characters (even one of 0 length). For example, the pattern `ab`♢`ba` ♢ `c` occurs in the text `cabccbacbacab` as

[Solution](clrs-sup-3-s-32-1-4.md#b0) · [Manual](clrs-sup-2-s-32-1-4.md#b0)

<a id="b14"></a>

$$
\mathtt c\,\underbrace{\mathtt{ab}}_{\mathtt{ab}}\,\underbrace{\mathtt{cc}}_{\diamond}\,\underbrace{\mathtt{ba}}_{\mathtt{ba}}\,\underbrace{\mathtt{cba}}_{\diamond}\,\underbrace{\mathtt c}_{\mathtt c}\,\mathtt{ab}
$$

<a id="b15"></a>

and as

<a id="b16"></a>

$$
\mathtt c\,\underbrace{\mathtt{ab}}_{\mathtt{ab}}\,\underbrace{\mathtt{ccbac}}_{\diamond}\,\underbrace{\mathtt{ba}}_{\mathtt{ba}}\,\underbrace{\phantom{\mathtt{ab}}}_{\diamond}\,\underbrace{\mathtt c}_{\mathtt c}\,\mathtt{ab}.
$$

<a id="b17"></a>

The gap character may occur an arbitrary number of times in the pattern but not at all in the text. Give a polynomial-time algorithm to determine whether such a pattern <em>P</em> occurs in a given text <em>T</em>, and analyze the running time of your algorithm.
