# Solution to Problem 4-6

Source pages 102–104 · [中文](../zh/clrs-sup-2-s-4-6.md) · [目录](../目录.md)

[Question](clrs-4-problems.md#b56)

<a id="b0"></a>

<strong><em>a.</em></strong> We will prove by contradiction that if at least n/2 chips are bad, there is no algorithm A that can determine which chips are good using a strategy based on pairwise tests.

<a id="b1"></a>

Assume for sake of contradiction that there exists an algorithm A that, if at least n/2 chips are bad, can output a good chip, using pairwise tests.

<a id="b2"></a>

Since we can assign arbitrary behavior to bad chips, a bad chip can always mislead about the other chip, so that pairwise tests could always go as follows:

<a id="b3"></a>

- If both chips are good, then both are reported as good.

<a id="b4"></a>

- If both chips are bad, then both are reported as good.

<a id="b5"></a>

- If one chip is good and one chip is bad, then both are reported as bad.

<a id="b6"></a>

Partition the n chips into sets X and Y, where |X| = ⌊n/2⌋ and |Y | = ⌈n/2⌉. Assume that the results above happen when pairwise tests are carried out.

<a id="b7"></a>

First, consider the case where all the chips in X are good and all the chips in Y are bad. In this case, A will use the results of the pairwise tests to output some chip x from X. Now, consider the case where all the chips in X are bad and all the chips in Y are good. In this case, A will again use the results of the pairwise tests to output some chip y from Y.

<a id="b8"></a>

Since these two cases will have the exact same results from pairwise comparisons, the chips x and y would be the same chip. However, a single chip cannot be from both X and Y, so that A is not a correct algorithm. Therefore, the assumption that a correct algorithm that can output a good chip exists is wrong, and no algorithm exists.

<a id="b9"></a>

<strong><em>b.</em></strong> Execute the following procedure. If n is an odd number, set one arbitrary chip c aside to give an even number of remaining chips. If n is even, do not set a chip aside. Call the chips that remain (either n or n − 1 of them) set C. Start with a set R of chips, initially empty. Repeatedly take two chips at a time from C and conduct a pairwise test. If a test reports that both chips are bad or that one is good and one is bad, do not put either chip into set R. If a test reports that both chips are good, add one of the two chips to set R. At the end of all of the pairwise tests, if |R| is even and a chip c had been set aside at the beginning, add c to R. We will show that the set R has at most ⌈n/2⌉ chips and that more than half of the chips in R are good.

<a id="b10"></a>

We first prove that |R| ≤ ⌈n/2⌉. Since |C | is equal to n if n is even and to n − 1 if n is odd, |C | ≤ n. There are |C | /2 pairwise tests, and each test contributes either 0 or 1 chip to R, so that |R| ≤ |C | /2. If n is even, then |R| ≤ |C | /2 = n/2 = ⌈n/2⌉. If n is odd, |C | /2 with the addition of a single chip that might be added back in equals (n − 1)/2 + 1 = ⌈n/2⌉, so that

<a id="b11"></a>

$$
|R| \le \frac{|C |}{2} + 1 = \frac{(n - 1)}{2} + 1 = \left\lceil \frac{n}{2}\right\rceil .
$$

<a id="b12"></a>

Now, we show that R will always have more good chips than bad chips. Let GG be the set of chips in pairs where both chips are good, BB be the set of chips in pairs where both chips are bad, and BG = C −(GG ∪ BB) be the set of chips in pairs with one bad and one good. The number of good chips in C is |GG| + |BG| /2, and the number of bad chips in C is |BB| + |BG| /2. We know that at the start of the procedure, there are more good chips than bad chips. If n is even, so that no chip was set aside, then |GG| + |BG| /2 &gt; |BB| + |BG| /2, so that |GG| &gt; |BB|. If n is odd, the chip c set aside at the beginning could have been either good or bad. If it was good, then we have |GG| + |BG| /2 + 1 &gt; |BB| + |BG| /2, so that |GG| + |BG| /2 ≥ |BB| + |BG| /2 and thus |GG| ≥ |BB|. If chip c was bad, then we have |GG| + |BG| /2 &gt; |BB| + |BG| /2 + 1, so that |GG| + |BG| /2 &gt; |BB| + |BG| /2 and thus |GG| &gt; |BB|.

<a id="b13"></a>

We will proceed through several cases to show that we will always maintain R having strictly more good than bad chips. To show this, let GG′ = GG ∩ R, the chips in GG that go into R, and BB′ = BB ∩ R, the chips in BB that go into R. No chips from BG go into R, since the good chip in a pair always reports that the other chip is bad. Thus, R contains only chips from GG and BB, so that R = GG′ ∪ BB′ before adding in the chip set aside.

<a id="b14"></a>

First, consider the case where n is even and no chip is set aside, so that |GG| &gt; |BB|. Because there are strictly more good than bad chips and n is even, there are at least two more good chips than bad chips. Whenever the test reports that both are bad or one is good and one is bad, at least one chip in the pair is bad. Therefore, if a test reports at least one chip is bad, it does not add a bad chip to R. If the test reports that both are good, either both chips are good (from GG) or both chips are bad (from BB). In this case, one chip from the pair is added to R, so that |GG′| = |GG| /2 and |BB′| = |BB| /2. Since R = GG′ ∪ BB′ and |GG′| = |GG| /2 &gt; |BB| /2 = |BB′|, we know that R ends up with strictly more good chips than bad chips in this case.

<a id="b15"></a>

Now, let us consider the case where n is odd and a chip c was put aside. Chip c could be good or bad.

<a id="b16"></a>

If c is a good chip, then we know that |GG| ≥ |BB| from above. All of the pairs of chips that are reported as both bad or one good and one bad will not be added to R, and R will contain only half of the chips from the pairs of chips reported as both good. As before, this will result in |GG′| = |GG| /2 and |BB′| = |BB| /2, so that |GG′| ≥ |BB′|. Since R = GG′ ∪ BB′, at minimum half of the chips in R will be good. If R ends up with an equal number of good and bad chips, then adding c into R gives R more good chips than bad chips. Of course, if R contains more good chips than bad chips, then since c is a good chip, R still contains more good chips than bad chips after adding in c.

<a id="b17"></a>

Finally, consider the case in which c is a bad chip. In this case, n − 1 is even, and we have that |GG| &gt; |BB| from above. As in the case where n is even, R ends up with more good chips than bad chips after all the pairwise tests. Now, if |R| is even, then since R contains more good chips than bad chips, it must contain at least two more good chips than bad chips. Therefore, after R has c added in at the end, R still contains more good chips than bad chips. If |R| is odd, it might have just one more good chip than bad chip, but since c is not added into R in this case, R still has more good chips than bad chips.

<a id="b18"></a>

Therefore, in all cases, we are able to use ⌊n/2⌋ pairwise tests to obtain a set R with at most ⌈n/2⌉ chips, maintaining the property that more than half of the chips are good.

<a id="b19"></a>

<strong><em>c.</em></strong> In order to identify one good chip, start with all n chips, and execute the procedure from part (b) to get a set R with at most ⌈n/2⌉ chips, more than half of which will be good. Then, recursively repeat the procedure on set R, and continue to do so until a set of one chip remains. We know that this procedure will terminate with one chip, since every recursive call will end with a set of size at most ⌈m/2⌉, where m is the size of the set at the beginning of the recursive call. Since this set will retain the property that more chips are good than bad, as proven in part (b), the one remaining chip must be good.

<a id="b20"></a>

The recurrence that describes the number of tests needed is T(n) = T(⌈n/2⌉)+ ⌊n/2⌋, since ⌊n/2⌋ pairwise tests occur at each execution of the procedure, leaving at most ⌈n/2⌉ for the next recursive call. Since floors and ceilings usually do not matter when solving recurrences asymptotically, we can write the recurrence as T(n) = T(n/2) + Θ(n). Then, by the master method, we have a = 1, b = 2, and f(n) = Θ(n). Plugging into $n^{\log_{b}a}$, we get $n^{\log_{2}1}=1$. Since f(n) = Ω(n<sup>0+ϵ</sup>) for ϵ = 1, and f(n/2) ≤ cf(n) for all c ≥ 1/2, case 3 of the master theorem applies, and T(n) = Θ(n).

<a id="b21"></a>

<strong><em>d.</em></strong> From part (c), we know how to identify one good chip g. Since a good chip always accurately reports whether the other chip in a pairwise test is good or bad, just test g against each of the other n − 1 chips, requiring an additional n − 1 = Θ(n) pairwise tests.
