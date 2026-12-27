# 1.2 Algorithms as a technology

原版第 37–41 页 · [中文](../zh/clrs-1-2.md) · [目录](../目录.md)

[参校 · 中文第 3 版 · 1.2 作为一种技术的算法](../../references/clrs.pdf#page=20)

<a id="b0"></a>

If computers were infinitely fast and computer memory were free, would you have any reason to study algorithms? The answer is yes, if for no other reason than that you would still like to be certain that your solution method terminates and does so with the correct answer.

<a id="b1"></a>

If computers were infinitely fast, any correct method for solving a problem would do. You would probably want your implementation to be within the bounds of good software engineering practice (for example, your implementation should be well designed and documented), but you would most often use whichever method was the easiest to implement.

<a id="b2"></a>

Of course, computers may be fast, but they are not infinitely fast. Computing time is therefore a bounded resource, which makes it precious. Although the saying goes, “Time is money,” time is even more valuable than money: you can get back money after you spend it, but once time is spent, you can never get it back. Memory may be inexpensive, but it is neither infinite nor free. You should choose algorithms that use the resources of time and space efficiently.

<a id="b3"></a>

### Efficiency

<a id="b4"></a>

Different algorithms devised to solve the same problem often differ dramatically in their efficiency. These differences can be much more significant than differences due to hardware and software.

<a id="b5"></a>

As an example, [Chapter 2](clrs-2.md) introduces two algorithms for sorting. The first, known as <strong><em>insertion sort</em></strong>, takes time roughly equal to <em>c</em><sub>1</sub><em>n</em><sup>2</sup> to sort <em>n</em> items, where <em>c</em><sub>1</sub> is a constant that does not depend on <em>n</em>. That is, it takes time roughly proportional to <em>n</em><sup>2</sup>. The second, <strong><em>merge sort</em></strong>, takes time roughly equal to <em>c</em><sub>2</sub><em>n</em> lg <em>n</em>, where lg <em>n</em> stands for log<sub>2</sub> <em>n</em> and <em>c</em><sub>2</sub> is another constant that also does not depend on <em>n</em>. Insertion sort typically has a smaller constant factor than merge sort, so that <em>c</em><sub>1</sub> &lt; <em>c</em><sub>2</sub>. We’ll see that the constant factors can have far less of an impact on the running time than the dependence on the input size <em>n</em>. Let’s write insertion sort’s running time as <em>c</em><sub>1</sub><em>n</em> · <em>n</em> and merge sort’s running time as <em>c</em><sub>2</sub><em>n</em> · lg <em>n</em>. Then we see that where insertion sort has a factor of <em>n</em> in its running time, merge sort has a factor of lg <em>n</em>, which is much smaller. For example, when <em>n</em> is 1000, lg <em>n</em> is approximately 10, and when <em>n</em> is 1,000,000, lg <em>n</em> is approximately only 20. Although insertion sort usually runs faster than merge sort for small input sizes, once the input size <em>n</em> becomes large enough, merge sort’s advantage of lg <em>n</em> versus <em>n</em> more than compensates for the difference in constant factors. No matter how much smaller <em>c</em><sub>1</sub> is than <em>c</em><sub>2</sub>, there is always a crossover point beyond which merge sort is faster.

<a id="b6"></a>

For a concrete example, let us pit a faster computer (computer A) running insertion sort against a slower computer (computer B) running merge sort. They each must sort an array of 10 million numbers. (Although 10 million numbers might seem like a lot, if the numbers are eight-byte integers, then the input occupies about 80 megabytes, which fits in the memory of even an inexpensive laptop computer many times over.) Suppose that computer A executes 10 billion instructions per second (faster than any single sequential computer at the time of this writing) and computer B executes only 10 million instructions per second (much slower than most contemporary computers), so that computer A is 1000 times faster than computer B in raw computing power. To make the difference even more dramatic, suppose that the world’s craftiest programmer codes insertion sort in machine language for computer A, and the resulting code requires 2<em>n</em><sup>2</sup> instructions to sort <em>n</em> numbers. Suppose further that just an average programmer implements merge sort, using a high-level language with an inefficient compiler, with the resulting code taking 50 <em>n</em> lg <em>n</em> instructions. To sort 10 million numbers, computer A takes

<a id="b7"></a>

$$
\frac{2\cdot(10^7)^2\text{ instructions}}{10^{10}\text{ instructions/second}}=20{,}000\text{ seconds (more than 5.5 hours)}\,,
$$

<a id="b8"></a>

while computer B takes

<a id="b9"></a>

$$
\frac{50\cdot 10^7\lg 10^7\text{ instructions}}{10^7\text{ instructions/second}}\approx 1163\text{ seconds (under 20 minutes)}\,.
$$

<a id="b10"></a>

By using an algorithm whose running time grows more slowly, even with a poor compiler, computer B runs more than 17 times faster than computer A! The advantage of merge sort is even more pronounced when sorting 100 million numbers: where insertion sort takes more than 23 days, merge sort takes under four hours. Although 100 million might seem like a large number, there are more than 100 million web searches every half hour, more than 100 million emails sent every minute, and some of the smallest galaxies (known as ultra-compact dwarf galaxies) contain about 100 million stars. In general, as the problem size increases, so does the relative advantage of merge sort.

<a id="b11"></a>

### Algorithms and other technologies

<a id="b12"></a>

The example above shows that you should consider algorithms, like computer hardware, as a <strong><em>technology</em></strong>. Total system performance depends on choosing efficient algorithms as much as on choosing fast hardware. Just as rapid advances are being made in other computer technologies, they are being made in algorithms as well.

<a id="b13"></a>

You might wonder whether algorithms are truly that important on contemporary computers in light of other advanced technologies, such as

<a id="b14"></a>

- advanced computer architectures and fabrication technologies,

<a id="b15"></a>

- easy-to-use, intuitive, graphical user interfaces (GUIs),

<a id="b16"></a>

- object-oriented systems,

<a id="b17"></a>

- integrated web technologies,

<a id="b18"></a>

- fast networking, both wired and wireless,

<a id="b19"></a>

- machine learning,

<a id="b20"></a>

- and mobile devices.

<a id="b21"></a>

The answer is yes. Although some applications do not explicitly require algorithmic content at the application level (such as some simple, web-based applications), many do. For example, consider a web-based service that determines how to travel from one location to another. Its implementation would rely on fast hardware, a graphical user interface, wide-area networking, and also possibly on object orientation. It would also require algorithms for operations such as finding routes (probably using a shortest-path algorithm), rendering maps, and interpolating addresses.

<a id="b22"></a>

Moreover, even an application that does not require algorithmic content at the application level relies heavily upon algorithms. Does the application rely on fast hardware? The hardware design used algorithms. Does the application rely on graphical user interfaces? The design of any GUI relies on algorithms. Does the application rely on networking? Routing in networks relies heavily on algorithms. Was the application written in a language other than machine code? Then it was processed by a compiler, interpreter, or assembler, all of which make extensive use of algorithms. Algorithms are at the core of most technologies used in contemporary computers.

<a id="b23"></a>

Machine learning can be thought of as a method for performing algorithmic tasks without explicitly designing an algorithm, but instead inferring patterns from data and thereby automatically learning a solution. At first glance, machine learning, which automates the process of algorithmic design, may seem to make learning about algorithms obsolete. The opposite is true, however. Machine learning is itself a collection of algorithms, just under a different name. Furthermore, it currently seems that the successes of machine learning are mainly for problems for which we, as humans, do not really understand what the right algorithm is. Prominent examples include computer vision and automatic language translation. For algorithmic problems that humans understand well, such as most of the problems in this book, efficient algorithms designed to solve a specific problem are typically more successful than machine-learning approaches.

<a id="b24"></a>

Data science is an interdisciplinary field with the goal of extracting knowledge and insights from structured and unstructured data. Data science uses methods from statistics, computer science, and optimization. The design and analysis of algorithms is fundamental to the field. The core techniques of data science, which overlap significantly with those in machine learning, include many of the algorithms in this book.

<a id="b25"></a>

Furthermore, with the ever-increasing capacities of computers, we use them to solve larger problems than ever before. As we saw in the above comparison between insertion sort and merge sort, it is at larger problem sizes that the differences in efficiency between algorithms become particularly prominent.

<a id="b26"></a>

Having a solid base of algorithmic knowledge and technique is one characteristic that defines the truly skilled programmer. With modern computing technology, you can accomplish some tasks without knowing much about algorithms, but with a good background in algorithms, you can do much, much more.

<a id="b27"></a>

### Exercises

<a id="b28"></a>

<strong>1.2-1</strong> Give an example of an application that requires algorithmic content at the application level, and discuss the function of the algorithms involved.

<a id="b29"></a>

<strong>1.2-2</strong> Suppose that for inputs of size <em>n</em> on a particular computer, insertion sort runs in 8<em>n</em><sup>2</sup> steps and merge sort runs in 64 <em>n</em> lg <em>n</em> steps. For which values of <em>n</em> does insertion sort beat merge sort?

<a id="b30"></a>

<strong>1.2-3</strong> What is the smallest value of <em>n</em> such that an algorithm whose running time is 100<em>n</em><sup>2</sup> runs faster than an algorithm whose running time is 2<sup><em>n</em></sup> on the same machine?
