# 15.4 Offline caching

Source pages 581–590 · [中文](../zh/clrs-15-4.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-15-5.md#b0) · [Manual](clrs-sup-2-l-15-5.md#b0)

<a id="b0"></a>

Computer systems can decrease the time to access data by storing a subset of the main memory in the <strong><em>cache</em></strong>: a small but faster memory. A cache organizes data into <strong><em>cache blocks</em></strong> typically comprising 32, 64, or 128 bytes. You can also think of main memory as a cache for disk-resident data in a virtual-memory system. Here, the blocks are called <strong><em>pages</em></strong>, and 4096 bytes is a typical size.

<a id="b1"></a>

As a computer program executes, it makes a sequence of memory requests. Say that there are <em>n</em> memory requests, to data in blocks <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>n</em></sub>, in that order. The blocks in the access sequence might not be distinct, and indeed, any given block is usually accessed multiple times. For example, a program that accesses four distinct blocks <em>p</em>, <em>q</em>, <em>r</em>, <em>s</em> might make a sequence of requests to blocks <em>s</em>, <em>q</em>, <em>s</em>, <em>q</em>, <em>q</em>, <em>s</em>, <em>p</em>, <em>p</em>, <em>r</em>, <em>s</em>, <em>s</em>, <em>q</em>, <em>p</em>, <em>r</em>, <em>q</em>. The cache can hold up to some fixed number <em>k</em> of cache blocks. It starts out empty before the first request. Each request causes at most one block to enter the cache and at most one block to be evicted from the cache. Upon a request for block <em>b</em><sub><em>i</em></sub>, any one of three scenarios may occur:

<a id="b2"></a>

1\. Block <em>b</em><sub><em>i</em></sub> is already in the cache, due to a previous request for the same block. The cache remains unchanged. This situation is known as a <strong><em>cache hit</em></strong>.

<a id="b3"></a>

2\. Block <em>b</em><sub><em>i</em></sub> is not in the cache at that time, but the cache contains fewer than <em>k</em> blocks. In this case, block <em>b</em><sub><em>i</em></sub> is placed into the cache, so that the cache contains one more block than it did before the request.

<a id="b4"></a>

3\. Block <em>b</em><sub><em>i</em></sub> is not in the cache at that time and the cache is full: it contains <em>k</em> blocks. Block <em>b</em><sub><em>i</em></sub> is placed into the cache, but before that happens, some other block in the cache must be evicted from the cache in order to make room.

<a id="b5"></a>

The latter two situations, in which the requested block is not already in the cache, are called <strong><em>cache misses</em></strong>. The goal is to minimize the number of cache misses or, equivalently, to maximize the number of cache hits, over the entire sequence of <em>n</em> requests. A cache miss that occurs while the cache holds fewer than <em>k</em> blocks—that is, as the cache is first being filled up—is known as a <strong><em>compulsory miss</em></strong>, since no prior decision could have kept the requested block in the cache. When a cache miss occurs and the cache is full, ideally the choice of which block to evict should allow for the smallest possible number of cache misses over the entire sequence of future requests.

<a id="b6"></a>

Typically, caching is an online problem. That is, the computer has to decide which blocks to keep in the cache without knowing the future requests. Here, however, let’s consider the offline version of this problem, in which the computer knows in advance the entire sequence of <em>n</em> requests and the cache size <em>k</em>, with a goal of minimizing the total number of cache misses.

<a id="b7"></a>

To solve this offline problem, you can use a greedy strategy called <strong><em>furthest-in-future</em></strong>, which chooses to evict the block in the cache whose next access in the request sequence comes furthest in the future. Intuitively, this strategy makes sense: if you’re not going to need something for a while, why keep it around? We’ll show that the furthest-in-future strategy is indeed optimal by showing that the offline caching problem exhibits optimal substructure and that furthest-in-future has the greedy-choice property.

<a id="b8"></a>

Now, you might be thinking that since the computer usually doesn’t know the sequence of requests in advance, there is no point in studying the offline problem. Actually, there is. In some situations, you do know the sequence of requests in advance. For example, if you view the main memory as the cache and the full set of data as residing on disk (or a solid-state drive), there are algorithms that plan out the entire set of reads and writes in advance. Furthermore, we can use the number of cache misses produced by an optimal algorithm as a baseline for comparing how well online algorithms perform. We’ll do just that in [Section 27.3](clrs-27-3.md).

<a id="b9"></a>

Offline caching can even model real-world problems. For example, consider a scenario where you know in advance a fixed schedule of <em>n</em> events at known locations. Events may occur at a location multiple times, not necessarily consecutively. You are managing a group of <em>k</em> agents, you need to ensure that you have one agent at each location when an event occurs, and you want to minimize the number of times that agents have to move. Here, the agents are like the blocks, the events are like the requests, and moving an agent is akin to a cache miss.

<a id="b10"></a>

### Optimal substructure of offline caching

<a id="b11"></a>

To show that the offline problem exhibits optimal substructure, let’s define the subproblem (<em>C</em>, <em>i</em>) as processing requests for blocks <em>b</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>n</em></sub> with cache configuration <em>C</em> at the time that the request for block <em>b</em><sub><em>i</em></sub> occurs, that is, <em>C</em> is a subset of the set of blocks such that |<em>C</em> | ≤ <em>k</em>. A solution to subproblem (<em>C</em>, <em>i</em>) is a sequence of decisions that specifies which block to evict (if any) upon each request for blocks <em>b</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>n</em></sub>. An optimal solution to subproblem (<em>C</em>, <em>i</em>) minimizes the number of cache misses.

<a id="b12"></a>

Consider an optimal solution <em>S</em> to subproblem (<em>C</em>, <em>i</em>), and let <em>C</em>′ be the contents of the cache after processing the request for block <em>b</em><sub><em>i</em></sub> in solution <em>S</em>. Let <em>S</em>′ be the subsolution of <em>S</em> for the resulting subproblem (<em>C</em>′, <em>i</em> + 1). If the request for <em>b</em><sub><em>i</em></sub> results in a cache hit, then the cache remains unchanged, so that <em>C</em>′ = <em>C</em>. If the request for block <em>b</em><sub><em>i</em></sub> results in a cache miss, then the contents of the cache change, so that <em>C</em>′ ≠ <em>C</em>. We claim that in either case, <em>S</em>′ is an optimal solution to subproblem (<em>C</em>′, <em>i</em> + 1). Why? If <em>S</em>′ is not an optimal solution to subproblem (<em>C</em>′, <em>i</em> + 1), then there exists another solution <em>S</em>″ to subproblem (<em>C</em>′, <em>i</em> + 1) that makes fewer cache misses than <em>S</em>′. Combining <em>S</em>″ with the decision of <em>S</em> at the request for block <em>b</em><sub><em>i</em></sub> yields another solution that makes fewer cache misses than <em>S</em>, which contradicts the assumption that <em>S</em> is an optimal solution to subproblem (<em>C</em>, <em>i</em>).

<a id="b13"></a>

To quantify a recursive solution, we need a little more notation. Let <em>R</em><sub><em>C</em>,<em>i</em></sub> be the set of all cache configurations that can immediately follow configuration <em>C</em> after processing a request for block <em>b</em><sub><em>i</em></sub>. If the request results in a cache hit, then the cache remains unchanged, so that <em>R</em><sub><em>C</em>,<em>i</em></sub> = {<em>C</em> }. If the request for <em>b</em><sub><em>i</em></sub> results in a cache miss, then there are two possibilities. If the cache is not full (|<em>C</em> | &lt; <em>k</em>), then the cache is filling up and the only choice is to insert <em>b</em><sub><em>i</em></sub> into the cache, so that <em>R</em><sub><em>C</em>,<em>i</em></sub>= {<em>C</em> ∪ {<em>b</em><sub><em>i</em></sub>}}. If the cache is full (|<em>C</em> | = <em>k</em>) upon a cache miss, then <em>R</em><sub><em>C</em>,<em>i</em></sub> contains <em>k</em> potential configurations: one for each candidate block in <em>C</em> that could be evicted and replaced by block <em>b</em><sub><em>i</em></sub>. In this case, <em>R</em><sub><em>C</em>,<em>i</em></sub> = {(<em>C</em> − {<em>x</em>}) ∪ {<em>b</em><sub><em>i</em></sub>} : <em>x</em> ∈ <em>C</em> }. For example, if <em>C</em> = {<em>p</em>, <em>q</em>, <em>r</em>}, <em>k</em> = 3, and block <em>s</em> is requested, then <em>R</em><sub><em>C</em>,<em>i</em></sub> = {{<em>p</em>, <em>q</em>, <em>s</em>},{<em>p</em>, <em>r</em>, <em>s</em>},{<em>q</em>, <em>r</em>, <em>s</em>}}.

<a id="b14"></a>

Let <em>miss</em>(<em>C</em>, <em>i</em>) denote the minimum number of cache misses in a solution for subproblem (<em>C</em>, <em>i</em>). Here is a recurrence for <em>miss</em>(<em>C</em>, <em>i</em>):

<a id="b15"></a>

$$
\mathit{miss}(C,i)=\begin{cases}0&\text{if }i=n\text{ and }b_n\in C\,,\\1&\text{if }i=n\text{ and }b_n\notin C\,,\\\mathit{miss}(C,i+1)&\text{if }i<n\text{ and }b_i\in C\,,\\1+\min\{\mathit{miss}(C',i+1):C'\in R_{C,i}\}&\text{if }i<n\text{ and }b_i\notin C\,.\end{cases}
$$

<a id="b16"></a>

### Greedy-choice property

<a id="b17"></a>

To prove that the furthest-in-future strategy yields an optimal solution, we need to show that optimal offline caching exhibits the greedy-choice property. Combined with the optimal-substructure property, the greedy-choice property will prove that furthest-in-future produces the minimum possible number of cache misses.

<a id="b18"></a>

> <strong><em>Theorem 15.5 (Optimal offline caching has the greedy-choice property)</em></strong>

<a id="b19"></a>

Consider a subproblem (<em>C</em>, <em>i</em>) when the cache <em>C</em> contains <em>k</em> blocks, so that it is full, and a cache miss occurs. When block <em>b</em><sub><em>i</em></sub> is requested, let <em>z</em> = <em>b</em><sub><em>m</em></sub> be the block in <em>C</em> whose next access is furthest in the future. (If some block in the cache will never again be referenced, then consider any such block to be block <em>z</em>, and add a dummy request for block <em>z</em> = <em>b</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em>+1</sub>.) Then evicting block <em>z</em> upon a request for block <em>b</em><sub><em>i</em></sub> is included in some optimal solution for the subproblem (<em>C</em>, <em>i</em>).

<a id="b20"></a>

<strong><em>Proof</em></strong> Let <em>S</em> be an optimal solution to subproblem (<em>C</em>, <em>i</em>). If <em>S</em> evicts block <em>z</em> upon the request for block <em>b</em><sub><em>i</em></sub>, then we are done, since we have shown that some optimal solution includes evicting <em>z</em>.

<a id="b21"></a>

So now suppose that optimal solution <em>S</em> evicts some other block <em>x</em> when block <em>b</em><sub><em>i</em></sub> is requested. We’ll construct another solution <em>S</em>′ to subproblem (<em>C</em>, <em>i</em>) which, upon the request for <em>b</em><sub><em>i</em></sub>, evicts block <em>z</em> instead of <em>x</em> and induces no more cache misses than <em>S</em> does, so that <em>S</em>′ is also optimal. Because different solutions may yield different cache configurations, denote by <em>C</em><sub><em>S</em>,<em>j</em></sub> the configuration of the cache under solution <em>S</em> just before the request for some block <em>b</em><sub><em>j</em></sub>, and likewise for solution <em>S</em>′ and <em>C</em><sub><em>S</em>′,<em>j</em></sub>. We’ll show how to construct <em>S</em>′ with the following properties:

<a id="b22"></a>

1\. For <em>j</em> = <em>i</em> + 1, … , <em>m</em>, let <em>D</em><sub><em>j</em></sub> = <em>C</em><sub><em>S</em>,<em>j</em></sub> ∩ <em>C</em><sub><em>S</em>′,<em>j</em></sub>. Then, |<em>D</em><sub><em>j</em></sub> | ≥ <em>k</em> − 1, so that the cache configurations <em>C</em><sub><em>S</em>,<em>j</em></sub> and <em>C</em><sub><em>S</em>′,<em>j</em></sub> differ by at most one block. If they differ, then <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>} and <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>y</em>} for some block <em>y</em> ≠ <em>z</em>.

