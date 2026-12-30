# Solution to Problem 8-4

Source pages 110–112 · [中文](../zh/clrs-sup-3-s-8-4.md) · [目录](../目录.md)

[Question](clrs-8-problems.md#b22)

<a id="b0"></a>

<strong><em>a.</em></strong> Compare each red jug with each blue jug. Since there are n red jugs and n blue jugs, that will take Θ(n<sup>2</sup>) comparisons in the worst case.

<a id="b1"></a>

<strong><em>b.</em></strong> To solve the problem, an algorithm has to perform a series of comparisons until it has enough information to determine the matching. We can view the computation of the algorithm in terms of a decision tree. Every internal node is labeled with two jugs (one red, one blue) which we compare, and has three outgoing edges (red jug smaller, same size, or larger than the blue jug). The leaves are labeled with a unique matching of jugs.

<a id="b2"></a>

The height of the decision tree is equal to the worst-case number of comparisons the algorithm has to make to determine the matching. To bound that size, let us first compute the number of possible matchings for n red and n blue jugs.

<a id="b3"></a>

If we label the red jugs from 1 to n and we also label the blue jugs from 1 to n before starting the comparisons, every outcome of the algorithm can be represented as a set

<a id="b4"></a>

{(i, π(i)): 1 ≤ i ≤ n and π is a permutation on {1, 2, …, n}},

<a id="b5"></a>

which contains the pairs of red jugs (first component) and blue jugs (second component) that are matched up. Since every permutation π corresponds to a different outcome, there must be exactly n! different results.

<a id="b6"></a>

Now we can bound the height h of our decision tree. Every tree with a branching factor of 3 (every inner node has at most three children) has at most 3<sup>h</sup> leaves. Since the decison tree must have at least n! children, it follows that

<a id="b7"></a>

$$
3^{h} \ge n! \ge \left(\frac{n}{e}\right)^{n} ⇒ h \ge n \log _{3} n - n \log _{3} e = \Omega (n \lg n).
$$

<a id="b8"></a>

Therefore, any algorithm solving the problem must use Ω(n lg n) comparisons.

<a id="b9"></a>

<strong><em>c.</em></strong> Assume that the red jugs are labeled with numbers 1, 2, …, n and so are the blue jugs. The numbers are arbitrary and do not correspond to the volumes of jugs, but are just used to refer to the jugs in the algorithm description. Moreover, the output of the algorithm will consist of n distinct pairs (i, j), where the red jug i and the blue jug j have the same volume.

<a id="b10"></a>

The procedure `MATCH-JUGS` takes as input two sets representing jugs to be matched: R ⊆ {1, 2, …, n}, representing red jugs, and B ⊆ {1, 2, …, n}, representing blue jugs. We will call the procedure only with inputs that can be matched; one necessary condition is that |R| = |B|.

<a id="b11"></a>

```
MATCH-JUGS(R, B)
  if |R| == 0  // sets are empty
    return
  if |R| == 1  // sets contain just one jug each
    let R = {r} and B = {b}
    output (r, b)
    return
  else r = a randomly chosen jug in R
    compare r to every jug of B
    B_{<} = the set of jugs in B that are smaller than r
    B_{>} = the set of jugs in B that are larger than r
    b = the one jug in B with the same size as r
    compare b to every jug of R − {r}
    R_{<} = the set of jugs in R that are smaller than b
    R_{>} = the set of jugs in R that are larger than b
    output (r, b)
    MATCH-JUGS(R_{<}, B_{<})
    MATCH-JUGS(R_{>}, B_{>})
```

<a id="b12"></a>

Correctness can be seen as follows (remember that |R| = |B| in each call). Once we pick r randomly from R, there will be a matching among the jugs in volume smaller than r (which are in the sets R<sub>&lt;</sub> and B<sub>&lt;</sub>), and likewise between the jugs larger than r (which are in R<sub>&gt;</sub> and B<sub>&gt;</sub>). Termination is also easy to see: since |R<sub>&lt;</sub> | + |R<sub>&gt;</sub> | &lt; |R| in every recursive step, the size of the first parameter reduces with every recursive call. It eventually must reach 0 or 1, in which case the recursion terminates.

<a id="b13"></a>

What about the running time? The analysis of the expected number of comparisons is similar to that of the quicksort algorithm in [Section 7.4.2](clrs-7-4.md#b13). Let us order the jugs as r<sub>1</sub>, r<sub>2</sub>, …, r<sub>n</sub> and b<sub>1</sub>, b<sub>2</sub>, …, b<sub>n</sub> where r<sub>i</sub> &lt; r<sub>i +1</sub> and b<sub>i</sub> &lt; b<sub>i +1</sub> for i = 1, 2, …, n, and r<sub>i</sub> = b<sub>i</sub>. Our analysis uses indicator random variables

<a id="b14"></a>

X<sub>ij</sub> = I {red jug r<sub>i</sub> is compared to blue jug b<sub>j</sub>}.

<a id="b15"></a>

As in quicksort, a given pair r<sub>i</sub> and b<sub>j</sub> is compared at most once. When we compare r<sub>i</sub> to every jug in B, jug r<sub>i</sub> will not be put in either R<sub>&lt;</sub> or R<sub>&gt;</sub>. When we compare b<sub>i</sub> to every jug in R − {r<sub>i</sub>}, jug b<sub>i</sub> is not put into either B<sub>&lt;</sub> or B<sub>&gt;</sub>. The total number X of comparisons is given by

<a id="b16"></a>

$$
X=\sum^{n-1}_{i=1}\sum^{n}_{j=i+1}X_{ij}.
$$

<a id="b17"></a>

To calculate the expected value of X, we follow the quicksort analysis to arrive at

<a id="b18"></a>

$$
\mathrm{E}[X]=\sum_{i=1}^{n-1}\sum_{j=i+1}^n\Pr\{r_i\text{ is compared to }b_j\}.
$$

<a id="b19"></a>

As in the quicksort analysis, once we choose a jug r<sub>k</sub> such that r<sub>i</sub> &lt; r<sub>k</sub> &lt; b<sub>j</sub>, we will put r<sub>i</sub> in R<sub>&lt;</sub> and b<sub>j</sub> in R<sub>&gt;</sub>, so that r<sub>i</sub> and b<sub>j</sub> will never be compared again. Let us denote R<sub>ij</sub> = {r<sub>i</sub>, …, r<sub>j</sub>}. Then jugs r<sub>i</sub> and b<sub>j</sub> will be compared if and only if the first jug in R<sub>ij</sub> to be chosen is either r<sub>i</sub> or r<sub>j</sub>.

> 校注　原页将蓝壶 bⱼ 归到红壶集合 R&gt; 中。按本页 MATCH-JUGS 的定义，当 rᵢ &lt; rₖ &lt; bⱼ 时，rᵢ 进入 R&lt;，bⱼ 进入 B&gt;。

<a id="b20"></a>

Still following the quicksort analysis, until a jug from R<sub>ij</sub> is chosen, the entire set R<sub>ij</sub> is together. Any jug in R<sub>ij</sub> is equally likely to be first one chosen. Since |R<sub>ij</sub>| = j − i + 1, the probability of any given jug being the first one chosen in R<sub>ij</sub> is 1/(j − i + 1). The remainder of the analysis is the same as the quicksort analysis, and we arrive at the expected number of comparisons being O(n lg n).

<a id="b21"></a>

Just as in quicksort, in the worst case we always choose the largest (or smallest) jug to partition the sets, which reduces the set sizes by only 1. The running time then obeys the recurrence T(n) = T(n − 1) + Θ(n), and the number of comparisons we make in the worst case is T(n) = Θ(n<sup>2</sup>).
