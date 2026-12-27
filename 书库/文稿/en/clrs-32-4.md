# ★ 32.4 The Knuth-Morris-Pratt algorithm

原版第 1257–1270 页 · [中文](../zh/clrs-32-4.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 32.4 Knuth-Morris-Pratt算法](../../references/clrs.pdf#page=602)

<a id="b0"></a>

Knuth, Morris, and Pratt developed a linear-time string matching algorithm that avoids computing the transition function <em>δ</em> altogether. Instead, the KMP algorithm uses an auxiliary function <em>π</em>, which it precomputes from the pattern in Θ(<em>m</em>) time and stores in an array <em>π</em>\[1:<em>m</em>\]. The array <em>π</em> allows the algorithm to compute the transition function <em>δ</em> efficiently (in an amortized sense) “on the fly” as needed. Loosely speaking, for any state <em>q</em> = 0, 1, …, <em>m</em> and any character <em>a</em> ∈ Σ, the value <em>π</em>\[<em>q</em>\] contains the information needed to compute <em>δ</em>(<em>q</em>, <em>a</em>) but that does not depend on <em>a</em>. Since the array <em>π</em> has only <em>m</em> entries, whereas <em>δ</em> has Θ(<em>m</em> |Σ|) entries, the KMP algorithm saves a factor of |Σ| in the preprocessing time by computing <em>π</em> rather than <em>δ</em>. Like the procedure FINITE-AUTOMATON-MATCHER, once preprocessing has completed, the KMP algorithm uses Θ(<em>n</em>) matching time.

<a id="b1"></a>

### The prefix function for a pattern

<a id="b2"></a>

The prefix function <em>π</em> for a pattern encapsulates knowledge about how the pattern matches against shifts of itself. The KMP algorithm takes advantage of this information to avoid testing useless shifts in the naive pattern-matching algorithm and to avoid precomputing the full transition function <em>δ</em> for a string-matching automaton.

<a id="b3"></a>

Consider the operation of the naive string matcher. [Figure 32.9](clrs-32-4.md#b13)(a) shows a particular shift <em>s</em> of a template containing the pattern <em>P</em> = `ababaca` against a text <em>T</em>. For this example, <em>q</em> = 5 of the characters have matched successfully, but the 6th pattern character fails to match the corresponding text character. The information that <em>q</em> characters have matched successfully determines the corresponding text characters. Because these <em>q</em> text characters match, certain shifts must be invalid. In the example of the figure, the shift <em>s</em> + 1 is necessarily invalid, since the first pattern character (`a`) would be aligned with a text character that does not match the first pattern character, but does match the second pattern character (`b`). The shift <em>s</em>′ = <em>s</em> + 2 shown in part (b) of the figure, however, aligns the first three pattern characters with three text characters that necessarily match.

<a id="b4"></a>

More generally, suppose that you know that <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\] or, equivalently, that <em>P</em>\[1:<em>q</em>\] = <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>q</em>\]. You want to shift <em>P</em> so that some shorter prefix <em>P</em>\[:<em>k</em>\] of <em>P</em> matches a suffix of <em>T</em>\[:<em>s</em> +<em>q</em>\], if possible. You might have more than one choice for how much to shift, however. In [Figure 32.9](clrs-32-4.md#b13)(b), shifting <em>P</em> by 2 positions works, so that <em>P</em>\[:3\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\], but so does shifting <em>P</em> by 4 positions, so that <em>P</em>\[:1\] ⊐ <em>T</em>\[:<em>s</em> +<em>q</em>\] in [Figure 32.9](clrs-32-4.md#b13)(c). If more than one shift amount works, you should choose the smallest shift amount so that you do not miss any potential matches. Put more precisely, you want to answer this question:

<a id="b5"></a>

> Given that pattern characters <em>P</em>\[1:<em>q</em>\] match text characters <em>T</em>\[<em>s</em> + 1:<em>s</em> + <em>q</em>\] (that is, <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\]), what is the least shift <em>s</em>′ &gt; <em>s</em> such that for some <em>k</em> &lt; <em>q</em>,

<a id="b6"></a>

P\[1 : k\] = T\[s′ + 1 : s′ + k\],  (32.6)

<a id="b7"></a>

> (that is, <em>P</em>\[:<em>k</em>\] ⊐ <em>T</em>\[:<em>s</em>′ + <em>k</em>\]), where <em>s</em>′ + <em>k</em> = <em>s</em> + <em>q</em>?

<a id="b8"></a>