<a id="b23"></a>

2\. For each request of blocks <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em>−1</sub>, if solution <em>S</em> has a cache hit, then solution <em>S</em>′ also has a cache hit.

<a id="b24"></a>

3\. For all <em>j</em> &gt; <em>m</em>, the cache configurations <em>C</em><sub><em>S</em>,<em>j</em></sub> and <em>C</em><sub><em>S</em>′,<em>j</em></sub> are identical.

<a id="b25"></a>

4\. Over the sequence of requests for blocks <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em></sub>, the number of cache misses produced by solution <em>S</em>′ is at most the number of cache misses produced by solution <em>S</em>.

<a id="b26"></a>

We’ll prove inductively that these properties hold for each request. 1. We proceed by induction on <em>j</em>, for <em>j</em> = <em>i</em> +1, … , <em>m</em>. For the base case, the initial caches <em>C</em><sub><em>S</em>,<em>i</em></sub> and <em>C</em><sub><em>S</em>′,<em>i</em></sub> are identical. Upon the request for block <em>b</em><sub><em>i</em></sub>, solution <em>S</em> evicts <em>x</em> and solution <em>S</em>′ evicts <em>z</em>. Thus, cache configurations <em>C</em><sub><em>S</em>,<em>i</em>+1</sub> and <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> differ by just one block, <em>C</em><sub><em>S</em>,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>z</em>}, <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>x</em>}, and <em>x</em> ≠ <em>z</em>.

