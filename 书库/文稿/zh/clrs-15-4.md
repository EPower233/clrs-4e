# 15.4 离线缓存

原版第 581–590 页 · [English](../en/clrs-15-4.md) · [目录](../目录.md)

[讲义](clrs-sup-1-l-15-5.md#b0) · [手册](clrs-sup-2-l-15-5.md#b0)

<a id="b0"></a>

计算机系统可以把主存中的部分内容存放在高速缓存中，以缩短数据访问时间。高速缓存是一种容量较小但速度更快的存储器。它以缓存块为单位组织数据，每块通常有 32、64 或 128 个字节。在虚拟内存系统中，也可以把主存看作驻留在磁盘上的数据的高速缓存。这时，块称为页，典型大小为 4096 字节。

<a id="b1"></a>

计算机程序在执行过程中会发出一系列存储器访问请求。假设共有 <em>n</em> 次请求，依次访问块 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>，…，<em>b</em><sub><em>n</em></sub> 中的数据。访问序列中的块不一定各不相同，事实上，任何一个给定的块通常都会被访问多次。例如，一个访问四个不同块 <em>p</em>, <em>q</em>, <em>r</em>, <em>s</em> 的程序，可能依次请求访问块 <em>s</em>, <em>q</em>, <em>s</em>, <em>q</em>, <em>q</em>, <em>s</em>, <em>p</em>, <em>p</em>, <em>r</em>, <em>s</em>, <em>s</em>, <em>q</em>, <em>p</em>, <em>r</em>，<em>q</em>。高速缓存最多能容纳固定数目 <em>k</em> 个缓存块。第一次请求之前，高速缓存为空。每次请求至多使一个块进入高速缓存，也至多使一个块被逐出高速缓存。收到对块 <em>b</em><sub><em>i</em></sub> 的请求时，可能出现以下三种情形之一。

<a id="b2"></a>

1\. 因为先前请求过同一个块，块 <em>b</em><sub><em>i</em></sub> 已在缓存中。缓存保持不变。这种情形称为缓存命中。

<a id="b3"></a>

2\. 此时块 <em>b</em><sub><em>i</em></sub> 不在缓存中，但缓存中的块数少于 <em>k</em>。这时，将块 <em>b</em><sub><em>i</em></sub> 放入缓存，缓存中的块数比请求之前多 1。

<a id="b4"></a>

3\. 此时块 <em>b</em><sub><em>i</em></sub> 不在缓存中，且缓存已满，即其中已有 <em>k</em> 个块。要将块 <em>b</em><sub><em>i</em></sub> 放入缓存，但在此之前，必须先从缓存中淘汰某个其他块以腾出空间。

<a id="b5"></a>

后两种情形下，请求的块原先都不在缓存中，这称为缓存未命中。目标是使整个 <em>n</em> 次请求序列中的缓存未命中次数最少，或者等价地，使缓存命中次数最多。当缓存中的块数少于 <em>k</em> 时，也就是初次填充缓存的过程中，发生的缓存未命中称为强制未命中，因为先前无论做出什么决策，都无法将所请求的块保留在缓存中。当缓存已满且发生缓存未命中时，理想的做法是选择淘汰某个块，使得整个后续请求序列的缓存未命中次数尽可能少。

<a id="b6"></a>

通常，缓存是一个在线问题。也就是说，计算机必须在不知道未来请求的情况下，决定将哪些块保留在缓存中。不过，这里我们考虑这个问题的离线版本，即计算机事先知道全部 <em>n</em> 次请求的序列和缓存大小 <em>k</em>，目标是使缓存未命中的总次数最少。

<a id="b7"></a>

为了求解这个离线问题，可以使用一种称为“最晚再次访问”的贪心策略。该策略选择淘汰缓存中在请求序列里下一次访问时间最晚的块。直观上看，这种策略很有道理。一样东西如果暂时用不上，何必还留在手边呢？我们将证明离线缓存问题具有最优子结构，且最晚再次访问策略具有贪心选择性质，从而说明最晚再次访问策略确实是最优的。

<a id="b8"></a>

你也许会想，既然计算机通常并不事先知道请求序列，研究离线问题还有什么意义呢？其实是有意义的。在某些情况下，你确实能预先知道请求序列。例如，如果把主存视为缓存，全部数据则存放在磁盘（或固态硬盘）上，那么有些算法可以事先规划好所有读写操作。此外，还可以用最优算法产生的缓存未命中次数作为基准，比较在线算法的性能。[第 27.3 节](clrs-27-3.md)将采用这种做法。

<a id="b9"></a>

离线缓存甚至可以用来为现实问题建模。例如，假设你事先知道 <em>n</em> 个活动的固定日程以及各活动的地点。同一地点可以多次举办活动，时间上不一定连续。你管理着一支由 <em>k</em> 名工作人员组成的队伍，需要确保每项活动举行时都有一名工作人员在场，同时又希望工作人员转移地点的次数尽可能少。这里，工作人员相当于块，活动相当于请求，而调动一名工作人员就相当于一次缓存未命中。

<a id="b10"></a>

### 离线缓存的最优子结构

<a id="b11"></a>

为了说明离线问题具有最优子结构，我们如下定义子问题 (<em>C</em>, <em>i</em>)。在收到对块 <em>b</em><sub><em>i</em></sub> 的请求时，缓存配置为 <em>C</em>，要处理对块 <em>b</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em>+1</sub>，…，<em>b</em><sub><em>n</em></sub> 的请求。这里，<em>C</em> 是满足 |<em>C</em> | ≤ <em>k</em> 的块集合的一个子集。子问题 (<em>C</em>, <em>i</em>) 的解是一系列决策，指定收到对块 <em>b</em><sub><em>i</em></sub>, <em>b</em><sub><em>i</em>+1</sub>，…，<em>b</em><sub><em>n</em></sub> 的每次请求时要淘汰哪个块（如果需要淘汰的话）。子问题 (<em>C</em>, <em>i</em>) 的最优解使缓存未命中次数最少。

<a id="b12"></a>

考虑子问题 (<em>C</em>, <em>i</em>) 的一个最优解 <em>S</em>。设 <em>C</em>′ 为按照解 <em>S</em> 处理完对块 <em>b</em><sub><em>i</em></sub> 的请求后缓存中的内容。令 <em>S</em>′ 为 <em>S</em> 中对应于由此产生的子问题 (<em>C</em>′, <em>i</em> + 1) 的子解。如果对 <em>b</em><sub><em>i</em></sub> 的请求导致缓存命中，缓存就保持不变，因而 <em>C</em>′ = <em>C</em>。如果对块 <em>b</em><sub><em>i</em></sub> 的请求导致缓存未命中，缓存的内容就会改变，因而 <em>C</em>′ ≠ <em>C</em>。我们断言，无论哪种情形，<em>S</em>′ 都是子问题 (<em>C</em>′, <em>i</em> + 1) 的最优解。为什么呢？如果 <em>S</em>′ 并非子问题 (<em>C</em>′, <em>i</em> + 1) 的最优解，那么子问题 (<em>C</em>′, <em>i</em> + 1) 就存在另一个解 <em>S</em>″，其缓存未命中次数比 <em>S</em>′ 少。将 <em>S</em>″ 与 <em>S</em> 在收到对块 <em>b</em><sub><em>i</em></sub> 的请求时所做的决策结合起来，就能得到另一个缓存未命中次数比 <em>S</em> 少的解，这与 <em>S</em> 是子问题 (<em>C</em>, <em>i</em>) 的最优解这一假设矛盾。

<a id="b13"></a>

为了定量描述递归解法，还需要引入一些记号。设 <em>R</em><sub><em>C</em>,<em>i</em></sub> 为从缓存配置 <em>C</em> 出发，处理一次对块 <em>b</em><sub><em>i</em></sub> 的请求后，紧接着可能出现的所有缓存配置构成的集合。如果请求导致缓存命中，缓存保持不变，因而 <em>R</em><sub><em>C</em>,<em>i</em></sub> = {<em>C</em> }。如果对 <em>b</em><sub><em>i</em></sub> 的请求导致缓存未命中，则有两种可能。若缓存未满 (|<em>C</em> | &lt; <em>k</em>)，说明缓存尚在填充中，唯一的选择是将 <em>b</em><sub><em>i</em></sub> 插入缓存，因而 <em>R</em><sub><em>C</em>,<em>i</em></sub>= {<em>C</em> ∪ {<em>b</em><sub><em>i</em></sub>}}。若缓存未命中时缓存已满 (|<em>C</em> | = <em>k</em>)，则 <em>R</em><sub><em>C</em>,<em>i</em></sub> 包含 <em>k</em> 种可能的配置，<em>C</em> 中每一个可以被淘汰并由块 <em>b</em><sub><em>i</em></sub> 替换的候选块对应一种配置。此时，<em>R</em><sub><em>C</em>,<em>i</em></sub> = {(<em>C</em> − {<em>x</em>}) ∪ {<em>b</em><sub><em>i</em></sub>} : <em>x</em> ∈ <em>C</em> }。例如，若 <em>C</em> = {<em>p</em>, <em>q</em>, <em>r</em>}, <em>k</em> = 3，且请求的是块 <em>s</em>，则 <em>R</em><sub><em>C</em>,<em>i</em></sub> = {{<em>p</em>, <em>q</em>, <em>s</em>},{<em>p</em>, <em>r</em>, <em>s</em>},{<em>q</em>, <em>r</em>, <em>s</em>}}。

<a id="b14"></a>

用 miss(<em>C</em>, <em>i</em>) 表示求解子问题 (<em>C</em>, <em>i</em>) 时的最少缓存未命中次数。miss(<em>C</em>, <em>i</em>) 的递归式如下

<a id="b15"></a>

$$
\mathit{miss}(C,i)=\begin{cases}0&\text{若 }i=n\text{ 且 }b_n\in C\,,\\1&\text{若 }i=n\text{ 且 }b_n\notin C\,,\\\mathit{miss}(C,i+1)&\text{若 }i<n\text{ 且 }b_i\in C\,,\\1+\min\{\mathit{miss}(C',i+1):C'\in R_{C,i}\}&\text{若 }i<n\text{ 且 }b_i\notin C\,.\end{cases}
$$

<a id="b16"></a>

### 贪心选择性质

<a id="b17"></a>

为了证明最晚再次访问策略能得到最优解，我们需要说明最优离线缓存具有贪心选择性质。结合最优子结构性质和贪心选择性质，就能证明最晚再次访问策略产生的缓存未命中次数最少。

<a id="b18"></a>

> 定理 15.5（最优离线缓存具有贪心选择性质）

<a id="b19"></a>

考虑子问题 (<em>C</em>, <em>i</em>)，假设缓存 <em>C</em> 已经装满 <em>k</em> 个块，且发生了缓存未命中。在请求块 <em>b</em><sub><em>i</em></sub> 时，设 <em>z</em> = <em>b</em><sub><em>m</em></sub> 为 <em>C</em> 中下一次访问时间最晚的块。（如果缓存中有些块再也不会被访问，就任选一个这样的块作为块 <em>z</em>，并添加一个对块 <em>z</em> = <em>b</em><sub><em>m</em></sub> = <em>b</em><sub><em>n</em>+1</sub> 的虚构请求。）那么，子问题 (<em>C</em>, <em>i</em>) 的某个最优解会在收到对块 <em>b</em><sub><em>i</em></sub> 的请求时淘汰块 <em>z</em>。

<a id="b20"></a>

证明　设 <em>S</em> 是子问题 (<em>C</em>, <em>i</em>) 的一个最优解。如果 <em>S</em> 在收到对块 <em>b</em><sub><em>i</em></sub> 的请求时淘汰块 <em>z</em>，证明就完成了，因为这时已经说明某个最优解包含淘汰 <em>z</em> 这一决策。

<a id="b21"></a>

现在假设最优解 <em>S</em> 在收到对块 <em>b</em><sub><em>i</em></sub> 的请求时淘汰了另一个块 <em>x</em>。我们将为子问题 (<em>C</em>, <em>i</em>) 构造另一个解 <em>S</em>′，它在收到对 <em>b</em><sub><em>i</em></sub> 的请求时改为淘汰块 <em>z</em>，保留 <em>x</em>，并且产生的缓存未命中次数不多于 <em>S</em>。因此，<em>S</em>′ 也是最优的。由于不同的解可能产生不同的缓存配置，用 <em>C</em><sub><em>S</em>,<em>j</em></sub> 表示采用解 <em>S</em> 时，在收到对某个块 <em>b</em><sub><em>j</em></sub> 的请求之前那一刻的缓存配置，对解 <em>S</em>′ 也用 <em>C</em><sub><em>S</em>′,<em>j</em></sub> 作类似的表示。下面将说明如何构造具有以下性质的 <em>S</em>′。

<a id="b22"></a>

1\. 对于 <em>j</em> = <em>i</em> + 1，…，<em>m</em>，令 <em>D</em><sub><em>j</em></sub> = <em>C</em><sub><em>S</em>,<em>j</em></sub> ∩ <em>C</em><sub><em>S</em>′,<em>j</em></sub>。则 |<em>D</em><sub><em>j</em></sub> | ≥ <em>k</em> − 1，因此缓存配置 <em>C</em><sub><em>S</em>,<em>j</em></sub> 和 <em>C</em><sub><em>S</em>′,<em>j</em></sub> 至多相差一个块。若它们不同，则存在某个块 <em>y</em> ≠ <em>z</em>，使得 <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>} 且 <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>y</em>}。

