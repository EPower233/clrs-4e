# 5.3 Randomized algorithms

Source pages 194–202 · [中文](../zh/clrs-5-3.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-5-3.md#b0) · [Manual](clrs-sup-2-l-5-3.md#b0)

参校 · 中文第 3 版 · 5.3 随机算法 · 第 83 页

<a id="b0"></a>

In the previous section, we showed how knowing a distribution on the inputs can help us to analyze the average-case behavior of an algorithm. What if you do not know the distribution? Then you cannot perform an average-case analysis. As mentioned in [Section 5.1](clrs-5-1.md), however, you might be able to use a randomized algorithm.

<a id="b1"></a>

For a problem such as the hiring problem, in which it is helpful to assume that all permutations of the input are equally likely, a probabilistic analysis can guide us when developing a randomized algorithm. Instead of <em>assuming</em> a distribution of inputs, we <em>impose</em> a distribution. In particular, before running the algorithm, let’s randomly permute the candidates in order to enforce the property that every permutation is equally likely. Although we have modified the algorithm, we still expect to hire a new office assistant approximately ln <em>n</em> times. But now we expect this to be the case for <em>any</em> input, rather than for inputs drawn from a particular distribution.

<a id="b2"></a>

Let us further explore the distinction between probabilistic analysis and randomized algorithms. In [Section 5.2](clrs-5-2.md), we claimed that, assuming that the candidates arrive in a random order, the expected number of times you hire a new office assistant is about ln <em>n</em>. This algorithm is deterministic: for any particular input, the number of times a new office assistant is hired is always the same. Furthermore, the number of times you hire a new office assistant differs for different inputs, and it depends on the ranks of the various candidates. Since this number depends only on the ranks of the candidates, to represent a particular input, we can just list, in order, the ranks 〈<em>rank</em>(1), <em>rank</em>(2), … , <em>rank</em>(<em>n</em>)〉 of the candidates. Given the rank list <em>A</em><sub>1</sub> = 〈1, 2, 3, 4, 5, 6, 7, 8, 9, 10〉, a new office assistant is always hired 10 times, since each successive candidate is better than the previous one, and lines 5–6 of HIRE-ASSISTANT are executed in each iteration. Given the list of ranks <em>A</em><sub>2</sub> = 〈10, 9, 8, 7, 6, 5, 4, 3, 2, 1〉, a new office assistant is hired only once, in the first iteration. Given a list of ranks <em>A</em><sub>3</sub> = 〈5, 2, 1, 8, 4, 7, 10, 9, 3, 6〉, a new office assistant is hired three times, upon interviewing the candidates with ranks 5, 8, and 10. Recalling that the cost of our algorithm depends on how many times you hire a new office assistant, we see that there are expensive inputs such as <em>A</em><sub>1</sub>, inexpensive inputs such as <em>A</em><sub>2</sub>, and moderately expensive inputs such as <em>A</em><sub>3</sub>.

<a id="b3"></a>

Consider, on the other hand, the randomized algorithm that first permutes the list of candidates and then determines the best candidate. In this case, we randomize in the algorithm, not in the input distribution. Given a particular input, say <em>A</em><sub>3</sub> above, we cannot say how many times the maximum is updated, because this quantity differs with each run of the algorithm. The first time you run the algorithm on <em>A</em><sub>3</sub>, it might produce the permutation <em>A</em><sub>1</sub> and perform 10 updates. But the second time you run the algorithm, it might produce the permutation <em>A</em><sub>2</sub> and perform only one update. The third time you run the algorithm, it might perform some other number of updates. Each time you run the algorithm, its execution depends on the random choices made and is likely to differ from the previous execution of the algorithm. For this algorithm and many other randomized algorithms, <em>no particular input elicits its worst-case behavior</em>. Even your worst enemy cannot produce a bad input array, since the random permutation makes the input order irrelevant. The randomized algorithm performs badly only if the random-number generator produces an “unlucky” permutation.

<a id="b4"></a>

For the hiring problem, the only change needed in the code is to randomly permute the array, as done in the RANDOMIZED-HIRE-ASSISTANT procedure. This simple change creates a randomized algorithm whose performance matches that obtained by assuming that the candidates were presented in a random order.

<a id="b5"></a>

```
RANDOMIZED-HIRE-ASSISTANT(n)
1  randomly permute the list of candidates
2  HIRE-ASSISTANT(n)
```

<a id="b6"></a>

> <strong><em>Lemma 5.3</em></strong>

<a id="b7"></a>

The expected hiring cost of the procedure RANDOMIZED-HIRE-ASSISTANT is <em>O</em>(<em>c</em><sub><em>h</em></sub> ln <em>n</em>).

<a id="b8"></a>

<strong><em>Proof</em></strong> Permuting the input array achieves a situation identical to that of the probabilistic analysis of HIRE-ASSISTANT in [Section 5.2](clrs-5-2.md). ▪

<a id="b9"></a>

By carefully comparing [Lemmas 5.2](clrs-5-2.md#b35) and [5.3](clrs-5-3.md#b6), you can see the difference between probabilistic analysis and randomized algorithms. [Lemma 5.2](clrs-5-2.md#b35) makes an assumption about the input. [Lemma 5.3](clrs-5-3.md#b6) makes no such assumption, although randomizing the input takes some additional time. To remain consistent with our terminology, we couched [Lemma 5.2](clrs-5-2.md#b35) in terms of the average-case hiring cost and [Lemma 5.3](clrs-5-3.md#b6) in terms of the expected hiring cost. In the remainder of this section, we discuss some issues involved in randomly permuting inputs.

<a id="b10"></a>

### Randomly permuting arrays

<a id="b11"></a>

Many randomized algorithms randomize the input by permuting a given input array. We’ll see elsewhere in this book other ways to randomize an algorithm, but now, let’s see how we can randomly permute an array of <em>n</em> elements. The goal is to produce a <strong><em>uniform random permutation</em></strong>, that is, a permutation that is as likely as any other permutation. Since there are <em>n</em>! possible permutations, we want the probability that any particular permutation is produced to be 1/<em>n</em>!.

<a id="b12"></a>

You might think that to prove that a permutation is a uniform random permutation, it suffices to show that, for each element <em>A</em>\[<em>i</em>\], the probability that the element winds up in position <em>j</em> is 1/<em>n</em>. [Exercise 5.3-4](clrs-5-3.md#b36) shows that this weaker condition is, in fact, insufficient.

<a id="b13"></a>

Our method to generate a random permutation permutes the array <strong><em>in place</em></strong>: at most a constant number of elements of the input array are ever stored outside the array. The procedure RANDOMLY-PERMUTE permutes an array <em>A</em>\[1 : <em>n</em>\] in place in Θ(<em>n</em>) time. In its <em>i</em>th iteration, it chooses the element <em>A</em>\[<em>i</em>\] randomly from among elements <em>A</em>\[<em>i</em>\] through <em>A</em>\[<em>n</em>\]. After the <em>i</em>th iteration, <em>A</em>\[<em>i</em>\] is never altered.

<a id="b14"></a>

```
RANDOMLY-PERMUTE(A, n)
1  for i = 1 to n
2      swap A[i] with A[RANDOM(i, n)]
```

<a id="b15"></a>

We use a loop invariant to show that procedure RANDOMLY-PERMUTE produces a uniform random permutation. A <strong><em>k-permutation</em></strong> on a set of <em>n</em> elements is a sequence containing <em>k</em> of the <em>n</em> elements, with no repetitions. (See page 1180 in [Appendix C](clrs-c.md).) There are <em>n</em>!/(<em>n</em> – <em>k</em>)! such possible <em>k</em>-permutations.

<a id="b16"></a>

> <strong><em>Lemma 5.4</em></strong>

<a id="b17"></a>

Procedure RANDOMLY-PERMUTE computes a uniform random permutation.

<a id="b18"></a>

<strong><em>Proof</em></strong> We use the following loop invariant:

<a id="b19"></a>

> Just prior to the <em>i</em>th iteration of the <strong>for</strong> loop of lines 1–2, for each possible (<em>i</em> – 1)-permutation of the <em>n</em> elements, the subarray <em>A</em>\[1 : <em>i</em> – 1\] contains this (<em>i</em> – 1)-permutation with probability (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!.

<a id="b20"></a>

We need to show that this invariant is true prior to the first loop iteration, that each iteration of the loop maintains the invariant, that the loop terminates, and that the invariant provides a useful property to show correctness when the loop terminates.

<a id="b21"></a>

<strong>Initialization:</strong> Consider the situation just before the first loop iteration, so that <em>i</em> = 1. The loop invariant says that for each possible 0-permutation, the subarray <em>A</em>\[1 : 0\] contains this 0-permutation with probability (<em>n</em> – <em>i</em> + 1)!/<em>n</em>! = <em>n</em>!/<em>n</em>! = 1. The subarray <em>A</em>\[1 : 0\] is an empty subarray, and a 0-permutation has no elements. Thus, <em>A</em>\[1 : 0\] contains any 0-permutation with probability 1, and the loop invariant holds prior to the first iteration.

<a id="b22"></a>

<strong>Maintenance:</strong> By the loop invariant, we assume that just before the <em>i</em>th iteration, each possible (<em>i</em> – 1)-permutation appears in the subarray <em>A</em>\[1 : <em>i</em> – 1\] with probability (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!. We shall show that after the <em>i</em>th iteration, each possible <em>i</em>-permutation appears in the subarray <em>A</em>\[1 : <em>i</em>\] with probability (<em>n</em> – <em>i</em>)!/<em>n</em>!. Incrementing <em>i</em> for the next iteration then maintains the loop invariant.

<a id="b23"></a>

Let us examine the <em>i</em>th iteration. Consider a particular <em>i</em>-permutation, and denote the elements in it by 〈<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>i</em></sub>〉. This permutation consists of an (<em>i</em> – 1)-permutation 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em>–1</sub>〉 followed by the value <em>x</em><sub><em>i</em></sub> that the algorithm places in <em>A</em>\[<em>i</em>\]. Let <em>E</em><sub>1</sub> denote the event in which the first <em>i</em> – 1 iterations have created the particular (<em>i</em> – 1)-permutation 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em>–1</sub>〉 in <em>A</em>\[1 : <em>i</em> – 1\]. By the loop invariant, Pr {<em>E</em><sub>1</sub>} = (<em>n</em> – <em>i</em> + 1)!/<em>n</em>!. Let <em>E</em><sub>2</sub> be the event that the <em>i</em>th iteration puts <em>x</em><sub><em>i</em></sub> in position <em>A</em>\[<em>i</em>\]. The <em>i</em>-permutation 〈<em>x</em><sub>1</sub>, … , <em>x</em><sub><em>i</em></sub>〉 appears in <em>A</em>\[1 : <em>i</em>\] precisely when both <em>E</em><sub>1</sub> and <em>E</em><sub>2</sub> occur, and so we wish to compute Pr {<em>E</em><sub>2</sub> ∩ <em>E</em><sub>1</sub>}. Using equation (C.16) on page 1187, we have

<a id="b24"></a>

$$
\Pr  \{ E_{2} ∩ E_{1}\}  = \Pr  \{ E_{2} | E_{1}\}  \Pr  \{ E_{1}\} .
$$

<a id="b25"></a>

The probability Pr {<em>E</em><sub>2</sub> | <em>E</em><sub>1</sub>} equals 1/(<em>n</em> – <em>i</em> + 1) because in line 2 the algorithm chooses <em>x</em><sub><em>i</em></sub> randomly from the <em>n</em> – <em>i</em> + 1 values in positions <em>A</em>\[<em>i</em> : <em>n</em>\]. Thus, we have

<a id="b26"></a>

$$
\begin{aligned}\Pr\{E_2\cap E_1\}&=\Pr\{E_2\mid E_1\}\Pr\{E_1\}\\&=\frac1{n-i+1}\cdot\frac{(n-i+1)!}{n!}\\&=\frac{(n-i)!}{n!}\,.\end{aligned}
$$

<a id="b27"></a>

<strong>Termination:</strong> The loop terminates, since it is a <strong>for</strong> loop iterating <em>n</em> times. At termination, <em>i</em> = <em>n</em> + 1, and we have that the subarray <em>A</em>\[1 : <em>n</em>\] is a given <em>n</em>-permutation with probability (<em>n</em> – (<em>n</em> + 1) + 1)!/<em>n</em>! = 0!/<em>n</em>! = 1/<em>n</em>!.

<a id="b28"></a>

Thus, RANDOMLY-PERMUTE produces a uniform random permutation. ▪

<a id="b29"></a>

A randomized algorithm is often the simplest and most efficient way to solve a problem.

<a id="b30"></a>

### Exercises

<a id="b31"></a>

<strong>5.3-1</strong> Professor Marceau objects to the loop invariant used in the proof of [Lemma 5.4](clrs-5-3.md#b16). He questions whether it holds prior to the first iteration. He reasons that we could just as easily declare that an empty subarray contains no 0-permutations. Therefore, the probability that an empty subarray contains a 0-permutation should be 0, thus invalidating the loop invariant prior to the first iteration. Rewrite the procedure RANDOMLY-PERMUTE so that its associated loop invariant applies to a nonempty subarray prior to the first iteration, and modify the proof of [Lemma 5.4](clrs-5-3.md#b16) for your procedure.

[Solution](clrs-sup-3-s-5-3-1.md#b0) · [Manual](clrs-sup-2-s-5-3-1.md#b0)

<a id="b32"></a>

<strong>5.3-2</strong> Professor Kelp decides to write a procedure that produces at random any permutation except the <strong><em>identity permutation</em></strong>, in which every element ends up where it started. He proposes the procedure PERMUTE-WITHOUT-IDENTITY. Does this procedure do what Professor Kelp intends?

[Solution](clrs-sup-3-s-5-3-2.md#b0) · [Manual](clrs-sup-2-s-5-3-2.md#b0)

<a id="b33"></a>

```
PERMUTE-WITHOUT-IDENTITY(A, n)
1  for i = 1 to n – 1
2      swap A[i] with A[RANDOM(i + 1, n)]
```

<a id="b34"></a>

<strong>5.3-3</strong> Consider the [PERMUTE-WITH-ALL](clrs-5-3.md#b35) procedure, which instead of swapping element <em>A</em>\[<em>i</em>\] with a random element from the subarray <em>A</em>\[<em>i</em> : <em>n</em>\], swaps it with a random element from anywhere in the array. Does PERMUTE-WITH-ALL produce a uniform random permutation? Why or why not?

[Solution](clrs-sup-3-s-5-3-3.md#b0) · [Manual](clrs-sup-2-s-5-3-3.md#b0)

<a id="b35"></a>

```
PERMUTE-WITH-ALL(A, n)
1  for i = 1 to n
2      swap A[i] with A[RANDOM(1, n)]
```

<a id="b36"></a>

<strong>5.3-4</strong> Professor Knievel suggests the procedure PERMUTE-BY-CYCLE to generate a uniform random permutation. Show that each element <em>A</em>\[<em>i</em>\] has a 1/<em>n</em> probability of winding up in any particular position in <em>B</em>. Then show that Professor Knievel is mistaken by showing that the resulting permutation is not uniformly random.

[Solution](clrs-sup-3-s-5-3-4.md#b0) · [Manual](clrs-sup-2-s-5-3-4.md#b0)

<a id="b37"></a>

```
PERMUTE-BY-CYCLE(A, n)
1  let B[1 : n] be a new array
2  offset = RANDOM(1, n)
3  for i = 1 to n
4      dest = i + offset
5      if dest > n
6          dest = dest – n
7      B[dest] = A[i]
8  return B
```

<a id="b38"></a>

<strong>5.3-5</strong> Professor Gallup wants to create a <strong><em>random sample</em></strong> of the set {1, 2, 3, … , <em>n</em>}, that is, an <em>m</em>-element subset <em>S</em>, where 0 ≤ <em>m</em> ≤ <em>n</em>, such that each <em>m</em>-subset is equally likely to be created. One way is to set <em>A</em>\[<em>i</em>\] = <em>i</em>, for <em>i</em> = 1, 2, 3, … , <em>n</em>, call RANDOMLY-PERMUTE(<em>A</em>), and then take just the first <em>m</em> array elements. This method makes <em>n</em> calls to the RANDOM procedure. In Professor Gallup’s application, <em>n</em> is much larger than <em>m</em>, and so the professor wants to create a random sample with fewer calls to RANDOM.

[Solution](clrs-sup-3-s-5-3-5.md#b0) · [Manual](clrs-sup-2-s-5-3-5.md#b0)

<a id="b39"></a>

```
RANDOM-SAMPLE(m, n)
1  S = ∅
2  for k = n – m + 1 to n   // iterates m times
3      i = RANDOM(1, k)
4      if i ∈ S
5          S = S ⋃ {k}
6      else S = S ⋃ {i}
7  return S
```

<a id="b40"></a>

Show that the procedure [RANDOM-SAMPLE](clrs-5-3.md#b39) returns a random <em>m</em>-subset <em>S</em> of {1, 2, 3, … , <em>n</em>}, in which each <em>m</em>-subset is equally likely, while making only <em>m</em> calls to RANDOM.
