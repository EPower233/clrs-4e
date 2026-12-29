# Solution to Problem 10-3

Source pages 237–239 · [中文](../zh/clrs-sup-2-s-10-3.md) · [目录](../目录.md)

[Question](clrs-10-problems.md#b8)

<a id="b0"></a>

<strong><em>a.</em></strong> From the problem description, it is clear that `COMPACT-LIST-SEARCH` is correct. In order to show that both algorithms return the same result, we will show that `COMPACT-LIST-SEARCH`′ is correct.

<a id="b1"></a>

`COMPACT-LIST-SEARCH`′ starts at the head of the list. In lines 2–7 the procedure, it attempts to skip ahead to a randomly chosen position t times. If the skip helps, i.e., if key\[j\] is larger than key\[i\] and no larger than k, then the procedure skips to position j. If the skip does not help, the loop continues on to its next iteration, so that the skip ahead is never incorrect. The rest of the procedure, from line 8 until the end, is an ordinary algorithm for searching a sorted linked list.

<a id="b2"></a>

Because both algorithms are correct searches, they must return the same result.

<a id="b3"></a>

Suppose that `COMPACT-LIST-SEARCH` makes r iterations of the <strong>while</strong> loop of lines 2–8. We need to show that the total number of iterations of both the <strong>for</strong> and <strong>while</strong> loops within `COMPACT-LIST-SEARCH`′ is at least r.

<a id="b4"></a>

First, consider the case where t, the parameter in `COMPACT-LIST-SEARCH`′, is greater than or equal to r.

<a id="b5"></a>

If `COMPACT-LIST-SEARCH` happens to choose a j such that key\[j\] = k, then that must occur in the rth iteration. Because the sequence of random numbers is the same for both algorithms, the <strong>for</strong> loop of lines 2–7 of `COMPACT-LIST-SEARCH`′ must iterate r times before returning a value.

<a id="b6"></a>

If the <strong>while</strong> loop in `COMPACT-LIST-SEARCH` terminates after r iterations without returning a value, the <strong>for</strong> loop of lines 2–7 of `COMPACT-LIST-SEARCH`′ still runs at least r times, since r ≤ t.

<a id="b7"></a>

Now, consider the case where t &lt; r.

<a id="b8"></a>

If `COMPACT-LIST-SEARCH` chooses a j such that key\[j\] = k in the rth iteration, the <strong>for</strong> loop of lines 2–7 of `COMPACT-LIST-SEARCH`′ runs t times without returning a value, since it does not produce the random value of j that `COMPACT-LIST-SEARCH` gets to. Let î be the value that `COMPACT-LIST-SEARCH` had for i at the tth iteration of the <strong>while</strong> loop. At the end of its <strong>for</strong> loop, i in `COMPACT-LIST-SEARCH`′ is at a position in the list at or toward the head from î.

<a id="b9"></a>

In this case, `COMPACT-LIST-SEARCH`′ proceeds to line 8 and performs a linear search on the list until it finds an i such that key\[i\] ≥ k. Line 8 of the <strong>while</strong> loop in `COMPACT-LIST-SEARCH` advances through the list in a linear fashion. After the tth iteration, `COMPACT-LIST-SEARCH` has r − t iterations remaining. Therefore, by the rth iteration of its <strong>while</strong> loop, `COMPACT-LIST-SEARCH` advances to a position of at least î + r − t in the list.

<a id="b10"></a><a id="b11"></a>

Therefore, `COMPACT-LIST-SEARCH`′ needs to check at least the next r − t positions of the list, and so the <strong>while</strong> loop of lines 8–9 iterates at least r − t times. Thus, the total number of iterations of the <strong>for</strong> and <strong>while</strong> loops is at least $t + (r - t) = r$.

<a id="b12"></a>

If the <strong>while</strong> loop in `COMPACT-LIST-SEARCH` terminates after r iterations without returning a value, the loop must have terminated because i = `NIL` or because it is not the case that key\[i\] &lt; k.

<a id="b13"></a>

After t iterations of the <strong>for</strong> loop in `COMPACT-LIST-SEARCH`′, a value where key\[i\] = k has not been found, since both algorithms have the same sequence of random numbers. As before, the <strong>while</strong> loop in lines 8–9 of `COMPACT-LIST-SEARCH`′ iterates at least r − t times until i = `NIL` or key\[i\] ≥ k, for a total of at least r iterations.

<a id="b14"></a>

<strong><em>b.</em></strong> The <strong>for</strong> loop of lines 2–7 iterates t times, with an O(1) cost per iteration. The <strong>while</strong> loop of lines 8–9 runs X<sub>t</sub> times, also with an O(1) cost per iteration, so that its expected running time is O(E \[X<sub>t</sub>\]). All other lines of the code run in O(1) time. Therefore, the expected running time is O(t + E \[X<sub>t</sub>\]).

<a id="b15"></a>

<strong><em>c.</em></strong> By equation (C.28),

<a id="b16"></a>

$$
\mathrm{E}[X_{t}]=\sum^{\infty}_{r=1}\Pr\{X_{t}\ge r\}.
$$

<a id="b17"></a>

The probability of getting a distance larger than n is 0, since all chosen positions are within the n positions in the list, and so

<a id="b18"></a>

$$
\mathrm{E}[X_{t}]=\sum^{\infty}_{r=1}\Pr\{X_{t}\ge r\}=\sum^{n}_{r=1}\Pr\{X_{t}\ge r\}.
$$

<a id="b19"></a>

Now, we need to find Pr {X<sub>t</sub> ≥ r}.

<a id="b20"></a>

Let Y<sub>i</sub> be the event that the ith randomly chosen position is at least r positions from key k. The probability of a randomly chosen position being within 0 to r − 1 positions of key k is r/n. Therefore, the probability of Y<sub>i</sub> is 1 − r/n.

<a id="b21"></a>

For X<sub>t</sub> to be at least r away from the location of key k, all t randomly chosen positions must be at least r away from the location of key k. Therefore, Pr {X<sub>t</sub> ≥ r} = Pr {Y<sub>1</sub> ∩ ⋯ ∩ Y<sub>t</sub>}. Because the events Y<sub>i</sub> are independent, $\Pr\{Y_{1}\cap\cdots\cap Y_{t}\}=\prod^{t}_{i=1}\Pr\{Y_{i}\}$, which is (1 − r/n)<sup>t</sup>.

<a id="b22"></a>

Thus,

<a id="b23"></a>

$$
\mathrm{E}[X_{t}]=\sum^{n}_{r=1}\Pr\{X_{t}\ge r\}=\sum^{n}_{r=1}\left(1-\frac{r}{n}\right)^{t}.
$$

<a id="b24"></a>

<strong><em>d.</em></strong> By inequality (A.18),

<a id="b25"></a>

$$
\sum_{r=0}^{n-1}r^t\le\int_0^n r^t\,dr=\frac{n^{t+1}}{t+1}.
$$

<a id="b26"></a>

<strong><em>e.</em></strong> We have

<a id="b27"></a>

$$
\begin{aligned}\mathrm{E}[X_t]&\le\sum_{r=1}^n\left(1-\frac{r}{n}\right)^t\quad\text{(from part (c))}\\&=\sum_{r=1}^n\frac{(n-r)^t}{n^t}\end{aligned}
$$

<a id="b28"></a>

$$
\begin{aligned}&=\frac{1}{n^t}\sum_{s=0}^{n-1}s^t&&\text{(by equation (A.13))}\\&\le\frac{1}{n^t}\left(\frac{n^{t+1}}{t+1}\right)&&\text{(by part (d))}\\&=\frac{n}{t+1}.\end{aligned}
$$

<a id="b29"></a>

<strong><em>f.</em></strong> From part (b), we know that the expected running time of `COMPACT-LIST-SEARCH`′ is O(t + E \[X<sub>t</sub>\]). Therefore, we have

<a id="b30"></a>

$$
t+\mathrm E[X_t]\le t+\frac{n}{t+1}=O\left(t+\frac{n}{t}\right).
$$

<a id="b31"></a>

<strong><em>g.</em></strong> The expected running time of `COMPACT-LIST-SEARCH` is at most the expected running time of `COMPACT-LIST-SEARCH`′ for any value of t. Choose the value $t=\sqrt{n}$. Then the expected running time of `COMPACT-LIST-SEARCH`′ is

<a id="b32"></a>

$$
O\left(\sqrt{n}+\frac{n}{\sqrt{n}}\right)=O(\sqrt{n}).
$$

<a id="b33"></a>

<strong><em>h.</em></strong> Suppose that there are equal keys. If line 3 of `COMPACT-LIST-SEARCH` happens to choose an index j such that key\[i\] = key\[j\] and j is later in the list than i, the procedure does not update i in line 5, which would be inefficient. This problem could be solved by changing the test key\[i\] &lt; key\[j\] in line 4 to key\[i\] ≤ key\[j\]. But then if line 3 chooses an index j such that key\[i\] = key\[j\] and j is earlier in the list than i, the procedure moves backward in the list. Therefore, it is necessary to assume that all keys are distinct.
