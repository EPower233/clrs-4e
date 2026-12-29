# Designing algorithms

Source pages 19–29 · [中文](../zh/clrs-sup-1-l-2-4.md) · [目录](../目录.md)

[Textbook](clrs-2-3.md#b0)

<a id="b0"></a>

There are many ways to design algorithms.

<a id="b1"></a>

For example, insertion sort is <strong><em>incremental</em></strong>: having sorted A\[1: i − 1\], place A\[i\] correctly, so that A\[1: i\] is sorted.

<a id="b2"></a>

### Divide and conquer

<a id="b3"></a>

Another common approach.

<a id="b4"></a>

<strong>Divide</strong> the problem into a number of subproblems that are smaller instances of the same problem.

<a id="b5"></a>

<strong>Conquer</strong> the subproblems by solving them recursively. <strong><em>Base case:</em></strong> If the subproblems are small enough, just solve them by brute force.

<a id="b6"></a>

> \[Are your students comfortable with recursion? If they are not, then they will have a hard time understanding divide and conquer.\]

<a id="b7"></a>

<strong>Combine</strong> the subproblem solutions to give a solution to the original problem.

<a id="b8"></a>

### Merge sort

<a id="b9"></a>

A sorting algorithm based on divide and conquer. Its worst-case running time has a lower order of growth than insertion sort.

<a id="b10"></a>

Because we are dealing with subproblems, we state each subproblem as sorting a subarray A\[p: r\]. Initially, p = 1 and r = n, but these values change as we recurse through subproblems.

<a id="b11"></a>

To sort A\[p: r\]:

<a id="b12"></a>

<strong>Divide</strong> by splitting into two subarrays A\[p: q\] and A\[q + 1: r\], where q is the halfway point of A\[p: r\].

<a id="b13"></a>

<strong>Conquer</strong> by recursively sorting the two subarrays A\[p: q\] and A\[q + 1: r\].

<a id="b14"></a>

<strong>Combine</strong> by merging the two sorted subarrays A\[p: q\] and A\[q + 1: r\] to produce a single sorted subarray A\[p: r\]. To accomplish this step, we’ll define a procedure `MERGE`(A, p, q, r).

<a id="b15"></a>

The recursion bottoms out when the subarray has just 1 element, so that it’s trivially sorted.

<a id="b16"></a>

```
MERGE-SORT(A, p, r)
  if p ≥ r  // zero or one element?
    return
  q = ⌊(p + r)/2⌋  // midpoint of A[p : r]
  MERGE-SORT(A, p, q)  // recursively sort A[p : q]
  MERGE-SORT(A, q + 1, r)  // recursively sort A[q + 1 : r]
  // Merge A[p : q] and A[q + 1 : r] into A[p : r].
  MERGE(A, p, q, r)
```

<a id="b17"></a>

<strong><em>Initial call:</em></strong> `MERGE-SORT`(A, 1, n)

<a id="b18"></a>

> \[It is astounding how often students forget how easy it is to compute the halfway point of p and r as their average (p + r)/2. We of course have to take the floor to ensure that we get an integer index q. But it is common to see students perform calculations like p +(r − p)/2, or even more elaborate expressions, forgetting the easy way to compute an average.\]

<a id="b19"></a>

#### Example

<a id="b20"></a>

`MERGE-SORT` on an array with n = 8: \[Indices p, q, r appear above their values. Numbers in italics indicate the order of calls of `MERGE` and `MERGE-SORT` after the initial call `MERGE-SORT`(A, 1, 8).\]

<a id="b21"></a>

![Diagram from Designing algorithms](../../assets/supfig/c001.svg)

<a id="b22"></a>

#### Example

<a id="b23"></a>

Bottom-up view for n = 8: \[Heavy lines demarcate subarrays used in subproblems. Go through the following two figures bottom to top.\]

<a id="b24"></a>

![Diagram from Designing algorithms](../../assets/supfig/c002.svg)

<a id="b25"></a>

> \[Examples when n is a power of 2 are most straightforward, but students might also want an example when n is not a power of 2.\]

<a id="b26"></a>

Bottom-up view for n = 11:

<a id="b27"></a>

![Diagram from Designing algorithms](../../assets/supfig/c003.svg)

<a id="b28"></a>

> \[Here, at the next-to-last level of recursion, some of the subproblems have only 1 element. The recursion bottoms out on these single-element subproblems.\]

<a id="b29"></a>

### Merging

<a id="b30"></a>

What remains is the `MERGE` procedure.

<a id="b31"></a>

<strong>Input:</strong> Array A and indices p, q, r such that

<a id="b32"></a>

- p ≤ q &lt; r.

<a id="b33"></a>

- Subarray A\[p: q\] is sorted and subarray A\[q + 1: r\] is sorted. By the restrictions on p, q, r, neither subarray is empty.

<a id="b34"></a>

<strong>Output:</strong> The two subarrays are merged into a single sorted subarray in A\[p: r\].

<a id="b35"></a>

We implement it so that it takes Θ(n) time, where n = r − p + 1 = the number of elements being merged.

<a id="b36"></a>

<strong><em>What is</em></strong> n<strong><em>?</em></strong> Until now, n has stood for the size of the original problem. But now we’re using it as the size of a subproblem. We will use this technique when we analyze recursive algorithms. Although we may denote the original problem size by n, in general n will be the size of a given subproblem.

<a id="b37"></a>

#### Idea behind linear-time merging

<a id="b38"></a>

Think of two piles of cards.

<a id="b39"></a>

- Each pile is sorted and placed face-up on a table with the smallest cards on top.

<a id="b40"></a>

- Merge these two piles into a single sorted pile, face-down on the table.

<a id="b41"></a>

- A basic step:

<a id="b42"></a>

- Choose the smaller of the two top cards.

<a id="b43"></a>

- Remove it from its pile, thereby exposing a new top card.

<a id="b44"></a>

- Place the chosen card face-down onto the output pile.

<a id="b45"></a>

- Repeatedly perform basic steps until one input pile is empty.

<a id="b46"></a>

- Once one input pile empties, just take the remaining input pile and place it face-down onto the output pile.

<a id="b47"></a>

- Each basic step should take constant time, since checking just the two top cards.

<a id="b48"></a>

- There are ≤ n basic steps, since each basic step removes one card from the input piles, and started with n cards in the input piles.

<a id="b49"></a>

- Therefore, this procedure should take Θ(n) time.

<a id="b50"></a>

More details on the `MERGE` prodecure, which copies the two subarrays A\[p: q\] and A\[q + 1: r\] into temporary arrays L and R (“left” and “right”), and then merges the values in L and R back into A\[p: r\]:

<a id="b51"></a>

- First compute the lengths n<sub>L</sub> and n<sub>R</sub> of the subarrays A\[p: q\] and A\[q + 1: r\], respectively.

<a id="b52"></a>

- Then create arrays L\[0: n<sub>L</sub> − 1\] and R\[0: n<sub>R</sub> − 1\] with respective lengths n<sub>L</sub> and n<sub>R</sub>.

<a id="b53"></a>

- The two <strong>for</strong> loops copy the subarrays A\[p: q\] into L and A\[q + 1: r\] into R.

<a id="b54"></a>

- The first <strong>while</strong> loop repeatedly identifies the smallest value in L and R that has yet to be copied back into A\[p: r\] and copies it back in.

<a id="b55"></a>

- As the comments indicate, the index k gives the position of A that is being filled in, and the indices i and j give the positions in L and R, respectively, of the smallest remaining values.

<a id="b56"></a>

- Eventually, either all of L or all of R will be copied back into A\[p: r\], and this loop terminates.

<a id="b57"></a>

- If the loop terminated because all of R was copied back, that is, because j = n<sub>R</sub>, then i is still less than n<sub>L</sub>, so that some of L has yet to be copied back, and these values are the greatest in both L and R.

<a id="b58"></a>

- In this case, the second <strong>while</strong> loop copies these remaining values of L into the last few positions of A\[p: r\].

<a id="b59"></a>

- Because j = n<sub>R</sub>, the third <strong>while</strong> loop iterates zero times.

<a id="b60"></a>

- If instead the first <strong>while</strong> loop terminated because i = n<sub>L</sub>, then all of L has already been copied back into A\[p: r\], and the third <strong>while</strong> loop copies the remaining values of R back into the end of A\[p: r\].

<a id="b61"></a>

> \[The second and third editions of the book added a sentinel value of ∞ to the end of the L and R arrays. Doing so avoids one test in each iteration of the first <strong>while</strong> loop, and it eliminates the last two <strong>while</strong> loops. We removed the sentinel in the fourth edition because in practice, there might not be a clear choice for the sentinel value, depending on the types of the keys being compared.\]

<a id="b62"></a>

#### Pseudocode

<a id="b63"></a>

```
MERGE(A, p, q, r)
  n_{L} = q − p + 1  // length of A[p : q]
  n_{R} = r − q  // length of A[q + 1 : r]
  let L[0 : n_{L} − 1] and R[0 : n_{R} − 1] be new arrays
  for i = 0 to n_{L} − 1 // copy A[p : q] into L[0 : n_{L} − 1]
    L[i] = A[p + i]
  for j = 0 to n_{R} − 1 // copy A[q + 1 : r] into R[0 : n_{R} − 1]
    R[j] = A[q + j + 1]
  i = 0  // i indexes the smallest remaining element in L
  j = 0  // j indexes the smallest remaining element in R
  k = p  // k indexes the location in A to fill
  // As long as each of the arrays L and R contains an unmerged element,
  //  copy the smallest unmerged element back into A[p : r].
  while i < n_{L} and j < n_{R}
    if L[i] ≤ R[j]
      A[k] = L[i]
      i = i + 1
    else A[k] = R[j]
      j = j + 1
    k = k + 1
  // Having gone through one of L and R entirely, copy the
  //  remainder of the other to the end of A[p : r].
  while i < n_{L}
    A[k] = L[i]
    i = i + 1
    k = k + 1
  while j < n_{R}
    A[k] = R[j]
    j = j + 1
    k = k + 1
```

<a id="b64"></a>

> \[[Exercise 2.3-3](clrs-2-3.md#b55) in the book asks the reader to use a loop invariant to establish that `MERGE` works correctly. In a lecture situation, it is probably better to use an example to show that the procedure works correctly. Arrays L and R are indexed from 0, rather than from 1, to make the loop invariant simpler.\]

<a id="b65"></a>

#### Example

<a id="b66"></a>

A call of `MERGE`(9, 12, 16)

<a id="b67"></a>

![Diagram from Designing algorithms](../../assets/supfig/c004.svg)

<a id="b68"></a>

> \[Read this figure row by row. The first part shows the arrays at the start of the “<strong>for</strong> k = p <strong>to</strong> r” loop, where A\[p: q\] is copied into L\[0: n<sub>L</sub> − 1\] and A\[q + 1: r\] is copied into R\[0: n<sub>R</sub> − 1\]. Succeeding parts show the situation at the start of successive iterations. Entries in A with slashes have had their values copied to either L or R and have not had a value copied back in yet. Entries in L and R with slashes have been copied back into A. In the last part, because all of R has been copied back into A, but the last two entries in L have not, the remainder of L is copied into the end of A\[p: r\] without being compared with any entries in R. Now the subarrays are merged back into A\[p: r\], which is now sorted.\]

<a id="b69"></a>

#### Running time

<a id="b70"></a>

The first two <strong>for</strong> loops take Θ(n<sub>L</sub> + n<sub>R</sub>) = Θ(n) time. Each of the three lines before and after the <strong>for</strong> loops takes constant time.

<a id="b71"></a>

Each iteration of the three <strong>while</strong> loops copies exactly one value from L or R into A, and every value is copied back into A exactly one time. Therefore, these three loops make a total of n iterations, each taking constant time, for Θ(n) time. Total running time: Θ(n).

<a id="b72"></a>

### Analyzing divide-and-conquer algorithms

<a id="b73"></a>

Use a <strong><em>recurrence equation</em></strong> (more commonly, a <strong><em>recurrence</em></strong>) to describe the running time of a divide-and-conquer algorithm.

<a id="b74"></a>

Let T(n) = running time on a problem of size n.

<a id="b75"></a>

- If the problem size is small enough (say, n ≤ n<sub>0</sub> for some constant n<sub>0</sub>), have a base case. The brute-force solution takes constant time: Θ(1).

<a id="b76"></a>

- Otherwise, divide into a subproblems, each 1/b the size of the original. (In merge sort, a = b = 2.)

<a id="b77"></a>

- Let the time to divide a size-n problem be D(n).

<a id="b78"></a>

- Have a subproblems to solve, each of size n/b ⇒ each subproblem takes T(n/b) time to solve ⇒ spend aT(n/b) time solving subproblems.

<a id="b79"></a>

- Let the time to combine solutions be C(n).

<a id="b80"></a>

- Get the recurrence

<a id="b81"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{if }n\le n_0,\\aT\left(\frac{n}{b}\right)+D(n)+C(n)&\text{otherwise}.\end{cases}
$$

<a id="b82"></a>

### Analyzing merge sort

<a id="b83"></a>

For simplicity, assume that n is a power of 2 ⇒ each divide step yields two subproblems, both of size exactly n/2.

<a id="b84"></a>

The base case occurs when n = 1.

<a id="b85"></a>

When n ≥ 2, time for merge sort steps:

<a id="b86"></a>

<strong>Divide:</strong> Just compute q as the average of p and r ⇒ D(n) = Θ(1).

<a id="b87"></a>

<strong>Conquer:</strong> Recursively solve 2 subproblems, each of size n/2 ⇒ 2T(n/2).

<a id="b88"></a>

<strong>Combine:</strong> `MERGE` on an n-element subarray takes Θ(n) time ⇒ C(n) = Θ(n).

<a id="b89"></a>

Since D(n) = Θ(1) and C(n) = Θ(n), summed together they give a function that is linear in n: Θ(n) ⇒ recurrence for merge sort running time is

<a id="b90"></a>

$$
T(n)=\begin{cases}\Theta(1)&\text{if }n=1,\\2T\left(\frac{n}{2}\right)+\Theta(n)&\text{if }n>1.\end{cases}
$$

<a id="b91"></a>

#### Solving the merge-sort recurrence

<a id="b92"></a>

By the master theorem in [Chapter 4](clrs-4.md), we can show that this recurrence has the solution T(n) = Θ(n lg n). \[Reminder: lg n stands for log<sub>2</sub> n.\]

<a id="b93"></a>

Compared to insertion sort (Θ(n<sup>2</sup>) worst-case time), merge sort is faster. Trading a factor of n for a factor of lg n is a good deal.

<a id="b94"></a>

On small inputs, insertion sort may be faster. But for large enough inputs, merge sort will always be faster, because its running time grows more slowly than insertion sort’s.

<a id="b95"></a>

We can understand how to solve the merge-sort recurrence without the master theorem.

<a id="b96"></a>

- Let c<sub>1</sub> be a constant that describes the running time for the base case and c<sub>2</sub> be a constant for the time per array element for the divide and conquer steps.

<a id="b97"></a>

- Assume that the base case occurs for n = 1, so that n<sub>0</sub> = 1.

<a id="b98"></a>

- Rewrite the recurrence as

<a id="b99"></a>

$$
T(n)=\begin{cases}c_1&\text{if }n=1,\\2T\left(\frac{n}{2}\right)+c_2n&\text{if }n>1.\end{cases}
$$

<a id="b100"></a>

- Draw a <strong><em>recursion tree</em></strong>, which shows successive expansions of the recurrence.

<a id="b101"></a>

- For the original problem, have a cost of c<sub>2</sub>n, plus the two subproblems, each costing T(n/2):

<a id="b102"></a>

![Diagram from Designing algorithms](../../assets/supfig/c005.svg)

<a id="b103"></a>

- For each of the size-n/2 subproblems, have a cost of c<sub>2</sub>n/2, plus two subproblems, each costing T(n/4):

<a id="b104"></a>

![Diagram from Designing algorithms](../../assets/supfig/c006.svg)

<a id="b105"></a>

- Continue expanding until the problem sizes get down to 1:

<a id="b106"></a>

![Diagram from Designing algorithms](../../assets/supfig/c007.svg)

<a id="b107"></a>

- Each level except the bottom has cost c<sub>2</sub>n.

<a id="b108"></a>

- The top level has cost c<sub>2</sub>n.

<a id="b109"></a>

- The next level down has 2 subproblems, each contributing cost c<sub>2</sub>n/2.

<a id="b110"></a>

- The next level has 4 subproblems, each contributing cost c<sub>2</sub>n/4.

<a id="b111"></a>

- Each time we go down one level, the number of subproblems doubles but the cost per subproblem halves ⇒ cost per level stays the same.

<a id="b112"></a>

- There are lg n + 1 levels (height is lg n).

<a id="b113"></a>

- Use induction.

<a id="b114"></a>

- Base case: n = 1 ⇒ 1 level, and lg 1 + 1 = 0 + 1 = 1.

<a id="b115"></a>

- Inductive hypothesis is that a tree for a problem size of 2<sup>i</sup> has lg 2<sup>i</sup> +1 = i +1 levels.

<a id="b116"></a>

- Because we assume that the problem size is a power of 2, the next problem size up after 2<sup>i</sup> is 2<sup>i +1</sup>.

<a id="b117"></a>

- A tree for a problem size of 2<sup>i +1</sup> has one more level than the size-2<sup>i</sup> tree ⇒ i + 2 levels.

<a id="b118"></a>

- Since lg 2<sup>i +1</sup> + 1 = i + 2, we’re done with the inductive argument.

<a id="b119"></a>

- Total cost is sum of costs at each level. Have lg n + 1 levels. Each level except the bottom costs c<sub>2</sub>n ⇒ c<sub>2</sub>n lg n. The bottom level has n leaves in the recursion tree, each costing c<sub>1</sub> ⇒ c<sub>1</sub>n.

<a id="b120"></a>

- Total cost is c<sub>2</sub>n lg n + c<sub>1</sub>n. Ignore low-order term of c<sub>1</sub>n and constant coefficient c<sub>2</sub> ⇒ Θ(n lg n).