<a id="b23"></a>

2\. 对于块 <em>b</em><sub><em>i</em></sub>，…，<em>b</em><sub><em>m</em>−1</sub> 的每一次请求，如果解 <em>S</em> 发生缓存命中，那么解 <em>S</em>′ 也发生缓存命中。

<a id="b24"></a>

3\. 对所有 <em>j</em> &gt; <em>m</em>，缓存配置 <em>C</em><sub><em>S</em>,<em>j</em></sub> 和 <em>C</em><sub><em>S</em>′,<em>j</em></sub> 完全相同。

<a id="b25"></a>

4\. 在对块 <em>b</em><sub><em>i</em></sub>，…，<em>b</em><sub><em>m</em></sub> 的请求序列中，解 <em>S</em>′ 产生的缓存未命中次数不多于解 <em>S</em> 产生的缓存未命中次数。

<a id="b26"></a>

我们将用归纳法证明这些性质对各次请求都成立。1. 对于 <em>j</em> = <em>i</em> +1，…，<em>m</em>，我们对 <em>j</em> 进行归纳。在基本情形下，初始缓存 <em>C</em><sub><em>S</em>,<em>i</em></sub> 和 <em>C</em><sub><em>S</em>′,<em>i</em></sub> 完全相同。收到对块 <em>b</em><sub><em>i</em></sub> 的请求时，解 <em>S</em> 淘汰 <em>x</em>，解 <em>S</em>′ 淘汰 <em>z</em>。于是缓存配置 <em>C</em><sub><em>S</em>,<em>i</em>+1</sub> 和 <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> 只相差一个块，且 <em>C</em><sub><em>S</em>,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>z</em>}, <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>x</em>}，<em>x</em> ≠ <em>z</em>。

