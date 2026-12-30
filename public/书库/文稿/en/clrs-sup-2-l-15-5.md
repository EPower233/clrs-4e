# Offline caching

Source pages 394–396 · [中文](../zh/clrs-sup-2-l-15-5.md) · [目录](../目录.md)

[Textbook](clrs-15-4.md#b0)

<a id="b0"></a>

In a computer, a <strong><em>cache</em></strong> is memory that is smaller but faster than main memory. It holds a small subset of what’s in main memory. Caches store data in <strong><em>blocks</em></strong>, also known as <strong><em>cache lines</em></strong>, usually 32, 64, or 128 bytes. \[We use the term blocks in this discussion, rather than cache lines.\]

<a id="b1"></a>

A program makes a sequence of memory requests to blocks. Each block usually has several requests to some data that it holds.

<a id="b2"></a>

The cache size is limited to k blocks, starting out empty before the first request. Each request causes either 0 or 1 block to enter the cache, and either 0 or 1 block to be evicted. A request for block b may have one of three outcomes:

<a id="b3"></a>

1\. b is already in the cache due to some previous request ⇒ <strong><em>cache hit</em></strong>. The cache remains unchanged.

<a id="b4"></a>

2\. b is not already in the cache, but the cache is not yet full (contains &lt; k blocks). b goes into the cache, so that the cache now contains one more block than before the request.

<a id="b5"></a>

3\. b is not already in the cache, but the cache is full (contains k blocks). Some block already in the cache is evicted, and b goes into the cache.

<a id="b6"></a>

The latter two outcomes are <strong><em>cache misses</em></strong>.

<a id="b7"></a>

<strong><em>Goal:</em></strong> Given a sequence of block requests, minimize the number of cache misses.

<a id="b8"></a>

When a cache miss occurs but the cache is not full, that’s a <strong><em>compulsory miss</em></strong>—no way to avoid it.

<a id="b9"></a>

When a cache miss occurs and the cache is full, want to choose which block to evict to allow for the fewest cache misses over the entire sequence of requests.

<a id="b10"></a>

Typically an online problem: don’t know the request sequence in advance. Have to process each request as it arrives, with no future knowledge.

<a id="b11"></a>

Instead, we consider offline caching: know the entire request sequence in advance. Why study a scenario so unrealistic?

<a id="b12"></a>

- Sometimes you do know the entire request sequence in advance. <strong><em>Example:</em></strong> Viewing main memory as the cache and the full data as residing on a disk, there are algorithms that plan out the entire set of disk reads and writes in advance.

<a id="b13"></a>

- Can model real-world problems. <strong><em>Example:</em></strong> Have a fixed schedule of n events and locations. Managing k agents, need to ensure that there’s one agent at each location when an event occurs. Want to minimize how many times some agent has to move. Agents = blocks, events = requests, moving an agent = cache miss.

<a id="b14"></a>

- Can use offline caching performance as a baseline for evaluating online caching algorithms. (See [Section 27.3](clrs-27-3.md).)

<a id="b15"></a>

### Furthest in future

<a id="b16"></a>

Strategy for offline caching: evict the block whose next access in the request sequence comes furthest in the future. Intuitively, makes sense—don’t keep the block if you’re not going to need it soon.

<a id="b17"></a>

### Optimal substructure

<a id="b18"></a>

Define subproblem (C, i): processing requests for blocks b<sub>i</sub>, …, b<sub>n</sub> with cache configuration C at the time b<sub>i</sub> is requested. C is a subset of all the blocks, |C | ≤ k.

<a id="b19"></a>

A solution to (C, i) is a sequence of decisions that specifies which block, if any, to evict for each request. An optimal solution minimizes the number of cache misses.

<a id="b20"></a><a id="b21"></a>

Let S be an optimal solution to (C, i). Let C′ be the contents of the cache after processing the request for b<sub>i</sub> and S′ be the solution to subproblem (C′, i + 1) (the next subproblem). Request for b<sub>i</sub> gives a cache hit ⇒ C′ = C. A cache miss ⇒ $C' \ne  C$.

<a id="b22"></a>

Either way, S′ must be an optimal solution to (C′, i + 1). \[Here comes the usual cut-and-paste argument.\] If not, then some other solution S′′ for (C′, i + 1) is optimal, with fewer cache misses than S′. Combining S′′ with the decision of S yields another solution for (C, i) with fewer misses than S ⇒ S was not optimal.

<a id="b23"></a>

### Recursive solution

<a id="b24"></a>

Define R<sub>C, i</sub> as the set of all cache configurations that can immediately follow configuration C after processing a request for b<sub>i</sub>.

<a id="b25"></a>

- Cache hit ⇒ no change in the cache ⇒ R<sub>C, i</sub> = {C}.

<a id="b26"></a>

- Compulsory miss ⇒ insert b<sub>i</sub> into the cache ⇒ R<sub>C, i</sub> = {C ∪ {b<sub>i</sub>}}.

<a id="b27"></a>

- Non-compulsory miss (cache is full) ⇒ evict any of the k blocks in the cache and insert b<sub>i</sub> ⇒ R<sub>C, i</sub> = {(C − {x}) ∪ {b<sub>i</sub>}: x ∈ C}.

<a id="b28"></a>

Let <em>miss</em>(C, i) = the minimum number of cache misses in a solution for subproblem (C, i). Recurrence for <em>miss</em>(C, i):

<a id="b29"></a>

$$
\mathit{miss}(C,i)=\begin{cases}0&\text{if }i=n\text{ and }b_n\in C,\\1&\text{if }i=n\text{ and }b_n\notin C,\\\mathit{miss}(C,i+1)&\text{if }i<n\text{ and }b_i\in C,\\1+\min\{\mathit{miss}(C',i+1):C'\in R_{C,i}\}&\text{if }i<n\text{ and }b_i\notin C.\end{cases}
$$

<a id="b30"></a>

Therefore, offline caching has optimal substructure.

<a id="b31"></a>

### Greedy-choice property

<a id="b32"></a>

Solving offline caching either bottom-up or recursively with memoization would generate a huge solution space, since it would have to consider all possible k-subsets of the distinct blocks in the request sequence. Instead, can make the greedy choice: furthest-in-future.

<a id="b33"></a>

#### Theorem

<a id="b34"></a>

Suppose that a cache miss occurs when the cache is full with configuration C. When block b<sub>i</sub> is requested, let z = b<sub>m</sub> be the block in C whose next request is furthest in the future. Then, evicting z when processing the request for b<sub>i</sub> is included in some optimal solution for subproblem (C, i).

<a id="b35"></a>

> \[A rigorous proof of this theorem is rather complicated. It is omitted in these notes.\]

<a id="b36"></a>

This theorem says that furthest-in-future has the greedy-choice property. Since offline caching also exhibits optimal substructure, furthest-in-future gives the minimum number of cache misses.
