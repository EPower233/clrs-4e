# Randomized algorithms

Source pages 109–112 · [中文](../zh/clrs-sup-2-l-5-3.md) · [目录](../目录.md)

[Textbook](clrs-5-3.md#b0)

<a id="b0"></a>

Instead of assuming a distribution of the inputs, impose a distribution.

<a id="b1"></a>

### The hiring problem

<a id="b2"></a>

For the hiring problem, the algorithm is deterministic:

<a id="b3"></a>

- For any given input, the number of times you hire a new office assistant will always be the same.

<a id="b4"></a>

- The number of times you hire a new office assistant depends only on the input.

<a id="b5"></a>

- In fact, it depends only on the ordering of the candidates’ ranks that it is given.

<a id="b6"></a>

- Some rank orderings will always produce a high hiring cost. Example: ⟨1, 2, 3, 4, 5, 6⟩, where each candidate is hired.

<a id="b7"></a>

- Some will always produce a low hiring cost. Example: any ordering in which the best candidate is the first one interviewed. Then only the best candidate is hired.

<a id="b8"></a>

- Some may be in between.

<a id="b9"></a>

Instead of always interviewing the candidates in the order presented, what if you first randomly permuted this order?

<a id="b10"></a>

- The randomization is now in the algorithm, not in the input distribution.

<a id="b11"></a>

- Given a particular input, we can no longer say what its hiring cost will be. Each run of the algorithm can result in a different hiring cost.

<a id="b12"></a>

- In other words, in each run of the algorithm, the execution depends on the random choices made.

<a id="b13"></a>

- No particular input always elicits worst-case behavior.

<a id="b14"></a>

- Bad behavior occurs only if you get “unlucky” numbers from the random-number generator.

<a id="b15"></a>

#### Pseudocode for randomized hiring problem

<a id="b16"></a>

```
RANDOMIZED-HIRE-ASSISTANT(n)
  randomly permute the list of candidates
  HIRE-ASSISTANT(n)
```

<a id="b17"></a>

#### Lemma

<a id="b18"></a>

The expected hiring cost of `RANDOMIZED-HIRE-ASSISTANT` is O(c<sub>h</sub> ln n).

<a id="b19"></a>

<strong><em>Proof</em></strong> After permuting the input array, we have a situation identical to the probabilistic analysis of deterministic `HIRE-ASSISTANT`. ∎

<a id="b20"></a>

### Randomly permuting an array

<a id="b21"></a>

#### Goal

<a id="b22"></a>

Produce a uniform random permutation (each of the n! permutations is equally likely to be produced).

<a id="b23"></a>

<strong><em>Non-goal:</em></strong> Show that for each element A\[i\], the probability that A\[i\] moves to position j is 1/n. (See [Exercise 5.3-4](clrs-5-3.md#b36), whose solution is on page 5-15 of this manual.)

<a id="b24"></a>

The following procedure permutes the array A\[1: n\] in place (i.e., no auxiliary array is required).

<a id="b25"></a>

```
RANDOMLY-PERMUTE(A, n)
  for i = 1 to n
    swap A[i] with A[RANDOM(i, n)]
```

<a id="b26"></a>

#### Idea

<a id="b27"></a>

- In iteration i, choose A\[i\] randomly from A\[i: n\].

<a id="b28"></a>

- Will never alter A\[i\] after iteration i.

<a id="b29"></a>

#### Time

<a id="b30"></a>

O(1) per iteration ⇒ O(n) total.

<a id="b31"></a>

#### Correctness

<a id="b32"></a>

Given a set of n elements, a k<strong><em>-permutation</em></strong> is a sequence containing k of the n elements. There are n!/(n − k)! possible k-permutations. (On page 1180 in [Appendix C](clrs-c.md).)

<a id="b33"></a>

#### Lemma

<a id="b34"></a>

`RANDOMLY-PERMUTE` computes a uniform random permutation.

<a id="b35"></a>

<strong><em>Proof</em></strong> Use a loop invariant:

<a id="b36"></a>

> <strong>Loop invariant:</strong> Just prior to the ith iteration of the <strong>for</strong> loop, for each possible (i − 1)-permutation, subarray A\[1: i − 1\] contains this (i − 1)-permutation with probability (n − i + 1)!/n!.

<a id="b37"></a>

<strong>Initialization:</strong> Just before first iteration, i = 1. Loop invariant says that for each possible 0-permutation, subarray A\[1: 0\] contains this 0-permutation with probability n!/n! = 1. A\[1: 0\] is an empty subarray, and a 0-permutation has no elements. So, A\[1: 0\] contains any 0-permutation with probability 1.

<a id="b38"></a>

<strong>Maintenance:</strong> Assume that just prior to the ith iteration, each possible (i − 1)-permutation appears in A\[1: i − 1\] with probability (n − i + 1)!/n!. Will show that after the ith iteration, each possible i-permutation appears in A\[1: i\] with probability (n − i)!/n!. Incrementing i for the next iteration then maintains the invariant.

<a id="b39"></a>

Consider a particular i-permutation π = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i</sub>⟩. It consists of an (i − 1)-permutation π′ = ⟨x<sub>1</sub>, x<sub>2</sub>, …, x<sub>i −1</sub>⟩, followed by x<sub>i</sub>.

<a id="b40"></a>

Let E<sub>1</sub> be the event that the algorithm actually puts π′ into A\[1: i − 1\]. By the loop invariant, Pr {E<sub>1</sub>} = (n − i + 1)!/n!.

<a id="b41"></a>

Let E<sub>2</sub> be the event that the ith iteration puts x<sub>i</sub> into A\[i\].

<a id="b42"></a>

We get the i-permutation π in A\[1: i\] if and only if both E<sub>1</sub> and E<sub>2</sub> occur ⇒ the probability that the algorithm produces π in A\[1: i\] is Pr {E<sub>2</sub> ∩ E<sub>1</sub>}.

<a id="b43"></a>

Equation (C.16) ⇒ Pr {E<sub>2</sub> ∩ E<sub>1</sub>} = Pr {E<sub>2</sub> | E<sub>1</sub>} Pr {E<sub>1</sub>}.

<a id="b44"></a>

The algorithm chooses x<sub>i</sub> randomly from the n − i + 1 possibilities in A\[i: n\] ⇒ Pr {E<sub>2</sub> | E<sub>1</sub>} = 1/(n − i + 1). Thus,

<a id="b45"></a>

$$
\begin{aligned}\Pr\{E_2\cap E_1\}&=\Pr\{E_2\mid E_1\}\Pr\{E_1\}\\&=\frac{1}{n-i+1}\cdot\frac{(n-i+1)!}{n!}\\&=\frac{(n-i)!}{n!}.\end{aligned}
$$

<a id="b46"></a>

<strong>Termination:</strong> The loop terminates, since it’s a <strong>for</strong> loop iterating n times. At termination, i = n + 1, so we conclude that A\[1: n\] is a given n-permutation with probability (n − n)!/n! = 1/n!. (lemma) ∎