<a id="b27"></a>

归纳步骤定义当 <em>i</em> + 1 ≤ <em>j</em> ≤ <em>m</em> − 1 时，解 <em>S</em>′ 如何处理对块 <em>b</em><sub><em>j</em></sub> 的请求。归纳假设是，在收到对 <em>b</em><sub><em>j</em></sub> 的请求时，性质 1 成立。由于 <em>z</em> = <em>b</em><sub><em>m</em></sub> 是 <em>C</em><sub><em>S</em>,<em>i</em></sub> 中下一次访问时间最晚的块，我们知道 <em>b</em><sub><em>j</em></sub> ≠ <em>z</em>。分以下几种情形讨论。

<a id="b28"></a>

- 如果 <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub>（因而 |<em>D</em><sub><em>j</em></sub> | = <em>k</em>），则解 <em>S</em>′ 在收到对 <em>b</em><sub><em>j</em></sub> 的请求时做出与 <em>S</em> 相同的决策，因而 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub>。

<a id="b29"></a>

- 如果 |<em>D</em><sub><em>j</em></sub>| = <em>k</em> − 1 且 <em>b</em><sub><em>j</em></sub> ∈ <em>D</em><sub><em>j</em></sub>，则两个缓存都已包含块 <em>b</em><sub><em>j</em></sub>，解 <em>S</em> 和 <em>S</em>′ 都发生缓存命中。因此，<em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>,<em>j</em></sub> 且 <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub>。