Here’s another way to look at this question. If you know <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>s</em> + <em>q</em>\], then how do you find the longest proper prefix <em>P</em>\[:<em>k</em>\] of <em>P</em>\[:<em>q</em>\] that is also a suffix of <em>T</em>\[:<em>s</em> + <em>q</em>\]? These questions are equivalent because given <em>s</em> and <em>q</em>, requiring <em>s</em>′ + <em>k</em> = <em>s</em> + <em>q</em> means that finding the smallest shift <em>s</em>′ (2 in [Figure 32.9](clrs-32-4.md#b13)(b)) is tantamount to finding the longest prefix length <em>k</em> (3 in [Figure 32.9](clrs-32-4.md#b13)(b)). If you add the difference <em>q</em> – <em>k</em> in the lengths of these prefixes of <em>P</em> to the shift <em>s</em>, you get the new shift <em>s</em>′, so that <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>k</em>). In the best case, <em>k</em> = 0, so that <em>s</em>′ = <em>s</em> + <em>q</em>, immediately ruling out shifts <em>s</em> + 1, <em>s</em> + 2, …, <em>s</em> + <em>q</em> − 1. In any case, at the new shift <em>s</em>′, it is redundant to compare the first <em>k</em> characters of <em>P</em> with the corresponding characters of <em>T</em>, since equation (32.6) guarantees that they match.

<a id="b9"></a>

As [Figure 32.9](clrs-32-4.md#b13)(d) demonstrates, you can precompute the necessary information by comparing the pattern against itself. Since <em>T</em>\[<em>s</em>′ + 1:<em>s</em>′ + <em>k</em>\] is part of the matched portion of the text, it is a suffix of the string <em>P</em>\[:<em>q</em>\]. Therefore, think of equation (32.6) as asking for the greatest <em>k</em> &lt; <em>q</em> such that <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]. Then, the new shift <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>k</em>) is the next potentially valid shift. It will be convenient to store, for each value of <em>q</em>, the number <em>k</em> of matching characters at the new shift <em>s</em>′, rather than storing, say, the amount <em>s</em>′ – <em>s</em> to shift by.

<a id="b10"></a>

Let’s look at the precomputed information a little more formally. For a given pattern <em>P</em>\[1:<em>m</em>\], the <strong><em>prefix function</em></strong> for <em>P</em> is the function <em>π</em> : {1, 2, …, <em>m</em>} → {0, 1, …, <em>m</em> –} such that

> 校注　值域的末项在原页只有 m 和一个减号。因为这里采用真后缀，最大长度为 m − 1。

<a id="b11"></a>

$\pi[q]=\max\{k:k<q\ \text{and}\ P[{:}k]\sqsupset P[{:}q]\}\,.$

<a id="b12"></a>

That is, <em>π</em>\[<em>q</em>\] is the length of the longest prefix of <em>P</em> that is a proper suffix of <em>P</em>\[:<em>q</em>\]. Here is the complete prefix function <em>π</em> for the pattern `ababaca`:

<a id="b13"></a>

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="4"></td><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="6"></td></tr><tr><td colspan="4">s →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th><td colspan="4"></td></tr><tr><td colspan="4"></td><td colspan="5">← <i>q</i> →</td><td colspan="7"></td></tr></tbody></table>

(a)

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="6"></td><td></td><td></td><td></td><td colspan="7"></td></tr><tr><td colspan="6">s′ = s + 2 →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th><td colspan="2"></td></tr><tr><td colspan="6"></td><td colspan="3">← <i>k</i> →</td><td colspan="7"></td></tr></tbody></table>

(b)

<table><tbody><tr><td>b</td><td>a</td><td>c</td><td>b</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>a</td><td>b</td><td>c</td><td>b</td><td>a</td><td>b</td><th scope="row"><i>T</i></th></tr><tr><td colspan="8"></td><td></td><td colspan="7"></td></tr><tr><td colspan="8">s + 4 →</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><th scope="row"><i>P</i></th></tr></tbody></table>

(c)

<table><tbody><tr><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><th scope="row"><i>P[:q]</i></th></tr><tr><td colspan="2"></td><td></td><td></td><td></td><td></td></tr><tr><td colspan="2"></td><td>a</td><td>b</td><td>a</td><th scope="row"><i>P[:k]</i></th></tr></tbody></table>

(d)

<a id="b14"></a>

<strong>[Figure 32.9](clrs-32-4.md#b13)</strong> The prefix function <em>π</em>. <strong>(a)</strong> The pattern <em>P</em> = `ababaca` aligns with a text <em>T</em> so that the first <em>q</em> = 5 characters match. Matching characters, in blue, are connected by blue lines. <strong>(b)</strong> Knowing these particular 5 matched characters (<em>P</em>\[:5\]) suffices to deduce that a shift of <em>s</em> + 1 is invalid, but that a shift of <em>s</em>′ = <em>s</em> + 2 is consistent with everything known about the text and therefore is potentially valid. The prefix <em>P</em>\[:<em>k</em>\], where <em>k</em> = 3, aligns with the text seen so far. <strong>(c)</strong> A shift of <em>s</em> + 4 is also potentially valid, but it leaves only the prefix <em>P</em>\[:1\] aligned with the text seen so far. <strong>(d)</strong> To precompute useful information for such deductions, compare the pattern with itself. Here, the longest prefix of <em>P</em> that is also a proper suffix of <em>P</em>\[:5\] is <em>P</em>\[:3\]. The array <em>π</em> represents this precomputed information, so that <em>π</em>\[5\] = 3. Given that <em>q</em> characters have matched successfully at shift <em>s</em>, the next potentially valid shift is at <em>s</em>′ = <em>s</em> + (<em>q</em> – <em>π</em>\[<em>q</em>\]) as shown in part (b).

<a id="b15"></a>

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P\[i\] | a | b | a | b | a | c | a |
| π\[i\] | 0 | 0 | 1 | 2 | 3 | 0 | 1 |

<a id="b16"></a>

The procedure KMP-MATCHER on the following page gives the Knuth-Morris-Pratt matching algorithm. The procedure follows from FINITE-AUTOMATON-MATCHER for the most part. To compute <em>π</em>, KMP-MATCHER calls the auxiliary procedure COMPUTE-PREFIX-FUNCTION. These two procedures have much in common, because both match a string against the pattern <em>P</em>: KMP-MATCHER matches the text <em>T</em> against <em>P</em>, and COMPUTE-PREFIX-FUNCTION matches <em>P</em> against itself.

<a id="b17"></a>

Next, let’s analyze the running times of these procedures. Then we’ll prove them correct, which will be more complicated.

<a id="b18"></a>

### Running-time analysis

<a id="b19"></a>

The running time of COMPUTE-PREFIX-FUNCTION is Θ(<em>m</em>), which we show by using the aggregate method of amortized analysis (see [Section 16.1](clrs-16-1.md)). The only tricky part is showing that the <strong>while</strong> loop of lines 5–6 executes <em>O</em>(<em>m</em>) times altogether. Starting with some observations about <em>k</em>, we’ll show that it makes at most <em>m</em>–1 iterations. First, line 3 starts <em>k</em> at 0, and the only way that <em>k</em> increases is by the increment operation in line 8, which executes at most once per iteration of the <strong>for</strong> loop of lines 4–9. Thus, the total increase in <em>k</em> is at most <em>m</em>–1. Second, since <em>k</em> &lt; <em>q</em> upon entering the <strong>for</strong> loop and each iteration of the loop increments <em>q</em>, we always have <em>k</em> &lt; <em>q</em>. Therefore, the assignments in lines 2 and 9 ensure that <em>π</em>\[<em>q</em>\] &lt; <em>q</em> for all <em>q</em> = 1, 2, …, <em>m</em>, which means that each iteration of the <strong>while</strong> loop decreases <em>k</em>. Third, <em>k</em> never becomes negative. Putting these facts together, we see that the total decrease in <em>k</em> from the <strong>while</strong> loop is bounded from above by the total increase in <em>k</em> over all iterations of the <strong>for</strong> loop, which is <em>m</em> – 1. Thus, the <strong>while</strong> loop iterates at most <em>m</em> – 1 times in all, and COMPUTE-PREFIX-FUNCTION runs in Θ(<em>m</em>) time.

<a id="b20"></a>

```
KMP-MATCHER(T, P, n, m)
 1  π = COMPUTE-PREFIX-FUNCTION(P, m)
 2  q = 0   // number of characters matched
 3  for i = 1 to n   // scan the text from left to right
 4      while q > 0 and P[q + 1] ≠ T[i]
 5          q = π[q]   // next character does not match
 6      if P[q + 1] == T[i]
 7          q = q + 1   // next character matches
 8      if q == m   // is all of P matched?
 9          print “Pattern occurs with shift” i – m
10          q = π[q]   // look for the next match
```

<a id="b21"></a>

```
COMPUTE-PREFIX-FUNCTION(P, m)
 1  let π[1:m] be a new array
 2  π[1] = 0
 3  k = 0
 4  for q = 2 to m
 5      while k > 0 and P[k + 1] ≠ P[q]
 6          k = π[k]
 7      if P[k + 1] == P[q]
 8          k = k + 1
 9      π[q] = k
10  return π
```

<a id="b22"></a>

[Exercise 32.4-4](clrs-32-4.md#b72) asks you to show, by a similar aggregate analysis, that the matching time of KMP-MATCHER is Θ(<em>n</em>).

<a id="b23"></a>

| <em>i</em> | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| <em>P\[i\]</em> | a | b | a | b | a | c | a |
| <em>π\[i\]</em> | 0 | 0 | 1 | 2 | 3 | 0 | 1 |

(a)

<table><tbody><tr><th scope="row"><i>P</i><sub>5</sub></th><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td colspan="5"></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>3</sub></th><td colspan="2"></td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td colspan="3"></td><td>π[5] = 3</td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>1</sub></th><td colspan="4"></td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td></td><td>π[3] = 1</td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td colspan="8"></td></tr><tr><th scope="row"><i>P</i><sub>0</sub></th><td colspan="4"></td><td>ε</td><td>a</td><td>b</td><td>a</td><td>b</td><td>a</td><td>c</td><td>a</td><td>π[1] = 0</td></tr></tbody></table>

(b)

<a id="b24"></a>

<strong>[Figure 32.10](clrs-32-4.md#b23)</strong> An illustration of [Lemma 32.5](clrs-32-4.md#b30) for the pattern <em>P</em> = `ababaca` and <em>q</em> = 5. <strong>(a)</strong> The <em>π</em> function for the given pattern. Since <em>π</em>\[5\] = 3, <em>π</em>\[3\] = 1, and <em>π</em>\[1\]= 0, iterating <em>π</em> gives <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) = {3, 1, 0}. <strong>(b)</strong> Sliding the template containing the pattern <em>P</em> to the right and noting when some prefix <em>P</em>\[:<em>k</em>\] of <em>P</em> matches up with some proper suffix of <em>P</em>\[:5\]. Matches occur when <em>k</em> = 3, 1, and 0. In the figure, the first row gives <em>P</em>, and the vertical red line is drawn just after <em>P</em>\[:5\]. Successive rows show all the shifts of <em>P</em> that cause some prefix <em>P</em>\[:<em>k</em>\] of <em>P</em> to match some suffix of <em>P</em>\[:5\]. Successfully matched characters are shown in blue. Blue lines connect aligned matching characters. Thus, {<em>k</em> : <em>k</em> &lt; 5 and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:5\]} = {3, 1, 0}. [Lemma 32.5](clrs-32-4.md#b30) claims that <em>π</em><sup>\*</sup>\[<em>q</em>\] = {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} for all <em>q</em>.

<a id="b25"></a>

Compared with FINITE-AUTOMATON-MATCHER, by using <em>π</em> rather than <em>δ</em>, the KMP algorithm reduces the time for preprocessing the pattern from <em>O</em>(<em>m</em> |Σ|) to Θ(<em>m</em>), while keeping the actual matching time bounded by Θ(<em>n</em>).

<a id="b26"></a>

### Correctness of the prefix-function computation

<a id="b27"></a>

We’ll see a little later that the prefix function <em>π</em> helps to simulate the transition function <em>δ</em> in a string-matching automaton. But first, we need to prove that the procedure COMPUTE-PREFIX-FUNCTION does indeed compute the prefix function correctly. Doing so requires finding all prefixes <em>P</em>\[:<em>k</em>\] that are proper suffixes of a given prefix <em>P</em>\[:<em>q</em>\]. The value of <em>π</em>\[<em>q</em>\] gives us the length of the longest such prefix, but the following lemma, illustrated in [Figure 32.10](clrs-32-4.md#b23), shows that iterating the prefix function <em>π</em> generates all the prefixes <em>P</em>\[:<em>k</em>\] that are proper suffixes of <em>P</em>\[:<em>q</em>\]. Let

<a id="b28"></a>

$\pi^*[q]=\{\pi[q],\pi^{(2)}[q],\pi^{(3)}[q],\ldots,\pi^{(t)}[q]\},$

<a id="b29"></a>

where <em>π</em><sup>(<em>i</em>)</sup>\[<em>q</em>\] is defined in terms of functional iteration, so that <em>π</em><sup>(0)</sup>\[<em>q</em>\] = <em>q</em> and <em>π</em><sup>(<em>i</em>)</sup>\[<em>q</em>\] = <em>π</em>\[<em>π</em><sup>(<em>i</em>−1)</sup>\[<em>q</em>\]\] for <em>i</em> ≥ 1 (so that <em>π</em>\[<em>q</em>\] = <em>π</em><sup>(1)</sup>\[<em>q</em>\]), and where the sequence in <em>π</em><sup>\*</sup>\[<em>q</em>\] stops upon reaching <em>π</em><sup>(<em>t</em>)</sup>\[<em>q</em>\] = 0 for some <em>t</em> ≥ 1.

<a id="b30"></a>

> <strong><em>Lemma 32.5 (Prefix-function iteration lemma)</em></strong>

<a id="b31"></a>

Let <em>P</em> be a pattern of length <em>m</em> with prefix function <em>π</em>. Then, for <em>q</em> = 1, 2, …, <em>m</em>, we have <em>π</em><sup>\*</sup>\[<em>q</em>\] = {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}.

<a id="b32"></a>

<strong><em>Proof</em></strong> We first prove that <em>π</em><sup>\*</sup>\[<em>q</em>\] ⊆ {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} or, equivalently,

<a id="b33"></a>

i ∈ π<sup>\*</sup>\[q\] implies P\[: i\] ⊐ P\[: q\].  (32.7)

<a id="b34"></a>

If <em>i</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\], then <em>i</em> = <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\] for some <em>u</em> &gt; 0. We prove equation (32.7) by induction on <em>u</em>. For <em>u</em> = 1, we have <em>i</em> = <em>π</em>\[<em>q</em>\], and the claim follows since <em>i</em> &lt; <em>q</em> and <em>P</em>\[:<em>π</em>\[<em>q</em>\]\] ⊐ <em>P</em>\[:<em>q</em>\] by the definition of <em>π</em>. Now consider some <em>u</em> ≥ 1 such that both <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\] and <em>π</em><sup>(<em>u</em>+1)</sup>\[<em>q</em>\] belong to <em>π</em><sup>\*</sup>\[<em>q</em>\]. Let <em>i</em> = <em>π</em><sup>(<em>u</em>)</sup>\[<em>q</em>\], so that <em>π</em>\[<em>i</em>\] = <em>π</em><sup>(<em>u</em>+1)</sup>\[<em>q</em>\]. The inductive hypothesis is that <em>P</em>\[:<em>i</em>\] ⊐ <em>P</em>\[:<em>q</em>\]. Because the relations &lt; and ⊐ are transitive, we have <em>π</em>\[<em>i</em>\] &lt; <em>i</em> &lt; <em>q</em> and <em>P</em>\[:<em>π</em>\[<em>i</em>\]\] ⊐ <em>P</em>\[:<em>i</em>\] ⊐ <em>P</em>\[:<em>q</em>\], which establishes equation (32.7) for all <em>i</em> in <em>π</em><sup>\*</sup>\[<em>q</em>\]. Therefore, <em>π</em><sup>\*</sup>\[<em>q</em>\] ⊆ {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}.

<a id="b35"></a>

We now prove that {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} ⊆ <em>π</em><sup>\*</sup>\[<em>q</em>\] by contradiction. Suppose to the contrary that the set {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} – <em>π</em><sup>\*</sup>\[<em>q</em>\] is nonempty, and let <em>j</em> be the largest number in the set. Because <em>π</em>\[<em>q</em>\] is the largest value in {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]} and <em>π</em><sup>\*</sup> \[<em>q</em>\] ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\], it must be the case that <em>j</em> &lt; \[<em>q</em>\]. Having established that <em>π</em><sup>\*</sup>\[<em>q</em>\] contains at least one integer greater than <em>j</em>, let <em>j</em>′ denote the smallest such integer. (We can choose <em>j</em>′ = <em>π</em>\[<em>q</em>\] if no other number in <em>π</em><sup>\*</sup>\[<em>q</em>\] is greater than <em>j</em>.) We have <em>P</em>\[:<em>j</em>\] ⊐ <em>P</em>\[:<em>q</em>\] because <em>j</em> ∈ {<em>k</em> : <em>k</em> &lt; <em>q</em> and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em>\]}, and from <em>j</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\] and equation (32.7), we have <em>P</em>\[:<em>j</em>′\] ⊐ <em>P</em>\[:<em>q</em>\]. Thus, <em>P</em>\[:<em>j</em>\] ⊐ <em>P</em>\[:<em>j</em>′\] by [Lemma 32.1](clrs-32.md#b14), and <em>j</em> is the largest value less than <em>j</em>′ with this property. Therefore, we must have <em>π</em>\[<em>j</em>′\] = <em>j</em> and, since <em>j</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\], we must have <em>j</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\] as well. This contradiction proves the lemma. ▪

> 校注　原页在换页处将 π\[q\] 多印了一个星号，紧接着的 j &lt; \[q\] 又漏了 π。由引理 32.5 中 π\*\[q\] 的定义，两式应分别读作 π\[q\] ∈ π\*\[q\] 和 j &lt; π\[q\]。

<a id="b36"></a>

The algorithm COMPUTE-PREFIX-FUNCTION computes <em>π</em>\[<em>q</em>\], in order, for <em>q</em> = 1, 2, …, <em>m</em>. Setting <em>π</em>\[1\] to 0 in line 2 of COMPUTE-PREFIX-FUNCTION is certainly correct, since <em>π</em>\[<em>q</em>\] &lt; <em>q</em> for all <em>q</em>. We’ll use the following lemma and its corollary to prove that COMPUTE-PREFIX-FUNCTION computes <em>π</em>\[<em>q</em>\] correctly for <em>q</em> &gt; 1.

<a id="b37"></a>

> <strong><em>Lemma 32.6</em></strong>

<a id="b38"></a>

Let <em>P</em> be a pattern of length <em>m</em>, and let <em>π</em> be the prefix function for <em>P</em>. For <em>q</em> = 1, 2, …, <em>m</em>, if <em>π</em>\[<em>q</em>\] &gt; 0, then <em>π</em>\[<em>q</em>\] – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\].