<a id="b27"></a>

The inductive step defines how solution <em>S</em>′ behaves upon a request for block <em>b</em><sub><em>j</em></sub> for <em>i</em> + 1 ≤ <em>j</em> ≤ <em>m</em> − 1. The inductive hypothesis is that property 1 holds when <em>b</em><sub><em>j</em></sub> is requested. Because <em>z</em> = <em>b</em><sub><em>m</em></sub> is the block in <em>C</em><sub><em>S</em>,<em>i</em></sub> whose next reference is furthest in the future, we know that <em>b</em><sub><em>j</em></sub> ≠ <em>z</em>. We consider several scenarios:

<a id="b28"></a>

- If <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub> (so that |<em>D</em><sub><em>j</em></sub> | = <em>k</em>), then solution <em>S</em>′ makes the same decision upon the request for <em>b</em><sub><em>j</em></sub> as <em>S</em> makes, so that <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub>.

<a id="b29"></a>

- If |<em>D</em><sub><em>j</em></sub>| = <em>k</em> − 1 and <em>b</em><sub><em>j</em></sub> ∈ <em>D</em><sub><em>j</em></sub>, then both caches already contain block <em>b</em><sub><em>j</em></sub>, and both solutions <em>S</em> and <em>S</em>′ have cache hits. Therefore, <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>,<em>j</em></sub> and <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub>.