<a id="b30"></a>

- 如果 |<em>D</em><sub><em>j</em></sub> | = <em>k</em> − 1 且 <em>b</em><sub><em>j</em></sub> ∉ <em>D</em><sub><em>j</em></sub>，那么由于 <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>} 且 <em>b</em><sub><em>j</em></sub> ≠ <em>z</em>，解 <em>S</em> 发生缓存未命中。它要么淘汰块 <em>z</em>，要么淘汰某个块 <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>。

<a id="b31"></a>

- 如果解 <em>S</em> 淘汰块 <em>z</em>，则 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}。根据 <em>b</em><sub><em>j</em></sub> = <em>y</em> 是否成立，又分两种情况。

<a id="b32"></a>

- 如果 <em>b</em><sub><em>j</em></sub> = <em>y</em>，则解 <em>S</em>′ 发生缓存命中，因而 <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}。于是 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub>。

<a id="b33"></a>

- 如果 <em>b</em><sub><em>j</em></sub> ≠ <em>y</em>，则解 <em>S</em>′ 发生缓存未命中。它淘汰块 <em>y</em>，因而 <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub> }，仍有 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub>。

<a id="b34"></a>

- 如果解 <em>S</em> 淘汰某个块 <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>，则 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub>, <em>z</em>}。根据 <em>b</em><sub><em>j</em></sub> = <em>y</em> 是否成立，同样分两种情况。

