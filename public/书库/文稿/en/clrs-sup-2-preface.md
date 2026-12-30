# Preface

Source pages 9–11 · [中文](../zh/clrs-sup-2-preface.md) · [目录](../目录.md)

<a id="b0"></a>

This document is an instructor’s manual to accompany Introduction to Algorithms, Fourth Edition, by Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. It is intended for use in a course on algorithms. You might also find some of the material herein to be useful for a CS 2-style course in data structures.

<a id="b1"></a>

We have not included lecture notes and solutions for every chapter, nor have we included solutions for every exercise and problem within the chapters that we have selected. Future revisions of this document may include additional material. There are two reasons that we have not included solutions to all exercises and problems. First, writing up all these solutions would take a long time, and we felt it more important to release this manual in as timely a fashion as possible. Second, if we were to include all solutions, this manual would be much longer than the text itself.

<a id="b2"></a>

We have numbered the pages using the format CC-PP, where CC is a chapter number of the text and PP is the page number within that chapter. The PP numbers restart from 1 at the beginning of each chapter. We chose this form of page numbering so that if we add or change material, the only pages whose numbering is affected are those for that chapter. Moreover, if we add material for currently uncovered chapters, the numbers of the existing pages will remain unchanged.

<a id="b3"></a>

### The lecture notes

<a id="b4"></a>

The lecture notes are based on three sources:

<a id="b5"></a>

- Some are from the first-edition manual; they correspond to Charles Leiserson’s lectures in MIT’s undergraduate algorithms course, 6.046.

<a id="b6"></a>

- Some are from Tom Cormen’s lectures in Dartmouth College’s undergraduate algorithms course, COSC 31.

<a id="b7"></a>

- Some are written just for this document.

<a id="b8"></a>

You will find that the lecture notes are more informal than the text, as is appropriate for a lecture situation. In some places, we have simplified the material for lecture presentation or even omitted certain considerations. Some sections of the text—usually starred—are omitted from the lecture notes.

<a id="b9"></a>

In several places in the lecture notes, we have included “asides” to the instructor. The asides are typeset in a slanted font and are enclosed in square brackets. \[Here is an aside.\] Some of the asides suggest leaving certain material on the board, since you will be coming back to it later. If you are projecting a presentation rather than writing on a blackboard or whiteboard, you might want to replicate slides containing this material so that you can easily reprise them later in the lecture.

<a id="b10"></a>

We have chosen not to indicate how long it takes to cover material, as the time necessary to cover a topic depends on the instructor, the students, the class schedule, and other variables.

<a id="b11"></a>

Pseudocode in this document omits line numbers, which are inconvenient to include when writing pseudocode on the board. We have also minimized the use of shading in figures within lecture notes, since drawing a figure with shading on a blackboard or whiteboard is difficult.

<a id="b12"></a>

### The solutions

<a id="b13"></a>

The index lists all the exercises and problems for the included solutions, along with the number of the page on which each solution starts.

<a id="b14"></a>

Asides appear in a handful of places throughout the solutions. Also, we are less reluctant to use shading in figures within solutions, since these figures are more likely to be reproduced than to be drawn on a board.

<a id="b15"></a>

### Source files

<a id="b16"></a>

For several reasons, we are unable to publish or transmit source files for this document. We apologize for this inconvenience.

<a id="b17"></a>

You can use the `clrscode4e` package for `LaTeX2ε` to typeset pseudocode in the same way that we do. You can find it at `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/clrscode4e.sty` and its documentation at `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/clrscode4e.pdf`. Make sure to use the `clrscode4e` package, not the `clrscode` or `clrscode3e` packages, which are for earlier editions of the book.

<a id="b18"></a>

### Reporting errors and suggestions

<a id="b19"></a>

Undoubtedly, this document contains errors. Please report errors by sending email to `clrs-manual-bugs@mit.edu`.

<a id="b20"></a>

As usual, if you find an error in the text itself, please verify that it has not already been posted on the errata web page, `https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/11599/e4-bugs.html`, before you submit it. You also can use the MIT Press web site for the text, `https://mitpress.mit.edu/books/introduction-algorithms-fourth-edition`, to locate the errata web page and to submit an error report.

<a id="b21"></a>

We thank you in advance for your assistance in correcting errors in both this document and the text.

<a id="b22"></a>

### How we produced this document

<a id="b23"></a>

Like the fourth edition of Introduction to Algorithms, this document was produced in `LaTeX2ε`. We used the Times font with mathematics typeset using the MathTime Pro 2 fonts. As in all four editions of the textbook, we compiled the index using Windex, a C program that we wrote. We drew the illustrations using MacDraw Pro, with some of the mathematical expressions in illustrations laid in with the psfrag package for `LaTeX2ε`. We created the PDF files for this document on a MacBook Pro running OS 12.2.1.

<a id="b24"></a>

### Acknowledgments

<a id="b25"></a>

This document borrows heavily from the manuals for the first three editions. Julie Sussman, P.P.A., wrote the first-edition manual. Julie did such a superb job on the first-edition manual, finding numerous errors in the first-edition text in the process, that we were thrilled to have her serve as technical copyeditor for the subsequent editions of the book. Charles Leiserson also put in large amounts of time working with Julie on the first-edition manual.

<a id="b26"></a>

The manual for the second edition was written by Tom Cormen, Clara Lee, and Erica Lin. Clara and Erica were undergraduate computer science majors at Dartmouth at the time, and they did a superb job.

<a id="b27"></a>

The other three Introduction to Algorithms authors—Charles Leiserson, Ron Rivest, and Cliff Stein—provided helpful comments and suggestions for solutions to exercises and problems. Some of the solutions are modifications of those written over the years by teaching assistants for algorithms courses at MIT and Dartmouth. At this point, we do not know which TAs wrote which solutions, and so we simply thank them collectively. Several of the solutions to new exercises and problems in the third edition were written by Sharath Gururaj and Priya Natarajan. Neerja Thakkar contributed many lecture notes and solutions for the fourth edition manual.

<a id="b28"></a>

We also thank the MIT Press and our editors, Marie Lee and Elizabeth Swayze, for moral and financial support.

<a id="b29"></a>

<strong>Thomas H. Cormen</strong><br>Lebanon, New Hampshire<br>March 2022
