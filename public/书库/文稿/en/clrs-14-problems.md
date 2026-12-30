# Problems

Source pages 539–549 · [中文](../zh/clrs-14-problems.md) · [目录](../目录.md)

<a id="b0"></a>

<strong><em>14-1 Longest simple path in a directed acyclic graph</em></strong>

[Solution](clrs-sup-3-s-14-1.md#b0) · [Manual](clrs-sup-2-s-14-1.md#b0)

<a id="b1"></a>

You are given a directed acyclic graph <em>G</em> = (<em>V</em>, <em>E</em>) with real-valued edge weights and two distinguished vertices <em>s</em> and <em>t</em>. The <strong><em>weight</em></strong> of a path is the sum of the weights of the edges in the path. Describe a dynamic-programming approach for finding a longest weighted simple path from <em>s</em> to <em>t</em>. What is the running time of your algorithm?

<a id="b2"></a>

<strong><em>14-2 Longest palindrome subsequence</em></strong>

[Solution](clrs-sup-3-s-14-2.md#b0) · [Manual](clrs-sup-2-s-14-2.md#b0)

<a id="b3"></a>

A <strong><em>palindrome</em></strong> is a nonempty string over some alphabet that reads the same forward and backward. Examples of palindromes are all strings of length 1, `civic`, `racecar`, and `aibohphobia` (fear of palindromes).

<a id="b4"></a>

Give an efficient algorithm to find the longest palindrome that is a subsequence of a given input string. For example, given the input `character`, your algorithm should return `carac`. What is the running time of your algorithm?

<a id="b5"></a>

<strong><em>14-3 Bitonic euclidean traveling-salesperson problem</em></strong>

[Solution](clrs-sup-3-s-14-3.md#b0) · [Manual](clrs-sup-2-s-14-3.md#b0)

<a id="b6"></a>

In the <strong><em>euclidean traveling-salesperson problem</em></strong>, you are given a set of <em>n</em> points in the plane, and your goal is to find the shortest closed tour that connects all <em>n</em> points.

<a id="b7"></a>

![Figure 14.11 · Shortest tour and shortest bitonic tour](../../assets/art4/i8215-en.svg)

<a id="b8"></a>

<strong>[Figure 14.11](clrs-14-problems.md#b7)</strong> Seven points in the plane, shown on a unit grid. <strong>(a)</strong> The shortest closed tour, with length approximately 24.89. This tour is not bitonic. <strong>(b)</strong> The shortest bitonic tour for the same set of points. Its length is approximately 25.58.

<a id="b9"></a>

[Figure 14.11](clrs-14-problems.md#b7)(a) shows the solution to a 7-point problem. The general problem is NP-hard, and its solution is therefore believed to require more than polynomial time (see [Chapter 34](clrs-34.md)).

<a id="b10"></a>

J. L. Bentley has suggested simplifying the problem by considering only <strong><em>bitonic tours</em></strong>, that is, tours that start at the leftmost point, go strictly rightward to the rightmost point, and then go strictly leftward back to the starting point. [Figure 14.11](clrs-14-problems.md#b7)(b) shows the shortest bitonic tour of the same 7 points. In this case, a polynomial-time algorithm is possible.

<a id="b11"></a>

Describe an <em>O</em>(<em>n</em><sup>2</sup>)-time algorithm for determining an optimal bitonic tour. You may assume that no two points have the same <em>x</em>-coordinate and that all operations on real numbers take unit time. (<em>Hint:</em> Scan left to right, maintaining optimal possibilities for the two parts of the tour.)

<a id="b12"></a>

<strong><em>14-4 Printing neatly</em></strong>

[Solution](clrs-sup-3-s-14-4.md#b0) · [Manual](clrs-sup-2-s-14-4.md#b0)

<a id="b13"></a>

Consider the problem of neatly printing a paragraph with a monospaced font (all characters having the same width). The input text is a sequence of <em>n</em> words of lengths <em>l</em><sub>1</sub>, <em>l</em><sub>2</sub>, …, <em>l</em><sub><em>n</em></sub>, measured in characters, which are to be printed neatly on a number of lines that hold a maximum of <em>M</em> characters each. No word exceeds the line length, so that <em>l</em><sub><em>i</em></sub> ≤ <em>M</em> for <em>i</em> = 1, 2, …, <em>n</em>. The criterion of “neatness” is as follows. If a given line contains words <em>i</em> through <em>j</em>, where <em>i</em> ≤ <em>j</em>, and exactly one space appears between words, then the number of extra space characters at the end of the line is M − j + i − ∑<sub>k=i</sub><sup>j</sup> l<sub>k</sub>, which must be nonnegative so that the words fit on the line. The goal is to minimize the sum, over all lines except the last, of the cubes of the numbers of extra space characters at the ends of lines. Give a dynamic-programming algorithm to print a paragraph of <em>n</em> words neatly. Analyze the running time and space requirements of your algorithm.

<a id="b14"></a>

<strong><em>14-5 Edit distance</em></strong>

[Solution](clrs-sup-3-s-14-5.md#b0) · [Manual](clrs-sup-2-s-14-5.md#b0)

<a id="b15"></a>

In order to transform a source string of text <em>x</em>\[1 : <em>m</em>\] to a target string <em>y</em>\[1 : <em>n</em>\], you can perform various transformation operations. The goal is, given <em>x</em> and <em>y</em>, to produce a series of transformations that changes <em>x</em> to <em>y</em>. An array <em>z</em>—assumed to be large enough to hold all the characters it needs—holds the intermediate results. Initially, <em>z</em> is empty, and at termination, you should have <em>z</em>\[<em>j</em>\] = <em>y</em>\[<em>j</em>\] for <em>j</em> = 1, 2, …, <em>n</em>. The procedure for solving this problem maintains current indices <em>i</em> into <em>x</em> and <em>j</em> into <em>z</em>, and the operations are allowed to alter <em>z</em> and these indices. Initially, <em>i</em> = <em>j</em> = 1. Every character in <em>x</em> must be examined during the transformation, which means that at the end of the sequence of transformation operations, <em>i</em> = <em>m</em> + 1.

<a id="b16"></a>

You may choose from among six transformation operations, each of which has a constant cost that depends on the operation:

<a id="b17"></a>

<strong>Copy</strong> a character from <em>x</em> to <em>z</em> by setting <em>z</em>\[<em>j</em>\] = <em>x</em>\[<em>i</em>\] and then incrementing both <em>i</em> and <em>j</em>. This operation examines <em>x</em>\[<em>i</em>\] and has cost <em>Q</em><sub><em>C</em></sub>.

<a id="b18"></a>

<strong>Replace</strong> a character from <em>x</em> by another character <em>c</em>, by setting <em>z</em>\[<em>j</em>\] = <em>c</em>, and then incrementing both <em>i</em> and <em>j</em>. This operation examines <em>x</em>\[<em>i</em>\] and has cost <em>Q</em><sub><em>R</em></sub>.

<a id="b19"></a>

<strong>Delete</strong> a character from <em>x</em> by incrementing <em>i</em> but leaving <em>j</em> alone. This operation examines <em>x</em>\[<em>i</em>\] and has cost <em>Q</em><sub><em>D</em></sub>.

<a id="b20"></a>

<strong>Insert</strong> the character <em>c</em> into <em>z</em> by setting <em>z</em>\[<em>j</em>\] = <em>c</em> and then incrementing <em>j</em>, but leaving <em>i</em> alone. This operation examines no characters of <em>x</em> and has cost <em>Q</em><sub><em>I</em></sub>.

<a id="b21"></a>

<strong>Twiddle</strong> (i.e., exchange) the next two characters by copying them from <em>x</em> to <em>z</em> but in the opposite order: setting <em>z</em>\[<em>j</em>\] = <em>x</em>\[<em>i</em> + 1\] and <em>z</em>\[<em>j</em> + 1\] = <em>x</em>\[<em>i</em>\], and then setting <em>i</em> = <em>i</em> + 2 and <em>j</em> = <em>j</em> + 2. This operation examines <em>x</em>\[<em>i</em>\] and <em>x</em>\[<em>i</em> + 1\] and has cost <em>Q</em><sub><em>T</em></sub>.

<a id="b22"></a>

<strong>Kill</strong> the remainder of <em>x</em> by setting <em>i</em> = <em>m</em> + 1. This operation examines all characters in <em>x</em> that have not yet been examined. This operation, if performed, must be the final operation. It has cost <em>Q</em><sub><em>K</em></sub>.

<a id="b23"></a>

[Figure 14.12](clrs-14-problems.md#b26) gives one way to transform the source string `algorithm` to the target string `altruistic`. Several other sequences of transformation operations can transform `algorithm` to `altruistic`.

<a id="b24"></a>

Assume that <em>Q</em><sub><em>C</em></sub> &lt; <em>Q</em><sub><em>D</em></sub> + <em>Q</em><sub><em>I</em></sub> and <em>Q</em><sub><em>R</em></sub> &lt; <em>Q</em><sub><em>D</em></sub> + <em>Q</em><sub><em>I</em></sub>, since otherwise, the copy and replace operations would not be used. The cost of a given sequence of transformation operations is the sum of the costs of the individual operations in the sequence. For the sequence above, the cost of transforming `algorithm` to `altruistic` is 3<em>Q</em><sub><em>C</em></sub> + <em>Q</em><sub><em>R</em></sub> + <em>Q</em><sub><em>D</em></sub> + 4<em>Q</em><sub><em>I</em></sub> + <em>Q</em><sub><em>T</em></sub> + <em>Q</em><sub><em>K</em></sub>.

<a id="b25"></a>

<strong><em>a.</em></strong> Given two sequences <em>x</em>\[1 : <em>m</em>\] and <em>y</em>\[1 : <em>n</em>\] and the costs of the transformation operations, the <strong><em>edit distance</em></strong> from <em>x</em> to <em>y</em> is the cost of the least expensive operation sequence that transforms <em>x</em> to <em>y</em>. Describe a dynamic-programming algorithm that finds the edit distance from <em>x</em>\[1 : <em>m</em>\] to <em>y</em>\[1 : <em>n</em>\] and prints an optimal operation sequence. Analyze the running time and space requirements of your algorithm.

<a id="b26"></a>

| Operation | x | z |
| --- | --- | --- |
| initial strings | <code><u>a</u>lgorithm</code> | `_` |
| copy | <code>a<u>l</u>gorithm</code> | `a_` |
| copy | <code>al<u>g</u>orithm</code> | `al_` |
| replace by t | <code>alg<u>o</u>rithm</code> | `alt_` |
| delete | <code>algo<u>r</u>ithm</code> | `alt_` |
| copy | <code>algor<u>i</u>thm</code> | `altr_` |
| insert u | <code>algor<u>i</u>thm</code> | `altru_` |
| insert i | <code>algor<u>i</u>thm</code> | `altrui_` |
| insert s | <code>algor<u>i</u>thm</code> | `altruis_` |
| twiddle | <code>algorit<u>h</u>m</code> | `altruisti_` |
| insert c | <code>algorit<u>h</u>m</code> | `altruistic_` |
| kill | `algorithm_` | `altruistic_` |

<a id="b27"></a>

<strong>[Figure 14.12](clrs-14-problems.md#b26)</strong> A sequence of operations that transforms the source `algorithm` to the target string `altruistic`. The underlined characters are <em>x</em>\[<em>i</em>\] and <em>z</em>\[<em>j</em>\] after the operation.

<a id="b28"></a>

The edit-distance problem generalizes the problem of aligning two DNA sequences (see, for example, Setubal and Meidanis \[405, [Section 3.2](clrs-3-2.md)\]). There are several methods for measuring the similarity of two DNA sequences by aligning them. One such method to align two sequences <em>x</em> and <em>y</em> consists of inserting spaces at arbitrary locations in the two sequences (including at either end) so that the resulting sequences <em>x</em>′ and <em>y</em>′ have the same length but do not have a space in the same position (i.e., for no position <em>j</em> are both <em>x</em>′\[<em>j</em>\] and <em>y</em>′\[<em>j</em>\] a space). Then we assign a “score” to each position. Position <em>j</em> receives a score as follows:

<a id="b29"></a>

- +1 if <em>x</em>′\[<em>j</em>\] = <em>y</em>′\[<em>j</em>\] and neither is a space,

<a id="b30"></a>

- −1 if <em>x</em>′\[<em>j</em>\] ≠ <em>y</em>′\[<em>j</em>\] and neither is a space,

<a id="b31"></a>

- −2 if either <em>x</em>′\[<em>j</em>\] or <em>y</em>′\[<em>j</em>\] is a space.

<a id="b32"></a>

The score for the alignment is the sum of the scores of the individual positions. For example, given the sequences <em>x</em> = `GATCGGCAT` and <em>y</em> = `CAATGTGAATC`, one alignment is `G ATCG GCAT CAAT GTGAATC -*``++*+*+-++*` A `+` under a position indicates a score of +1 for that position, a `-`indicates a score of −1, and a `*` indicates a score of −2, so that this alignment has a total score of 6 · 1 − 2 · 1 − 4 · 2 = −4.

<a id="b33"></a>

<strong><em>b.</em></strong> Explain how to cast the problem of finding an optimal alignment as an edit-distance problem using a subset of the transformation operations copy, replace, delete, insert, twiddle, and kill.

<a id="b34"></a>

<strong><em>14-6 Planning a company party</em></strong>

[Solution](clrs-sup-3-s-14-6.md#b0) · [Manual](clrs-sup-2-s-14-6.md#b0)

<a id="b35"></a>

Professor Blutarsky is consulting for the president of a corporation that is planning a company party. The company has a hierarchical structure, that is, the supervisor relation forms a tree rooted at the president. The human resources department has ranked each employee with a conviviality rating, which is a real number. In order to make the party fun for all attendees, the president does not want both an employee and his or her immediate supervisor to attend.

<a id="b36"></a>

Professor Blutarsky is given the tree that describes the structure of the corporation, using the left-child, right-sibling representation described in [Section 10.3](clrs-10-3.md). Each node of the tree holds, in addition to the pointers, the name of an employee and that employee’s conviviality ranking. Describe an algorithm to make up a guest list that maximizes the sum of the conviviality ratings of the guests. Analyze the running time of your algorithm.

<a id="b37"></a>

<strong><em>14-7 Viterbi algorithm</em></strong>

<a id="b38"></a>

Dynamic programming on a directed graph can play a part in speech recognition. A directed graph <em>G</em> = (<em>V</em>, <em>E</em>) with labeled edges forms a formal model of a person speaking a restricted language. Each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> is labeled with a sound <em>σ</em>(<em>u</em>, <em>v</em>) from a finite set Σ of sounds. Each directed path in the graph starting from a distinguished vertex <em>v</em><sub>0</sub> ∈ <em>V</em> corresponds to a possible sequence of sounds produced by the model, with the label of a path being the concatenation of the labels of the edges on that path.

<a id="b39"></a>

<strong><em>a.</em></strong> Describe an efficient algorithm that, given an edge-labeled directed graph <em>G</em> with distinguished vertex <em>v</em><sub>0</sub> and a sequence <em>s</em> = 〈<em>σ</em><sub>1</sub>, <em>σ</em><sub>2</sub>, …, <em>σ</em><sub><em>k</em></sub>〉 of sounds from Σ, returns a path in <em>G</em> that begins at <em>v</em><sub>0</sub> and has <em>s</em> as its label, if any such path exists. Otherwise, the algorithm should return NO-SUCH-PATH. Analyze the running time of your algorithm. (<em>Hint:</em> You may find concepts from [Chapter 20](clrs-20.md) useful.)

<a id="b40"></a>

Now suppose that every edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has an associated nonnegative probability <em>p</em>(<em>u</em>, <em>v</em>) of being traversed, so that the corresponding sound is produced. The sum of the probabilities of the edges leaving any vertex equals 1. The probability of a path is defined to be the product of the probabilities of its edges. Think of the probability of a path beginning at vertex <em>v</em><sub>0</sub> as the probability that a “random walk” beginning at <em>v</em><sub>0</sub> follows the specified path, where the edge leaving a vertex <em>u</em> is taken randomly, according to the probabilities of the available edges leaving <em>u</em>.

<a id="b41"></a>

<strong><em>b.</em></strong> Extend your answer to part (a) so that if a path is returned, it is a <em>most probable path</em> starting at vertex <em>v</em><sub>0</sub> and having label <em>s</em>. Analyze the running time of your algorithm.

<a id="b42"></a>

<strong><em>14-8 Image compression by seam carving</em></strong>

[Solution](clrs-sup-3-s-14-8.md#b0) · [Manual](clrs-sup-2-s-14-8.md#b0)

<a id="b43"></a>

Suppose that you are given a color picture consisting of an <em>m</em>×<em>n</em> array <em>A</em>\[1 : <em>m</em>, 1 : <em>n</em>\] of pixels, where each pixel specifies a triple of red, green, and blue (RGB) intensities. You want to compress this picture slightly, by removing one pixel from each of the <em>m</em> rows, so that the whole picture becomes one pixel narrower. To avoid incongruous visual effects, however, the pixels removed in two adjacent rows must lie in either the same column or adjacent columns. In this way, the pixels removed form a “seam” from the top row to the bottom row, where successive pixels in the seam are adjacent vertically or diagonally.

<a id="b44"></a>

<strong><em>a.</em></strong> Show that the number of such possible seams grows at least exponentially in <em>m</em>, assuming that <em>n</em> &gt; 1.

<a id="b45"></a>

<strong><em>b.</em></strong> Suppose now that along with each pixel <em>A</em>\[<em>i</em>, <em>j</em>\], you are given a real-valued disruption measure <em>d</em>\[<em>i</em>, <em>j</em>\], indicating how disruptive it would be to remove pixel <em>A</em>\[<em>i</em>, <em>j</em>\]. Intuitively, the lower a pixel’s disruption measure, the more similar the pixel is to its neighbors. Define the disruption measure of a seam as the sum of the disruption measures of its pixels.

<a id="b46"></a>

Give an algorithm to find a seam with the lowest disruption measure. How efficient is your algorithm?

<a id="b47"></a>

<strong><em>14-9 Breaking a string</em></strong>

[Solution](clrs-sup-3-s-14-9.md#b0) · [Manual](clrs-sup-2-s-14-9.md#b0)

<a id="b48"></a>

A certain string-processing programming language allows you to break a string into two pieces. Because this operation copies the string, it costs <em>n</em> time units to break a string of <em>n</em> characters into two pieces. Suppose that you want to break a string into many pieces. The order in which the breaks occur can affect the total amount of time used. For example, suppose that you want to break a 20-character string after characters 2, 8, and 10 (numbering the characters in ascending order from the left-hand end, starting from 1). If you program the breaks to occur in left-to-right order, then the first break costs 20 time units, the second break costs 18 time units (breaking the string from characters 3 to 20 at character 8), and the third break costs 12 time units, totaling 50 time units. If you program the breaks to occur in right-to-left order, however, then the first break costs 20 time units, the second break costs 10 time units, and the third break costs 8 time units, totaling 38 time units. In yet another order, you could break first at 8 (costing 20), then break the left piece at 2 (costing another 8), and finally the right piece at 10 (costing 12), for a total cost of 40.

<a id="b49"></a>

Design an algorithm that, given the numbers of characters after which to break, determines a least-cost way to sequence those breaks. More formally, given an array <em>L</em>\[1 : <em>m</em>\] containing the break points for a string of <em>n</em> characters, compute the lowest cost for a sequence of breaks, along with a sequence of breaks that achieves this cost.

<a id="b50"></a>

<strong><em>14-10 Planning an investment strategy</em></strong>

<a id="b51"></a>

Your knowledge of algorithms helps you obtain an exciting job with a hot startup, along with a $10,000 signing bonus. You decide to invest this money with the goal of maximizing your return at the end of 10 years. You decide to use your investment manager, G. I. Luvcache, to manage your signing bonus. The company that Luvcache works with requires you to observe the following rules. It offers <em>n</em> different investments, numbered 1 through <em>n</em>. In each year <em>j</em>, investment <em>i</em> provides a return rate of <em>r</em><sub><em>ij</em></sub>. In other words, if you invest <em>d</em> dollars in investment <em>i</em> in year <em>j</em>, then at the end of year <em>j</em>, you have <em>dr</em><sub><em>ij</em></sub> dollars. The return rates are guaranteed, that is, you are given all the return rates for the next 10 years for each investment. You make investment decisions only once per year. At the end of each year, you can leave the money made in the previous year in the same investments, or you can shift money to other investments, by either shifting money between existing investments or moving money to a new investment. If you do not move your money between two consecutive years, you pay a fee of <em>f</em><sub>1</sub> dollars, whereas if you switch your money, you pay a fee of <em>f</em><sub>2</sub> dollars, where <em>f</em><sub>2</sub> &gt; <em>f</em><sub>1</sub>. You pay the fee once per year at the end of the year, and it is the same amount, <em>f</em><sub>2</sub>, whether you move money in and out of only one investment, or in and out of many investments.

<a id="b52"></a>

<strong><em>a.</em></strong> The problem, as stated, allows you to invest your money in multiple investments in each year. Prove that there exists an optimal investment strategy that, in each year, puts all the money into a single investment. (Recall that an optimal investment strategy maximizes the amount of money after 10 years and is not concerned with any other objectives, such as minimizing risk.)

<a id="b53"></a>

<strong><em>b.</em></strong> Prove that the problem of planning your optimal investment strategy exhibits optimal substructure.

<a id="b54"></a>

<strong><em>c.</em></strong> Design an algorithm that plans your optimal investment strategy. What is the running time of your algorithm?

<a id="b55"></a>

<strong><em>d.</em></strong> Suppose that Luvcache’s company imposes the additional restriction that, at any point, you can have no more than $15,000 in any one investment. Show that the problem of maximizing your income at the end of 10 years no longer exhibits optimal substructure.

<a id="b56"></a>

<strong><em>14-11 Inventory planning</em></strong>

[Solution](clrs-sup-3-s-14-11.md#b0) · [Manual](clrs-sup-2-s-14-11.md#b0)

<a id="b57"></a>

The Rinky Dink Company makes machines that resurface ice rinks. The demand for such products varies from month to month, and so the company needs to develop a strategy to plan its manufacturing given the fluctuating, but predictable, demand. The company wishes to design a plan for the next <em>n</em> months. For each month <em>i</em>, the company knows the demand <em>d</em><sub><em>i</em></sub>, that is, the number of machines that it will sell. Let $D=\sum_{i=1}^n d_i$ be the total demand over the next <em>n</em> months. The company keeps a full-time staff who provide labor to manufacture up to <em>m</em> machines per month. If the company needs to make more than <em>m</em> machines in a given month, it can hire additional, part-time labor, at a cost that works out to <em>c</em> dollars per machine. Furthermore, if the company is holding any unsold machines at the end of a month, it must pay inventory costs. The company can hold up to <em>D</em> machines, with the cost for holding <em>j</em> machines given as a function <em>h</em>(<em>j</em>) for <em>j</em> = 1, 2, …, <em>D</em> that monotonically increases with <em>j</em>.

> 校注　总需求量 D 的求和号后漏了被加数 dᵢ。按各月需求量的定义，D = d₁ + d₂ + ⋯ + dₙ。

<a id="b58"></a>

Give an algorithm that calculates a plan for the company that minimizes its costs while fulfilling all the demand. The running time should be polynomial in <em>n</em> and <em>D</em>.

<a id="b59"></a>

<strong><em>14-12 Signing free-agent baseball players</em></strong>

[Solution](clrs-sup-3-s-14-12.md#b0) · [Manual](clrs-sup-2-s-14-12.md#b0)

<a id="b60"></a>

Suppose that you are the general manager for a major-league baseball team. During the off-season, you need to sign some free-agent players for your team. The team owner has given you a budget of $<em>X</em> to spend on free agents. You are allowed to spend less than $<em>X</em>, but the owner will fire you if you spend any more than $<em>X</em>.

<a id="b61"></a>

You are considering <em>N</em> different positions, and for each position, <em>P</em> free-agent players who play that position are available.[<sup>10</sup>](clrs-14-notes.md#b15) Because you do not want to overload your roster with too many players at any position, for each position you may sign at most one free agent who plays that position. (If you do not sign any players at a particular position, then you plan to stick with the players you already have at that position.)

<a id="b62"></a>

To determine how valuable a player is going to be, you decide to use a sabermetric statistic[<sup>11</sup>](clrs-14-notes.md#b16) known as “WAR,” or “wins above replacement.” A player with a higher WAR is more valuable than a player with a lower WAR. It is not necessarily more expensive to sign a player with a higher WAR than a player with a lower WAR, because factors other than a player’s value determine how much it costs to sign them.

<a id="b63"></a>

For each available free-agent player <em>p</em>, you have three pieces of information:

<a id="b64"></a>

- the player’s position,

<a id="b65"></a>

- <em>p</em><em>.</em><em>cost</em>, the amount of money it costs to sign the player, and

<a id="b66"></a>

- <em>p</em><em>.war</em>, the player’s WAR.

<a id="b67"></a>

Devise an algorithm that maximizes the total WAR of the players you sign while spending no more than $<em>X</em>. You may assume that each player signs for a multiple of $100,000. Your algorithm should output the total WAR of the players you sign, the total amount of money you spend, and a list of which players you sign. Analyze the running time and space requirement of your algorithm.