<a id="b35"></a>

- 如果 <em>b</em><sub><em>j</em></sub> = <em>y</em>，则解 <em>S</em>′ 发生缓存命中，因而 <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>b</em><sub><em>j</em></sub>}。由于 <em>w</em> ∈ <em>D</em><sub><em>j</em></sub> 且解 <em>S</em>′ 没有淘汰 <em>w</em>，所以 <em>w</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub>。因此，<em>w</em> ∉ <em>D</em><sub><em>j</em>+1</sub> 且 <em>b</em><sub><em>j</em></sub> ∈ <em>D</em><sub><em>j</em>+1</sub>，因而 <em>D</em><sub><em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub> }。于是 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em>+1</sub> ∪ {<em>z</em>},<em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>w</em>}，又因为 <em>w</em> ≠ <em>z</em>，所以收到对块 <em>b</em><sub><em>j</em>+1</sub> 的请求时，性质 1 成立。（换句话说，性质 1 中的块 <em>y</em> 由块 <em>w</em> 取代。）

<a id="b36"></a>

- 如果 <em>b</em><sub><em>j</em></sub> ≠ <em>y</em>，则解 <em>S</em>′ 发生缓存未命中。它淘汰块 <em>w</em>，因而 <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub>, <em>y</em>}。因此有 <em>D</em><sub><em>j</em>+1</sub> = (<em>D</em><sub><em>j</em></sub> − {<em>w</em>}) ∪ {<em>b</em><sub><em>j</em></sub> }，从而 <em>C</em><sub><em>S</em>,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em>+1</sub> ∪ {<em>z</em>} 且 <em>C</em><sub><em>S</em>′,<em>j</em>+1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>y</em>}。

<a id="b37"></a>

2\. 在上面关于保持性质 1 的讨论中，只有前两种情形下解 <em>S</em> 才可能发生缓存命中，而在这两种情形下，解 <em>S</em>′ 发生缓存命中当且仅当解 <em>S</em> 发生缓存命中。

<a id="b38"></a>

