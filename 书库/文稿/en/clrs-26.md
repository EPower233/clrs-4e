# 26 Parallel Algorithms

原版第 969–972 页 · [中文](../zh/clrs-26.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 第27章 多线程算法](../../references/clrs.pdf#page=467)

<a id="b0"></a>

The vast majority of algorithms in this book are <strong><em>serial algorithms</em></strong> suitable for running on a uniprocessor computer that executes only one instruction at a time. This chapter extends our algorithmic model to encompass <strong><em>parallel algorithms</em></strong>, where multiple instructions can execute simultaneously. Specifically, we’ll explore the elegant model of task-parallel algorithms, which are amenable to algorithmic design and analysis. Our study focuses on fork-join parallel algorithms, the most basic and best understood kind of task-parallel algorithm. Fork-join parallel algorithms can be expressed cleanly using simple linguistic extensions to ordinary serial code. Moreover, they can be implemented efficiently in practice.

<a id="b1"></a>

Parallel computers—computers with multiple processing units—are ubiquitous. Handheld, laptop, desktop, and cloud machines are all <strong><em>multicore computers</em></strong>, or simply, <strong><em>multicores</em></strong>, containing multiple processing “cores.” Each processing core is a full-fledged processor that can directly access any location in a common <strong><em>shared memory</em></strong>. Multicores can be aggregated into larger systems, such as clusters, by using a network to interconnect them. These multicore clusters usually have a <strong><em>distributed memory</em></strong>, where one multicore’s memory cannot be accessed directly by a processor in another multicore. Instead, the processor must explicitly send a message over the cluster network to a processor in the remote multicore to request any data it requires. The most powerful clusters are supercomputers, comprising many thousands of multicores. But since shared-memory programming tends to be conceptually easier than distributed-memory programming, and multicore machines are widely available, this chapter focuses on parallel algorithms for multicores.

<a id="b2"></a>

One approach to programming multicores is <strong><em>thread parallelism</em></strong>. This processor-centric parallel-programming model employs a software abstraction of “virtual processors,” or <strong><em>threads</em></strong> that share a common memory. Each thread maintains its own program counter and can execute code independently of the other threads. The operating system loads a thread onto a processing core for execution and switches it out when another thread needs to run.

<a id="b3"></a>

Unfortunately, programming a shared-memory parallel computer using threads tends to be difficult and error-prone. One reason is that it can be complicated to dynamically partition the work among the threads so that each thread receives approximately the same load. For any but the simplest of applications, the programmer must use complex communication protocols to implement a scheduler that load-balances the work.

<a id="b4"></a>

### Task-parallel programming

<a id="b5"></a>

The difficulty of thread programming has led to the creation of <strong><em>task-parallel platforms</em></strong>, which provide a layer of software on top of threads to coordinate, schedule, and manage the processors of a multicore. Some task-parallel platforms are built as runtime libraries, but others provide full-fledged parallel languages with compiler and runtime support.

<a id="b6"></a>

<strong><em>Task-parallel programming</em></strong> allows parallelism to be specified in a “processor-oblivious” fashion, where the programmer identifies what computational tasks may run in parallel but does not indicate which thread or processor performs the task. Thus, the programmer is freed from worrying about communication protocols, load balancing, and other vagaries of thread programming. The task-parallel platform contains a scheduler, which automatically load-balances the tasks across the processors, thereby greatly simplifying the programmer’s chore. <strong><em>Task-parallel algorithms</em></strong> provide a natural extension to ordinary serial algorithms, allowing performance to be reasoned about mathematically using “work/span analysis.”

<a id="b7"></a>

### Fork-join parallelism

<a id="b8"></a>

Although the functionality of task-parallel environments is still evolving and increasing, almost all support <strong><em>fork-join parallelism</em></strong>, which is typically embodied in two linguistic features: <strong><em>spawning</em></strong> and <strong><em>parallel loops</em></strong>. Spawning allows a subroutine to be “forked”: executed like a subroutine call, except that the caller can continue to execute while the spawned subroutine computes its result. A parallel loop is like an ordinary <strong>for</strong> loop, except that multiple iterations of the loop can execute at the same time.

<a id="b9"></a>

<strong><em>Fork-join</em></strong> parallel algorithms employ spawning and parallel loops to describe parallelism. A key aspect of this parallel model, inherited from the task-parallel model but different from the thread model, is that the programmer does not specify which tasks in a computation <em>must</em> run in parallel, only which tasks <em>may</em> run in parallel. The underlying runtime system uses threads to load-balance the tasks across the processors. This chapter investigates parallel algorithms described in the fork-join model, as well as how the underlying runtime system can schedule task-parallel computations (which include fork-join computations) efficiently.

<a id="b10"></a>

Fork-join parallelism offers several important advantages:

<a id="b11"></a>

- The fork-join programming model is a simple extension of the familiar serial programming model used in most of this book. To describe a fork-join parallel algorithm, the pseudocode in this book needs just three added keywords: <strong>parallel</strong>, <strong>spawn</strong>, and <strong>sync</strong>. Deleting these parallel keywords from the parallel pseudocode results in ordinary serial pseudocode for the same problem, which we call the “serial projection” of the parallel algorithm.

<a id="b12"></a>

- The underlying task-parallel model provides a theoretically clean way to quantify parallelism based on the notions of “work” and “span.”

<a id="b13"></a>

- Spawning allows many divide-and-conquer algorithms to be parallelized naturally. Moreover, just as serial divide-and-conquer algorithms lend themselves to analysis using recurrences, so do parallel algorithms in the fork-join model.

<a id="b14"></a>

- The fork-join programming model is faithful to how multicore programming has been evolving in practice. A growing number of multicore environments support one variant or another of fork-join parallel programming, including Cilk \[290, 291, 383, 396\], Habanero-Java [\[466\]](clrs-bibliography-451.md#b15), the Java Fork-Join Framework [\[279\]](clrs-bibliography-251.md#b28), OpenMP [\[81\]](clrs-bibliography-51.md#b30), Task Parallel Library [\[289\]](clrs-bibliography-251.md#b38), Threading Building Blocks [\[376\]](clrs-bibliography-351.md#b25), and X10 [\[82\]](clrs-bibliography-51.md#b31).

<a id="b15"></a>

[Section 26.1](clrs-26-1.md) introduces parallel pseudocode, shows how the execution of a task-parallel computation can be modeled as a directed acyclic graph, and presents the metrics of work, span, and parallelism, which you can use to analyze parallel algorithms. [Section 26.2](clrs-26-2.md) investigates how to multiply matrices in parallel, and [Section 26.3](clrs-26-3.md) tackles the tougher problem of designing an efficient parallel merge sort.
