# 27.3 Online caching

Source pages 1039–1055 · [中文](../zh/clrs-27-3.md) · [目录](../目录.md)

<a id="b0"></a>

In [Section 15.4](clrs-15-4.md), we studied the caching problem, in which <strong><em>blocks</em></strong> of data from the main memory of a computer are stored in the <strong><em>cache</em></strong>: a small but faster memory. In that section, we studied the offline version of the problem, in which we assumed that we knew the sequence of memory requests in advance, and we designed an algorithm to minimize the number of cache misses. In almost all computer systems, caching is, in fact, an online problem. We do not generally know the series of cache requests in advance; they are presented to the algorithm only as the requests for blocks are actually made. To gain a better understanding of this more realistic scenario, we analyze online algorithms for caching. We will first see that all deterministic online algorithms for caching have a lower bound of Ω(<em>k</em>) for the competitive ratio, where <em>k</em> is the size of the cache. We will then present an algorithm with a competitive ratio of Θ(<em>n</em>), where the input size is <em>n</em>, and one with a competitive ratio of <em>O</em>(<em>k</em>), which matches the lower bound. We will end by showing how to use randomization to design an algorithm with a much better competitive ratio of Θ(lg <em>k</em>). We will also discuss the assumptions that underlie randomized online algorithms, via the notion of an adversary, such as we saw in [Chapter 11](clrs-11.md) and will see in [Chapter 31](clrs-31.md).

<a id="b1"></a>

You can find the terminology used to describe the caching problem in [Section 15.4](clrs-15-4.md), which you might wish to review before proceeding.

<a id="b2"></a>

### 27.3.1 Deterministic caching algorithms

<a id="b3"></a>

In the caching problem, the input comprises a sequence of <em>n</em> memory requests, for data in blocks <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>n</em></sub>, in that order. The blocks requested are not necessarily distinct: each block may appear multiple times within the request sequence. After block <em>b</em><sub><em>i</em></sub> is requested, it resides in a cache that can hold up to <em>k</em> blocks, where <em>k</em> is a fixed cache size. We assume that <em>n</em> &gt; <em>k</em>, since otherwise we are assured that the cache can hold all the requested blocks at once. When a block <em>b</em><sub><em>i</em></sub> is requested, if it is already in the cache, then a <strong><em>cache hit</em></strong> occurs and the cache remains unchanged. If <em>b</em><sub><em>i</em></sub> is not in the cache, then a <strong><em>cache miss</em></strong> occurs. If the cache contains fewer than <em>k</em> blocks upon a cache miss, block <em>b</em><sub><em>i</em></sub> is placed into the cache, which now contains one block more than before. If a cache miss occurs with an already full cache, however, some block must be evicted from the cache before <em>b</em><sub><em>i</em></sub> can enter. Thus, a caching algorithm must decide which block to evict from the cache upon a cache miss when the cache is full. The goal is to minimize the number of cache misses over the entire request sequence. The caching algorithms considered in this chapter differ only in which block they decide to evict upon a cache miss. We do not consider abilities such as prefetching, in which a block is brought into the cache before an upcoming request in order to avert a future cache miss.

<a id="b4"></a>

There are many online caching policies to determine which block to evict, including the following:

<a id="b5"></a>

- First-in, first-out (FIFO): evict the block that has been in the cache the longest time.

<a id="b6"></a>

- Last-in, first-out (LIFO): evict the block that has been in the cache the shortest time.

<a id="b7"></a>

- Least Recently Used (LRU): evict the block whose last use is furthest in the past.

<a id="b8"></a>

- Least Frequently Used (LFU): evict the block that has been accessed the fewest times, breaking ties by choosing the block that has been in the cache the longest.

<a id="b9"></a>

To analyze these algorithms, we assume that the cache starts out empty, so that no evictions occur during the first <em>k</em> requests. We wish to compare the performance of an online algorithm to an optimal offline algorithm that knows the future requests. As we will soon see, all these deterministic online algorithms have a lower bound of Ω(<em>k</em>) for their competitive ratio. Some deterministic algorithms also have a competitive ratio with an <em>O</em>(<em>k</em>) upper bound, but some other deterministic algorithms are considerably worse, having a competitive ratio of Θ(<em>n</em>/<em>k</em>).

<a id="b10"></a>

We now proceed to analyze the LIFO and LRU policies. In addition to assuming that <em>n</em> &gt; <em>k</em>, we will assume that at least <em>k</em> distinct blocks are requested. Otherwise, the cache never fills up and no blocks are evicted, so that all algorithms exhibit the same behavior. We begin by showing that LIFO has a large competitive ratio.

<a id="b11"></a>

> <strong><em>Theorem 27.2</em></strong>

<a id="b12"></a>