<a id="b39"></a>

<strong><em>Proof</em></strong> Let <em>r</em> = <em>π</em>\[<em>q</em>\] &gt; 0, so that <em>r</em> &lt; <em>q</em> and <em>P</em>\[:<em>r</em>\] ⊐ <em>P</em>\[:<em>q</em>\], and thus, <em>r</em> – 1 &lt; <em>q</em> – 1 and <em>P</em>\[:<em>r</em> – 1\] ⊐ <em>P</em>\[:<em>q</em> – 1\] (by dropping the last character from <em>P</em>\[:<em>r</em>\] and <em>P</em>\[:<em>q</em>\], which we can do because <em>r</em> &gt; 0). By [Lemma 32.5](clrs-32-4.md#b30), therefore, <em>r</em> – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]. Thus, we have <em>π</em>\[<em>q</em>\] – 1 = <em>r</em> – 1 ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]. ▪

<a id="b40"></a>

For <em>q</em> = 2, 3, …, <em>m</em>, define the subset <em>E</em><sub><em>q</em>–1</sub> ⊆ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] by

<a id="b41"></a>

<em>E</em><sub><em>q</em>–1</sub> = {<em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\]: <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]} = {<em>k</em> : <em>k</em> &lt; <em>q</em> – 1 and <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em> – 1\] and <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]} (by [Lemma 32.5](clrs-32-4.md#b30)) = {<em>k</em> : <em>k</em> &lt; <em>q</em> – 1 and <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]}.

<a id="b42"></a>

The set <em>E</em><sub><em>q</em>–1</sub> consists of the values <em>k</em> &lt; <em>q</em> – 1 for which <em>P</em>\[:<em>k</em>\] ⊐ <em>P</em>\[:<em>q</em> – 1\] and for which, because <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\], we have <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]. Thus, <em>E</em><sub><em>q</em>–1</sub> consists of those values <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] such that extending <em>P</em>\[:<em>k</em>\] to <em>P</em>\[:<em>k</em> + 1\] produces a proper suffix of <em>P</em>\[:<em>q</em>\].