3\. 如果 <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>C</em><sub><em>S</em>′,<em>m</em></sub>，则解 <em>S</em>′ 在收到对块 <em>z</em> = <em>b</em><sub><em>m</em></sub> 的请求时做出与 <em>S</em> 相同的决策，因而 <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub>。如果 <em>C</em><sub><em>S</em>,<em>m</em></sub> ≠ <em>C</em><sub><em>S</em>′,<em>m</em></sub>，则由性质 1, <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub>∪{<em>z</em>} 且 <em>C</em><sub><em>S</em>′,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub>∪{<em>y</em>}，其中 <em>y</em> ≠ <em>z</em>。此时解 <em>S</em> 发生缓存命中，因而 <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>D</em><sub><em>m</em></sub> ∪ {<em>z</em>}。解 <em>S</em>′ 淘汰块 <em>y</em> 并调入块 <em>z</em>，因而 <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub> = <em>D</em><sub><em>m</em></sub> ∪ {<em>z</em>} = <em>C</em><sub><em>S</em>,<em>m</em>+1</sub>。因此，无论 <em>C</em><sub><em>S</em>,<em>m</em></sub> = <em>C</em><sub><em>S</em>′,<em>m</em></sub> 是否成立，都有 <em>C</em><sub><em>S</em>,<em>m</em>+1</sub> = <em>C</em><sub><em>S</em>′,<em>m</em>+1</sub>。从对块 <em>b</em><sub><em>m</em>+1</sub> 的请求开始，解 <em>S</em>′ 只需做出与 <em>S</em> 相同的决策即可。

<a id="b39"></a>

4\. 由性质 2 可知，对于块 <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em>−1</sub> 的各次请求，只要方案 <em>S</em> 缓存命中，方案 <em>S</em>′ 也会缓存命中。只剩下对块 <em>b</em><sub><em>m</em></sub> = <em>z</em> 的请求需要考虑。如果请求 <em>b</em><sub><em>m</em></sub> 时 <em>S</em> 缓存未命中，那么无论 <em>S</em>′ 缓存命中与否，证明都已完成，因为 <em>S</em>′ 的缓存未命中次数至多与 <em>S</em> 一样多。

<a id="b40"></a>

现在假设请求 <em>b</em><sub><em>m</em></sub> 时，<em>S</em> 缓存命中而 <em>S</em>′ 缓存未命中。我们将证明，在对块 <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> 的请求中，至少有一次使 <em>S</em> 缓存未命中而 <em>S</em>′ 缓存命中，从而抵消了请求块 <em>b</em><sub><em>m</em></sub> 时的差异。采用反证法。假设在对块 <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> 的请求中，没有一次使 <em>S</em> 缓存未命中而 <em>S</em>′ 缓存命中。

<a id="b41"></a>

首先注意到，一旦对某个 <em>j</em> &gt; <em>i</em>，缓存 <em>C</em><sub><em>S</em>,<em>j</em></sub> 和 <em>C</em><sub><em>S</em>′<em>j</em></sub> 相同，此后两者就一直相同。还要注意，若 <em>b</em><sub><em>m</em></sub> ∈ <em>C</em><sub><em>S</em>,<em>m</em></sub> 且 <em>b</em><sub><em>m</em></sub> ∉ <em>C</em><sub><em>S</em>′,<em>m</em></sub>，则 <em>C</em><sub><em>S</em>,<em>m</em></sub> ≠ <em>C</em><sub><em>S</em>′,<em>m</em></sub>。因此，在请求块 <em>b</em><sub><em>i</em></sub>, … , <em>b</em><sub><em>m</em>−1</sub> 时，方案 <em>S</em> 不可能逐出过块 <em>z</em>，否则两个缓存的内容就会相同。剩下的可能性是，在处理上述每次请求时，都存在某个块 <em>y</em> ≠ <em>z</em>，使得 <em>C</em><sub><em>S</em>,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>z</em>}, <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>y</em>}，且方案 <em>S</em> 逐出了某个块 <em>w</em> ∈ <em>D</em><sub><em>j</em></sub>。此外，由于这些请求中没有一次使 <em>S</em> 缓存未命中而 <em>S</em><sup>′</sup> 缓存命中，因此 <em>b</em><sub><em>j</em></sub> = <em>y</em> 的情况从未出现。也就是说，在对块 <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> 的每次请求中，请求的块 <em>b</em><sub><em>j</em></sub> 都不是块 <em>y</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em></sub> − <em>C</em><sub><em>S</em>,<em>j</em></sub>。在这些情形中，处理完请求后都有 <em>C</em><sub><em>S</em>′,<em>j</em> +1</sub> = <em>D</em><sub><em>j</em> +1</sub> ∪ {<em>y</em>}，即两个缓存之间的差异没有改变。现在回到请求块 <em>b</em><sub><em>i</em></sub> 的那一步，该请求处理完后有 <em>C</em><sub><em>S</em>′,<em>i</em>+1</sub> = <em>D</em><sub><em>i</em>+1</sub> ∪ {<em>x</em>}。由于此后直至请求块 <em>b</em><sub><em>m</em></sub> 之前的每次请求都没有改变两个缓存之间的差异，因此对 <em>j</em> = <em>i</em> + 1, … , <em>m</em>，均有 <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>x</em>}。