<a id="b30"></a>

- If |<em>D</em><sub><em>j</em></sub> | = <em>k</em> − 1 and <em>b</em><sub><em>j</em></sub> ∉ <em>D</em><sub><em>j</em></sub>, then because <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>} and <em>b</em><sub><em>j</em></sub> ≠ <em>z</em>, solution <em>S</em> has a cache miss. It evicts either block <em>z</em> or some block <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>.

<a id="b31"></a>

- If solution <em>S</em> evicts block <em>z</em>, then <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}. There are two cases, depending on whether <em>b</em><sub><em>j</em></sub> = <em>y</em>:

<a id="b32"></a>

- If <em>b</em><sub><em>j</em></sub> = <em>y</em>, then solution <em>S</em>′ has a cache hit, so that <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}. Thus, <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub>.

<a id="b33"></a>

- If <em>b</em><sub><em>j</em></sub> ≠ <em>y</em>, then solution <em>S</em>′ has a cache miss. It evicts block <em>y</em>, so that <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub> }, and again <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub>.

<a id="b34"></a>

- If solution <em>S</em> evicts some block <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>, then <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub>, <em>z</em>}. Once again, there are two cases, depending on whether <em>b</em><sub><em>j</em></sub> = <em>y</em>:

<a id="b35"></a>

- If <em>b</em><sub><em>j</em></sub> = <em>y</em>, then solution <em>S</em>′ has a cache hit, so that <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}. Since <em>w</em> ∈ <em>D</em><sub><em>j</em></sub> and <em>w</em> was not evicted by solution <em>S</em>′, we have <em>w</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub>. Therefore, <em>w</em> ∉ <em>D</em><sub><em>j</em>+1</sub> and <em>b</em><sub><em>j</em></sub> ∈ <em>D</em><sub><em>j</em>+1</sub>, so that <em>D</em><sub><em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub> }. Thus, <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em>+1</sub> ∪ {<em>z</em>},<em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>w</em>}, and because <em>w</em> ≠ <em>z</em>, property 1 holds when block <em>b</em><sub><em>j</em>+1</sub> is requested. (In other words, block <em>w</em> replaces block <em>y</em> in property 1.)