<a id="b43"></a>

> <strong><em>Corollary 32.7</em></strong>

<a id="b44"></a>

Let <em>P</em> be a pattern of length <em>m</em>, and let <em>π</em> be the prefix function for <em>P</em>. Then, for <em>q</em> = 2, 3, …, <em>m</em>,

<a id="b45"></a>

$$
\pi[q]=\begin{cases}0&\text{if }E_{q-1}=\emptyset,\\1+\max E_{q-1}&\text{if }E_{q-1}\ne\emptyset.\end{cases}
$$

<a id="b46"></a>

<strong><em>Proof</em></strong> If <em>E</em><sub><em>q</em>–1</sub> is empty, there is no <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] (including <em>k</em> = 0) such that extending <em>P</em>\[:<em>k</em>\] to <em>P</em>\[:<em>k</em> + 1\] produces a proper suffix of <em>P</em>\[:<em>q</em>\]. Therefore, <em>π</em>\[<em>q</em>\]= 0.

<a id="b47"></a>

If, instead, <em>E</em><sub><em>q</em>–1</sub> is nonempty, then for each <em>k</em> ∈ <em>E</em><sub><em>q</em>–1</sub>, we have <em>k</em> + 1 &lt; <em>q</em> and <em>P</em>\[:<em>k</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]. Therefore, the definition of <em>π</em>\[<em>q</em>\] gives

