# 27.2 Maintaining a search list

Source pages 1031–1038 · [中文](../zh/clrs-27-2.md) · [目录](../目录.md)

<a id="b0"></a>

The next example of an online algorithm pertains to maintaining the order of elements in a linked list, as in [Section 10.2](clrs-10-2.md). This problem often arises in practice for hash tables when collisions are resolved by chaining (see [Section 11.2](clrs-11-2.md)), since each slot contains a linked list. Reordering the linked list of elements in each slot of the hash table can boost the performance of searches measurably.

<a id="b1"></a>

The list-maintenance problem can be set up as follows. You are given a list <em>L</em> of <em>n</em> elements {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>}. We’ll assume that the list is doubly linked, although the algorithms and analysis work just as well for singly linked lists. Denote the position of element <em>x</em><sub><em>i</em></sub> in the list <em>L</em> by <em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>), where 1 ≤ <em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>) ≤ <em>n</em>. Calling [LIST-SEARCH](clrs-10-2.md#b7)(<em>L</em>, <em>x</em><sub><em>i</em></sub>) thus takes Θ(<em>r</em><sub><em>L</em></sub>(<em>x</em><sub><em>i</em></sub>)) time.

<a id="b2"></a>

If you know in advance something about the distribution of search requests, then it makes sense to arrange the list ahead of time to put the more frequently searched elements closer to the front, which minimizes the total cost (see [Exercise 27.2-1](clrs-27-2.md#b46)). If instead you don’t know anything about the search sequence, then no matter how you arrange the list, it is possible that every search is for whatever element appears at the tail of the list. The total searching time would then be Θ(<em>nm</em>), where <em>m</em> is the number of searches.

<a id="b3"></a>

If you notice patterns in the access sequence or you observe differences in the frequencies in which elements are accessed, then you might want to rearrange the list as you perform searches. For example, if you discover that every search is for a particular element, you could move that element to the front of the list. In general, you could rearrange the list after each call to LIST-SEARCH. But how would you do so without knowing the future? After all, no matter how you move elements around, every search could be for the last element.

<a id="b4"></a>

But it turns out that some search sequences are “easier” than others. Rather than just evaluate performance on the worst-case sequence, let’s compare a reorganization scheme with whatever an optimal offline algorithm would do if it knew the search sequence in advance. That way, if the sequence is fundamentally hard, the optimal offline algorithm will also find it hard, but if the sequence is easy, we can hope to do reasonably well.

<a id="b5"></a>

To ease analysis, we’ll drop the asymptotic notation and say that the cost is just <em>i</em> to search for the <em>i</em>th element in the list. Let’s also assume that the only way to reorder the elements in the list is by swapping two adjacent elements in the list. Because the list is doubly linked, each swap incurs a cost of 1. Thus, for example, a search for the sixth element followed by moving it forward two places (entailing two swaps) incurs a total cost 8. The goal is to minimize the total cost of calls to LIST-SEARCH plus the total number of swaps performed.

<a id="b6"></a>

The online algorithm that we’ll explore is MOVE-TO-FRONT(<em>L</em>, <em>x</em>). This procedure first searches for <em>x</em> in the doubly linked list <em>L</em>, and then it moves <em>x</em> to the front of the list.[<sup>1</sup>](clrs-27-notes.md#b5) If <em>x</em> is located at position <em>r</em> = <em>r</em><sub><em>L</em></sub>(<em>x</em>) before the call, MOVE-TO-FRONT swaps <em>x</em> with the element in position <em>r</em> − 1, then with the element in position <em>r</em> − 2, and so on, until it finally swaps <em>x</em> with the element in position 1. Thus if the call MOVE-TO-FRONT(<em>L</em>, 8) executes on the list <em>L</em> = 〈5, 3, 12, 4, 8, 9, 22〉, the list becomes 〈8, 5, 3, 12, 4, 9, 22〉. The call MOVE-TO-FRONT(<em>L</em>, <em>k</em>) costs 2<em>r</em><sub><em>L</em></sub>(<em>k</em>) − 1: it costs <em>r</em><sub><em>L</em></sub>(<em>k</em>) to search for <em>k</em>, and it costs 1 for each of the <em>r</em><sub><em>L</em></sub>(<em>k</em>) − 1 swaps that move <em>k</em> to the front of the list.

<a id="b7"></a>

FORESEE

| element searched | L | search cost | swap cost | search + swap cost | cumulative cost |
| --- | --- | --- | --- | --- | --- |
| 5 | 〈1, 2, 3, 4, 5〉 | 5 | 0 | 5 | 5 |
| 3 | 〈1, 2, 3, 4, 5〉 | 3 | 3 | 6 | 11 |
| 4 | 〈4, 1, 2, 3, 5〉 | 1 | 0 | 1 | 12 |
| 4 | 〈4, 1, 2, 3, 5〉 | 1 | 0 | 1 | 13 |



MOVE-TO-FRONT

| element searched | L | search cost | swap cost | search + swap cost | cumulative cost |
| --- | --- | --- | --- | --- | --- |
| 5 | 〈1, 2, 3, 4, 5〉 | 5 | 4 | 9 | 9 |
| 3 | 〈5, 1, 2, 3, 4〉 | 4 | 3 | 7 | 16 |
| 4 | 〈3, 5, 1, 2, 4〉 | 5 | 4 | 9 | 25 |
| 4 | 〈4, 3, 5, 1, 2〉 | 1 | 0 | 1 | 26 |

<a id="b8"></a>

<strong>[Figure 27.1](clrs-27-2.md#b7)</strong> The costs incurred by the procedures FORESEE and MOVE-TO-FRONT when searching for the elements 5, 3, 4, and 4, starting with the list <em>L</em> = 〈1, 2, 3, 4, 5〉. If FORESEE instead moved 3 to the front after the search for 5, the cumulative cost would not change, nor would the cumulative cost change if 4 moved to the second position after the search for 5.

<a id="b9"></a>

We’ll see that MOVE-TO-FRONT has a competitive ratio of 4. Let’s think about what this means. MOVE-TO-FRONT performs a series of operations on a doubly linked list, accumulating cost. For comparison, suppose that there is an algorithm FORESEE that knows the future. Like MOVE-TO-FRONT, it also searches the list and moves elements around, but after each call it optimally rearranges the list for the future. (There may be more than one optimal order.) Thus FORESEE and MOVE-TO-FRONT maintain different lists of the same elements.

<a id="b10"></a>

Consider the example shown in [Figure 27.1](clrs-27-2.md#b7). Starting with the list 〈1, 2, 3, 4, 5〉, four searches occur, for the elements 5, 3, 4, and 4. The hypothetical procedure FORESEE, after searching for 3, moves 4 to the front of the list, knowing that a search for 4 is imminent. It thus incurs a swap cost of 3 upon its second call, after which no further swap costs accrue. MOVE-TO-FRONT incurs swap costs in each step, moving the found element to the front. In this example, MOVE-TO-FRONT has a higher cost in each step, but that is not necessarily always the case.

<a id="b11"></a>

The key to proving the competitive bound is to show that at any point, the total cost of MOVE-TO-FRONT is not much higher than that of FORESEE. Surprisingly, we can determine a bound on the costs incurred by MOVE-TO-FRONT relative to FORESEE even though MOVE-TO-FRONT cannot see the future.

<a id="b12"></a>

If we compare any particular step, MOVE-TO-FRONT and FORESEE may be operating on very different lists and do very different things. If we focus on the search for 4 above, we observe that FORESEE actually moves it to the front of the list early, paying to move the element to the front before it is accessed. To capture this concept, we use the idea of an <strong><em>inversion</em></strong>: a pair of elements, say <em>a</em> and <em>b</em>, in which <em>a</em> appears before <em>b</em> in one list, but <em>b</em> appears before <em>a</em> in another list. For two lists <em>L</em> and <em>L</em>′, let <em>I</em>(<em>L</em>, <em>L</em>′), called the <strong><em>inversion count</em></strong>, denote the number of inversions between the two lists, that is, the number of pairs of elements whose order differs in the two lists. For example, with lists <em>L</em> = 〈5,3,1,4,2〉 and <em>L</em>′ = 〈3,1,2,4,5〉, then out of the $\binom52=10$ pairs, exactly five of them—(1, 5), (2, 4), (2, 5), (3, 5), (4, 5)—are inversions, since these pairs, and only these pairs, appear in different orders in the two lists. Thus the inversion count is <em>I</em>(<em>L</em>, <em>L</em>′) = 5.

<a id="b13"></a>

In order to analyze the algorithm, we define the following notation. Let L<sub>i</sub><sup>M</sup> be the list maintained by MOVE-TO-FRONT immediately after the <em>i</em>th search, and similarly, let L<sub>i</sub><sup>F</sup> be FORESEE’s list immediately after the <em>i</em>th search. Let c<sub>i</sub><sup>M</sup> and c<sub>i</sub><sup>F</sup> be the costs incurred by MOVE-TO-FRONT and FORESEE on their <em>i</em>th calls, respectively. We don’t know how many swaps FORESEE performs in its <em>i</em>th call, but we’ll denote that number by <em>t</em><sub><em>i</em></sub>. Therefore, if the <em>i</em>th operation is a search for element <em>x</em>, then

<a id="b14"></a>

$$
\begin{aligned}c_i^M&=2r_{L_{i-1}^M}(x)-1,&&\qquad(27.3)\\c_i^F&=r_{L_{i-1}^F}(x)+t_i.&&\qquad(27.4)\end{aligned}
$$

<a id="b15"></a>

In order to compare these costs more carefully, let’s break down the elements into subsets, depending on their positions in the two lists before the <em>i</em>th search, relative to the element <em>x</em> being searched for in the <em>i</em>th search. We define three sets:

<a id="b16"></a>

<em>BB</em> = {elements before <em>x</em> in both L<sub>i−1</sub><sup>M</sup> and L<sub>i−1</sub><sup>F</sup>},

<a id="b17"></a>

<em>BA</em> = {elements before <em>x</em> in L<sub>i−1</sub><sup>M</sup> but after <em>x</em> in L<sub>i−1</sub><sup>F</sup>},

<a id="b18"></a>

<em>AB</em> = {elements after <em>x</em> in L<sub>i−1</sub><sup>M</sup> but before <em>x</em> in L<sub>i−1</sub><sup>F</sup>}.

<a id="b19"></a>

We can now relate the position of element <em>x</em> in L<sub>i−1</sub><sup>F</sup> and L<sub>i−1</sub><sup>M</sup> to the sizes of these sets:

<a id="b20"></a>

$$
\begin{aligned}r_{L_{i-1}^M}(x)&=|BB|+|BA|+1,&&\qquad(27.5)\\r_{L_{i-1}^F}(x)&=|BB|+|AB|+1.&&\qquad(27.6)\end{aligned}
$$

<a id="b21"></a>

When a swap occurs in one of the lists, it changes the relative positions of the two elements involved, which in turn changes the inversion count. Suppose that elements <em>x</em> and <em>y</em> are swapped in some list. Then the only possible difference in the inversion count between this list and <em>any</em> other list depends on whether (<em>x</em>, <em>y</em>) is an inversion. In fact, the inversion count of (<em>x</em>, <em>y</em>) with respect to any other list <em>must</em> change. If (<em>x</em>, <em>y</em>) is an inversion before the swap, it no longer is afterward, and vice versa. Therefore, if two consecutive elements <em>x</em> and <em>y</em> swap positions in a list <em>L</em>, then for any other list <em>L</em>′, the value of the inversion count <em>I</em>(<em>L</em>, <em>L</em>′) either increases by 1 or decreases by 1.

<a id="b22"></a>

As we compare MOVE-TO-FRONT and FORESEE searching and modifying their lists, we’ll think about MOVE-TO-FRONT executing on its list for the <em>i</em>th time and then FORESEE executing on its list for the <em>i</em>th time. After MOVE-TO-FRONT has executed for the <em>i</em>th time and before FORESEE has executed for the <em>i</em>th time, we’ll compare I(L<sub>i−1</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>) (the inversion count immediately before the <em>i</em>th call of MOVE-TO-FRONT) with I(L<sub>i</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>) (the inversion count after the <em>i</em>th call of MOVE-TO-FRONT but before the <em>i</em>th call of FORESEE). We’ll concern ourselves later with what FORESEE does.

<a id="b23"></a>

Let us analyze what happens to the inversion count after executing the <em>i</em>th call of MOVE-TO-FRONT, and suppose that it searches for element <em>x</em>. More precisely, we’ll compute I(L<sub>i</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>) − I(L<sub>i−1</sub><sup>M</sup>, L<sub>i−1</sub><sup>F</sup>), the change in the inversion count, which gives a rough idea of how much MOVE-TO-FRONT’s list becomes more or less like FORESEE’s list. After searching, MOVE-TO-FRONT performs a series of swaps with each of the elements on the list L<sub>i−1</sub><sup>M</sup> that precedes <em>x</em>. Using the notation above, the number of such swaps is |<em>BB</em>| + |<em>BA</em>|. Bearing in mind that the list L<sub>i−1</sub><sup>F</sup> has yet to be changed by the <em>i</em>th call of FORESEE, let’s see how the inversion count changes.

<a id="b24"></a>

Consider a swap with an element <em>y</em> ∈ <em>BB</em>. Before the swap, <em>y</em> precedes <em>x</em> in both L<sub>i−1</sub><sup>M</sup> and L<sub>i−1</sub><sup>F</sup>. After the swap, <em>x</em> precedes <em>y</em> in L<sub>i</sub><sup>M</sup>, and L<sub>i−1</sub><sup>F</sup> does not change. Therefore, the inversion count increases by 1 for each element in <em>BB</em>. Now consider a swap with an element <em>z</em> ∈ <em>BA</em>. Before the swap, <em>z</em> precedes <em>x</em> in L<sub>i−1</sub><sup>M</sup> but <em>x</em> precedes <em>z</em> in L<sub>i−1</sub><sup>F</sup>. After the swap, <em>x</em> precedes <em>z</em> in both lists. Therefore, the inversion count decreases by 1 for each element in <em>BA</em>. Thus altogether, the inversion count increases by

<a id="b25"></a>

<math displaystyle="true"><mi>I</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>L</mi><mi>i</mi><mi>M</mi></msubsup><mo>,</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>F</mi></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><mi>I</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>M</mi></msubsup><mo>,</mo><msubsup><mi>L</mi><mrow><mi>i</mi><mo>−</mo><mn>1</mn></mrow><mi>F</mi></msubsup><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>B</mi><mi>B</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo>−</mo><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>B</mi><mi>A</mi><mo stretchy="false" lspace="0" rspace="0">|</mo><mo lspace="0" rspace="0">.</mo></math>(27.7)

<a id="b26"></a>

We have laid the groundwork needed to analyze MOVE-TO-FRONT.

<a id="b27"></a>

> <strong><em>Theorem 27.1</em></strong>

<a id="b28"></a>

Algorithm MOVE-TO-FRONT has a competitive ratio of 4.

<a id="b29"></a>

<strong><em>Proof</em></strong> The proof uses a potential function, as described in [Chapter 16](clrs-16.md) on amortized analysis. The value Φ<sub><em>i</em></sub> of the potential function after the <em>i</em>th calls of MOVE-TO-FRONT and FORESEE depends on the inversion count:

<a id="b30"></a>

$$
\Phi_i=2I(L_i^M,L_i^F).
$$

<a id="b31"></a>

(Intuitively, the factor of 2 embodies the notion that each inversion represents a cost of 2 for MOVE-TO-FRONT relative to FORESEE: 1 for searching and 1 for swapping.) By equation (27.7), after the <em>i</em>th call of MOVE-TO-FRONT, but before the <em>i</em>th call of FORESEE, the potential increases by 2(|<em>BB</em>| − |<em>BA</em>|). Since the inversion count of the two lists is nonnegative, we have Φ<sub><em>i</em></sub> ≥ 0 for all <em>i</em> ≥ 0. Assuming that MOVE-TO-FRONT and FORESEE start with the same list, the initial potential Φ<sub>0</sub> is 0, so that Φ<sub><em>i</em></sub> ≥ Φ<sub>0</sub> for all <em>i</em>.

<a id="b32"></a>

Drawing from equation (16.2) on page 456, the amortized cost ĉ<sub>i</sub><sup>M</sup> of the <em>i</em>th MOVE-TO-FRONT operation is

<a id="b33"></a>

$$
\hat c_i^M=c_i^M+\Phi_i-\Phi_{i-1},
$$

<a id="b34"></a>

where c<sub>i</sub><sup>M</sup>, the actual cost of the <em>i</em>th MOVE-TO-FRONT operation, is given by equation (27.3):

<a id="b35"></a>

$$
c_i^M=2r_{L_{i-1}^M}(x)-1.
$$

<a id="b36"></a>

Now, let’s consider the potential change Φ<sub><em>i</em></sub> − Φ<sub><em>i</em>−1</sub>. Since both <em>L</em><sup><em>M</em></sup> and <em>L</em><sup><em>F</em></sup> change, let’s consider the changes to one list at a time. Recall that when MOVE-TO-FRONT moves element <em>x</em> to the front, it increases the potential by exactly 2(|<em>BB</em>| − |<em>BA</em>|). We now consider how the optimal algorithm FORESEE changes its list <em>L</em><sup><em>F</em></sup>: it performs <em>t</em><sub><em>i</em></sub> swaps. Each swap performed by FORESEE either increases or decreases the potential by 2, and thus the increase in potential by FORESEE in the <em>i</em>th call can be at most 2<em>t</em><sub><em>i</em></sub>. We therefore have

<a id="b37"></a>

$$
\begin{aligned}\hat c_i^M&=c_i^M+\Phi_i-\Phi_{i-1}\\&\le2r_{L_{i-1}^M}(x)-1+2(|BB|-|BA|+t_i)\\&=2r_{L_{i-1}^M}(x)-1+2(|BB|-(r_{L_{i-1}^M}(x)-1-|BB|)+t_i)\\&\hspace{12em}\text{(by equation (27.5))}\\&=4|BB|+1+2t_i\\&\le4|BB|+4|AB|+4+4t_i\qquad\text{(increasing some terms)}\\&=4(|BB|+|AB|+1+t_i)\\&=4(r_{L_{i-1}^F}(x)+t_i)\qquad\text{(by equation (27.6))}\\&=4c_i^F\qquad\text{(by equation (27.4))}.\end{aligned}\tag{27.8}
$$

<a id="b38"></a>

We now finish the proof as in [Chapter 16](clrs-16.md) by showing that the total amortized cost provides an upper bound on the total actual cost, because the initial potential function is 0 and the potential function is always nonnegative. By equation (16.3) on page 456, for any sequence of <em>m</em> MOVE-TO-FRONT operations, we have

<a id="b39"></a>

$$
\begin{aligned}\sum_{i=1}^m\hat c_i^M&=\sum_{i=1}^m c_i^M+\Phi_m-\Phi_0\\&\ge\sum_{i=1}^m c_i^M\qquad\text{(because }\Phi_m\ge\Phi_0).\end{aligned}\tag{27.9}
$$

<a id="b40"></a>

Therefore, we have

<a id="b41"></a>

$$
\begin{aligned}\sum_{i=1}^m c_i^M&\le\sum_{i=1}^m\hat c_i^M&&\text{(by equation (27.9))}\\&\le\sum_{i=1}^m4c_i^F&&\text{(by equation (27.8))}\\&=4\sum_{i=1}^m c_i^F.\end{aligned}
$$

<a id="b42"></a>

Thus the total cost of the <em>m</em> MOVE-TO-FRONT operations is at most 4 times the total cost of the <em>m</em> FORESEE operations, so MOVE-TO-FRONT is 4-competitive. ▪

<a id="b43"></a>

Isn’t it amazing that we can compare MOVE-TO-FRONT with the optimal algorithm FORESEE when we have no idea of the swaps that FORESEE makes? We were able to relate the performance of MOVE-TO-FRONT to the optimal algorithm by capturing how particular properties (swaps in this case) must evolve relative to the optimal algorithm, without actually knowing the optimal algorithm.

<a id="b44"></a>

The online algorithm MOVE-TO-FRONT has a competitive ratio of 4: on any input sequence, it incurs a cost at most 4 times that of any other algorithm. On a particular input sequence, it could cost much less than 4 times the optimal algorithm, perhaps even matching the optimal algorithm.

<a id="b45"></a>

### Exercises

<a id="b46"></a>

<strong>27.2-1</strong> You are given a set <em>S</em> = {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} of <em>n</em> elements, and you wish to make a static list <em>L</em> (no rearranging once the list is created) containing the elements of <em>S</em> that is good for searching. Suppose that you have a probability distribution, where <em>p</em>(<em>x</em><sub><em>i</em></sub>) is the probability that a given search searches for element <em>x</em><sub><em>i</em></sub>. Argue that the expected cost for <em>m</em> searches is

<a id="b47"></a>

$$
m\sum_{i=1}^n p(x_i)\cdot r_L(x_i).
$$

<a id="b48"></a>

Prove that this sum is minimized when the elements of <em>L</em> are sorted in decreasing order with respect to <em>p</em>(<em>x</em><sub><em>i</em></sub>).

<a id="b49"></a>

<strong>27.2-2</strong> Professor Carnac claims that since FORESEE is an optimal algorithm that knows the future, then at each step it must incur no more cost than MOVE-TO-FRONT. Either prove that Professor Carnac is correct or provide a counterexample.

<a id="b50"></a>

<strong>27.2-3</strong> Another way to maintain a linked list for efficient searching is for each element to maintain a <strong><em>frequency count</em></strong>: the number of times that the element has been searched for. The idea is to rearrange list elements after searches so that the list is always sorted by decreasing frequency count, from largest to smallest. Either show that this algorithm is <em>O</em>(1)-competitive, or prove that it is not.

<a id="b51"></a>

<strong>27.2-4</strong> The model in this section charged a cost of 1 for each swap. We can consider an alternative cost model in which, after accessing <em>x</em>, you can move <em>x</em> anywhere earlier in the list, and there is no cost for doing so. The only cost is the cost of the actual accesses. Show that MOVE-TO-FRONT is 2-competitive in this cost model, assuming that the number requests is sufficiently large. (<em>Hint:</em> Use the potential function Φ<sub>i</sub> = I(L<sub>i</sub><sup>M</sup>, L<sub>i</sub><sup>F</sup>).)