<a id="b36"></a>

- If <em>b</em><sub><em>j</em></sub> ≠ <em>y</em>, then solution <em>S</em>′ has a cache miss. It evicts block <em>w</em>, so that <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub>, <em>y</em>}. Therefore, we have that <em>D</em><sub><em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub> } and so <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em>+1</sub> ∪ {<em>z</em>} and <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>y</em>}.

<a id="b37"></a>

2\. In the above discussion about maintaining property 1, solution <em>S</em> may have a cache hit in only the first two cases, and solution <em>S</em>′ has a cache hit in these cases if and only if <em>S</em> does.

<a id="b38"></a>

3\. If <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>C</em><sub><em>S</em>′,<em>m</em></sub>, then solution <em>S</em>′ makes the same decision upon the request for block <em>z</em> = <em>b</em><sub><em>m</em></sub> as <em>S</em> makes, so that <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub>. If <em>C</em><sub><em>S</em>,<em>m</em></sub> ≠ <em>C</em><sub><em>S</em>′,<em>m</em></sub>, then by property 1, <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub>∪{<em>z</em>} and <em>C</em><sub><em>S</em>′,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub>∪{<em>y</em>}, where <em>y</em> ≠ <em>z</em>. In this case, solution <em>S</em> has a cache hit, so that <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub> ∪ {<em>z</em>}. Solution <em>S</em>′ evicts block <em>y</em> and brings in block <em>z</em>, so that <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub> = <em>D</em><sub><em>m</em></sub> ∪ {<em>z</em>} = <em>C</em><sub><em>S</em>,<em>m</em>+1</sub>. Thus, regardless of whether or not <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>C</em><sub><em>S</em>′,<em>m</em></sub>, we have <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub>, and starting with the request for block <em>b</em><sub><em>m</em>+1</sub>, solution <em>S</em>′ simply makes the same decisions as <em>S</em>.

<a id="b39"></a>

4\. By property 2, upon the requests for blocks <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em>−1</sub>, whenever solution <em>S</em> has a cache hit, so does <em>S</em>′. Only the request for block <em>b</em><sub><em>m</em></sub> = <em>z</em> remains to be considered. If <em>S</em> has a cache miss upon the request for <em>b</em><sub><em>m</em></sub>, then regardless of whether <em>S</em>′ has a cache hit or a cache miss, we are done: <em>S</em>′ has at most the same number of cache misses as <em>S</em>.

<a id="b40"></a>

So now suppose that <em>S</em> has a cache hit and <em>S</em>′ has a cache miss upon the request for <em>b</em><sub><em>m</em></sub>. We’ll show that there exists a request for at least one of blocks <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> in which the request results in a cache miss for <em>S</em> and a cache hit for <em>S</em>′, thereby compensating for what happens upon the request for block <em>b</em><sub><em>m</em></sub>. The proof is by contradiction. Assume that no request for blocks <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> results in a cache miss for <em>S</em> and a cache hit for <em>S</em>′.

<a id="b41"></a>