<a id="b48"></a>

π\[q\] ≥ 1 + max E<sub>q−1</sub>.  (32.8)

<a id="b49"></a>

Note that <em>π</em>\[<em>q</em>\] &gt; 0. Let <em>r</em> = <em>π</em>\[<em>q</em>\] – 1, so that <em>r</em> + 1 = <em>π</em>\[<em>q</em>\] &gt; 0, and therefore <em>P</em>\[:<em>r</em> + 1\] ⊐ <em>P</em>\[:<em>q</em>\]. If a nonempty string is a suffix of another, then the two strings must have the same last character. Since <em>r</em> + 1 &gt; 0, the prefix <em>P</em>\[:<em>r</em> + 1\] is nonempty, and so <em>P</em>\[<em>r</em> + 1\] = <em>P</em>\[<em>q</em>\]. Furthermore, <em>r</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] by [Lemma 32.6](clrs-32-4.md#b37). Therefore, <em>r</em> ∈ <em>E</em><sub><em>q</em>–1</sub>, and so <em>π</em>\[<em>q</em>\] – 1 = <em>r</em> ≤ max <em>E</em><sub><em>q</em>–1</sub> or, equivalently,

<a id="b50"></a>

π\[q\] ≤ 1 + max E<sub>q−1</sub>.  (32.9)

<a id="b51"></a>

Combining equations (32.8) and (32.9) completes the proof. ▪

<a id="b52"></a>

We now finish the proof that COMPUTE-PREFIX-FUNCTION computes <em>π</em> correctly. The key is to combine the definition of <em>E</em><sub><em>q</em>–1</sub> with the statement of [Corollary 32.7](clrs-32-4.md#b43), so that <em>π</em>\[<em>q</em>\] equals 1 plus the greatest value of <em>k</em> in <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] such that <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]. First, in COMPUTE-PREFIX-FUNCTION, <em>k</em> = <em>π</em>\[<em>q</em> – 1\] at the start of each iteration of the <strong>for</strong> loop of lines 4–9. This condition is enforced by lines 2 and 3 when the loop is first entered, and it remains true in each successive iteration because of line 9. Lines 5–8 adjust <em>k</em> so that it becomes the correct value of <em>π</em>\[<em>q</em>\]. The <strong>while</strong> loop of lines 5–6 searches through all values <em>k</em> ∈ <em>π</em><sup>\*</sup>\[<em>q</em> – 1\] in decreasing order to find the value of <em>π</em>\[<em>q</em>\]. The loop terminates either because <em>k</em> reaches 0 or <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\]. Because the “and” operator short-circuits, if the loop terminates because <em>P</em>\[<em>k</em> + 1\] = <em>P</em>\[<em>q</em>\], then <em>k</em> must have also been positive, and so <em>k</em> is the greatest value in <em>E</em><sub><em>q</em>–1</sub>.

<a id="b53"></a>

In this case, lines 7–9 set <em>π</em>\[<em>q</em>\] to <em>k</em> + 1, according to [Corollary 32.7](clrs-32-4.md#b43). If, instead, the <strong>while</strong> loop terminates because <em>k</em> = 0, then there are two possibilities. If <em>P</em>\[1\] = <em>P</em>\[<em>q</em>\], then <em>E</em><sub><em>q</em>–1</sub> = {0}, and lines 7–9 set both <em>k</em> and <em>π</em>\[<em>q</em>\] to 1. If <em>k</em> = 0 and <em>P</em>\[1\] ≠ <em>P</em>\[<em>q</em>\], however, then <em>E</em><sub><em>q</em>–1</sub> = ø;. In this case, line 9 sets <em>π</em>\[<em>q</em>\] to 0, again according to [Corollary 32.7](clrs-32-4.md#b43), which completes the proof of the correctness of COMPUTE-PREFIX-FUNCTION.

<a id="b54"></a>

### Correctness of the Knuth-Morris-Pratt algorithm

<a id="b55"></a>

You can think of the procedure KMP-MATCHER as a reimplemented version of the procedure FINITE-AUTOMATON-MATCHER, but using the prefix function <em>π</em> to compute state transitions. Specifically, we’ll prove that in the <em>i</em>th iteration of the <strong>for</strong> loops of both KMP-MATCHER and FINITE-AUTOMATON-MATCHER, the state <em>q</em> has the same value upon testing for equality with <em>m</em> (at line 8 in KMP-MATCHER and at line 4 in FINITE-AUTOMATON-MATCHER). Once we have argued that KMP-MATCHER simulates the behavior of FINITE-AUTOMATON-MATCHER, the correctness of KMP-MATCHER follows from the correctness of FINITE-AUTOMATON-MATCHER (though we’ll see a little later why line 10 in KMP-MATCHER is necessary).

<a id="b56"></a>

Before formally proving that KMP-MATCHER correctly simulates FINITE-AUTOMATON-MATCHER, let’s take a moment to understand how the prefix function <em>π</em> replaces the <em>δ</em> transition function. Recall that when a string-matching automaton is in state <em>q</em> and it scans a character <em>a</em> = <em>T</em>\[<em>i</em>\], it moves to a new state <em>δ</em>(<em>q</em>, <em>a</em>). If <em>a</em> = <em>P</em>\[<em>q</em> + 1\], so that <em>a</em> continues to match the pattern, then the state number is incremented: <em>δ</em>(<em>q</em>, <em>a</em>) = <em>q</em> + 1. Otherwise, <em>a</em> ≠ <em>P</em>\[<em>q</em> + 1\], so that <em>a</em> does not continue to match the pattern, and the state number does not increase: 0 ≤ <em>δ</em>(<em>q</em>, <em>a</em>) ≤ <em>q</em>. In the first case, when <em>a</em> continues to match, KMP-MATCHER moves to state <em>q</em> + 1 without referring to the <em>π</em> function: the <strong>while</strong> loop test in line 4 immediately comes up false, the test in line 6 comes up true, and line 7 increments <em>q</em>.

<a id="b57"></a>

The <em>π</em> function comes into play when the character <em>a</em> does not continue to match the pattern, so that the new state <em>δ</em>(<em>q</em>, <em>a</em>) is either <em>q</em> or to the left of <em>q</em> along the spine of the automaton. The <strong>while</strong> loop of lines 4–5 in KMP-MATCHER iterates through the states in <em>π</em><sup>\*</sup>\[<em>q</em>\], stopping either when it arrives in a state, say <em>q</em>′, such that <em>a</em> matches <em>P</em>\[<em>q</em>′ + 1\] or <em>q</em>′ has gone all the way down to 0. If <em>a</em> matches <em>P</em>\[<em>q</em>′ + 1\], then line 7 sets the new state to <em>q</em>′+1, which should equal <em>δ</em>(<em>q</em>, <em>a</em>) for the simulation to work correctly. In other words, the new state <em>δ</em>(<em>q</em>, <em>a</em>) should be either state 0 or a state numbered 1 more than some state in <em>π</em><sup>\*</sup>\[<em>q</em>\].

<a id="b58"></a>

Let’s look at the example in [Figures 32.6](clrs-32-3.md#b18) and [32.10](clrs-32-4.md#b23), which are for the pattern <em>P</em> = `ababaca`. Suppose that the automaton is in state <em>q</em> = 5, having matched `ababa`. The states in <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4) are, in descending order, 3, 1, and 0. If the next character scanned is `c`, then you can see that the automaton moves to state <em>δ</em>(5, `c`) = 6 in both FINITE-AUTOMATON-MATCHER (line 3) and KMP-MATCHER (line 7). Now suppose that the next character scanned is instead `b`, so that the automaton should move to state <em>δ</em>(5, `b`) = 4. The <strong>while</strong> loop in KMP-MATCHER exits after executing line 5 once, and the automaton arrives in state <em>q</em>′ = <em>π</em>\[5\] = 3. Since <em>P</em>\[<em>q</em>′ + 1\] = <em>P</em>\[4\] = `b`, the test in line 6 comes up true, and the automaton moves to the new state <em>q</em>′ + 1 = 4 = <em>δ</em>(5, `b`). Finally, suppose that the next character scanned is instead `a`, so that the automaton should move to state <em>δ</em>(5, `a`) = 1. The first three times that the test in line 4 executes, the test comes up true. The first time finds that <em>P</em>\[6\] = `c` ≠ `a`, and the automaton moves to state <em>π</em>\[5\] = 3 (the first state in <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4)). The second time finds that <em>P</em>\[4\] = `b` ≠ `a`, and the automaton moves to state <em>π</em>\[3\] = 1 (the second state in <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4)). The third time finds that <em>P</em>\[2\] = `b` ≠ `a`, and the automaton moves to state <em>π</em>\[1\] = 0 (the last state in <em>π</em><sup>\*</sup>[\[5\]](clrs-bibliography.md#b4)). The <strong>while</strong> loop exits once it arrives in state <em>q</em>′ = 0. Now line 6 finds that <em>P</em>\[<em>q</em>′ + 1\] = <em>P</em>\[1\] = `a`, and line 7 moves the automaton to the new state <em>q</em>′ + 1 = 1 = <em>δ</em>(5, `a`).

<a id="b59"></a>

Thus, the intuition is that KMP-MATCHER iterates through the states in <em>π</em><sup>\*</sup>\[<em>q</em>\] in decreasing order, stopping at some state <em>q</em>′ and then possibly moving to state <em>q</em>′+1. Although that might seem like a lot of work just to simulate computing <em>δ</em>(<em>q</em>, <em>a</em>), bear in mind that asymptotically, KMP-MATCHER is no slower than FINITE-AUTOMATON-MATCHER.

<a id="b60"></a>

We are now ready to formally prove the correctness of the Knuth-Morris-Pratt algorithm. By [Theorem 32.4](clrs-32-3.md#b46), we have that <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\]) after each time line 3 of FINITE-AUTOMATON-MATCHER executes. Therefore, it suffices to show that the same property holds with regard to the <strong>for</strong> loop in KMP-MATCHER. The proof proceeds by induction on the number of loop iterations. Initially, both procedures set <em>q</em> to 0 as they enter their respective <strong>for</strong> loops for the first time. Consider iteration <em>i</em> of the <strong>for</strong> loop in KMP-MATCHER. By the inductive hypothesis, the state number <em>q</em> equals <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]) at the start of the loop iteration. We need to show that when line 8 is reached, the new value of <em>q</em> is <em>σ</em>(<em>T</em>\[:<em>i</em>\]). (Again, we’ll handle line 10 separately.)

<a id="b61"></a>

Considering <em>q</em> to be the state number at the start of the <strong>for</strong> loop iteration, when KMP-MATCHER considers the character <em>T</em>\[<em>i</em>\], the longest prefix of <em>P</em> that is a suffix of <em>T</em>\[:<em>i</em>\] is either <em>P</em>\[:<em>q</em> + 1\] (if <em>P</em>\[<em>q</em> + 1\] = <em>T</em>\[<em>i</em>\]) or some prefix (not necessarily proper, and possibly empty) of <em>P</em>\[:<em>q</em>\]. We consider separately the three cases in which <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = 0, <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>q</em> + 1, and 0 &lt; <em>σ</em>(<em>T</em>\[:<em>i</em>\]) ≤ <em>q</em>.

<a id="b62"></a>

- If <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = 0, then <em>P</em>\[:0\] = <em>ϵ</em> is the only prefix of <em>P</em> that is a suffix of <em>T</em>\[:<em>i</em>\]. The <strong>while</strong> loop of lines 4–5 iterates through each value <em>q</em>′ in <em>π</em><sup>\*</sup>\[<em>q</em>\], but although <em>P</em>\[:<em>q</em>′\] ⊐ <em>P</em>\[:<em>q</em>\] ⊐ <em>T</em>\[:<em>i</em> – 1\] for every <em>q</em>′ ∈ <em>π</em><sup>\*</sup>\[<em>q</em>\] (because &lt; are ⊐ are transitive relations), the loop never finds a <em>q</em>′ such that <em>P</em>\[<em>q</em>′ + 1\] = <em>T</em>\[<em>i</em>\]. The loop terminates when <em>q</em> reaches 0, and of course line 7 does not execute. Therefore, <em>q</em> = 0 at line 8, so that now <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em>\]).

<a id="b63"></a>

- If <em>σ</em>(<em>T</em>\[:<em>i</em>\]) = <em>q</em>+1, then <em>P</em>\[<em>q</em>+1\] = <em>T</em>\[<em>i</em>\], and the <strong>while</strong> loop test in line 4 fails the first time through. Line 7 executes, incrementing the state number to <em>q</em> + 1, which equals <em>σ</em>(<em>T</em>\[:<em>i</em>\]).

<a id="b64"></a>

- If 0 &lt; <em>σ</em>(<em>T</em>\[:<em>i</em>\]) ≤ <em>q</em>′, then the <strong>while</strong> loop of lines 4–5 iterates at least once, checking in decreasing order each value in <em>π</em><sup>\*</sup>\[<em>q</em>\] until it stops at some <em>q</em>′ &lt; <em>q</em>. Thus, <em>P</em>\[:<em>q</em>′\] is the longest prefix of <em>P</em>\[:<em>q</em>\] for which <em>P</em>\[<em>q</em>′ + 1\] = <em>T</em>\[<em>i</em>\], so that when the <strong>while</strong> loop terminates, <em>q</em>′ + 1 = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\]). Since <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]), [Lemma 32.3](clrs-32-3.md#b42) implies that <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]<em>T</em>\[<em>i</em>\]) = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\]). Thus we have

<a id="b65"></a>

<em>q</em>′ + 1 = <em>σ</em>(<em>P</em>\[:<em>q</em>\]<em>T</em>\[<em>i</em>\])<br>= <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]<em>T</em>\[<em>i</em>\])<br>= <em>σ</em>(<em>T</em>\[:<em>i</em>\])

