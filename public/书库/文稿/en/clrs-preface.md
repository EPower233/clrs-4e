# Preface

Source pages 13–23 · [中文](../zh/clrs-preface.md) · [目录](../目录.md)

<a id="b0"></a>

Not so long ago, anyone who had heard the word “algorithm” was almost certainly a computer scientist or mathematician. With computers having become prevalent in our modern lives, however, the term is no longer esoteric. If you look around your home, you’ll find algorithms running in the most mundane places: your microwave oven, your washing machine, and, of course, your computer. You ask algorithms to make recommendations to you: what music you might like or what route to take when driving. Our society, for better or for worse, asks algorithms to suggest sentences for convicted criminals. You even rely on algorithms to keep you alive, or at least not to kill you: the control systems in your car or in medical equipment.[<sup>1</sup>](clrs-preface.md#b70) The word “algorithm” appears somewhere in the news seemingly every day.

<a id="b1"></a>

Therefore, it behooves you to understand algorithms not just as a student or practitioner of computer science, but as a citizen of the world. Once you understand algorithms, you can educate others about what algorithms are, how they operate, and what their limitations are.

<a id="b2"></a>

This book provides a comprehensive introduction to the modern study of computer algorithms. It presents many algorithms and covers them in considerable depth, yet makes their design accessible to all levels of readers. All the analyses are laid out, some simple, some more involved. We have tried to keep explanations clear without sacrificing depth of coverage or mathematical rigor.

<a id="b3"></a>

Each chapter presents an algorithm, a design technique, an application area, or a related topic. Algorithms are described in English and in a pseudocode designed to be readable by anyone who has done a little programming. The book contains 231 figures—many with multiple parts—illustrating how the algorithms work. Since we emphasize <em>efficiency</em> as a design criterion, we include careful analyses of the running times of the algorithms.

<a id="b4"></a>

The text is intended primarily for use in undergraduate or graduate courses in algorithms or data structures. Because it discusses engineering issues in algorithm design, as well as mathematical aspects, it is equally well suited for self-study by technical professionals.

<a id="b5"></a>

In this, the fourth edition, we have once again updated the entire book. The changes cover a broad spectrum, including new chapters and sections, color illustrations, and what we hope you’ll find to be a more engaging writing style.

<a id="b6"></a>

### To the teacher

<a id="b7"></a>

We have designed this book to be both versatile and complete. You should find it useful for a variety of courses, from an undergraduate course in data structures up through a graduate course in algorithms. Because we have provided considerably more material than can fit in a typical one-term course, you can select the material that best supports the course you wish to teach.

<a id="b8"></a>

You should find it easy to organize your course around just the chapters you need. We have made chapters relatively self-contained, so that you need not worry about an unexpected and unnecessary dependence of one chapter on another. Whereas in an undergraduate course, you might use only some sections from a chapter, in a graduate course, you might cover the entire chapter.

<a id="b9"></a>

We have included 931 exercises and 162 problems. Each section ends with exercises, and each chapter ends with problems. The exercises are generally short questions that test basic mastery of the material. Some are simple self-check thought exercises, but many are substantial and suitable as assigned homework. The problems include more elaborate case studies which often introduce new material. They often consist of several parts that lead the student through the steps required to arrive at a solution.

<a id="b10"></a>

As with the third edition of this book, we have made publicly available solutions to some, but by no means all, of the problems and exercises. You can find these solutions on our website, http://mitpress.mit.edu/algorithms/. You will want to check this site to see whether it contains the solution to an exercise or problem that you plan to assign. Since the set of solutions that we post might grow over time, we recommend that you check the site each time you teach the course.

<a id="b11"></a>

We have starred (★) the sections and exercises that are more suitable for graduate students than for undergraduates. A starred section is not necessarily more difficult than an unstarred one, but it may require an understanding of more advanced mathematics. Likewise, starred exercises may require an advanced background or more than average creativity.

<a id="b12"></a>

### To the student

<a id="b13"></a>

We hope that this textbook provides you with an enjoyable introduction to the field of algorithms. We have attempted to make every algorithm accessible and interesting. To help you when you encounter unfamiliar or difficult algorithms, we describe each one in a step-by-step manner. We also provide careful explanations of the mathematics needed to understand the analysis of the algorithms and supporting figures to help you visualize what is going on.

<a id="b14"></a>

Since this book is large, your class will probably cover only a portion of its material. Although we hope that you will find this book helpful to you as a course textbook now, we have also tried to make it comprehensive enough to warrant space on your future professional bookshelf.

<a id="b15"></a>

What are the prerequisites for reading this book?

<a id="b16"></a>

- You need some programming experience. In particular, you should understand recursive procedures and simple data structures, such as arrays and linked lists (although [Section 10.2](clrs-10-2.md) covers linked lists and a variant that you may find new).

<a id="b17"></a>

- You should have some facility with mathematical proofs, and especially proofs by mathematical induction. A few portions of the book rely on some knowledge of elementary calculus. Although this book uses mathematics throughout, Part I and [Appendices A](clrs-a.md)–D teach you all the mathematical techniques you will need.

<a id="b18"></a>

Our website, http://mitpress.mit.edu/algorithms/, links to solutions for some of the problems and exercises. Feel free to check your solutions against ours. We ask, however, that you not send your solutions to us.

<a id="b19"></a>

### To the professional

<a id="b20"></a>

The wide range of topics in this book makes it an excellent handbook on algorithms. Because each chapter is relatively self-contained, you can focus on the topics most relevant to you.

<a id="b21"></a>

Since most of the algorithms we discuss have great practical utility, we address implementation concerns and other engineering issues. We often provide practical alternatives to the few algorithms that are primarily of theoretical interest.

<a id="b22"></a>

If you wish to implement any of the algorithms, you should find the translation of our pseudocode into your favorite programming language to be a fairly straightforward task. We have designed the pseudocode to present each algorithm clearly and succinctly. Consequently, we do not address error handling and other software-engineering issues that require specific assumptions about your programming environment. We attempt to present each algorithm simply and directly without allowing the idiosyncrasies of a particular programming language to obscure its essence. If you are used to 0-origin arrays, you might find our frequent practice of indexing arrays from 1 a minor stumbling block. You can always either subtract 1 from our indices or just overallocate the array and leave position 0 unused.

<a id="b23"></a>

We understand that if you are using this book outside of a course, then you might be unable to check your solutions to problems and exercises against solutions provided by an instructor. Our website, http://mitpress.mit.edu/algorithms/, links to solutions for some of the problems and exercises so that you can check your work. Please do not send your solutions to us.

<a id="b24"></a>

### To our colleagues

<a id="b25"></a>

We have supplied an extensive bibliography and pointers to the current literature. Each chapter ends with a set of chapter notes that give historical details and references. The chapter notes do not provide a complete reference to the whole field of algorithms, however. Though it may be hard to believe for a book of this size, space constraints prevented us from including many interesting algorithms.

<a id="b26"></a>

Despite myriad requests from students for solutions to problems and exercises, we have adopted the policy of not citing references for them, removing the temptation for students to look up a solution rather than to discover it themselves.

<a id="b27"></a>

### Changes for the fourth edition

<a id="b28"></a>

As we said about the changes for the second and third editions, depending on how you look at it, the book changed either not much or quite a bit. A quick look at the table of contents shows that most of the third-edition chapters and sections appear in the fourth edition. We removed three chapters and several sections, but we have added three new chapters and several new sections apart from these new chapters.

<a id="b29"></a>

We kept the hybrid organization from the first three editions. Rather than organizing chapters only by problem domains or only according to techniques, this book incorporates elements of both. It contains technique-based chapters on divide-and-conquer, dynamic programming, greedy algorithms, amortized analysis, augmenting data structures, NP-completeness, and approximation algorithms. But it also has entire parts on sorting, on data structures for dynamic sets, and on algorithms for graph problems. We find that although you need to know how to apply techniques for designing and analyzing algorithms, problems seldom announce to you which techniques are most amenable to solving them.

<a id="b30"></a>

Some of the changes in the fourth edition apply generally across the book, and some are specific to particular chapters or sections. Here is a summary of the most significant general changes:

<a id="b31"></a>

- We added 140 new exercises and 22 new problems. We also improved many of the old exercises and problems, often as the result of reader feedback. (Thanks to all readers who made suggestions.)

<a id="b32"></a>

- We have color! With designers from the MIT Press, we selected a limited palette, devised to convey information and to be pleasing to the eye. (We are delighted to display red-black trees in—get this—red and black!) To enhance readability, defined terms, pseudocode comments, and page numbers in the index are in color.

<a id="b33"></a>

- Pseudocode procedures appear on a tan background to make them easier to spot, and they do not necessarily appear on the page of their first reference. When they don’t, the text directs you to the relevant page. In the same vein, nonlocal references to numbered equations, theorems, lemmas, and corollaries include the page number.

<a id="b34"></a>

- We removed topics that were rarely taught. We dropped in their entirety the chapters on Fibonacci heaps, van Emde Boas trees, and computational geometry. In addition, the following material was excised: the maximum-subarray problem, implementing pointers and objects, perfect hashing, randomly built binary search trees, matroids, push-relabel algorithms for maximum flow, the iterative fast Fourier transform method, the details of the simplex algorithm for linear programming, and integer factorization. You can find all the removed material on our website, http://mitpress.mit.edu/algorithms/.

<a id="b35"></a>

- We reviewed the entire book and rewrote sentences, paragraphs, and sections to make the writing clearer, more personal, and gender neutral. For example, the “traveling-salesman problem” in the previous editions is now called the “traveling-salesperson problem.” We believe that it is critically important for engineering and science, including our own field of computer science, to be welcoming to everyone. (The one place that stumped us is in [Chapter 13](clrs-13.md), which requires a term for a parent’s sibling. Because the English language has no such gender-neutral term, we regretfully stuck with “uncle.”)

<a id="b36"></a>

- The chapter notes, bibliography, and index were updated, reflecting the dramatic growth of the field of algorithms since the third edition.

<a id="b37"></a>

- We corrected errors, posting most corrections on our website of third-edition errata. Those that were reported while we were in full swing preparing this edition were not posted, but were corrected in this edition. (Thanks again to all readers who helped us identify issues.)

<a id="b38"></a>

The specific changes for the fourth edition include the following:

<a id="b39"></a>

- We renamed [Chapter 3](clrs-3.md) and added a section giving an overview of asymptotic notation before delving into the formal definitions.

<a id="b40"></a>

- [Chapter 4](clrs-4.md) underwent substantial changes to improve its mathematical foundation and make it more robust and intuitive. The notion of an algorithmic recurrence was introduced, and the topic of ignoring floors and ceilings in recurrences was addressed more rigorously. The second case of the master theorem incorporates polylogarithmic factors, and a rigorous proof of a “continuous” version of the master theorem is now provided. We also present the powerful and general Akra-Bazzi method (without proof).

<a id="b41"></a>

- The deterministic order-statistic algorithm in [Chapter 9](clrs-9.md) is slightly different, and the analyses of both the randomized and deterministic order-statistic algorithms have been revamped.

<a id="b42"></a>

- In addition to stacks and queues, [Section 10.1](clrs-10-1.md) discusses ways to store arrays and matrices.

<a id="b43"></a>

- [Chapter 11](clrs-11.md) on hash tables includes a modern treatment of hash functions. It also emphasizes linear probing as an efficient method for resolving collisions when the underlying hardware implements caching to favor local searches.

<a id="b44"></a>

- To replace the sections on matroids in [Chapter 15](clrs-15.md), we converted a problem in the third edition about offline caching into a full section.

<a id="b45"></a>

- [Section 16.4](clrs-16-4.md) now contains a more intuitive explanation of the potential functions to analyze table doubling and halving.

<a id="b46"></a>

- [Chapter 17](clrs-17.md) on augmenting data structures was relocated from Part III to Part V, reflecting our view that this technique goes beyond basic material.

<a id="b47"></a>

- [Chapter 25](clrs-25.md) is a new chapter about matchings in bipartite graphs. It presents algorithms to find a matching of maximum cardinality, to solve the stable-marriage problem, and to find a maximum-weight matching (known as the “assignment problem”).

<a id="b48"></a>

- [Chapter 26](clrs-26.md), on task-parallel computing, has been updated with modern terminology, including the name of the chapter.

<a id="b49"></a>

- [Chapter 27](clrs-27.md), which covers online algorithms, is another new chapter. In an online algorithm, the input arrives over time, rather than being available in its entirety at the start of the algorithm. The chapter describes several examples of online algorithms, including determining how long to wait for an elevator before taking the stairs, maintaining a linked list via the move-to-front heuristic, and evaluating replacement policies for caches.

<a id="b50"></a>

- In [Chapter 29](clrs-29.md), we removed the detailed presentation of the simplex algorithm, as it was math heavy without really conveying many algorithmic ideas. The chapter now focuses on the key aspect of how to model problems as linear programs, along with the essential duality property of linear programming.

<a id="b51"></a>

- [Section 32.5](clrs-32-5.md) adds to the chapter on string matching the simple, yet powerful, structure of suffix arrays.

<a id="b52"></a>

- [Chapter 33](clrs-33.md), on machine learning, is the third new chapter. It introduces several basic methods used in machine learning: clustering to group similar items together, weighted-majority algorithms, and gradient descent to find the minimizer of a function.

<a id="b53"></a>

- [Section 34.5.6](clrs-34-5.md#b115) summarizes strategies for polynomial-time reductions to show that problems are NP-hard.

<a id="b54"></a>

- The proof of the approximation algorithm for the set-covering problem in [Section 35.3](clrs-35-3.md) has been revised.

<a id="b55"></a>

### Website

<a id="b56"></a>

You can use our website, http://mitpress.mit.edu/algorithms/, to obtain supplementary information and to communicate with us. The website links to a list of known errors, material from the third edition that is not included in the fourth edition, solutions to selected exercises and problems, Python implementations of many of the algorithms in this book, a list explaining the corny professor jokes (of course), as well as other content, which we may add to. The website also tells you how to report errors or make suggestions.

<a id="b57"></a>

### How we produced this book

<a id="b58"></a>

Like the previous three editions, the fourth edition was produced in L<sup>A</sup>T<sub>E</sub>X 2<sub><em>ε</em></sub>. We used the Times font with mathematics typeset using the MathTime Professional II fonts. As in all previous editions, we compiled the index using Windex, a C program that we wrote, and produced the bibliography using BIBT<sub>E</sub>X. The PDF files for this book were created on a MacBook Pro running macOS 10.14.

<a id="b59"></a>

Our plea to Apple in the preface of the third edition to update MacDraw Pro for macOS 10 went for naught, and so we continued to draw illustrations on pre-Intel Macs running MacDraw Pro under the Classic environment of older versions of macOS 10. Many of the mathematical expressions appearing in illustrations were laid in with the psfrag package for L<sup>A</sup>T<sub>E</sub>X 2<sub><em>ε</em></sub>.

<a id="b60"></a>

### Acknowledgments for the fourth edition

<a id="b61"></a>

We have been working with the MIT Press since we started writing the first edition in 1987, collaborating with several directors, editors, and production staff. Throughout our association with the MIT Press, their support has always been outstanding. Special thanks to our editors Marie Lee, who put up with us for far too long, and Elizabeth Swayze, who pushed us over the finish line. Thanks also to Director Amy Brand and to Alex Hoopes.

<a id="b62"></a>

As in the third edition, we were geographically distributed while producing the fourth edition, working in the Dartmouth College Department of Computer Science; the MIT Computer Science and Artificial Intelligence Laboratory and the MIT Department of Electrical Engineering and Computer Science; and the Columbia University Department of Industrial Engineering and Operations Research, Department of Computer Science, and Data Science Institute. During the COVID-19 pandemic, we worked largely from home. We thank our respective universities and colleagues for providing such supportive and stimulating environments. As we complete this book, those of us who are not retired are eager to return to our respective universities now that the pandemic seems to be abating.

<a id="b63"></a>

Julie Sussman, P.P.A., came to our rescue once again with her technical copy-editing under tremendous time pressure. If not for Julie, this book would be riddled with errors (or, let’s say, many more errors than it has) and would be far less readable. Julie, we will be forever indebted to you. Errors that remain are the responsibility of the authors (and probably were inserted after Julie read the material).

<a id="b64"></a>

Dozens of errors in previous editions were corrected in the process of creating this edition. We thank our readers—too many to list them all—who have reported errors and suggested improvements over the years.

<a id="b65"></a>

We received considerable help in preparing some of the new material in this edition. Neville Campbell (unaffiliated), Bill Kuszmaul of MIT, and Chee Yap of NYU provided valuable advice regarding the treatment of recurrences in [Chapter 4](clrs-4.md). Yan Gu of the University of California, Riverside, provided feedback on parallel algorithms in [Chapter 26](clrs-26.md). Rob Shapire of Microsoft Research altered our approach to the material on machine learning with his detailed comments on [Chapter 33](clrs-33.md). Qi Qi of MIT helped with the analysis of the Monty Hall problem ([Problem C-1](clrs-c-problems.md#b0)).

<a id="b66"></a>

Molly Seaman and Mary Reilly of the MIT Press helped us select the color palette in the illustrations, and Wojciech Jarosz of Dartmouth College suggested design improvements to our newly colored figures. Yichen (Annie) Ke and Linda Xiao, who have since graduated from Dartmouth, aided in colorizing the illustrations, and Linda also produced many of the Python implementations that are available on the book’s website.

<a id="b67"></a>

Finally, we thank our wives—Wendy Leiserson, Gail Rivest, Rebecca Ivry, and the late Nicole Cormen—and our families. The patience and encouragement of those who love us made this project possible. We affectionately dedicate this book to them.

<a id="b68"></a>

|   |   |
| --- | --- |
| THOMAS H. CORMEN | <em>Lebanon, New Hampshire</em> |
| CHARLES E. LEISERSON | <em>Cambridge, Massachusetts</em> |
| RONALD L. RIVEST | <em>Cambridge, Massachusetts</em> |
| CLIFFORD STEIN | <em>New York, New York</em> |

<a id="b69"></a>

<em>June,</em> 2021

<a id="b70"></a>

> [<sup>1</sup>](clrs-preface.md#b0) To understand many of the ways in which algorithms influence our daily lives, see the book by Fry \[[162](clrs-bibliography-151.md#b11)\].
