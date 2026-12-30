# Chapter 32 overview

Source page 694 · [中文](../zh/clrs-sup-2-l-32-1.md) · [目录](../目录.md)

[Textbook](clrs-32.md#b0)

<a id="b0"></a>

> \[These notes cover [Sections 32.1](clrs-32-1.md)–[32.3](clrs-32-3.md) and [32.5](clrs-32-5.md), but not the Knuth-Morris-Pratt algorithm in [Section 32.4](clrs-32-4.md). The treatment is lighter than in <em>Introduction to Algorithms</em>. The discussion of string matching with finite automata is adapted from <em>Algorithms Unlocked</em>.\]

<a id="b1"></a>

Given a <strong><em>pattern</em></strong> and a <strong><em>text</em></strong>, we want to find all occurrences of the pattern in the text. Many applications, including searching for text in a document, finding web pages relevant to queries, and searching for patterns in DNA sequences.

<a id="b2"></a>

Formally:

<a id="b3"></a>

<strong>Input:</strong> The text is an array T\[1: n\], and the pattern is an array P\[1: m\], where m ≤ n. The elements of P and T are drawn from a finite <strong><em>alphabet</em></strong> Σ. Examples: Σ = {0, 1}, Σ is the ASCII characters, or Σ = {`A`, `C`, `G`, `T`} for DNA matching. Call the elements of P and T <strong><em>characters</em></strong>.

<a id="b4"></a>

<strong>Output:</strong> All amounts that we have to shift P to match it with characters of T. Say that P <strong><em>occurs with shift</em></strong> s <strong><em>in</em></strong> T if 0 ≤ s ≤ n − m and T\[s +1: s +m\] = P\[1: m\]. (Need s ≤ n − m so that the pattern doesn’t run off the end of the text.) If P occurs with shift s in T, then s is a <strong><em>valid shift</em></strong>; otherwise, s is an <strong><em>invalid shift</em></strong>. We want to find all valid shifts.

<a id="b5"></a>

Example: Σ = {`A`, `C`, `G`, `T`}, T = `GTAACAGTAAACG`, P = `AAC`. \[Leave this example on the board.\] Then P occurs in T with shifts 2 and 9.

<a id="b6"></a>

How long does it take to check whether P occurs in T with a given shift amount? Need to check each character of P against the corresponding position in T, taking Θ(m) time in the worst case. (Assumes that checking each character takes constant time.) Can stop once we find a mismatch, so matching time is O(m) in any case.

<a id="b7"></a>

Some string-matching algorithms require preprocessing, which we’ll account for separately from the matching time.