<a id="b42"></a>

根据定义，请求块 <em>z</em> = <em>b</em><sub><em>m</em></sub> 的时间晚于请求块 <em>x</em> 的时间。这意味着块 <em>b</em><sub><em>i</em>+1</sub>, … , <em>b</em><sub><em>m</em>−1</sub> 中至少有一个是块 <em>x</em>。但对 <em>j</em> = <em>i</em> + 1, … , <em>m</em>，有 <em>x</em> ∈ <em>C</em><sub><em>S</em>′,<em>j</em></sub> 且 <em>x</em> ∉ <em>C</em><sub><em>S</em>,<em>j</em></sub>，因此这些请求中至少有一次使 <em>S</em>′ 缓存命中而 <em>S</em> 缓存未命中，产生矛盾。由此可知，如果请求块 <em>b</em><sub><em>m</em></sub> 时方案 <em>S</em> 缓存命中而方案 <em>S</em>′ 缓存未命中，那么此前必有某次请求的结果恰好相反，因此方案 <em>S</em>′ 的缓存未命中次数不会多于方案 <em>S</em>。由于已假设 <em>S</em> 最优，故 <em>S</em>′ 也最优。▪

<a id="b43"></a>

结合最优子结构性质，[定理 15.5](clrs-15-4.md#b18) 告诉我们，最晚再次访问策略能使缓存未命中次数最少。

<a id="b44"></a>

### 练习

<a id="b45"></a>

<strong>15.4-1</strong> 为采用最晚再次访问策略的缓存管理器编写伪代码。其输入应包括缓存中的块集合 <em>C</em>、缓存可容纳的块数 <em>k</em>、所请求的块序列 <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>n</em></sub>，以及当前请求的块 <em>b</em><sub><em>i</em></sub> 在序列中的下标 <em>i</em>。对每次请求，应打印出缓存命中还是未命中；对每次缓存未命中，若有块被逐出，还应打印出被逐出的是哪个块。

<a id="b46"></a>

<strong>15.4-2</strong> 实际的缓存管理器无法预知未来的请求，因此往往根据过去的情况决定逐出哪个块。最近最少使用策略（LRU）逐出当前缓存中上次被请求的时间距今最久的块。（可以把 LRU 理解为“过去最远访问”。）举出一个使 LRU 策略达不到最优的请求序列，说明在同一请求序列上，LRU 策略引起的缓存未命中次数多于最晚再次访问策略。

[答案](clrs-sup-3-s-15-4-2.md#b0) · [手册](clrs-sup-2-s-15-4-2.md#b0)

<a id="b47"></a>

<strong>15.4-3</strong> Croesus 教授建议，在[定理 15.5](clrs-15-4.md#b18) 的证明中，可以将性质 1 的最后一个条件改为 <em>C</em><sub><em>S</em>′,<em>j</em></sub> = <em>D</em><sub><em>j</em></sub> ∪ {<em>x</em>}，或等价地，要求性质 1 中给出的块 <em>y</em> 始终是方案 <em>S</em> 在请求块 <em>b</em><sub><em>i</em></sub> 时逐出的块 <em>x</em>。指出加上这一要求后，证明在哪一步不再成立。

[答案](clrs-sup-3-s-15-4-3.md#b0) · [手册](clrs-sup-2-s-15-4-3.md#b0)

<a id="b48"></a>

<strong>15.4-4</strong> 本节一直假设，每次请求一个块时，至多有一个块被放入缓存。不过，也可以设想一种策略，允许一次请求使多个块进入缓存。证明对于每种允许每次请求时有多个块进入缓存的方案，都有另一种方案，每次请求只调入一个块，且效果至少同样好。

[答案](clrs-sup-3-s-15-4-4.md#b0) · [手册](clrs-sup-2-s-15-4-4.md#b0)