We start by observing that once the caches <em>C</em><sub><em>S</em>,<em>j</em></sub> and <em>C</em><sub><em>S</em>′<em>j</em></sub> are equal for some <em>j</em> &gt; <em>i</em>, they remain equal thereafter. Observe also that if <em>b</em><sub><em>m</em></sub> ∈ <em>C</em><sub><em>S</em>,<em>m</em></sub> and <em>b</em><sub><em>m</em></sub> ∉ <em>C</em><sub><em>S</em>′,<em>m</em></sub>, then <em>C</em><sub><em>S</em>,<em>m</em></sub> ≠ <em>C</em><sub><em>S</em>′,<em>m</em></sub>. Therefore, solution <em>S</em> cannot have evicted block <em>z</em> upon the requests for blocks <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em>−1</sub>, for if it had, then these two cache configurations would be equal. The remaining possibility is that upon each of these requests, we had <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>}, <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>y</em>} for some block <em>y</em> ≠ <em>z</em>, and solution <em>S</em> evicted some block <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>. Moreover, since none of these requests resulted in a cache miss for <em>S</em> and a cache hit for <em>S</em><sup>′</sup>, the case of <em>b</em><sub><em>j</em></sub> = <em>y</em> never occurred. That is, for every request of blocks <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub>, the requested block <em>b</em><sub><em>j</em></sub> was never the block <em>y</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em></sub> − <em>C</em><sub><em>S</em>,<em>j</em></sub>. In these cases, after processing the request, we had <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>y</em>}: the difference between the two caches did not change. Now, let’s go back to the request for block <em>b</em><sub><em>i</em></sub>, where afterward, we had <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>x</em>}. Because every succeeding request until requesting block <em>b</em><sub><em>m</em></sub> did not change the difference between the caches, we had <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>x</em>} for <em>j</em> = <em>i</em> + 1, … , <em>m</em>.

<a id="b42"></a>

By definition, block <em>z</em> = <em>b</em><sub><em>m</em></sub> is requested after block <em>x</em>. That means at least one of blocks <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> is block <em>x</em>. But for <em>j</em> = <em>i</em> + 1, … , <em>m</em>, we have <em>x</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em></sub> and <em>x</em> ∉ <em>C</em><sub><em>S</em>,<em>j</em></sub>, so that at least one of these requests had a cache hit for <em>S</em>′ and a cache miss for <em>S</em>, a contradiction. We conclude that if solution <em>S</em> has a cache hit and solution <em>S</em>′ has a cache miss upon the request for block <em>b</em><sub><em>m</em></sub>, then some earlier request had the opposite result, and so solution <em>S</em>′ produces no more cache misses than solution <em>S</em>. Since <em>S</em> is assumed to be optimal, <em>S</em>′ is optimal as well. ▪

<a id="b43"></a>

Along with the optimal-substructure property, [Theorem 15.5](clrs-15-4.md#b18) tells us that the furthest-in-future strategy yields the minimum number of cache misses.

<a id="b44"></a>

### Exercises

<a id="b45"></a>

<strong>15.4-1</strong> Write pseudocode for a cache manager that uses the furthest-in-future strategy. It should take as input a set <em>C</em> of blocks in the cache, the number of blocks <em>k</em> that the cache can hold, a sequence <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>n</em></sub> of requested blocks, and the index <em>i</em> into the sequence for the block <em>b</em><sub><em>i</em></sub> being requested. For each request, it should print out whether a cache hit or cache miss occurs, and for each cache miss, it should also print out which block, if any, is evicted.

<a id="b46"></a>

<strong>15.4-2</strong> Real cache managers do not know the future requests, and so they often use the past to decide which block to evict. The <strong><em>least-recently-used</em></strong>, or <strong><em>LRU</em></strong>, strategy evicts the block that, of all blocks currently in the cache, was the least recently requested. (You can think of LRU as “furthest-in-past.”) Give an example of a request sequence in which the LRU strategy is not optimal, by showing that it induces more cache misses than the furthest-in-future strategy does on the same request sequence.

[Solution](clrs-sup-3-s-15-4-2.md#b0) · [Manual](clrs-sup-2-s-15-4-2.md#b0)

<a id="b47"></a>

<strong>15.4-3</strong> Professor Croesus suggests that in the proof of [Theorem 15.5](clrs-15-4.md#b18), the last clause in property 1 can change to <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>x</em>} or, equivalently, require the block <em>y</em> given in property 1 to always be the block <em>x</em> evicted by solution <em>S</em> upon the request for block <em>b</em><sub><em>i</em></sub>. Show where the proof breaks down with this requirement.

[Solution](clrs-sup-3-s-15-4-3.md#b0) · [Manual](clrs-sup-2-s-15-4-3.md#b0)

<a id="b48"></a>

<strong>15.4-4</strong> This section has assumed that at most one block is placed into the cache whenever a block is requested. You can imagine, however, a strategy in which multiple blocks may enter the cache upon a single request. Show that for every solution that allows multiple blocks to enter the cache upon each request, there is another solution that brings in only one block upon each request and is at least as good.

[Solution](clrs-sup-3-s-15-4-4.md#b0) · [Manual](clrs-sup-2-s-15-4-4.md#b0)
