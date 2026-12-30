# 32 String Matching

Source pages 1234–1237 · [中文](../zh/clrs-32.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-32-1.md#b0) · [Manual](clrs-sup-2-l-32-1.md#b0)

参校 · 中文第 3 版 · 第32章 字符串匹配 · 第 591 页

<a id="b0"></a>

Text-editing programs frequently need to find all occurrences of a pattern in the text. Typically, the text is a document being edited, and the pattern searched for is a particular word supplied by the user. Efficient algorithms for this problem—called “string matching”—can greatly aid the responsiveness of the text-editing program. Among their many other applications, string-matching algorithms search for particular patterns in DNA sequences. Internet search engines also use them to find web pages relevant to queries.

<a id="b1"></a>

The string-matching problem can be stated formally as follows. The text is given as an array <em>T</em>\[1 : <em>n</em>\] of length <em>n</em>, and the pattern is an array <em>P</em>\[1 : <em>m</em>\] of length <em>m</em> ≤ <em>n</em>. The elements of <em>P</em> and <em>T</em> are characters drawn from an alphabet Σ, which is a finite set of characters. For example, Σ could be the set {`0`, `1`}, or it could be the set {`a`, `b`, …, `z`}. The character arrays <em>P</em> and <em>T</em> are often called <strong><em>strings</em></strong> of characters.

<a id="b2"></a>

As [Figure 32.1](clrs-32.md#b3) shows, pattern <em>P</em> <strong><em>occurs with shift s</em></strong> in text <em>T</em> (or, equivalently, that pattern <em>P</em> <strong><em>occurs beginning at position s</em></strong> <strong>+ 1</strong> in text <em>T</em>) if 0 ≤ <em>s</em> ≤ <em>n</em> – <em>m</em> and <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>m</em>\] = <em>P</em>\[1:<em>m</em>\], that is, if <em>T</em>\[<em>s</em> + <em>j</em>\] = <em>P</em>\[<em>j</em>\], for 1 ≤ <em>j</em> ≤ <em>m</em>. If <em>P</em> occurs with shift <em>s</em> in <em>T</em>, then <em>s</em> is a <strong><em>valid shift</em></strong>, and otherwise, <em>s</em> is an <strong><em>invalid shift</em></strong>. The <strong><em>string-matching problem</em></strong> is the problem of finding all valid shifts with which a given pattern <em>P</em> occurs in a given text <em>T</em>.

<a id="b3"></a>

<table><tbody><tr><th scope="row">text <i>T</i></th><td>a</td><td>b</td><td>c</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>a</td><td>b</td><td>a</td><td>c</td></tr><tr><td colspan="4"></td><td></td><td></td><td></td><td></td><td colspan="6"></td></tr><tr><th scope="row">pattern <i>P</i></th><td colspan="3">s = 3 →</td><td>a</td><td>b</td><td>a</td><td>a</td><td colspan="6"></td></tr></tbody></table>

<a id="b4"></a>

<strong>[Figure 32.1](clrs-32.md#b3)</strong> An example of the string-matching problem to find all occurrences of the pattern <em>P</em> = `abaa` in the text <em>T</em> = `abcabaabcabac`. The pattern occurs only once in the text, at shift <em>s</em> = 3, which is a valid shift. A vertical line connects each character of the pattern to its matching character in the text, and all matched characters are shaded blue.

<a id="b5"></a>

Except for the naive brute-force algorithm in [Section 32.1](clrs-32-1.md), each string-matching algorithm in this chapter performs some preprocessing based on the pattern and then finds all valid shifts. We call this latter phase “matching.” Here are the preprocessing and matching times for each of the string-matching algorithms in this chapter. The total running time of each algorithm is the sum of the preprocessing and matching times:

<a id="b6"></a>

| Algorithm | Preprocessing time | Matching time |
| --- | --- | --- |
| Naive | 0 | <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) |
| Rabin-Karp | Θ(<em>m</em>) | <em>O</em>((<em>n</em> – <em>m</em> + 1)<em>m</em>) |
| Finite automaton | <em>O</em>(<em>m</em> \|Σ\|) | Θ(<em>n</em>) |
| Knuth-Morris-Pratt | Θ(<em>m</em>) | Θ(<em>n</em>) |
| Suffix array[<sup>1</sup>](clrs-32-notes.md#b2) | <em>O</em>(<em>n</em> lg <em>n</em>) | <em>O</em>(<em>m</em> lg <em>n</em> + <em>km</em>) |

<a id="b7"></a>

[Section 32.2](clrs-32-2.md) presents an interesting string-matching algorithm, due to Rabin and Karp. Although the Θ((<em>n</em> – <em>m</em> + 1)<em>m</em>) worst-case running time of this algorithm is no better than that of the naive method, it works much better on average and in practice. It also generalizes nicely to other pattern-matching problems. [Section 32.3](clrs-32-3.md) then describes a string-matching algorithm that begins by constructing a finite automaton specifically designed to search for occurrences of the given pattern <em>P</em> in a text. This algorithm takes <em>O</em>(<em>m</em> |Σ|) preprocessing time, but only Θ(<em>n</em>) matching time. [Section 32.4](clrs-32-4.md) presents the similar, but much cleverer, Knuth-Morris-Pratt (or KMP) algorithm, which has the same Θ(<em>n</em>) matching time, but it reduces the preprocessing time to only Θ(<em>m</em>).

<a id="b8"></a>

A completely different approach appears in [Section 32.5](clrs-32-5.md), which examines suffix arrays and the longest common prefix array. You can use these arrays not only to find a pattern in a text, but also to answer other questions, such as what is the longest repeated substring in the text and what is the longest common substring between two texts. The algorithm to form the suffix array in [Section 32.5](clrs-32-5.md) takes <em>O</em>(<em>n</em> lg <em>n</em>) time and, given the suffix array, the section shows how to compute the longest common prefix array in <em>O</em>(<em>n</em>) time.

<a id="b9"></a>

### Notation and terminology

<a id="b10"></a>

We denote by Σ<sup>\*</sup> (read “sigma-star”) the set of all finite-length strings formed using characters from the alphabet Σ. This chapter considers only finite-length strings. The 0-length <strong><em>empty string</em></strong>, denoted <em>ϵ</em>, also belongs to Σ<sup>\*</sup>. The length of a string <em>x</em> is denoted |<em>x</em>|. The <strong><em>concatenation</em></strong> of two strings <em>x</em> and <em>y</em>, denoted <em>xy</em>, has length |<em>x</em>| + |<em>y</em>| and consists of the characters from <em>x</em> followed by the characters from <em>y</em>.

<a id="b11"></a>

![Figure 32.2 · Three cases of the suffix relation](../../assets/art4/i18174-en.svg)

<a id="b12"></a>

<strong>[Figure 32.2](clrs-32.md#b11)</strong> A graphical proof of [Lemma 32.1](clrs-32.md#b14). Suppose that <em>x</em> ⊐ <em>z</em> and <em>y</em> ⊐ <em>z</em>. The three parts of the figure illustrate the three cases of the lemma. Vertical lines connect matching regions (shown in blue) of the strings. <strong>(a)</strong> If |<em>x</em>| ≤ |<em>y</em>|, then <em>x</em> ⊐ <em>y</em>. <strong>(b)</strong> If |<em>x</em>| ≥ |<em>y</em>|, then <em>y</em> ⊐ <em>x</em>. <strong>(c)</strong> If |<em>x</em>| = |<em>y</em>|, then <em>x</em> = <em>y</em>.

<a id="b13"></a>

A string <em>w</em> is a <strong><em>prefix</em></strong> of a string <em>x</em>, denoted <em>w</em> ⊏ <em>x</em>, if <em>x</em> = <em>wy</em> for some string <em>y</em> ∈ Σ<sup>\*</sup>. Note that if <em>w</em> ⊏ <em>x</em>, then |<em>w</em>| ≤ |<em>x</em>|. Similarly, a string <em>w</em> is a <strong><em>suffix</em></strong> of a string <em>x</em>, denoted <em>w</em> ⊐ <em>x</em>, if <em>x</em> = <em>yw</em> for some <em>y</em> ∈ Σ<sup>\*</sup>. As with a prefix, <em>w</em> ⊐ <em>x</em> implies |<em>w</em>| ≤ |<em>x</em>|. For example, `ab` ⊏ `abcca` and `cca` ⊐ `abcca`. A string <em>w</em> is a <strong><em>proper prefix</em></strong> of <em>x</em> if <em>w</em> ⊏ <em>x</em> and |<em>w</em>| &lt; |<em>x</em>|, and likewise for a <strong><em>proper suffix</em></strong>. The empty string <em>ϵ</em> is both a suffix and a prefix of every string. For any strings <em>x</em> and <em>y</em> and any character <em>a</em>, we have <em>x</em> ⊐ <em>y</em> if and only if <em>xa</em> ⊐ <em>ya</em>. The ⊏ and ⊐ relations are transitive. The following lemma will be useful later.

<a id="b14"></a>

> <strong><em>Lemma 32.1 (Overlapping-suffix lemma)</em></strong>

<a id="b15"></a>

Suppose that <em>x</em>, <em>y</em>, and <em>z</em> are strings such that <em>x</em> ⊐ <em>z</em> and <em>y</em> ⊐ <em>z</em>. If |<em>x</em>| ≤ |<em>y</em>|, then <em>x</em> ⊐ <em>y</em>. If |<em>x</em>| ≥ |<em>y</em>|, then <em>y</em> ⊐ <em>x</em>. If |<em>x</em>| = |<em>y</em>|, then <em>x</em> = <em>y</em>.

<a id="b16"></a>

<strong><em>Proof</em></strong> See [Figure 32.2](clrs-32.md#b11) for a graphical proof. ▪

<a id="b17"></a>

For convenience, denote the <em>k</em>-character prefix <em>P</em>\[1:<em>k</em>\] of the pattern <em>P</em>\[1:<em>m</em>\] by <em>P</em>\[:<em>k</em>\]. Thus, we can write <em>P</em>\[:0\] = <em>ϵ</em> and <em>P</em>\[:<em>m</em>\] = <em>P</em> = <em>P</em>\[1:<em>m</em>\]. Similarly, denote the <em>k</em>-character prefix of the text <em>T</em> by <em>T</em>\[:<em>k</em>\]. Using this notation, we can state the string-matching problem as that of finding all shifts <em>s</em> in the range 0 ≤ <em>s</em> ≤ <em>n</em> – <em>m</em> such that <em>P</em> ⊐ <em>T</em>\[:<em>s</em> + <em>m</em>\].

<a id="b18"></a>

Our pseudocode allows two equal-length strings to be compared for equality as a primitive operation. If the strings are compared from left to right and the comparison stops when a mismatch is discovered, we assume that the time taken by such a test is a linear function of the number of matching characters discovered. To be precise, the test “<em>x</em> == <em>y</em>” is assumed to take Θ(<em>t</em>) time, where <em>t</em> is the length of the longest string <em>z</em> such that <em>z</em> ⊏ <em>x</em> and <em>z</em> ⊏ <em>y</em>.
