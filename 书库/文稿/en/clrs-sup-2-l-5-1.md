# The hiring problem

Source pages 105–107 · [中文](../zh/clrs-sup-2-l-5-1.md) · [目录](../目录.md)

[Textbook](clrs-5-1.md#b0)

<a id="b0"></a>

#### Scenario

<a id="b1"></a>

- You are using an employment agency to hire a new office assistant.

<a id="b2"></a>

- The agency sends you one candidate each day.

<a id="b3"></a>

- You interview the candidate and must immediately decide whether or not to hire that person. But if you hire, you must also fire your current office assistant —even if it’s someone you have recently hired.

<a id="b4"></a>

- Cost to interview is c<sub>i</sub> per candidate (interview fee paid to agency).

<a id="b5"></a>

- Cost to hire is c<sub>h</sub> per candidate (includes cost to fire current office assistant + hiring fee paid to agency).

<a id="b6"></a>

- Assume that c<sub>h</sub> &gt; c<sub>i</sub>.

<a id="b7"></a>

- You are committed to having hired, at all times, the best candidate seen so far. Meaning that whenever you interview a candidate who is better than your current office assistant, you must fire the current office assistant and hire the candidate. Since you must have someone hired at all times, you will always hire the first candidate that you interview.

<a id="b8"></a>

#### Goal

<a id="b9"></a>

Determine what the price of this strategy will be.

<a id="b10"></a>

#### Pseudocode to model this scenario

<a id="b11"></a>

Assumes that the candidates are numbered 1 to n and that after interviewing each candidate, you can determine if they’re better than the current office assistant. Uses a dummy candidate 0 that is worse than all others, so that the first candidate is always hired.

<a id="b12"></a>

```
HIRE-ASSISTANT(n)
  best = 0  // candidate 0 is a least-qualified dummy candidate
  for i = 1 to n
    interview candidate i
    if candidate i is better than candidate best
      best = i
      hire candidate i
```

<a id="b13"></a>

#### Cost

<a id="b14"></a>

If n candidates, and you hire m of them, the cost is O(nc<sub>i</sub> + mc<sub>h</sub>).

<a id="b15"></a>

- Have to pay nc<sub>i</sub> to interview, no matter how many you hire.

<a id="b16"></a>

- So we focus on analyzing the hiring cost mc<sub>h</sub>.

<a id="b17"></a>

- mc<sub>h</sub> varies with each run—it depends on the order in which you interview the candidates.

<a id="b18"></a>

- This is a model of a common paradigm: need to find the maximum or minimum in a sequence by examining each element and maintaining a current “winner.” The variable m denotes how many times we change our notion of which element is currently winning.

<a id="b19"></a>

### Worst-case analysis

<a id="b20"></a>

In the worst case, you hire all n candidates.

<a id="b21"></a>

This happens if each one is better than all who came before. In other words, if the candidates appear in increasing order of quality.

<a id="b22"></a>

If you hire all n, then the cost is O(c<sub>i</sub>n + c<sub>h</sub>n) = O(c<sub>h</sub>n) (since c<sub>h</sub> &gt; c<sub>i</sub>).

<a id="b23"></a>

### Probabilistic analysis

<a id="b24"></a>

In general, you have no control over the order in which candidates appear.

<a id="b25"></a>

We could assume that they come in a random order:

<a id="b26"></a>

- Assign a rank to each candidate: rank(i) is a unique integer in the range 1 to n.

<a id="b27"></a>

- The ordered list ⟨rank(1), rank(2), …, rank(n)⟩ is a permutation of the candidate numbers ⟨1, 2, …, n⟩.

<a id="b28"></a>

- The list of ranks is equally likely to be any one of the n! permutations.

<a id="b29"></a>

- Equivalently, the ranks form a <strong><em>uniform random permutation</em></strong>: each of the possible n! permutations appears with equal probability.

<a id="b30"></a>

#### Essential idea of probabilistic analysis

<a id="b31"></a>

Use knowledge of, or make assumptions about, the distribution of inputs.

<a id="b32"></a>

- The expectation is over this distribution.

<a id="b33"></a>

- This technique requires that we can make a reasonable characterization of the input distribution.

<a id="b34"></a>

### Randomized algorithms

<a id="b35"></a>

Might not know the distribution of inputs, or might not be able to model it computationally.

<a id="b36"></a>

Instead, use randomization within the algorithm in order to impose a distribution on the inputs.

<a id="b37"></a>

#### For the hiring problem

<a id="b38"></a>

Change the scenario:

<a id="b39"></a>

- The employment agency sends you a list of all n candidates in advance.

<a id="b40"></a>

- On each day, you randomly choose a candidate from the list to interview (but considering only those not yet interviewed).

<a id="b41"></a>

- Instead of relying on the candidates being presented in a random order, take control of the process and enforce a random order.

<a id="b42"></a>

#### What makes an algorithm randomized

<a id="b43"></a>

An algorithm is <strong><em>randomized</em></strong> if its behavior is determined in part by values produced by a <strong><em>random-number generator</em></strong>.

<a id="b44"></a>

- `RANDOM`(a, b) returns an integer r, where a ≤ r ≤ b and each of the b − a + 1 possible values of r is equally likely.

<a id="b45"></a>

- In practice, `RANDOM` is implemented by a <strong><em>pseudorandom-number generator</em></strong>, which is a deterministic method returning numbers that “look” random and pass statistical tests.