<a id="b66"></a>

when the <strong>while</strong> loop terminates. After line 7 increments <em>q</em>, the new state number <em>q</em> equals <em>σ</em>(<em>T</em>\[:<em>i</em>\]).

<a id="b67"></a>

Line 10 is necessary in KMP-MATCHER, because otherwise, line 4 might try to reference <em>P</em>\[<em>m</em> + 1\] after finding an occurrence of <em>P</em>. (The argument that <em>q</em> = <em>σ</em>(<em>T</em>\[:<em>i</em> – 1\]) upon the next execution of line 4 remains valid by the hint given in [Exercise 32.4-8](clrs-32-4.md#b78): that <em>δ</em>(<em>m</em>, <em>a</em>) = <em>δ</em>(<em>π</em>\[<em>m</em>\], <em>a</em>) or, equivalently, <em>σ</em>(<em>Pa</em>) = <em>σ</em>(<em>P</em>\[:<em>π</em>\[<em>m</em>\]\]<em>a</em>) for any <em>a</em> ∈ Σ.) The remaining argument for the correctness of the Knuth-Morris-Pratt algorithm follows from the correctness of FINITE-AUTOMATON-MATCHER, since we have shown that KMP-MATCHER simulates the behavior of FINITE-AUTOMATON-MATCHER.

<a id="b68"></a>

### Exercises

<a id="b69"></a>

<strong>32.4-1</strong> Compute the prefix function <em>π</em> for the pattern `ababbabbabbababbabb`.

<a id="b70"></a>

<strong>32.4-2</strong> Give an upper bound on the size of <em>π</em><sup>\*</sup>\[<em>q</em>\] as a function of <em>q</em>. Give an example to show that your bound is tight.

<a id="b71"></a>

<strong>32.4-3</strong> Explain how to determine the occurrences of pattern <em>P</em> in the text <em>T</em> by examining the <em>π</em> function for the string <em>PT</em> (the string of length <em>m</em>+<em>n</em> that is the concatenation of <em>P</em> and <em>T</em>).

<a id="b72"></a>

<strong>32.4-4</strong> Use an aggregate analysis to show that the running time of KMP-MATCHER is Θ(<em>n</em>).

<a id="b73"></a>

<strong>32.4-5</strong> Use a potential function to show that the running time of KMP-MATCHER is Θ(<em>n</em>).

<a id="b74"></a>

<strong>32.4-6</strong> Show how to improve KMP-MATCHER by replacing the occurrence of <em>π</em> in line 5 (but not line 10) by <em>π</em>′, where <em>π</em>′ is defined recursively for <em>q</em> = 1, 2, …, <em>m</em> – 1 by the equation

<a id="b75"></a>

$$
\pi'[q]=\begin{cases}0&\text{if }\pi[q]=0,\\\pi'[\pi[q]]&\text{if }\pi[q]\ne0\text{ and }P[\pi[q]+1]=P[q+1],\\\pi[q]&\text{if }\pi[q]\ne0\text{ and }P[\pi[q]+1]\ne P[q+1].\end{cases}
$$

<a id="b76"></a>

Explain why the modified algorithm is correct, and explain in what sense this change constitutes an improvement.

<a id="b77"></a>

<strong>32.4-7</strong> Give a linear-time algorithm to determine whether a text <em>T</em> is a cyclic rotation of another string <em>T</em>′. For example, `braze` and `zebra` are cyclic rotations of each other.

<a id="b78"></a>

<strong>★ 32.4-8</strong> Give an <em>O</em>(<em>m</em> |Σ|)-time algorithm for computing the transition function <em>δ</em> for the string-matching automaton corresponding to a given pattern <em>P</em>. (<em>Hint:</em> Prove that <em>δ</em>(<em>q</em>, <em>a</em>) = <em>δ</em>(<em>π</em>\[<em>q</em>\], <em>a</em>) if <em>q</em> = <em>m</em> or <em>P</em>\[<em>q</em> + 1\] ≠ <em>a</em>.)
