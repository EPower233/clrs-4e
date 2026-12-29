# String matching with finite automata

Source pages 697–700 · [中文](../zh/clrs-sup-2-l-32-4.md) · [目录](../目录.md)

[Textbook](clrs-32-3.md#b0)

<a id="b0"></a>

Efficient: examines each text character exactly one time. Preprocessing time will be Θ(m<sup>3</sup> |Σ|) but matching time will be just Θ(n).

<a id="b1"></a>

A <strong><em>finite automaton (FA)</em></strong> is a set of states and a way to go from state to state based on a sequence of input characters. An FA starts in a given state and consumes characters one at a time. Based on the state it’s in and the character just consumed, it moves to a new state.

<a id="b2"></a>

<strong><em>Formally:</em></strong> A finite automaton M is a 5-tuple (Q, q<sub>0</sub>, A, Σ, δ) where

<a id="b3"></a>

- Q is a finite set of <strong><em>states</em></strong>,

<a id="b4"></a>

- q<sub>0</sub> ∈ Q is the <strong><em>start state</em></strong>,

<a id="b5"></a>

- A ⊆ Q is a distinguished set of <strong><em>accepting states</em></strong>,

<a id="b6"></a>

- Σ is a finite <strong><em>input alphabet</em></strong>,

<a id="b7"></a>

- δ is a function Q × Σ → Q, called the <strong><em>transition function</em></strong> of M.

<a id="b8"></a>

The FA begins in state q<sub>0</sub> and reads the characters of the input string one at a time. When in state q and reading character a, it moves to state δ(q, a). If the current state is in A, then the FA has <strong><em>accepted</em></strong> the string read so far. An input that is not accepted is <strong><em>rejected</em></strong>.

<a id="b9"></a>

For string matching, the FA has m + 1 states, numbered 0 to m. The FA starts in state 0. When it’s in state k, the k most recent text characters read match the first k characters of the pattern. When the FA gets to state m, it has found a match.

<a id="b10"></a>

<strong><em>Example:</em></strong> Use the alphabet Σ = {`A`, `C`, `G`, `T`} for DNA sequencing. If P = `ACACAGA` with m = 7, then the FA is \[leave this figure on the board\]

<a id="b11"></a>

![Diagram from String matching with finite automata](../../assets/supfig/c132.svg)

<a id="b12"></a>

The horizontal spine has edges labeled with P. Whenever P occurs in the text, the FA moves right, to the next state along the spine. When it reaches the rightmost state, it has found a match.

<a id="b13"></a>

The transition function δ is defined for all states q ∈ Q and all characters a ∈ Σ. Missing arrows are assumed to be transitions to state 0.

<a id="b14"></a>

When a character from the text does not make progress toward a match, the FA moves to a lower-numbered state or stays in the same state. The only arrows pointing to the right are along the spine.

<a id="b15"></a>

We’ll see how to compute the transition function δ later. Assuming that we have it, here’s how to perform string matching.

<a id="b16"></a>

```
FA-MATCHER(T, δ, n, m)
  q = 0
  for i = 1 to n
    q = δ(q, T[i])
    if q == m
      print “Pattern occurs with shift” i − m
```

<a id="b17"></a>

<strong><em>Example:</em></strong> P = `AAC`, T = `GTAACAGTAAACG`. FA is

<a id="b18"></a>

![Diagram from String matching with finite automata](../../assets/supfig/c133.svg)

<a id="b19"></a>

Sequence of states, input characters, and output shifts:

<a id="b20"></a>

| i |   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| character |   | `G` | `T` | `A` | `A` | `C` | `A` | `G` | `T` | `A` | `A` | `A` | `C` | `G` |
| state | 0 | 0 | 0 | 1 | 2 | 3 | 1 | 0 | 0 | 1 | 2 | 2 | 3 | 0 |
| output shift |   |   |   |   |   | 2 |   |   |   |   |   |   | 9 |   |

<a id="b21"></a>

The matching time is just Θ(n).

<a id="b22"></a>

How do we build the finite automaton? We already know that it has states 0 through m, the start state is 0, and the only accepting state is m. The hard part is the transition function δ. The idea:

<a id="b23"></a>

When the FA is in state k, the k most recent characters read from the text are the first k characters in the pattern.

<a id="b24"></a>

For the FA for pattern `ACACAGA`, why is δ(5, `C`) = 4? If the FA gets to state 5, then the 5 most recent characters read are `ACACA`. (See the spine of the FA.) If the next character read is `C`, then it doesn’t match, so the FA cannot go to state 6. But it doesn’t have to go back to state 0, either, because now the 4 most recently read characters are `ACAC`: the first 4 characters of the pattern. So the FA moves to state 4.

<a id="b25"></a>

A <strong><em>prefix</em></strong> P\[: i\] of a string P is a substring consisting of the first i characters of P.

<a id="b26"></a>

> \[Students who are used to programming in Python think of P\[: i\] as including characters indexed 0 to i − 1. Here, P\[: i\] = P\[1: i\], so that it includes P\[i\].\] A <strong><em>suffix</em></strong> is a substring consisting of characters from the end. For a string X and a character a, denote concatenating a onto X by Xa.

<a id="b27"></a>

So, in state k, we’ve most recently read P\[: k\] in the text. We look at the next character a of the text, so now we’ve read P\[: k\]a. How long a prefix of P have we just read?

<a id="b28"></a>

Find the longest prefix of P that is also a suffix of P\[: k\]a. Then δ(k, a) should be the length of this longest prefix.

<a id="b29"></a>

In the example: How to determine that δ(5, `C`) = 4?

<a id="b30"></a>

- Take the prefix P\[: 5\] = `ACACA`.

<a id="b31"></a>

- Concatenate `C`, giving `ACACAC`.

<a id="b32"></a>

- Want the longest prefix of the pattern `ACACAGA` that is also a suffix of `ACACAC`.

<a id="b33"></a>

- Because the length of `ACACAC` is 6 and the suffix can’t be longer than that, start by looking at P\[: 6\]. Work our way down to shorter and shorter prefixes until we find a prefix that is also a suffix of `ACACAC`.

<a id="b34"></a>

- P\[: 6\] is `ACACAG`. Not a suffix of `ACACAC`.

<a id="b35"></a>

- P\[: 5\] is `ACACA`. Not a suffix of `ACACAC`.

<a id="b36"></a>

- P\[: 4\] is `ACAC`. This is a suffix of `ACACAC`, so stop and set δ(5, `C`) = 4.

<a id="b37"></a>

We’re guaranteed to stop, because P\[: 0\] is the empty string, and the empty string is a suffix of any string. So if we don’t find a suffix of P\[: k\]a from among P\[: k\], P\[: k − 1\], P\[: k − 2\], …, P\[: 1\], then set δ(k, a) = 0.

<a id="b38"></a>

```
COMPUTE-TRANSITION-FUNCTION(P, Σ, m)
  for q = 0 to m
    for each character a ∈ Σ
      k = min {m, q + 1}
      while P[: k] is not a suffix of P[: q]a
        k = k − 1
      δ(q, a) = k
  return δ
```

<a id="b39"></a>

The maximum value of k is min {m, q + 1}. If we set δ(q, a) = q + 1, then P\[: q + 1\] is a suffix of P\[: q\]a, and so we have found the next character in the pattern. We cap k at m, since we can’t go to a state numbered higher than m.

<a id="b40"></a>

#### Preprocessing time:

<a id="b41"></a>

- The outermost <strong>for</strong> loop iterates m + 1 times.

<a id="b42"></a>

- The middle loop iterates |Σ| times.

<a id="b43"></a>

- The innermost <strong>while</strong> loop iterates at most m + 1 times.

<a id="b44"></a>

- Each suffix check in the <strong>while</strong> loop test examines at most m characters of the pattern (since k ≤ m). Therefore, each suffix check takes O(m) time.

<a id="b45"></a>

- Total preprocessing time: O(m<sup>3</sup> |Σ|).

<a id="b46"></a>

Therefore, with a finite automaton, we can perform string matching with preprocessing time O(m<sup>3</sup> |Σ|) and matching time Θ(n). It’s possible to get the preprocessing time down to O(m |Σ|).

<a id="b47"></a>

[Section 32.4](clrs-32-4.md) presents the Knuth-Morris-Pratt (KMP) algorithm, which maintains the Θ(n) matching time of using an FA but avoids computing the transition function δ. It gets the preprocessing time down to Θ(m).
