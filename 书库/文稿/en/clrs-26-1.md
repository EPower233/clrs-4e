# 26.1 The basics of fork-join parallelism

Source pages 972–998 · [中文](../zh/clrs-26-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 27.1 动态多线程基础 · 第 468 页

<a id="b0"></a>

Our exploration of parallel programming begins with the problem of computing Fibonacci numbers recursively in parallel. We’ll look at a straightforward serial Fibonacci calculation, which, although inefficient, serves as a good illustration of how to express parallelism in pseudocode.

<a id="b1"></a>

Recall that the Fibonacci numbers are defined by equation (3.31) on page 69:

<a id="b2"></a>

$$
F_i=\begin{cases}0&\text{if }i=0,\\1&\text{if }i=1,\\F_{i-1}+F_{i-2}&\text{if }i\ge2.\end{cases}
$$

<a id="b3"></a>

To calculate the <em>n</em>th Fibonacci number recursively, you could use the ordinary serial algorithm in the procedure [FIB](clrs-26-1.md#b4). You would not really want to compute large Fibonacci numbers this way, because this computation does needless repeated work, but parallelizing it can be instructive.

<a id="b4"></a>

```
FIB (n)
1  if n ≤ 1
2      return n
3  else x = FIB (n − 1)
4      y = FIB (n − 2)
5      return x + y
```

<a id="b5"></a>

To analyze this algorithm, let <em>T</em> (<em>n</em>) denote the running time of FIB (<em>n</em>). Since FIB (<em>n</em>) contains two recursive calls plus a constant amount of extra work, we obtain the recurrence

<a id="b6"></a>

<em>T</em> (<em>n</em>) = <em>T</em> (<em>n</em> − 1) + <em>T</em> (<em>n</em> − 2) + Θ(1).

<a id="b7"></a>

This recurrence has solution <em>T</em> (<em>n</em>) = Θ(<em>F</em><sub><em>n</em></sub>), which we can establish by using the substitution method (see [Section 4.3](clrs-4-3.md)). To show that <em>T</em> (<em>n</em>) = <em>O</em>(<em>F</em><sub><em>n</em></sub>), we’ll adopt the inductive hypothesis that <em>T</em> (<em>n</em>) ≤ <em>aF</em><sub><em>n</em></sub> − <em>b</em>, where <em>a</em> &gt; 1 and <em>b</em> &gt; 0 are constants. Substituting, we obtain

<a id="b8"></a>

<em>T</em> (<em>n</em>) ≤ (<em>aF</em><sub><em>n</em>−<em>1</em></sub> − <em>b</em>) + (<em>aF</em><sub><em>n</em>−<em>2</em></sub> − <em>b</em>) + Θ(1)<br>= <em>a</em>(<em>F</em><sub><em>n</em>−1</sub> + <em>F</em><sub><em>n</em>−2</sub>) − 2<em>b</em> + Θ(1)<br>≤ <em>aF</em><sub><em>n</em></sub> − <em>b</em>,

<a id="b9"></a>

if we choose <em>b</em> large enough to dominate the upper-bound constant in the Θ(1) term. We can then choose <em>a</em> large enough to upper-bound the Θ(1) base case for small <em>n</em>. To show that <em>T</em> (<em>n</em>) = Ω(<em>F</em><sub><em>n</em></sub>), we use the inductive hypothesis <em>T</em> (<em>n</em>) ≥ <em>aF</em><sub><em>n</em></sub> − <em>b</em>. Substituting and following reasoning similar to the asymptotic upper-bound argument, we establish this hypothesis by choosing <em>b</em> smaller than the lower-bound constant in the Θ(1) term and <em>a</em> small enough to lower-bound the Θ(1) base case for small <em>n</em>. [Theorem 3.1](clrs-3-2.md#b24) on page 56 then establishes that <em>T</em> (<em>n</em>) = Θ(<em>F</em><sub><em>n</em></sub>), as desired. Since <em>F</em><sub><em>n</em></sub> = Θ(<em>ϕ</em><sup><em>n</em></sup>), where ϕ = (1 + √5)/2 is the golden ratio, by equation (3.34) on page 69, it follows that

<a id="b10"></a>

T(n) = Θ(ϕ<sup>n</sup>).  (26.1)

<a id="b11"></a>

Thus this procedure is a particularly slow way to compute Fibonacci numbers, since it runs in exponential time. (See [Problem 31-3](clrs-31-problems.md#b10) on page 954 for faster ways.)

<a id="b12"></a>

Let’s see why the algorithm is inefficient. [Figure 26.1](clrs-26-1.md#b13) shows the tree of recursive procedure instances created when computing <em>F</em><sub>6</sub> with the FIB procedure. The call to FIB(6) recursively calls FIB(5) and then FIB(4). But, the call to FIB(5) also results in a call to FIB(4). Both instances of FIB(4) return the same result (<em>F</em><sub>4</sub> = 3). Since the FIB procedure does not memoize (recall [the definition of “memoize”](clrs-14-1.md#b39)), the second call to FIB(4) replicates the work that the first call performs, which is wasteful.

<a id="b13"></a>

![Figure 26.1 The invocation tree for FIB(6). Each node in the tree represents a procedur…](../../assets/clrs/i14760.jpg)

<a id="b14"></a>

<strong>[Figure 26.1](clrs-26-1.md#b13)</strong> The invocation tree for FIB(6). Each node in the tree represents a procedure instance whose children are the procedure instances it calls during its execution. Since each instance of FIB with the same argument does the same work to produce the same result, the inefficiency of this algorithm for computing the Fibonacci numbers can be seen by the vast number of repeated calls to compute the same thing. The portion of the tree shaded blue appears in task-parallel form in [Figure 26.2](clrs-26-1.md#b28).

<a id="b15"></a>

Although the FIB procedure is a poor way to compute Fibonacci numbers, it can help us warm up to parallelism concepts. Perhaps the most basic concept is to understand is that if two parallel tasks operate on entirely different data, then—absent other interference—they each produce the same outcomes when executed at the same time as when they run serially one after the other. Within FIB (<em>n</em>), for example, the two recursive calls in line 3 to FIB (<em>n</em> − 1) and in line 4 to FIB (<em>n</em> − 2) can safely execute in parallel because the computation performed by one in no way affects the other.

<a id="b16"></a>

### Parallel keywords

<a id="b17"></a>

The [P-FIB](clrs-26-1.md#b19) procedure computes Fibonacci numbers, but using the <strong><em>parallel keywords</em> spawn</strong> and <strong>sync</strong> to indicate parallelism in the pseudocode.

<a id="b18"></a>

If the keywords <strong>spawn</strong> and <strong>sync</strong> are deleted from P-FIB, the resulting pseudocode text is identical to FIB (other than renaming the procedure in the header and in the two recursive calls). We define the <strong><em>serial projection</em></strong>[<sup>1</sup>](clrs-26-notes.md#b5) of a parallel algorithm to be the serial algorithm that results from ignoring the parallel directives, which in this case can be done by omitting the keywords <strong>spawn</strong> and <strong>sync</strong>. For <strong>parallel for</strong> loops, which we’ll see later on, we omit the keyword <strong>parallel</strong>. Indeed, our parallel pseudocode possesses the elegant property that its serial projection is always ordinary serial pseudocode to solve the same problem.

<a id="b19"></a>

```
P-FIB (n)
1  if n ≤ 1
2      return n
3  else x = spawn P-FIB (n − 1)   // don’t wait for subroutine to return
4      y = P-FIB (n − 2)   // in parallel with spawned subroutine
5      sync   // wait for spawned subroutine to finish
6      return x + y
```

<a id="b20"></a>

### Semantics of parallel keywords

<a id="b21"></a>

<strong><em>Spawning</em></strong> occurs when the keyword <strong>spawn</strong> precedes a procedure call, as in line 3 of P-FIB. The semantics of a spawn differs from an ordinary procedure call in that the procedure instance that executes the spawn—the <strong><em>parent</em></strong>—may continue to execute in parallel with the spawned subroutine—its <strong><em>child</em></strong>—instead of waiting for the child to finish, as would happen in a serial execution. In this case, while the spawned child is computing P-FIB (<em>n</em> − 1), the parent may go on to compute P-FIB (<em>n</em>−2) in line 4 in parallel with the spawned child. Since the P-FIB procedure is recursive, these two subroutine calls themselves create nested parallelism, as do their children, thereby creating a potentially vast tree of subcomputations, all executing in parallel.

<a id="b22"></a>

The keyword <strong>spawn</strong> does not say, however, that a procedure <em>must</em> execute in parallel with its spawned children, only that it <em>may</em>. The parallel keywords express the <strong><em>logical parallelism</em></strong> of the computation, indicating which parts of the computation may proceed in parallel. At runtime, it is up to a <strong><em>scheduler</em></strong> to determine which subcomputations actually run in parallel by assigning them to available processors as the computation unfolds. We’ll discuss the theory behind task-parallel schedulers shortly (on page 759).

<a id="b23"></a>

A procedure cannot safely use the values returned by its spawned children until after it executes a <strong>sync</strong> statement, as in line 5. The keyword <strong>sync</strong> indicates that the procedure must wait as necessary for all its spawned children to finish before proceeding to the statement after the <strong>sync</strong>—the “join” of a fork-join parallel computation. The P-FIB procedure requires a <strong>sync</strong> before the <strong>return</strong> statement in line 6 to avoid the anomaly that would occur if <em>x</em> and <em>y</em> were summed before P-FIB (<em>n</em> − 1) had finished and its return value had been assigned to <em>x</em>. In addition to explicit join synchronization provided by the <strong>sync</strong> statement, it is convenient to assume that every procedure executes a <strong>sync</strong> implicitly before it returns, thus ensuring that all children finish before their parent finishes.

<a id="b24"></a>

### A graph model for parallel execution

<a id="b25"></a>

It helps to view the execution of a parallel computation—the dynamic stream of runtime instructions executed by processors under the direction of a parallel program—as a directed acyclic graph <em>G</em> = (<em>V</em>, <em>E</em>), called a <strong><em>(parallel) trace</em></strong>.[<sup>2</sup>](clrs-26-notes.md#b6) Conceptually, the vertices in <em>V</em> are executed instructions, and the edges in <em>E</em> represent dependencies between instructions, where (<em>u</em>, <em>v</em>) ∈ <em>E</em> means that the parallel program required instruction <em>u</em> to execute before instruction <em>v</em>.

<a id="b26"></a>

It’s sometimes inconvenient, especially if we want to focus on the parallel structure of a computation, for a vertex of a trace to represent only one executed instruction. Consequently, if a chain of instructions contains no parallel or procedural control (no <strong>spawn</strong>, <strong>sync</strong>, procedure call, or <strong>return</strong>—via either an explicit <strong>return</strong> statement or the return that happens implicitly upon reaching the end of a procedure), we group the entire chain into a single <strong><em>strand</em></strong>. As an example, [Figure 26.2](clrs-26-1.md#b28) shows the trace that results from computing P-FIB(4) in the portion of [Figure 26.1](clrs-26-1.md#b13) shaded blue. Strands do not include instructions that involve parallel or procedural control. These control dependencies must be represented as edges in the trace.

<a id="b27"></a>

When a parent procedure calls a child, the trace contains an edge (<em>u</em>, <em>v</em>) from the strand <em>u</em> in the parent that executes the call to the first strand <em>v</em> of the spawned child, as illustrated in [Figure 26.2](clrs-26-1.md#b28) by the edge from the orange strand in P-FIB(4) to the blue strand in P-FIB(2). When the last strand <em>v</em>′ in the child returns, the trace contains an edge (<em>v</em>′, <em>u</em>′) to the strand <em>u</em>′, where <em>u</em>′ is the successor strand of <em>u</em> in the parent, as with the edge from the white strand in P-FIB(2) to the white strand in P-FIB(4).

<a id="b28"></a>

![Figure 26.2 The trace of P-FIB(4) corresponding to the shaded portion of Figure 26.1. E…](../../assets/clrs/i14777.jpg)

<a id="b29"></a>

<strong>[Figure 26.2](clrs-26-1.md#b28)</strong> The trace of P-FIB(4) corresponding to the shaded portion of [Figure 26.1](clrs-26-1.md#b13). Each circle represents one strand, with blue circles representing any instructions executed in the part of the procedure (instance) up to the spawn of P-FIB (<em>n</em> − 1) in line 3; orange circles representing the instructions executed in the part of the procedure that calls P-FIB (<em>n</em> − 2) in line 4 up to the <strong>sync</strong> in line 5, where it suspends until the spawn of P-FIB (<em>n</em> − 1) returns; and white circles representing the instructions executed in the part of the procedure after the <strong>sync</strong>, where it sums <em>x</em> and <em>y</em>, up to the point where it returns the result. Strands belonging to the same procedure are grouped into a rounded rectangle, blue for spawned procedures and tan for called procedures. Assuming that each strand takes unit time, the work is 17 time units, since there are 17 strands, and the span is 8 time units, since the critical path—shown with blue edges—contains 8 strands.

<a id="b30"></a>

When the parent spawns a child, however, the trace is a little different. The edge (<em>u</em>, <em>v</em>) goes from parent to child as with a call, such as the edge from the blue strand in P-FIB(4) to the blue strand in P-FIB(3), but the trace contains another edge (<em>u</em>, <em>u</em>′) as well, indicating that <em>u</em>’s successor strand <em>u</em>′ can continue to execute while <em>v</em> is executing. The edge from the blue strand in P-FIB(4) to the orange strand in P-FIB(4) illustrates one such edge. As with a call, there is an edge from the last strand <em>v</em>′ in the child, but with a spawn, it no longer goes to <em>u</em>’s successor. Instead, the edge is (<em>v</em>′, <em>x</em>), where <em>x</em> is the strand immediately following the <strong>sync</strong> in the parent that ensures that the child has finished, as with the edge from the white strand in P-FIB(3) to the white strand in P-FIB(4).

<a id="b31"></a>

You can figure out what parallel control created a particular trace. If a strand has two successors, one of them must have been spawned, and if a strand has multiple predecessors, the predecessors joined because of a <strong>sync</strong> statement. Thus, in the general case, the set <em>V</em> forms the set of strands, and the set <em>E</em> of directed edges represents dependencies between strands induced by parallel and procedural control. If <em>G</em> contains a directed path from strand <em>u</em> to strand <em>v</em>, we say that the two strands are <strong><em>(logically) in series</em></strong>. If there is no path in <em>G</em> either from <em>u</em> to <em>v</em> or from <em>v</em> to <em>u</em>, the strands are <strong><em>(logically) in parallel</em></strong>.

<a id="b32"></a>

A fork-join parallel trace can be pictured as a dag of strands embedded in an <strong><em>invocation tree</em></strong> of procedure instances. For example, [Figure 26.1](clrs-26-1.md#b13) shows the invocation tree for FIB(6), which also serves as the invocation tree for P-FIB(6), the edges between procedure instances now representing either calls or spawns. [Figure 26.2](clrs-26-1.md#b28) zooms in on the subtree that is shaded blue, showing the strands that constitute each procedure instance in P-FIB(4). All directed edges connecting strands run either within a procedure or along undirected edges of the invocation tree in [Figure 26.1](clrs-26-1.md#b13). (More general task-parallel traces that are not fork-join traces may contain some directed edges that do not run along the undirected tree edges.)

<a id="b33"></a>

Our analyses generally assume that parallel algorithms execute on an <strong><em>ideal parallel computer</em></strong>, which consists of a set of processors and a <strong><em>sequentially consistent</em></strong> shared memory. To understand sequential consistency, you first need to know that memory is accessed by <strong><em>load instructions</em></strong>, which copy data from a location in the memory to a register within a processor, and by <strong><em>store instructions</em></strong>, which copy data from a processor register to a location in the memory. A single line of pseudocode can entail several such instructions. For example, the line <em>x</em> = <em>y</em> + <em>z</em> could result in load instructions to fetch each of <em>y</em> and <em>z</em> from memory into a processor, an instruction to add them together inside the processor, and a store instruction to place the result <em>x</em> back into memory. In a parallel computer, several processors might need to load or store at the same time. Sequential consistency means that even if multiple processors attempt to access the memory simultaneously, the shared memory behaves as if exactly one instruction from one of the processors is executed at a time, even though the actual transfer of data may happen at the same time. It is as if the instructions were executed one at a time sequentially according to some global linear order among all the processors that preserves the individual orders in which each processor executes its own instructions.

<a id="b34"></a>

For task-parallel computations, which are scheduled onto processors automatically by a runtime system, the sequentially consistent shared memory behaves as if a parallel computation’s executed instructions were executed one by one in the order of a topological sort (see [Section 20.4](clrs-20-4.md)) of its trace. That is, you can reason about the execution by imagining that the individual instructions (not generally the strands, which may aggregate many instructions) are interleaved in some linear order that preserves the partial order of the trace. Depending on scheduling, the linear order could vary from one run of the program to the next, but the behavior of any execution is always as if the instructions executed serially in a linear order consistent with the dependencies within the trace.

<a id="b35"></a>

In addition to making assumptions about semantics, the ideal parallel-computer model makes some performance assumptions. Specifically, it assumes that each processor in the machine has equal computing power, and it ignores the cost of scheduling. Although this last assumption may sound optimistic, it turns out that for algorithms with sufficient “parallelism” (a term we’ll define precisely a little later), the overhead of scheduling is generally minimal in practice.

<a id="b36"></a>

### Performance measures

<a id="b37"></a>

We can gauge the theoretical efficiency of a task-parallel algorithm using <strong><em>work/span analysis</em></strong>, which is based on two metrics: “work” and “span.” The <strong><em>work</em></strong> of a task-parallel computation is the total time to execute the entire computation on one processor. In other words, the work is the sum of the times taken by each of the strands. If each strand takes unit time, the work is just the number of vertices in the trace. The <strong><em>span</em></strong> is the fastest possible time to execute the computation on an unlimited number of processors, which corresponds to the sum of the times taken by the strands along a longest path in the trace, where “longest” means that each strand is weighted by its execution time. Such a longest path is called the <strong><em>critical path</em></strong> of the trace, and thus the span is the weight of the longest (weighted) path in the trace. ([Section 22.2](clrs-22-2.md), pages 617–619 shows how to find a critical path in a dag <em>G</em> = (<em>V</em>, <em>E</em>) in Θ(<em>V</em> + <em>E</em>) time.) For a trace in which each strand takes unit time, the span equals the number of strands on the critical path. For example, the trace of [Figure 26.2](clrs-26-1.md#b28) has 17 vertices in all and 8 vertices on its critical path, so that if each strand takes unit time, its work is 17 time units and its span is 8 time units.

<a id="b38"></a>

The actual running time of a task-parallel computation depends not only on its work and its span, but also on how many processors are available and how the scheduler allocates strands to processors. To denote the running time of a task-parallel computation on <em>P</em> processors, we subscript by <em>P</em>. For example, we might denote the running time of an algorithm on <em>P</em> processors by <em>T</em><sub><em>P</em></sub>. The work is the running time on a single processor, or <em>T</em><sub>1</sub>. The span is the running time if we could run each strand on its own processor—in other words, if we had an unlimited number of processors—and so we denote the span by <em>T</em><sub>∞</sub>.

<a id="b39"></a>

The work and span provide lower bounds on the running time <em>T</em><sub><em>P</em></sub> of a task-parallel computation on <em>P</em> processors:

<a id="b40"></a>

- In one step, an ideal parallel computer with <em>P</em> processors can do at most <em>P</em> units of work, and thus in <em>T</em><sub><em>P</em></sub> time, it can perform at most <em>P T</em><sub><em>P</em></sub> work. Since the total work to do is <em>T</em><sub>1</sub>, we have <em>P T</em><sub><em>P</em></sub> ≥ <em>T</em><sub>1</sub>. Dividing by <em>P</em> yields the <strong><em>work law</em></strong>:

<a id="b41"></a>

T<sub>P</sub> ≥ T<sub>1</sub>/P.  (26.2)

<a id="b42"></a>

- A <em>P</em>-processor ideal parallel computer cannot run any faster than a machine with an unlimited number of processors. Looked at another way, a machine with an unlimited number of processors can emulate a <em>P</em>-processor machine by using just <em>P</em> of its processors. Thus, the <strong><em>span law</em></strong> follows:

<a id="b43"></a>

T<sub>P</sub> ≥ T<sub>∞</sub>.  (26.3)

<a id="b44"></a>

We define the <strong><em>speedup</em></strong> of a computation on <em>P</em> processors by the ratio <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub>, which says how many times faster the computation runs on <em>P</em> processors than on one processor. By the work law, we have <em>T</em><sub><em>P</em></sub> ≥ <em>T</em><sub>1</sub>/<em>P</em>, which implies that <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> ≤ <em>P</em>. Thus, the speedup on a <em>P</em>-processor ideal parallel computer can be at most <em>P</em>. When the speedup is linear in the number of processors, that is, when <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> = Θ(<em>P</em>), the computation exhibits <strong><em>linear speedup</em></strong>. <strong><em>Perfect linear speedup</em></strong> occurs when <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> = <em>P</em>.

<a id="b45"></a>

The ratio <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub> of the work to the span gives the <strong><em>parallelism</em></strong> of the parallel computation. We can view the parallelism from three perspectives. As a ratio, the parallelism denotes the average amount of work that can be performed in parallel for each step along the critical path. As an upper bound, the parallelism gives the maximum possible speedup that can be achieved on any number of processors. Perhaps most important, the parallelism provides a limit on the possibility of attaining perfect linear speedup. Specifically, once the number of processors exceeds the parallelism, the computation cannot possibly achieve perfect linear speedup. To see this last point, suppose that <em>P</em> &gt; <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub>, in which case the span law implies that the speedup satisfies <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> ≤ <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub> &lt; <em>P</em>. Moreover, if the number <em>P</em> of processors in the ideal parallel computer greatly exceeds the parallelism—that is, if <em>P</em> ≫ <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub>—then <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> ≪ <em>P</em>, so that the speedup is much less than the number of processors. In other words, if the number of processors exceeds the parallelism, adding even more processors makes the speedup less perfect.

<a id="b46"></a>

As an example, consider the computation P-FIB(4) in [Figure 26.2](clrs-26-1.md#b28), and assume that each strand takes unit time. Since the work is <em>T</em><sub>1</sub> = 17 and the span is <em>T</em><sub>∞</sub> = 8, the parallelism is <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub> = 17/8 = 2.125. Consequently, achieving much more than double the performance is impossible, no matter how many processors execute the computation. For larger input sizes, however, we’ll see that P-FIB (<em>n</em>) exhibits substantial parallelism.

<a id="b47"></a>

We define the <strong><em>(parallel) slackness</em></strong> of a task-parallel computation executed on an ideal parallel computer with <em>P</em> processors to be the ratio (<em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub>)/<em>P</em> = <em>T</em><sub>1</sub>/(<em>P T</em><sub>∞</sub>), which is the factor by which the parallelism of the computation exceeds the number of processors in the machine. Restating the bounds on speedup, if the slackness is less than 1, perfect linear speedup is impossible, because <em>T</em><sub>1</sub>/(<em>P T</em><sub>∞</sub>) &lt; 1 and the span law imply that <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> ≤ <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub> &lt; <em>P</em>. Indeed, as the slackness decreases from 1 and approaches 0, the speedup of the computation diverges further and further from perfect linear speedup. If the slackness is less than 1, additional parallelism in an algorithm can have a great impact on its execution efficiency. If the slackness is greater than 1, however, the work per processor is the limiting constraint. We’ll see that as the slackness increases from 1, a good scheduler can achieve closer and closer to perfect linear speedup. But once the slackness is much greater than 1, the advantage of additional parallelism shows diminishing returns.

<a id="b48"></a>

### Scheduling

<a id="b49"></a>

Good performance depends on more than just minimizing the work and span. The strands must also be scheduled efficiently onto the processors of the parallel machine. Our fork-join parallel-programming model provides no way for a programmer to specify which strands to execute on which processors. Instead, we rely on the runtime system’s scheduler to map the dynamically unfolding computation to individual processors. In practice, the scheduler maps the strands to static threads, and the operating system schedules the threads on the processors themselves. But this extra level of indirection is unnecessary for our understanding of scheduling. We can just imagine that the scheduler maps strands to processors directly.

<a id="b50"></a>

A task-parallel scheduler must schedule the computation without knowing in advance when procedures will be spawned or when they will finish—that is, it must operate <strong><em>online</em></strong>. Moreover, a good scheduler operates in a distributed fashion, where the threads implementing the scheduler cooperate to load-balance the computation. Provably good online, distributed schedulers exist, but analyzing them is complicated. Instead, to keep our analysis simple, we’ll consider an online <strong><em>centralized</em></strong> scheduler that knows the global state of the computation at any moment.

<a id="b51"></a>

In particular, we’ll analyze <strong><em>greedy schedulers</em></strong>, which assign as many strands to processors as possible in each time step, never leaving a processor idle if there is work that can be done. We’ll classify each step of a greedy scheduler as follows:

<a id="b52"></a>

- <strong><em>Complete step</em></strong>: At least <em>P</em> strands are <strong><em>ready</em></strong> to execute, meaning that all strands on which they depend have finished execution. A greedy scheduler assigns any <em>P</em> of the ready strands to the processors, completely utilizing all the processor resources.

<a id="b53"></a>

- <strong><em>Incomplete step</em></strong>: Fewer than <em>P</em> strands are ready to execute. A greedy scheduler assigns each ready strand to its own processor, leaving some processors idle for the step, but executing all the ready strands.

<a id="b54"></a>

The work law tells us that the fastest running time <em>T</em><sub><em>P</em></sub> that we can hope for on <em>P</em> processors must be at least <em>T</em><sub>1</sub>/<em>P</em>. The span law tells us that the fastest possible running time must be at least <em>T</em><sub>∞</sub>. The following theorem shows that greedy scheduling is provably good in that it achieves the sum of these two lower bounds as an upper bound.

<a id="b55"></a>

> <strong><em>Theorem 26.1</em></strong>

<a id="b56"></a>

On an ideal parallel computer with <em>P</em> processors, a greedy scheduler executes a task-parallel computation with work <em>T</em><sub>1</sub> and span <em>T</em><sub>∞</sub> in time

<a id="b57"></a>

T<sub>P</sub> ≤ T<sub>1</sub>/P + T<sub>∞</sub>.  (26.4)

<a id="b58"></a>

<strong><em>Proof</em></strong> Without loss of generality, assume that each strand takes unit time. (If necessary, replace each longer strand by a chain of unit-time strands.) We’ll consider complete and incomplete steps separately.

<a id="b59"></a>

In each complete step, the <em>P</em> processors together perform a total of <em>P</em> work. Thus, if the number of complete steps is <em>k</em>, the total work executing all the complete steps is <em>kP</em>. Since the greedy scheduler doesn’t execute any strand more than once and only <em>T</em><sub>1</sub> work needs to be performed, it follows that <em>kP</em> ≤ <em>T</em><sub>1</sub>, from which we can conclude that the number <em>k</em> of complete steps is at most <em>T</em><sub>1</sub>/<em>P</em>.

<a id="b60"></a>

Now, let’s consider an incomplete step. Let <em>G</em> be the trace for the entire computation, let <em>G</em>′ be the subtrace of <em>G</em> that has yet to be executed at the start of the incomplete step, and let <em>G</em>″ be the subtrace remaining to be executed after the incomplete step. Consider the set <em>R</em> of strands that are ready at the beginning of the incomplete step, where |<em>R</em>| &lt; <em>P</em>. By definition, if a strand is ready, all its predecessors in trace <em>G</em> have executed. Thus the predecessors of strands in <em>R</em> do not belong to <em>G</em>′. A longest path in <em>G</em>′ must necessarily start at a strand in <em>R</em>, since every other strand in <em>G</em>′ has a predecessor and thus could not start a longest path. Because the greedy scheduler executes all ready strands during the incomplete step, the strands of <em>G</em>″ are exactly those in <em>G</em>′ minus the strands in <em>R</em>. Consequently, the length of a longest path in <em>G</em>″ must be 1 less than the length of a longest path in <em>G</em>′. In other words, every incomplete step decreases the span of the trace remaining to be executed by 1. Hence, the number of incomplete steps can be at most <em>T</em><sub>∞</sub>.

<a id="b61"></a>

Since each step is either complete or incomplete, the theorem follows. ▪

<a id="b62"></a>

The following corollary shows that a greedy scheduler always performs well.

<a id="b63"></a>

> <strong><em>Corollary 26.2</em></strong>

<a id="b64"></a>

The running time <em>T</em><sub><em>P</em></sub> of any task-parallel computation scheduled by a greedy scheduler on a <em>P</em>-processor ideal parallel computer is within a factor of 2 of optimal.

<a id="b65"></a>

<strong><em>Proof</em></strong> Let $T_P^*$ be the running time produced by an optimal scheduler on a machine with <em>P</em> processors, and let <em>T</em><sub>1</sub> and <em>T</em><sub>∞</sub> be the work and span of the computation, respectively. Since the work and span laws—inequalities (26.2) and (26.3)—give $T_P^*\ge\max\{T_1/P,T_\infty\}$, [Theorem 26.1](clrs-26-1.md#b55) implies that

<a id="b66"></a>

$\begin{aligned}T_P&\le T_1/P+T_\infty\\&\le2\cdot\max\{T_1/P,T_\infty\}\\&\le2T_P^*.\end{aligned}$ ▪

<a id="b67"></a>

The next corollary shows that, in fact, a greedy scheduler achieves near-perfect linear speedup on any task-parallel computation as the slackness grows.

<a id="b68"></a>

> <strong><em>Corollary 26.3</em></strong>

<a id="b69"></a>

Let <em>T</em><sub><em>P</em></sub> be the running time of a task-parallel computation produced by a greedy scheduler on an ideal parallel computer with <em>P</em> processors, and let <em>T</em><sub>1</sub> and <em>T</em><sub>∞</sub>be the work and span of the computation, respectively. Then, if <em>P</em> ≪ <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub>, or equivalently, the parallel slackness is much greater than 1, we have <em>T</em><sub><em>P</em></sub> ≈ <em>T</em><sub>1</sub>/<em>P</em>, a speedup of approximately <em>P</em>.

<a id="b70"></a>

<strong><em>Proof</em></strong> If we suppose that <em>P</em> ≪ <em>T</em><sub>1</sub>/<em>T</em><sub>∞</sub>, then it follows that <em>T</em><sub>∞</sub> ≪ <em>T</em><sub>1</sub>/<em>P</em>, and hence [Theorem 26.1](clrs-26-1.md#b55) gives <em>T</em><sub><em>P</em></sub> ≤ <em>T</em><sub>1</sub>/<em>P</em> + <em>T</em><sub>∞</sub> ≈ <em>T</em><sub>1</sub>/<em>P</em>. Since the work law (26.2) dictates that <em>T</em><sub><em>P</em></sub> ≥ <em>T</em><sub>1</sub>/<em>P</em>, we conclude that <em>T</em><sub><em>P</em></sub> ≈ <em>T</em><sub>1</sub>/<em>P</em>, which is a speedup of <em>T</em><sub>1</sub>/<em>T</em><sub><em>P</em></sub> ≈ <em>P</em>. ▪

<a id="b71"></a>

The ≪ symbol denotes “much less,” but how much is “much less”? As a rule of thumb, a slackness of at least 10—that is, 10 times more parallelism than processors—generally suffices to achieve good speedup. Then, the span term in the greedy bound, inequality (26.4), is less than 10% of the work-per-processor term, which is good enough for most engineering situations. For example, if a computation runs on only 10 or 100 processors, it doesn’t make sense to value parallelism of, say 1,000,000, over parallelism of 10,000, even with the factor of 100 difference. As [Problem 26-2](clrs-26-problems.md#b9) shows, sometimes reducing extreme parallelism yields algorithms that are better with respect to other concerns and which still scale up well on reasonable numbers of processors.

<a id="b72"></a>

### Analyzing parallel algorithms

<a id="b73"></a>

We now have all the tools we need to analyze parallel algorithms using work/span analysis, allowing us to bound an algorithm’s running time on any number of processors. Analyzing the work is relatively straightforward, since it amounts to nothing more than analyzing the running time of an ordinary serial algorithm, namely, the serial projection of the parallel algorithm. You should already be familiar with analyzing work, since that is what most of this textbook is about! Analyzing the span is the new thing that parallelism engenders, but it’s generally no harder once you get the hang of it. Let’s investigate the basic ideas using the P-FIB program.

<a id="b74"></a>

Analyzing the work <em>T</em><sub>1</sub>(<em>n</em>) of P-FIB (<em>n</em>) poses no hurdles, because we’ve already done it. The serial projection of P-FIB is effectively the original FIB procedure, and hence, we have <em>T</em><sub>1</sub>(<em>n</em>) = <em>T</em> (<em>n</em>) = Θ(<em>ϕ</em><sup><em>n</em></sup>) from equation (26.1).

<a id="b75"></a>

[Figure 26.3](clrs-26-1.md#b76) illustrates how to analyze the span. If two traces are joined in series, their spans add to form the span of their composition, whereas if they are joined in parallel, the span of their composition is the maximum of the spans of the two traces. As it turns out, the trace of any fork-join parallel computation can be built up from single strands by series-parallel composition.

<a id="b76"></a>

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
| → | A | → | B | → |

$\begin{aligned}\text{Work}\quad T_1(A\cup B)&=T_1(A)+T_1(B)\\ \text{Span}\quad T_\infty(A\cup B)&=T_\infty(A)+T_\infty(B)\end{aligned}$(a)

|   |   |   |   |   |
| --- | --- | --- | --- | --- |
|   | ↗ | A | ↘ |   |
|   | ↘ | B | ↗ |   |

$\begin{aligned}\text{Work}\quad T_1(A\cup B)&=T_1(A)+T_1(B)\\ \text{Span}\quad T_\infty(A\cup B)&=\max(T_\infty(A),T_\infty(B))\end{aligned}$(b)

<a id="b77"></a>

<strong>[Figure 26.3](clrs-26-1.md#b76)</strong> Series-parallel composition of parallel traces. <strong>(a)</strong> When two traces are joined in series, the work of the composition is the sum of their work, and the span of the composition is the sum of their spans. <strong>(b)</strong> When two traces are joined in parallel, the work of the composition remains the sum of their work, but the span of the composition is only the maximum of their spans.

<a id="b78"></a>

Armed with an understanding of series-parallel composition, we can analyze the span of P-FIB (<em>n</em>). The spawned call to P-FIB (<em>n</em> − 1) in line 3 runs in parallel with the call to P-FIB (<em>n</em> − 2) in line 4. Hence, we can express the span of P-FIB (<em>n</em>) as the recurrence

<a id="b79"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = max {<em>T</em><sub>∞</sub>(<em>n</em> − 1), <em>T</em><sub>∞</sub>(<em>n</em> − 2)} + Θ(1)<br>= <em>T</em><sub>∞</sub>(<em>n</em> − 1) + Θ(1),

<a id="b80"></a>

which has solution <em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>n</em>). (The second equality above follows from the first because P-FIB (<em>n</em> − 1) uses P-FIB (<em>n</em> − 2) in its computation, so that the span of P-FIB (<em>n</em> − 1) must be at least as large as the span of P-FIB (<em>n</em> − 2).)

<a id="b81"></a>

The parallelism of P-FIB (<em>n</em>) is <em>T</em><sub>1</sub>(<em>n</em>)/<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(<em>ϕ</em><sup><em>n</em></sup>/<em>n</em>), which grows dramatically as <em>n</em> gets large. Thus, [Corollary 26.3](clrs-26-1.md#b68) tells us that on even the largest parallel computers, a modest value for <em>n</em> suffices to achieve near perfect linear speedup for P-FIB (<em>n</em>), because this procedure exhibits considerable parallel slackness.

<a id="b82"></a>

### Parallel loops

<a id="b83"></a>

Many algorithms contain loops for which all the iterations can operate in parallel. Although the <strong>spawn</strong> and <strong>sync</strong> keywords can be used to parallelize such loops, it is more convenient to specify directly that the iterations of such loops can run in parallel. Our pseudocode provides this functionality via the <strong>parallel</strong> keyword, which precedes the <strong>for</strong> keyword in a <strong>for</strong> loop statement.

<a id="b84"></a>

As an example, consider the problem of multiplying a square <em>n</em> × <em>n</em> matrix <em>A</em> = (<em>a</em><sub><em>ij</em></sub>) by an <em>n</em>-vector <em>x</em> = (<em>x</em><sub><em>j</em></sub>). The resulting <em>n</em>-vector <em>y</em> = (<em>y</em><sub><em>i</em></sub>) is given by the equation

<a id="b85"></a>

$$
y_i=\sum_{j=1}^n a_{ij}x_j,
$$

<a id="b86"></a>

for <em>i</em> = 1, 2, … , <em>n</em>. The P-MAT-VEC procedure performs matrix-vector multiplication (actually, <em>y</em> = <em>y</em> + <em>Ax</em>) by computing all the entries of <em>y</em> in parallel. The <strong>parallel for</strong> keywords in line 1 of P-MAT-VEC indicate that the <em>n</em> iterations of the loop body, which includes a serial <strong>for</strong> loop, may be run in parallel. The initialization <em>y</em> = 0, if desired, should be performed before calling the procedure (and can be done with a <strong>parallel for</strong> loop).

<a id="b87"></a>

```
P-MAT-VEC (A, x, y, n)
1  parallel for i = 1 to n   // parallel loop
2      for j = 1 to n   // serial loop
3          y_{i} = y_{i} + a_{ij} x_{j}
```

<a id="b88"></a>

Compilers for fork-join parallel programs can implement <strong>parallel for</strong> loops in terms of <strong>spawn</strong> and <strong>sync</strong> by using recursive spawning. For example, for the <strong>parallel for</strong> loop in lines 1–3, a compiler can generate the auxiliary subroutine P-MAT-VEC-RECURSIVE and call P-MAT-VEC-RECURSIVE (<em>A</em>, <em>x</em>, <em>y</em>, <em>n</em>, 1, <em>n</em>) in the place where the loop would be in the compiled code. As [Figure 26.4](clrs-26-1.md#b91) illustrates, this procedure recursively spawns the first half of the iterations of the loop to execute in parallel (line 5) with the second half of the iterations (line 6) and then executes a <strong>sync</strong> (line 7), thereby creating a binary tree of parallel execution. Each leaf represents a base case, which is the serial <strong>for</strong> loop of lines 2–3.

<a id="b89"></a>

```
P-MAT-VEC-RECURSIVE (A, x, y, n, i, i′)
1  if i == i′   // just one iteration to do?
2      for j = 1 to n   // mimic P-MAT-VEC serial loop
3          y_{i} = y_{i} + a_{ij} x_{j}
4  else mid = ⌊(i + i′)/2⌋   // parallel divide-and-conquer
5      spawn P-MAT-VEC-RECURSIVE (A, x, y, n, i, mid)
6      P-MAT-VEC-RECURSIVE (A, x, y, n, mid + 1, i′)
7      sync
```

<a id="b90"></a>

To calculate the work <em>T</em><sub>1</sub>(<em>n</em>) of P-MAT-VEC on an <em>n</em>×<em>n</em> matrix, simply compute the running time of its serial projection, which comes from replacing the <strong>parallel for</strong> loop in line 1 with an ordinary <strong>for</strong> loop. The running time of the resulting serial pseudocode is Θ(<em>n</em><sup>2</sup>), which means that <em>T</em><sub>1</sub>(<em>n</em>) = Θ(<em>n</em><sup>2</sup>). This analysis seems to ignore the overhead for recursive spawning in implementing the parallel loops, however. Indeed, the overhead of recursive spawning does increase the work of a parallel loop compared with that of its serial projection, but not asymptotically. To see why, observe that since the tree of recursive procedure instances is a full binary tree, the number of internal nodes is one less than the number of leaves (see [Exercise B.5-3](clrs-b-5.md#b48) on page 1175). Each internal node performs constant work to divide the iteration range, and each leaf corresponds to a base case, which takes at least constant time (Θ(<em>n</em>) time in this case). Thus, by amortizing the overhead of recursive spawning over the work of the iterations in the leaves, we see that the overall work increases by at most a constant factor.

<a id="b91"></a>

![Figure 26.4 A trace for the computation of P-MAT-VEC-RECURSIVE (A, x, y, 8, 1, 8). The](../../assets/credC3/fig-145.svg)

<a id="b92"></a>

<strong>[Figure 26.4](clrs-26-1.md#b91)</strong> A trace for the computation of P-MAT-VEC-RECURSIVE (<em>A</em>, <em>x</em>, <em>y</em>, 8, 1, 8). The two numbers within each rounded rectangle give the values of the last two parameters (<em>i</em> and <em>i</em>′ in the procedure header) in the invocation (spawn, in blue, or call, in tan) of the procedure. The blue circles represent strands corresponding to the part of the procedure up to the spawn of P-MAT-VEC-RECURSIVE in line 5. The orange circles represent strands corresponding to the part of the procedure that calls P-MAT-VEC-RECURSIVE in line 6 up to the <strong>sync</strong> in line 7, where it suspends until the spawned subroutine in line 5 returns. The white circles represent strands corresponding to the (negligible) part of the procedure after the <strong>sync</strong> up to the point where it returns.

<a id="b93"></a>

To reduce the overhead of recursive spawning, task-parallel platforms sometimes <strong><em>coarsen</em></strong> the leaves of the recursion by executing several iterations in a single leaf, either automatically or under programmer control. This optimization comes at the expense of reducing the parallelism. If the computation has sufficient parallel slackness, however, near-perfect linear speedup won’t be sacrificed.

<a id="b94"></a>

Although recursive spawning doesn’t affect the work of a parallel loop asymptotically, we must take it into account when analyzing the span. Consider a parallel loop with <em>n</em> iterations in which the <em>i</em>th iteration has span <em>iter</em><sub>∞</sub>(<em>i</em>). Since the depth of recursion is logarithmic in the number of iterations, the parallel loop’s span is

<a id="b95"></a>

<em>T</em><sub>∞</sub>(<em>n</em>) = Θ(lg <em>n</em>) + max {<em>iter</em><sub>∞</sub>(<em>i</em>) : 1 ≤ <em>i</em> ≤ <em>n</em>}.

<a id="b96"></a>

For example, let’s compute the span of the doubly nested loops in lines 1–3 of P-MAT-VEC. The span for the <strong>parallel for</strong> loop control is Θ(lg <em>n</em>). For each iteration of the outer parallel loop, the inner serial <strong>for</strong> loop contains <em>n</em> iterations of line 3. Since each iteration takes constant time, the total span for the inner serial <strong>for</strong> loop is Θ(<em>n</em>), no matter which iteration of the outer <strong>parallel for</strong> loop it’s in. Thus, taking the maximum over all iterations of the outer loop and adding in the Θ(lg <em>n</em>) for loop control yields an overall span of <em>T</em><sub>∞</sub><em>n</em> = Θ(<em>n</em>) + Θ(lg <em>n</em>) = Θ(<em>n</em>) for the procedure. Since the work is Θ(<em>n</em><sup>2</sup>), the parallelism is Θ(<em>n</em><sup>2</sup>)/Θ(<em>n</em>) = Θ(<em>n</em>). ([Exercise 26.1-7](clrs-26-1.md#b133) asks you to provide an implementation with even more parallelism.)

<a id="b97"></a>

### Race conditions

<a id="b98"></a>

A parallel algorithm is <strong><em>deterministic</em></strong> if it always does the same thing on the same input, no matter how the instructions are scheduled on the multicore computer. It is <strong><em>nondeterministic</em></strong> if its behavior might vary from run to run when the input is the same. A parallel algorithm that is intended to be deterministic may nevertheless act nondeterministically, however, if it contains a difficult-to-diagnose bug called a “determinacy race.”

<a id="b99"></a>

Famous race bugs include the Therac-25 radiation therapy machine, which killed three people and injured several others, and the Northeast Blackout of 2003, which left over 50 million people in the United States without power. These pernicious bugs are notoriously hard to find. You can run tests in the lab for days without a failure, only to discover that your software sporadically crashes in the field, sometimes with dire consequences.

<a id="b100"></a>

A <strong><em>determinacy race</em></strong> occurs when two logically parallel instructions access the same memory location and at least one of the instructions modifies the value stored in the location. The toy procedure [RACE-EXAMPLE](clrs-26-1.md#b104) illustrates a determinacy race. After initializing <em>x</em> to 0 in line 1, RACE-EXAMPLE creates two parallel strands, each of which increments <em>x</em> in line 3. Although it might seem that a call of RACE-EXAMPLE should always print the value 2 (its serial projection certainly does), it could instead print the value 1. Let’s see how this anomaly might occur.

<a id="b101"></a>

When a processor increments <em>x</em>, the operation is not indivisible, but is composed of a sequence of instructions:

<a id="b102"></a>

![Trace (a)](../../assets/audit-clrs-native/race.png)

(b)

| step | x | r<sub>1</sub> | r<sub>2</sub> |
| --- | --- | --- | --- |
| 1 | 0 | – | – |
| 2 | 0 | 0 | – |
| 3 | 0 | 1 | – |
| 4 | 0 | 1 | 0 |
| 5 | 0 | 1 | 1 |
| 6 | 1 | 1 | 1 |
| 7 | 1 | 1 | 1 |

<a id="b103"></a>

<strong>[Figure 26.5](clrs-26-1.md#b102)</strong> Illustration of the determinacy race in RACE-EXAMPLE. <strong>(a)</strong> A trace showing the dependencies among individual instructions. The processor registers are <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub>. Instructions unrelated to the race, such as the implementation of loop control, are omitted. <strong>(b)</strong> An execution sequence that elicits the bug, showing the values of <em>x</em> in memory and registers <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub> for each step in the execution sequence.

<a id="b104"></a>

```
RACE-EXAMPLE ( )
1  x = 0
2  parallel for i = 1 to 2
3      x = x + 1   // determinacy race
4  print x
```

<a id="b105"></a>

- Load <em>x</em> from memory into one of the processor’s registers.

<a id="b106"></a>

- Increment the value in the register.

<a id="b107"></a>

- Store the value in the register back into <em>x</em> in memory.

<a id="b108"></a>

[Figure 26.5](clrs-26-1.md#b102)(a) illustrates a trace representing the execution of RACE-EXAMPLE, with the strands broken down to individual instructions. Recall that since an ideal parallel computer supports sequential consistency, you can view the parallel execution of a parallel algorithm as an interleaving of instructions that respects the dependencies in the trace. Part (b) of the figure shows the values in an execution of the computation that elicits the anomaly. The value <em>x</em> is kept in memory, and <em>r</em><sub>1</sub> and <em>r</em><sub>2</sub> are processor registers. In step 1, one of the processors sets <em>x</em> to 0. In steps 2 and 3, processor 1 loads <em>x</em> from memory into its register <em>r</em><sub>1</sub> and increments it, producing the value 1 in <em>r</em><sub>1</sub>. At that point, processor 2 comes into the picture, executing instructions 4–6. Processor 2 loads <em>x</em> from memory into register <em>r</em><sub>2</sub>; increments it, producing the value 1 in <em>r</em><sub>2</sub>; and then stores this value into <em>x</em>, setting <em>x</em> to 1. Now, processor 1 resumes with step 7, storing the value 1 in <em>r</em><sub>1</sub> into <em>x</em>, which leaves the value of <em>x</em> unchanged. Therefore, step 8 prints the value 1, rather than the value 2 that the serial projection would print.

<a id="b109"></a>

Let’s recap what happened. By sequential consistency, the effect of the parallel execution is as if the executed instructions of the two processors are interleaved. If processor 1 executes all its instructions before processor 2, a trivial interleaving, the value 2 is printed. Conversely, if processor 2 executes all its instructions before processor 1, the value 2 is still printed. When the instructions of the two processors interleave nontrivially, however, it is possible, as in this example execution, that one of the updates to <em>x</em> is lost, resulting in the value 1 being printed.

<a id="b110"></a>

Of course, many executions do not elicit the bug. That’s the problem with determinacy races. Generally, most instruction orderings produce correct results, such as any where the instructions on the left branch execute before the instructions on the right branch, or vice versa. But some orderings generate improper results when the instructions interleave. Consequently, races can be extremely hard to test for. Your program may fail, but you may be unable to reliably reproduce the failure in subsequent tests, confounding your attempts to locate the bug in your code and fix it. Task-parallel programming environments often provide race-detection productivity tools to help you isolate race bugs.

<a id="b111"></a>

Many parallel programs in the real world are intentionally nondeterministic. They contain determinacy races, but they mitigate the dangers of nondeterminism through the use of mutual-exclusion locks and other methods of synchronization. For our purposes, however, we’ll insist on an absence of determinacy races in the algorithms we develop. Nondeterministic programs are indeed interesting, but nondeterministic programming is a more advanced topic and unnecessary for a wide swath of interesting parallel algorithms.

<a id="b112"></a>

To ensure that algorithms are deterministic, any two strands that operate in parallel should be <strong><em>mutually noninterfering</em></strong>: they only read, and do not modify, any memory locations accessed by both of them. Consequently, in a <strong>parallel for</strong> construct, such as the outer loop of P-MAT-VEC, we want all the iterations of the body, including any code an iteration executes in subroutines, to be mutually noninterfering. And between a <strong>spawn</strong> and its corresponding <strong>sync</strong>, we want the code executed by the spawned child and the code executed by the parent to be mutually noninterfering, once again including invoked subroutines.

<a id="b113"></a>

As an example of how easy it is to write code with unintentional races, the [P-MAT-VEC-WRONG](clrs-26-1.md#b115) procedure is a faulty parallel implementation of matrix-vector multiplication that achieves a span of Θ(lg <em>n</em>) by parallelizing the inner <strong>for</strong> loop. This procedure is incorrect, unfortunately, due to determinacy races when updating <em>y</em><sub><em>i</em></sub> in line 3, which executes in parallel for all <em>n</em> values of <em>j</em>.

<a id="b114"></a>

Index variables of <strong>parallel for</strong> loops, such as <em>i</em> in line 1 and <em>j</em> in line 2, do not cause races between iterations. Conceptually, each iteration of the loop creates an independent variable to hold the index of that iteration during that iteration’s execution of the loop body. Even if two parallel iterations both access the same index variable, they really are accessing different variable instances—hence different memory locations—and no race occurs.

<a id="b115"></a>

```
P-MAT-VEC-WRONG (A, x, y, n)
1  parallel for i = 1 to n
2      parallel for j = 1 to n
3          y_{i} = y_{i} + a_{ij}x_{j}   // determinacy race
```

<a id="b116"></a>

A parallel algorithm with races can sometimes be deterministic. As an example, two parallel threads might store the same value into a shared variable, and it wouldn’t matter which stored the value first. For simplicity, however, we generally prefer code without determinacy races, even if the races are benign. And good parallel programmers frown on code with determinacy races that cause nondeterministic behavior, if deterministic code that performs comparably is an option.

<a id="b117"></a>

But nondeterministic code does have its place. For example, you can’t implement a parallel hash table, a highly practical data structure, without writing code containing determinacy races. Much research has centered around how to extend the fork-join model to incorporate limited “structured” nondeterminism while avoiding the full measure of complications that arise when nondeterminism is completely unrestricted.

<a id="b118"></a>

### A chess lesson

<a id="b119"></a>

To illustrate the power of work/span analysis, this section closes with a true story that occurred during the development of one of the first world-class parallel chess-playing programs [\[106\]](clrs-bibliography-101.md#b5) many years ago. The timings below have been simplified for exposition.

<a id="b120"></a>

The chess program was developed and tested on a 32-processor computer, but it was designed to run on a supercomputer with 512 processors. Since the supercomputer availability was limited and expensive, the developers ran benchmarks on the small computer and extrapolated performance to the large computer.

<a id="b121"></a>

At one point, the developers incorporated an optimization into the program that reduced its running time on an important benchmark on the small machine from <em>T</em><sub>32</sub> = 65 seconds to T′<sub>32</sub> = 40 seconds. Yet, the developers used the work and span performance measures to conclude that the optimized version, which was faster on 32 processors, would actually be slower than the original version on the 512 processors of the large machine. As a result, they abandoned the “optimization.”

<a id="b122"></a>

Here is their work/span analysis. The original version of the program had work <em>T</em><sub>1</sub> = 2048 seconds and span <em>T</em><sub>∞</sub>= 1 second. Let’s treat inequality (26.4) on page 760 as the equation <em>T</em><sub><em>P</em></sub> = <em>T</em><sub>1</sub>/<em>P</em> + <em>T</em><sub>∞</sub>, which we can use as an approximation to the running time on <em>P</em> processors. Then indeed we have <em>T</em><sub>32</sub> = 2048/32 + 1 = 65. With the optimization, the work becomes <em>T</em>′<sub>1</sub> = 1024 seconds, and the span becomes <em>T</em>′<sub>∞</sub> = 8 seconds. Our approximation gives <em>T</em>′<sub>32</sub> = 1024/32 + 8 = 40.

<a id="b123"></a>

The relative speeds of the two versions switch when we estimate their running times on 512 processors, however. The first version has a running time of <em>T</em><sub>512</sub> = 2048/512+1 = 5 seconds, and the second version runs in T′<sub>512</sub> = 1024/512+8 = 10 seconds. The optimization that speeds up the program on 32 processors makes the program run for twice as long on 512 processors! The optimized version’s span of 8, which is not the dominant term in the running time on 32 processors, becomes the dominant term on 512 processors, nullifying the advantage from using more processors. The optimization does not scale up.

<a id="b124"></a>

The moral of the story is that work/span analysis, and measurements of work and span, can be superior to measured running times alone in extrapolating an algorithm’s scalability.

<a id="b125"></a>

### Exercises

<a id="b126"></a>

<strong>26.1-1</strong> What does a trace for the execution of a serial algorithm look like?

<a id="b127"></a>

<strong>26.1-2</strong> Suppose that line 4 of P-FIB spawns P-FIB (<em>n</em> − 2), rather than calling it as is done in the pseudocode. How would the trace of P-FIB(4) in [Figure 26.2](clrs-26-1.md#b28) change? What is the impact on the asymptotic work, span, and parallelism?

[答案](clrs-sup-3-s-26-1-2.md#b0) · [手册](clrs-sup-2-s-26-1-2.md#b0)

<a id="b128"></a>

<strong>26.1-3</strong> Draw the trace that results from executing P-FIB(5). Assuming that each strand in the computation takes unit time, what are the work, span, and parallelism of the computation? Show how to schedule the trace on 3 processors using greedy scheduling by labeling each strand with the time step in which it is executed.

<a id="b129"></a>

<strong>26.1-4</strong> Prove that a greedy scheduler achieves the following time bound, which is slightly stronger than the bound proved in [Theorem 26.1](clrs-26-1.md#b55):

<a id="b130"></a>

<math displaystyle="true"><msub><mi>T</mi><mi>P</mi></msub></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">≤</mo><mfrac><mrow><msub><mi>T</mi><mn>1</mn></msub><mo>−</mo><msub><mi>T</mi><mo lspace="0" rspace="0">∞</mo></msub></mrow><mi>P</mi></mfrac></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">+</mo><msub><mi>T</mi><mo lspace="0" rspace="0">∞</mo></msub><mo lspace="0" rspace="0">.</mo></math>(26.5)

<a id="b131"></a>

<strong>26.1-5</strong> Construct a trace for which one execution by a greedy scheduler can take nearly twice the time of another execution by a greedy scheduler on the same number of processors. Describe how the two executions would proceed.

<a id="b132"></a>

<strong>26.1-6</strong> Professor Karan measures her deterministic task-parallel algorithm on 4, 10, and 64 processors of an ideal parallel computer using a greedy scheduler. She claims that the three runs yielded <em>T</em><sub>4</sub> = 80 seconds, <em>T</em><sub>10</sub> = 42 seconds, and <em>T</em><sub>64</sub> = 10 seconds. Argue that the professor is either lying or incompetent. (<em>Hint:</em> Use the work law (26.2), the span law (26.3), and inequality (26.5) from [Exercise 26.1-4](clrs-26-1.md#b129).)

[答案](clrs-sup-3-s-26-1-6.md#b0) · [手册](clrs-sup-2-s-26-1-6.md#b0)

<a id="b133"></a>

<strong>26.1-7</strong> Give a parallel algorithm to multiply an <em>n</em> × <em>n</em> matrix by an <em>n</em>-vector that achieves Θ(<em>n</em><sup>2</sup>/lg <em>n</em>) parallelism while maintaining Θ(<em>n</em><sup>2</sup>) work.

[答案](clrs-sup-3-s-26-1-7.md#b0) · [手册](clrs-sup-2-s-26-1-7.md#b0)

<a id="b134"></a>

<strong>26.1-8</strong> Analyze the work, span, and parallelism of the procedure P-TRANSPOSE, which transposes an <em>n</em> × <em>n</em> matrix <em>A</em> in place.

[答案](clrs-sup-3-s-26-1-8.md#b0) · [手册](clrs-sup-2-s-26-1-8.md#b0)

<a id="b135"></a>

```
P-TRANSPOSE (A, n)
1  parallel for j = 2 to n
2      parallel for i = 1 to j − 1
3          exchange a_{ij} with a_{ji}
```

<a id="b136"></a>

<strong>26.1-9</strong> Suppose that instead of a <strong>parallel for</strong> loop in line 2, the P-TRANSPOSE procedure in [Exercise 26.1-8](clrs-26-1.md#b134) had an ordinary <strong>for</strong> loop. Analyze the work, span, and parallelism of the resulting algorithm.

[答案](clrs-sup-3-s-26-1-9.md#b0) · [手册](clrs-sup-2-s-26-1-9.md#b0)

<a id="b137"></a>

<strong>26.1-10</strong> For what number of processors do the two versions of the chess program run equally fast, assuming that <em>T</em><sub><em>P</em></sub> = <em>T</em><sub>1</sub>/<em>P</em> + <em>T</em><sub>∞</sub>?

[答案](clrs-sup-3-s-26-1-10.md#b0) · [手册](clrs-sup-2-s-26-1-10.md#b0)