LIFO has a competitive ratio of Θ(<em>n</em>/<em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>.

<a id="b13"></a>

<strong><em>Proof</em></strong> We first show a lower bound of Ω(<em>n</em>/<em>k</em>). Suppose that the input consists of <em>k</em> + 1 blocks, numbered 1, 2, … , <em>k</em> + 1, and the request sequence is

<a id="b14"></a>

1, 2, 3, 4, … , <em>k</em>, <em>k</em> + 1, <em>k</em>, <em>k</em> + 1, <em>k</em>, <em>k</em> + 1, … ,

<a id="b15"></a>

where after the initial 1, 2, … , <em>k</em>, <em>k</em> + 1, the remainder of the sequence alternates between <em>k</em> and <em>k</em> + 1, with a total of <em>n</em> requests. The sequence ends on block <em>k</em> if <em>n</em> and <em>k</em> are either both even or both odd, and otherwise, the sequence ends on block <em>k</em>+1. That is, <em>b</em><sub><em>i</em></sub> = <em>i</em> for <em>i</em> = 1, 2, … <em>k</em>−1, <em>b</em><sub><em>i</em></sub> = <em>k</em>+1 for <em>i</em> = <em>k</em>+1, <em>k</em>+3, … and <em>b</em><sub><em>i</em></sub> = <em>k</em> for <em>i</em> = <em>k</em>, <em>k</em> + 2, …. How many blocks does LIFO evict? After the first <em>k</em> requests (which are considered to be cache misses), the cache is filled with blocks 1, 2, … , <em>k</em>. The (<em>k</em> + 1)st request, which is for block <em>k</em> + 1, causes block <em>k</em> to be evicted. The (<em>k</em> + 2)nd request, which is for block <em>k</em>, forces block <em>k</em> + 1 to be evicted, since that block was just placed into the cache. This behavior continues, alternately evicting blocks <em>k</em> and <em>k</em>+1 for the remaining requests. LIFO, therefore, suffers a cache miss on every one of the <em>n</em> requests.

<a id="b16"></a>

The optimal offline algorithm knows the entire sequence of requests in advance. Upon the first request of block <em>k</em> + 1, it just evicts any block except block <em>k</em>, and then it never evicts another block. Thus, the optimal offline algorithm evicts only once. Since the first <em>k</em> requests are considered cache misses, the total number of cache misses is <em>k</em> + 1. The competitive ratio, therefore, is <em>n</em>/(<em>k</em> + 1), or Ω(<em>n</em>/<em>k</em>).

<a id="b17"></a>

For the upper bound, observe that on any input of size <em>n</em>, any caching algorithm incurs at most <em>n</em> cache misses. Because the input contains at least <em>k</em> distinct blocks, any caching algorithm, including the optimal offline algorithm, must incur at least <em>k</em> cache misses. Therefore, LIFO has a competitive ratio of <em>O</em>(<em>n</em>/<em>k</em>). ▪

<a id="b18"></a>

We call such a competitive ratio <strong><em>unbounded</em></strong>, because it grows with the input size. [Exercise 27.3-2](clrs-27-3.md#b99) asks you to show that LFU also has an unbounded competitive ratio.

<a id="b19"></a>

FIFO and LRU have a much better competitive ratio of Θ(<em>k</em>). There is a big difference between competitive ratios of Θ(<em>n</em>/<em>k</em>) and Θ(<em>k</em>). The cache size <em>k</em> is independent of the input sequence and does not grow as more requests arrive over time. A competitive ratio that depends on <em>n</em>, on the other hand, does grow with the size of the input sequence and thus can get quite large. It is preferable to use an algorithm with a competitive ratio that does not grow with the input sequence’s size, when possible.

<a id="b20"></a>

We now show that LRU has a competitive ratio of Θ(<em>k</em>), first showing the upper bound.

<a id="b21"></a>

> <strong><em>Theorem 27.3</em></strong>

<a id="b22"></a>

LRU has a competitive ratio of <em>O</em>(<em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>.

<a id="b23"></a>

<strong><em>Proof</em></strong> To analyze LRU, we will divide the sequence of requests into <strong><em>epochs</em></strong>. Epoch 1 begins with the first request. Epoch <em>i</em>, for <em>i</em> &gt; 1, begins upon encountering the (<em>k</em> + 1)st distinct request since the beginning of epoch <em>i</em> − 1. Consider the following example of requests with <em>k</em> = 3:

<a id="b24"></a>

$$
1,\allowbreak  2,\allowbreak  1,\allowbreak  5,\allowbreak  4,\allowbreak  4,\allowbreak  1,\allowbreak  2,\allowbreak  4,\allowbreak  2,\allowbreak  3,\allowbreak  4,\allowbreak  5,\allowbreak  2,\allowbreak  2,\allowbreak  1,\allowbreak  2,\allowbreak  2.\tag{27.10}
$$

<a id="b25"></a>

The first <em>k</em> = 3 distinct requests are for blocks 1, 2 and 5, so epoch 2 begins with the first request for block 4. In epoch 2, the first 3 distinct requests are for blocks 4, 1, and 2. Requests for these blocks recur until the request for block 3, and with this request epoch 3 begins. Thus, this example has four epochs:

<a id="b26"></a>

$$
1,\allowbreak  2,\allowbreak  1,\allowbreak  5\quad \quad 4,\allowbreak  4,\allowbreak  1,\allowbreak  2,\allowbreak  4,\allowbreak  2\quad \quad 3,\allowbreak  4,\allowbreak  5\quad \quad 2,\allowbreak  2,\allowbreak  1,\allowbreak  2,\allowbreak  2.\tag{27.11}
$$

<a id="b27"></a>

Now we consider the behavior of LRU. In each epoch, the first time a request for a particular block appears, it may cause a cache miss, but subsequent requests for that block within the epoch cannot cause a cache miss, since the block is now one of the <em>k</em> most recently used. For example, in epoch 2, the first request for block 4 causes a cache miss, but the subsequent requests for block 4 do not. ([Exercise 27.3-1](clrs-27-3.md#b98) asks you to show the contents of the cache after each request.) In epoch 3, requests for blocks 3 and 5 cause cache misses, but the request for block 4 does not, because it was recently accessed in epoch 2. Since only the first request for a block within an epoch can cause a cache miss and the cache holds <em>k</em> blocks, each epoch incurs at most <em>k</em> cache misses.

<a id="b28"></a>

Now consider the behavior of the optimal algorithm. The first request in each epoch must cause a cache miss, even for an optimal algorithm. The miss occurs because, by the definition of an epoch, there <em>must</em> have been <em>k</em> other blocks accessed since the last access to this block.

<a id="b29"></a>

Since, for each epoch, the optimal algorithm incurs at least one miss and LRU incurs at most <em>k</em>, the competitive ratio is at most <em>k</em>/1 = <em>O</em>(<em>k</em>). ▪

<a id="b30"></a>

[Exercise 27.3-3](clrs-27-3.md#b100) asks you to show that FIFO also has a competitive ratio of <em>O</em>(<em>k</em>).

<a id="b31"></a>

We could show lower bounds of Ω(<em>k</em>) on LRU and FIFO, but in fact, we can make a much stronger statement: <em>any</em> deterministic online caching algorithm must have a competitive ratio of Ω(<em>k</em>). The proof relies on an adversary who knows the online algorithm being used and can tailor the future requests to cause the online algorithm to incur more cache misses than the optimal offline algorithm.

<a id="b32"></a>

Consider a scenario in which the cache has size <em>k</em> and the set of possible blocks to request is {1, 2, … , <em>k</em> + 1}. The first <em>k</em> requests are for blocks 1, 2, … , <em>k</em>, so that both the adversary and the deterministic online algorithm place these blocks into the cache. The next request is for block <em>k</em> + 1. In order to make room in the cache for block <em>k</em> + 1, the online algorithm evicts some block <em>b</em><sub>1</sub> from the cache. The adversary, knowing that the online algorithm has just evicted block <em>b</em><sub>1</sub>, makes the next request be for <em>b</em><sub>1</sub>, so that the online algorithm must evict some other block <em>b</em><sub>2</sub> to clear room in the cache for <em>b</em><sub>1</sub>. As you might have guessed, the adversary makes the next request be for block <em>b</em><sub>2</sub>, so that the online algorithm evicts some other block <em>b</em><sub>3</sub> to make room for <em>b</em><sub>2</sub>. The online algorithm and the adversary continue in this manner. The online algorithm incurs a cache miss on every request and therefore incurs <em>n</em> cache misses over the <em>n</em> requests.

<a id="b33"></a>

Now let’s consider an optimal offline algorithm, which knows the future. As discussed in [Section 15.4](clrs-15-4.md), this algorithm is known as furthest-in-future, and it always evicts the block whose next request is furthest in the future. Since there are only <em>k</em> + 1 unique blocks, when furthest-in-future evicts a block, we know that it will not be accessed during at least the next <em>k</em> requests. Thus, after the first <em>k</em> cache misses, the optimal algorithm incurs a cache miss at most once every <em>k</em> requests. Therefore, the number of cache misses over <em>n</em> requests is at most <em>k</em> + <em>n</em>/<em>k</em>.

<a id="b34"></a>

Since the deterministic online algorithm incurs <em>n</em> cache misses and the optimal offline algorithm incurs at most <em>k</em> + <em>n</em>/<em>k</em> cache misses, the competitive ratio is at least

<a id="b35"></a>

$$
\frac{n}{k+\frac{n}{k}}=\frac{nk}{n+k^2}.
$$

<a id="b36"></a>

For <em>n</em> ≥ <em>k</em><sup>2</sup>, the above expression is at least

<a id="b37"></a>

$$
\frac{nk}{n+k^2}\ge\frac{nk}{2n}=\frac{k}{2}.
$$

<a id="b38"></a>

Thus, for sufficiently long request sequences, we have shown the following:

<a id="b39"></a>

> <strong><em>Theorem 27.4</em></strong>

<a id="b40"></a>

Any deterministic online algorithm for caching with a cache size of <em>k</em> has competitive ratio Ω(<em>k</em>). ▪

<a id="b41"></a>

Although we can analyze the common caching strategies from the point of view of competitive analysis, the results are somewhat unsatisfying. Yes, we can distinguish between algorithms with a competitive ratio of Θ(<em>k</em>) and those with unbounded competitive ratios. In the end, however, all of these competitive ratios are rather high. The online algorithms we have seen so far are deterministic, and it is this property that the adversary is able to exploit.

<a id="b42"></a>

### 27.3.2 Randomized caching algorithms

<a id="b43"></a>

If we don’t limit ourselves to deterministic online algorithms, we can use randomization to develop an online caching algorithm with a significantly smaller competitive ratio. Before describing the algorithm, let’s discuss randomization in online algorithms in general. Recall that we analyze online algorithms with respect to an adversary who knows the online algorithm and can design requests knowing the decisions made by the online algorithm. With randomization, we must ask whether the adversary also knows the random choices made by the online algorithm. An adversary who does not know the random choices is <strong><em>oblivious</em></strong>, and an adversary who knows the random choices is <strong><em>nonoblivious</em></strong>. Ideally, we prefer to design algorithms against a nonoblivious adversary, as this adversary is stronger than an oblivious one. Unfortunately, a nonoblivious adversary mitigates much of the power of randomness, as an adversary who knows the outcome of random choices typically can act as if the online algorithm is deterministic. The oblivious adversary, on the other hand, does not know the random choices of the online algorithm, and that is the adversary we typically use.

<a id="b44"></a>

As a simple illustration of the difference between an oblivious and nonoblivious adversary, imagine that you are flipping a fair coin <em>n</em> times, and the adversary wants to know how many heads you flipped. A nonoblivious adversary knows, after each flip, whether the coin came up heads or tails, and hence knows how many heads you flipped. An oblivious adversary, on the other hand, knows only that you are flipping a fair coin <em>n</em> times. The oblivious adversary, therefore, can reason that the number of heads follows a binomial distribution, so that the expected number of heads is <em>n</em>/2 (by equation (C.41) on page 1199) and the variance is <em>n</em>/4 (by equation (C.44) on page 1200). But the oblivious adversary has no way of knowing exactly how many heads you actually flipped.

<a id="b45"></a>

Let’s return to caching. We’ll start with a deterministic algorithm and then randomize it. The algorithm we’ll use is an approximation of LRU called MARKING. Rather than “least recently used,” think of MARKING as simply “recently used.” MARKING maintains a 1-bit attribute <em>mark</em> for each block in the cache. Initially, all blocks in the cache are unmarked. When a block is requested, if it is already in the cache, it is marked. If the request is a cache miss, MARKING checks to see whether there are any unmarked blocks in the cache. If all blocks are marked, then they are all changed to unmarked. Now, regardless of whether all blocks in the cache were marked when the request occurred, there is at least one unmarked block in the cache, and so an arbitrary unmarked block is evicted, and the requested block is placed into the cache and marked.

<a id="b46"></a>

How should the block to evict from among the unmarked blocks in the cache be chosen? The procedure [RANDOMIZED-MARKING](clrs-27-3.md#b47) shows the process when the block is chosen randomly. The procedure takes as input a block <em>b</em> being requested.

<a id="b47"></a>

```
RANDOMIZED-MARKING(b)
1  if block b resides in the cache,
2      b.mark = 1
3  else
4      if all blocks b′ in the cache have b′.mark = 1
5          unmark all blocks b′ in the cache, setting b′.mark = 0
6      select an unmarked block u with u.mark = 0 uniformly at random
7      evict block u
8      place block b into the cache
9      b.mark = 1
```

<a id="b48"></a>

For the purpose of analysis, we say that a new epoch begins immediately after each time line 5 executes. An epoch starts with no marked blocks in the cache. The first time a block is requested during an epoch, the number of marked blocks increases by 1, and any subsequent requests to that block do not change the number of marked blocks. Therefore, the number of marked blocks monotonically increases within an epoch. Under this view, epochs are the same as in the proof of [Theorem 27.3](clrs-27-3.md#b21): with a cache that holds <em>k</em> blocks, an epoch comprises requests for <em>k</em> distinct blocks (possibly fewer for the final epoch), and the next epoch begins upon a request for a block not in those <em>k</em>.

<a id="b49"></a>

Because we are going to analyze a randomized algorithm, we will compute the expected competitive ratio. Recall that for an input <em>I</em>, we denote the solution value of an online algorithm <em>A</em> by <em>A</em>(<em>I</em>) and the solution value of an optimal algorithm <em>F</em> by <em>F</em>(<em>I</em>). Online algorithm <em>A</em> has an <strong><em>expected competitive ratio</em></strong> <em>c</em> if for all inputs <em>I</em>, we have

<a id="b50"></a>

$$
E[A(I)] \le  cF(I),\allowbreak \tag{27.12}
$$

<a id="b51"></a>

where the expectation is taken over the random choices made by <em>A</em>.

<a id="b52"></a>

Although the deterministic MARKING algorithm has a competitive ratio of Θ(<em>k</em>) ([Theorem 27.4](clrs-27-3.md#b39) provides the lower bound and see [Exercise 27.3-4](clrs-27-3.md#b101) for the upper bound), RANDOMIZED-MARKING has a much smaller expected competitive ratio, namely <em>O</em>(lg <em>k</em>). The key to the improved competitive ratio is that the adversary cannot always make a request for a block that is not in the cache, since an oblivious adversary does not know which blocks are in the cache.

<a id="b53"></a>

> <strong><em>Theorem 27.5</em></strong>

<a id="b54"></a>

RANDOMIZED-MARKING has an expected competitive ratio of <em>O</em>(lg <em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>, against an oblivious adversary.

<a id="b55"></a>

Before proving [Theorem 27.5](clrs-27-3.md#b53), we prove a basic probabilistic fact.

<a id="b56"></a>

> <strong><em>Lemma 27.6</em></strong>

<a id="b57"></a>

Suppose that a bag contains <em>x</em> + <em>y</em> balls: <em>x</em> − 1 blue balls, <em>y</em> white balls, and 1 red ball. You repeatedly choose a ball at random and remove it from the bag until you have chosen a total of <em>m</em> balls that are either blue or red, where <em>m</em> ≤ <em>x</em>. You set aside each white ball you choose. Then, one of the balls chosen is the red ball with probability <em>m</em>/<em>x</em>.

<a id="b58"></a>

<strong><em>Proof</em></strong> Choosing a white ball does not affect how many blue or red balls are chosen in any way. Therefore, we can continue the analysis as if there were no white balls and the bag contains just <em>x</em> − 1 blue balls and 1 red ball.

<a id="b59"></a>

Let <em>A</em> be the event that the red ball is not chosen, and let <em>A</em><sub><em>i</em></sub> be the event that the <em>i</em>th draw does not choose the red ball. By equation (C.22) on page 1190, we have

<a id="b60"></a>

$$
\begin{aligned}\Pr\{A\}&=\Pr\{A_1\cap A_2\cap\cdots\cap A_m\}\\&=\Pr\{A_1\}\cdot\Pr\{A_2\mid A_1\}\cdot\Pr\{A_3\mid A_1\cap A_2\}\cdots\\&\quad\Pr\{A_m\mid A_1\cap A_2\cap\cdots\cap A_{m-1}\}.\end{aligned}\tag{27.13}
$$

<a id="b61"></a>

The probability Pr{<em>A</em><sub>1</sub>} that the first ball is blue equals (<em>x</em> − 1)/<em>x</em>, since initially there are <em>x</em> − 1 blue balls and 1 red ball. More generally, we have

<a id="b62"></a>

$$
\Pr\{A_i\mid A_1\cap\cdots\cap A_{i-1}\}=\frac{x-i}{x-i+1},\tag{27.14}
$$

<a id="b63"></a>

since the <em>i</em>th draw is from <em>x</em> − <em>i</em> blue balls and 1 red ball. Equations (27.13) and (27.14) give

<a id="b64"></a>

$$
\Pr\{A\}=\left(\frac{x-1}{x}\right)\left(\frac{x-2}{x-1}\right)\left(\frac{x-3}{x-2}\right)\cdots\left(\frac{x-m+1}{x-m+2}\right)\left(\frac{x-m}{x-m+1}\right).\tag{27.15}
$$

<a id="b65"></a>

The right-hand side of equation (27.15) is a telescoping product, similar to the telescoping series in equation (A.12) on page 1143. The numerator of one term equals the denominator of the next, so that everything except the first denominator and last numerator cancel, and we obtain Pr{<em>A</em>} = (<em>x</em> − <em>m</em>)/<em>x</em>. Since we actually want to compute Pr{<em>Ā</em>} = 1 − Pr{<em>A</em>}, that is, the probability that the red ball <em>is</em> chosen, we get Pr{<em>Ā</em>} = 1 − (<em>x</em> − <em>m</em>)/<em>x</em> = <em>m</em>/<em>x</em>. ▪

<a id="b66"></a>

Now we can prove [Theorem 27.5](clrs-27-3.md#b53).

<a id="b67"></a>

<strong><em>Proof</em></strong> We’ll analyze RANDOMIZED-MARKING one epoch at a time. Within epoch <em>i</em>, any request for a block <em>b</em> that is not the first request for block <em>b</em> in epoch <em>i</em> must result in a cache hit, since after the first request in epoch <em>i</em>, block <em>b</em> resides in the cache and is marked, so that it cannot be evicted during the epoch. Therefore, since we are counting cache misses, we’ll consider only the first request for each block within each epoch, disregarding all other requests.

<a id="b68"></a>

We can classify the requests in an epoch as either old or new. If block <em>b</em> resides in the cache at the start of epoch <em>i</em>, each request for block <em>b</em> during epoch <em>i</em> is an <strong><em>old request</em></strong>. Old requests in epoch <em>i</em> are for blocks requested in epoch <em>i</em> − 1. If a request in epoch <em>i</em> is not old, it is a <strong><em>new request</em></strong>, and it is for a block not requested in epoch <em>i</em> − 1. All requests in epoch 1 are new. For example, let’s look again at the request sequence in example (27.11):

<a id="b69"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1, 2, 1, 5 | 4, 4, 1, 2, 4, 2 | 3, 4, 5 | 2, 2, 1, 2, 2. |

<a id="b70"></a>

Since we can disregard all requests for a block within an epoch other than the first request, to analyze the cache behavior, we can view this request sequence as just

<a id="b71"></a>

|   |   |   |   |
| --- | --- | --- | --- |
| 1, 2, 5 | 4, 1, 2 | 3, 4, 5 | 2, 1. |

<a id="b72"></a>

All three requests in epoch 1 are new. In epoch 2, the requests for blocks 1 and 2 are old, but the request for block 4 is new. In epoch 3, the request for block 4 is old, and the requests for blocks 3 and 5 are new. Both requests in epoch 4 are new.

<a id="b73"></a>

Within an epoch, each new request must cause a cache miss since, by definition, the block is not already in the cache. An old request, on the other hand, may or may not cause a cache miss. The old block is in the cache at the beginning of the epoch, but other requests might cause it to be evicted. Returning to our example, in epoch 2, the request for block 4 must cause a cache miss, as this request is new. The request for block 1, which is old, may or may not cause a cache miss. If block 1 was evicted when block 4 was requested, then a cache miss occurs and block 1 must be brought back into the cache. If instead block 1 was not evicted when block 4 was requested, then the request for block 1 results in a cache hit. The request for block 2 could incur a cache miss under two scenarios. One is if block 2 was evicted when block 4 was requested. The other is if block 1 was evicted when block 4 was requested, and then block 2 was evicted when block 1 was requested. We see that, within an epoch, each ensuing old request has an increasing chance of causing a cache miss.

<a id="b74"></a>

Because we consider only the first request for each block within an epoch, we assume that each epoch contains exactly <em>k</em> requests, and each request within an epoch is for a unique block. (The last epoch might contain fewer than <em>k</em> requests. If it does, just add dummy requests to fill it out to <em>k</em> requests.) In epoch <em>i</em>, denote the number of new requests by <em>r</em><sub><em>i</em></sub> ≥ 1 (an epoch must contain at least one new request), so that the number of old requests is <em>k</em> − <em>r</em><sub><em>i</em></sub>. As mentioned above, a new request always incurs a cache miss.

<a id="b75"></a>

Let us now focus on an arbitrary epoch <em>i</em> to obtain a bound on the expected number of cache misses within that epoch. In particular, let’s think about the <em>j</em>th old request within the epoch, where 1 ≤ <em>j</em> &lt; <em>k</em>. Denote by <em>b</em><sub><em>ij</em></sub> the block requested in the <em>j</em>th old request of epoch <em>i</em>, and denote by <em>n</em><sub><em>ij</em></sub> and <em>o</em><sub><em>ij</em></sub> the number of new and old requests, respectively, that occur within epoch <em>i</em> but before the <em>j</em>th old request. Because <em>j</em> − 1 old requests occur before the <em>j</em>th old request, we have <em>o</em><sub><em>ij</em></sub> = <em>j</em> − 1. We will show that the probability of a cache miss upon the <em>j</em> th old request is <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>o</em><sub><em>ij</em></sub>), or <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>j</em> + 1).

<a id="b76"></a>

Start by considering the first old request, for block <em>b</em><sub><em>i</em>,1</sub>. What is the probability that this request causes a cache miss? It causes a cache miss precisely when one of the <em>n</em><sub><em>i</em>,1</sub> previous requests resulted in <em>b</em><sub><em>i</em>,1</sub> being evicted. We can determine the probability that <em>b</em><sub><em>i</em>,1</sub> was chosen for eviction by using [Lemma 27.6](clrs-27-3.md#b56): consider the <em>k</em> blocks in the cache to be <em>k</em> balls, with block <em>b</em><sub><em>i</em>,1</sub> as the red ball, the other <em>k</em> − 1 blocks as the <em>k</em> − 1 blue balls, and no white balls. Each of the <em>n</em><sub><em>i</em>,1</sub> requests chooses a block to evict with equal probability, corresponding to drawing balls <em>n</em><sub><em>i</em>,1</sub> times. Thus, we can apply [Lemma 27.6](clrs-27-3.md#b56) with <em>x</em> = <em>k</em>, <em>y</em> = 0, and <em>m</em> = <em>n</em><sub><em>i</em>,1</sub>, deriving the probability of a cache miss upon the first old request as <em>n</em><sub><em>i</em>,1</sub>/<em>k</em>, which equals <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>j</em> + 1) since <em>j</em> = 1.

<a id="b77"></a>

In order to determine the probability of a cache miss for subsequent old requests, we’ll need an additional observation. Let’s consider the second old request, which is for block <em>b</em><sub><em>i</em>,2</sub>. This request causes a cache miss precisely when one of the previous requests evicts <em>b</em><sub><em>i</em>,2</sub>. Let’s consider two cases, based on the request for <em>b</em><sub><em>i</em>,1</sub>. In the first case, suppose that the request for <em>b</em><sub><em>i</em>,1</sub> did not cause an eviction, because <em>b</em><sub><em>i</em>,1</sub> was already in the cache. Then, the only way that <em>b</em><sub><em>i</em>,2</sub> could have been evicted is by one of the <em>n</em><sub><em>i</em>,2</sub> new requests that precedes it. What is the probability that this eviction happens? There are <em>n</em><sub><em>i</em>,2</sub> chances for <em>b</em><sub><em>i</em>,2</sub> to be evicted, but we also know that there is one block in the cache, namely <em>b</em><sub><em>i</em>,1</sub>, that is not evicted. Thus, we can again apply [Lemma 27.6](clrs-27-3.md#b56), but with <em>b</em><sub><em>i</em>,1</sub> as the white ball, <em>b</em><sub><em>i</em>,2</sub> as the red ball, the remaining blocks as the blue balls, and drawing balls <em>n</em><sub><em>i</em>,2</sub> times. Applying [Lemma 27.6](clrs-27-3.md#b56), with <em>x</em> = <em>k</em> − 1, <em>y</em> = 1, and <em>m</em> = <em>n</em><sub><em>i</em>,2</sub>, we find that the probability of a cache miss is <em>n</em><sub><em>i</em>,2</sub>/(<em>k</em> − 1). In the second case, the request for <em>b</em><sub><em>i</em>,1</sub> does cause an eviction, which can happen only if one of the new requests preceding the request for <em>b</em><sub><em>i</em>,1</sub> evicts <em>b</em><sub><em>i</em>,1</sub>. Then, the request for <em>b</em><sub><em>i</em>,1</sub> brings <em>b</em><sub><em>i</em>,1</sub> back into the cache and evicts some other block. In this case, we know that of the new requests, one of them did not result in <em>b</em><sub><em>i</em>,2</sub> being evicted, since <em>b</em><sub><em>i</em>,1</sub> was evicted. Therefore, <em>n</em><sub><em>i</em>,2</sub> − 1 new requests could evict <em>b</em><sub><em>i</em>,2</sub>, as could the request for <em>b</em><sub><em>i</em>,1</sub>, so that the number of requests that could evict <em>b</em><sub><em>i</em>,2</sub> is <em>n</em><sub><em>i</em>,2</sub>. Each such request evicts a block chosen from among <em>k</em> − 1 blocks, since the request that resulted in evicting <em>b</em><sub><em>i</em>,1</sub> did not also cause <em>b</em><sub><em>i</em>,2</sub> to be evicted. Therefore, we can apply [Lemma 27.6](clrs-27-3.md#b56), with <em>x</em> = <em>k</em> − 1, <em>y</em> = 1, and <em>m</em> = <em>n</em><sub><em>i</em>,2</sub>, and get that the probability of a miss is <em>n</em><sub><em>i</em>,2</sub>/(<em>k</em> − 1). In both cases the probability is the same, and it equals <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>j</em> + 1) since <em>j</em> = 2.

<a id="b78"></a>

More generally, <em>o</em><sub><em>ij</em></sub> old requests occur before the <em>j</em>th old request. Each of these prior old requests either caused an eviction or did not. For those that caused an eviction, it is because they were evicted by a previous request, and for those that did not cause an eviction, it is because they were not evicted by any previous request. In either case, we can decrease the number of blocks that the random process is choosing from by 1 for each old request, and thus <em>o</em><sub><em>ij</em></sub> requests cannot cause <em>b</em><sub><em>ij</em></sub> to be evicted. Therefore, we can use [Lemma 27.6](clrs-27-3.md#b56) to determine the probability that <em>b</em><sub><em>ij</em></sub> was evicted by a previous request, with <em>x</em> = <em>k</em> − <em>o</em><sub><em>ij</em></sub>, <em>y</em> = <em>o</em><sub><em>ij</em></sub> and <em>m</em> = <em>n</em><sub><em>ij</em></sub>. Thus, we have proven our claim that the probability of a cache miss on the <em>j</em>th request for an old block is <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>o</em><sub><em>ij</em></sub>), or <em>n</em><sub><em>ij</em></sub>/(<em>k</em> − <em>j</em> + 1). Since <em>n</em><sub><em>ij</em></sub> ≤ <em>r</em><sub><em>i</em></sub> (recall that <em>r</em><sub><em>i</em></sub> is the number of new requests during epoch <em>i</em>), we have an upper bound of <em>r</em><sub><em>i</em></sub>/(<em>k</em> − <em>j</em> + 1) on the probability that the <em>j</em>th old request incurs a cache miss.

<a id="b79"></a>

We can now compute the expected number of misses during epoch <em>i</em> using indicator random variables, as introduced in [Section 5.2](clrs-5-2.md). We define indicator random variables

<a id="b80"></a>

<em>Y</em><sub><em>ij</em></sub> = I{the <em>j</em>th old request in epoch <em>i</em> incurs a cache miss},

<a id="b81"></a>

<em>Z</em><sub><em>ij</em></sub> = I{the <em>j</em> th new request in epoch <em>i</em> incurs a cache miss}.

<a id="b82"></a>

We have <em>Z</em><sub><em>ij</em></sub> = 1 for <em>j</em> = 1, 2, … , <em>r</em><sub><em>i</em></sub>, since every new request results in a cache miss. Let <em>X</em><sub><em>i</em></sub> be the random variable denoting the number of cache misses during epoch <em>i</em>, so that

<a id="b83"></a>

$$
X_i=\sum_{j=1}^{k-r_i}Y_{ij}+\sum_{j=1}^{r_i}Z_{ij},
$$

<a id="b84"></a>

and so

<a id="b85"></a>

$$
\begin{aligned}\mathrm E[X_i]&=\mathrm E\left[\sum_{j=1}^{k-r_i}Y_{ij}+\sum_{j=1}^{r_i}Z_{ij}\right]\\&=\sum_{j=1}^{k-r_i}\mathrm E[Y_{ij}]+\sum_{j=1}^{r_i}\mathrm E[Z_{ij}]\quad\text{(by linearity of expectation)}\\&\le\sum_{j=1}^{k-r_i}\frac{r_i}{k-j+1}+\sum_{j=1}^{r_i}1\quad\text{(by Lemma 5.1 on page 130)}\\&=r_i\left(\sum_{j=1}^{k-r_i}\frac1{k-j+1}+1\right)\\&\le r_i\left(\sum_{j=1}^{k-1}\frac1{k-j+1}+1\right)\\&=r_i H_k\qquad\text{(by equation (A.8) on page 1142)},\end{aligned}\tag{27.16}
$$

<a id="b86"></a>

where <em>H</em><sub><em>k</em></sub> is the <em>k</em>th harmonic number.

<a id="b87"></a>

To compute the expected total number of cache misses, we sum over all epochs. Let <em>p</em> denote the number of epochs and <em>X</em> be the random variable denoting the number of cache misses. Then, we have X = ∑<sub>i=1</sub><sup>p</sup> X<sub>i</sub>, so that

<a id="b88"></a>

$$
\begin{aligned}\mathrm E[X]&=\mathrm E\left[\sum_{i=1}^p X_i\right]\\&=\sum_{i=1}^p\mathrm E[X_i]&&\text{(by linearity of expectation)}\\&\le\sum_{i=1}^p r_i H_k&&\text{(by inequality (27.16))}\\&=H_k\sum_{i=1}^p r_i.\end{aligned}\tag{27.17}
$$

<a id="b89"></a>

To complete the analysis, we need to understand the behavior of the optimal offline algorithm. It could make a completely different set of decisions from those made by RANDOMIZED-MARKING, and at any point its cache may look nothing like the cache of the randomized algorithm. Yet, we want to relate the number of cache misses of the optimal offline algorithm to the value in inequality (27.17), in order to have a competitive ratio that does not depend on ∑<sub>i=1</sub><sup>p</sup> r<sub>i</sub>. Focusing on individual epochs won’t suffice. At the beginning of any epoch, the offline algorithm might have loaded the cache with exactly the blocks that will be requested in that epoch. Therefore, we cannot take any one epoch in isolation and claim that an offline algorithm must suffer any cache misses during that epoch.

<a id="b90"></a>

If we consider two consecutive epochs, however, we can better analyze the optimal offline algorithm. Consider two consecutive epochs, <em>i</em> −1 and <em>i</em>. Each contains <em>k</em> requests for <em>k</em> different blocks. (Recall our assumption that all requests are first requests in an epoch.) Epoch <em>i</em> contains <em>r</em><sub><em>i</em></sub> requests for new blocks, that is, blocks that were not requested during epoch <em>i</em> − 1. Therefore, the number of distinct requests during epochs <em>i</em>−1 and <em>i</em> is exactly <em>k</em>+<em>r</em><sub><em>i</em></sub>. No matter what the cache contents were at the beginning of epoch <em>i</em> − 1, after <em>k</em> + <em>r</em><sub><em>i</em></sub> distinct requests, there must be at least <em>r</em><sub><em>i</em></sub> cache misses. There could be more, but there is no way to have fewer. Letting <em>m</em><sub><em>i</em></sub> denote the number of cache misses of the offline algorithm during epoch <em>i</em>, we have just argued that

<a id="b91"></a>

$$
m_{i-1} + m_{i} \ge  r_{i}.\tag{27.18}
$$

<a id="b92"></a>

The total number of cache misses of the offline algorithm is

<a id="b93"></a>

$$
\begin{aligned}\sum_{i=1}^p m_i&=\frac12\sum_{i=1}^p2m_i\\&=\frac12\left(m_1+\sum_{i=2}^p(m_{i-1}+m_i)+m_p\right)\\&\ge\frac12\left(m_1+\sum_{i=2}^p(m_{i-1}+m_i)\right)\\&\ge\frac12\left(m_1+\sum_{i=2}^p r_i\right)\quad\text{(by inequality (27.18))}\\&=\frac12\sum_{i=1}^p r_i\qquad\text{(because }m_1=r_1).\end{aligned}
$$

<a id="b94"></a>

The justification <em>m</em><sub>1</sub> = <em>r</em><sub>1</sub> for the last equality follows because, by our assumptions, the cache starts out empty and every request incurs a cache miss in the first epoch, even for the optimal offline adversary.

<a id="b95"></a>

To conclude the analysis, because we have an upper bound of H<sub>k</sub> ∑<sub>i=1</sub><sup>p</sup> r<sub>i</sub> on the expected number of cache misses for RANDOMIZED-MARKING and a lower bound of ½ ∑<sub>i=1</sub><sup>p</sup> r<sub>i</sub> on the number of cache misses for the optimal offline algorithm, the expected competitive ratio is at most

<a id="b96"></a>

$$
\begin{aligned}\frac{H_k\sum_{i=1}^p r_i}{\frac12\sum_{i=1}^p r_i}&=2H_k\\&=2\ln k+O(1)\quad\text{(by equation (A.9) on page 1142)}\\&=O(\lg k).\end{aligned}
$$

▪

<a id="b97"></a>

### Exercises

<a id="b98"></a>

<strong>27.3-1</strong> For the cache sequence (27.10), show the contents of the cache after each request and count the number of cache misses. How many misses does each epoch incur?

<a id="b99"></a>

<strong>27.3-2</strong> Show that LFU has a competitive ratio of Θ(<em>n</em>/<em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>.

<a id="b100"></a>

<strong>27.3-3</strong> Show that FIFO has a competitive ratio of <em>O</em>(<em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>.

<a id="b101"></a>

<strong>27.3-4</strong> Show that the deterministic MARKING algorithm has a competitive ratio of <em>O</em>(<em>k</em>) for the online caching problem with <em>n</em> requests and a cache of size <em>k</em>.

<a id="b102"></a>

<strong>27.3-5</strong> [Theorem 27.4](clrs-27-3.md#b39) shows that any deterministic online algorithm for caching has a competitive ratio of Ω(<em>k</em>), where <em>k</em> is the cache size. One way in which an algorithm might be able to perform better is to have some ability to know what the next few requests will be. We say that an algorithm is <strong><em>l-lookahead</em></strong> if it has the ability to look ahead at the next <em>l</em> requests. Prove that for every constant <em>l</em> ≥ 0 and every cache size <em>k</em> ≥1, every deterministic <em>l</em>-lookahead algorithm has competitive ratio Ω(<em>k</em>).
