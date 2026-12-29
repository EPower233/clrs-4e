# 2.1 Insertion sort

Source pages 44–53 · [中文](../zh/clrs-2-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-2-2.md#b0) · [Manual](clrs-sup-2-l-2-2.md#b0)

参校 · 中文第 3 版 · 2.1 插入排序 · 第 23 页

<a id="b0"></a>

Our first algorithm, insertion sort, solves the <strong><em>sorting problem</em></strong> introduced in [Chapter 1](clrs-1.md):

<a id="b1"></a>

<strong>Input:</strong> A sequence of <em>n</em> numbers 〈<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>〉.

<a id="b2"></a>

<strong>Output:</strong> A permutation (reordering) 〈a′<sub>1</sub>, a′<sub>2</sub>, …, a′<sub>n</sub>〉 of the input sequence such that a′<sub>1</sub> ≤ a′<sub>2</sub> ≤ ⋯ ≤ a′<sub>n</sub>.

<a id="b3"></a>

The numbers to be sorted are also known as the <strong><em>keys</em></strong>. Although the problem is conceptually about sorting a sequence, the input comes in the form of an array with <em>n</em> elements. When we want to sort numbers, it’s often because they are the keys associated with other data, which we call <strong><em>satellite data</em></strong>. Together, a key and satellite data form a <strong><em>record</em></strong>. For example, consider a spreadsheet containing student records with many associated pieces of data such as age, grade-point average, and number of courses taken. Any one of these quantities could be a key, but when the spreadsheet sorts, it moves the associated record (the satellite data) with the key. When describing a sorting algorithm, we focus on the keys, but it is important to remember that there usually is associated satellite data.

<a id="b4"></a>

In this book, we’ll typically describe algorithms as procedures written in a <strong><em>pseudocode</em></strong> that is similar in many respects to C, C++, Java, Python,[<sup>1</sup>](clrs-2-notes.md#b5) or JavaScript. (Apologies if we’ve omitted your favorite programming language. We can’t list them all.) If you have been introduced to any of these languages, you should have little trouble understanding algorithms “coded” in pseudocode. What separates pseudocode from real code is that in pseudocode, we employ whatever expressive method is most clear and concise to specify a given algorithm. Sometimes the clearest method is English, so do not be surprised if you come across an English phrase or sentence embedded within a section that looks more like real code. Another difference between pseudocode and real code is that pseudocode often ignores aspects of software engineering—such as data abstraction, modularity, and error handling—in order to convey the essence of the algorithm more concisely.

<a id="b5"></a>

We start with <strong><em>insertion sort</em></strong>, which is an efficient algorithm for sorting a small number of elements. Insertion sort works the way you might sort a hand of playing cards. Start with an empty left hand and the cards in a pile on the table. Pick up the first card in the pile and hold it with your left hand. Then, with your right hand, remove one card at a time from the pile, and insert it into the correct position in your left hand. As [Figure 2.1](clrs-2-1.md#b7) illustrates, you find the correct position for a card by comparing it with each of the cards already in your left hand, starting at the right and moving left. As soon as you see a card in your left hand whose value is less than or equal to the card you’re holding in your right hand, insert the card that you’re holding in your right hand just to the right of this card in your left hand. If all the cards in your left hand have values greater than the card in your right hand, then place this card as the leftmost card in your left hand. At all times, the cards held in your left hand are sorted, and these cards were originally the top cards of the pile on the table.

<a id="b6"></a>

The pseudocode for insertion sort is given as the procedure [INSERTION-SORT](clrs-2-1.md#b9). It takes two parameters: an array <em>A</em> containing the values to be sorted and the number <em>n</em> of values to sort. The values occupy positions <em>A</em>\[1\] through <em>A</em>\[<em>n</em>\] of the array, which we denote by <em>A</em>\[1 : <em>n</em>\]. When the INSERTION-SORT procedure is finished, array <em>A</em>\[1 : <em>n</em>\] contains the original values, but in sorted order.

<a id="b7"></a>

![Figure 2.1 Sorting a hand of cards using insertion sort.](../../assets/clrs/i1619.jpg)

<a id="b8"></a>

<strong>[Figure 2.1](clrs-2-1.md#b7)</strong> Sorting a hand of cards using insertion sort.

<a id="b9"></a>

```
INSERTION-SORT(A, n)
1  for i = 2 to n
2      key = A[i]
3      // Insert A[i] into the sorted subarray A[1 : i – 1].
4      j = i – 1
5      while j > 0 and A[j] > key
6          A[j + 1] = A[j]
7          j = j – 1
8      A[j + 1] = key
```

<a id="b10"></a>

### Loop invariants and the correctness of insertion sort

<a id="b11"></a>

[Figure 2.2](clrs-2-1.md#b12) shows how this algorithm works for an array <em>A</em> that starts out with the sequence 〈5, 2, 4, 6, 1, 3〉. The index <em>i</em> indicates the “current card” being inserted into the hand. At the beginning of each iteration of the <strong>for</strong> loop, which is indexed by <em>i</em>, the <strong><em>subarray</em></strong> (a contiguous portion of the array) consisting of elements <em>A</em>\[1 : <em>i</em> – 1\] (that is, <em>A</em>\[1\] through <em>A</em>\[<em>i</em> – 1\]) constitutes the currently sorted hand, and the remaining subarray <em>A</em>\[<em>i</em> + 1 : <em>n</em>\] (elements <em>A</em>\[<em>i</em> + 1\] through <em>A</em>\[<em>n</em>\]) corresponds to the pile of cards still on the table. In fact, elements <em>A</em>\[1 : <em>i</em> – 1\] are the elements <em>originally</em> in positions 1 through <em>i</em> – 1, but now in sorted order. We state these properties of <em>A</em>\[1 : <em>i</em> – 1\] formally as a <strong><em>loop invariant</em></strong>:

<a id="b12"></a>

![Figure 2.2 The operation of INSERTION-SORT(A, n), where A initially contains the sequen…](../../assets/merge-redraw/i1622.svg)

Panels　[(a)](../../assets/merge-redraw/i1622-a.svg) · [(b)](../../assets/merge-redraw/i1622-b.svg) · [(c)](../../assets/merge-redraw/i1622-c.svg) · [(d)](../../assets/merge-redraw/i1622-d.svg) · [(e)](../../assets/merge-redraw/i1622-e.svg) · [(f)](../../assets/merge-redraw/i1622-f.svg)

<a id="b13"></a>

<strong>[Figure 2.2](clrs-2-1.md#b12)</strong> The operation of [INSERTION-SORT](clrs-2-1.md#b9)(<em>A, n</em>), where <em>A</em> initially contains the sequence 〈5, 2, 4, 6, 1, 3〉 and <em>n</em> = 6. Array indices appear above the rectangles, and values stored in the array positions appear within the rectangles. <strong>(a)–(e)</strong> The iterations of the <strong>for</strong> loop of lines 1–8. In each iteration, the blue rectangle holds the key taken from <em>A</em>\[<em>i</em>\], which is compared with the values in tan rectangles to its left in the test of line 5. Orange arrows show array values moved one position to the right in line 6, and blue arrows indicate where the key moves to in line 8. <strong>(f)</strong> The final sorted array.

<a id="b14"></a>

> At the start of each iteration of the <strong>for</strong> loop of lines 1–8, the subarray <em>A</em>\[1 : <em>i</em> – 1\] consists of the elements originally in <em>A</em>\[1 : <em>i</em> – 1\], but in sorted order.

<a id="b15"></a>

Loop invariants help us understand why an algorithm is correct. When you’re using a loop invariant, you need to show three things:

<a id="b16"></a>

<strong>Initialization:</strong> It is true prior to the first iteration of the loop.

<a id="b17"></a>

<strong>Maintenance:</strong> If it is true before an iteration of the loop, it remains true before the next iteration.

<a id="b18"></a>

<strong>Termination:</strong> The loop terminates, and when it terminates, the invariant—usually along with the reason that the loop terminated—gives us a useful property that helps show that the algorithm is correct.

<a id="b19"></a>

When the first two properties hold, the loop invariant is true prior to every iteration of the loop. (Of course, you are free to use established facts other than the loop invariant itself to prove that the loop invariant remains true before each iteration.) A loop-invariant proof is a form of mathematical induction, where to prove that a property holds, you prove a base case and an inductive step. Here, showing that the invariant holds before the first iteration corresponds to the base case, and showing that the invariant holds from iteration to iteration corresponds to the inductive step.

<a id="b20"></a>

The third property is perhaps the most important one, since you are using the loop invariant to show correctness. Typically, you use the loop invariant along with the condition that caused the loop to terminate. Mathematical induction typically applies the inductive step infinitely, but in a loop invariant the “induction” stops when the loop terminates.

<a id="b21"></a>

Let’s see how these properties hold for insertion sort.

<a id="b22"></a>

<strong>Initialization:</strong> We start by showing that the loop invariant holds before the first loop iteration, when <em>i</em> = 2.[<sup>2</sup>](clrs-2-notes.md#b6) The subarray <em>A</em>\[1 : <em>i</em> – 1\] consists of just the single element <em>A</em>\[1\], which is in fact the original element in <em>A</em>\[1\]. Moreover, this subarray is sorted (after all, how could a subarray with just one value not be sorted?), which shows that the loop invariant holds prior to the first iteration of the loop.

<a id="b23"></a>

<strong>Maintenance:</strong> Next, we tackle the second property: showing that each iteration maintains the loop invariant. Informally, the body of the <strong>for</strong> loop works by moving the values in <em>A</em>\[<em>i</em> – 1\], <em>A</em>\[<em>i</em> – 2\], <em>A</em>\[<em>i</em> – 3\], and so on by one position to the right until it finds the proper position for <em>A</em>\[<em>i</em>\] (lines 4–7), at which point it inserts the value of <em>A</em>\[<em>i</em>\] (line 8). The subarray <em>A</em>\[1 : <em>i</em>\] then consists of the elements originally in <em>A</em>\[1 : <em>i</em>\], but in sorted order. <strong><em>Incrementing</em></strong> <em>i</em> (increasing its value by 1) for the next iteration of the <strong>for</strong> loop then preserves the loop invariant.

<a id="b24"></a>

A more formal treatment of the second property would require us to state and show a loop invariant for the <strong>while</strong> loop of lines 5–7. Let’s not get bogged down in such formalism just yet. Instead, we’ll rely on our informal analysis to show that the second property holds for the outer loop.

<a id="b25"></a>

<strong>Termination:</strong> Finally, we examine loop termination. The loop variable <em>i</em> starts at 2 and increases by 1 in each iteration. Once <em>i</em>’s value exceeds <em>n</em> in line 1, the loop terminates. That is, the loop terminates once <em>i</em> equals <em>n</em> + 1. Substituting <em>n</em> + 1 for <em>i</em> in the wording of the loop invariant yields that the subarray <em>A</em>\[1 : <em>n</em>\] consists of the elements originally in <em>A</em>\[1 : <em>n</em>\], but in sorted order. Hence, the algorithm is correct.

<a id="b26"></a>

This method of loop invariants is used to show correctness in various places throughout this book.

<a id="b27"></a>

### Pseudocode conventions

<a id="b28"></a>

We use the following conventions in our pseudocode.

<a id="b29"></a>

- Indentation indicates block structure. For example, the body of the <strong>for</strong> loop that begins on line 1 consists of lines 2–8, and the body of the <strong>while</strong> loop that begins on line 5 contains lines 6–7 but not line 8. Our indentation style applies to <strong>if-else</strong> statements[<sup>3</sup>](clrs-2-notes.md#b7) as well. Using indentation instead of textual indicators of block structure, such as <strong>begin</strong> and <strong>end</strong> statements or curly braces, reduces clutter while preserving, or even enhancing, clarity.[<sup>4</sup>](clrs-2-notes.md#b8)

<a id="b30"></a>

- The looping constructs <strong>while</strong>, <strong>for</strong>, and <strong>repeat-until</strong> and the <strong>if-else</strong> conditional construct have interpretations similar to those in C, C++, Java, Python, and JavaScript.[<sup>5</sup>](clrs-2-notes.md#b9) In this book, the loop counter retains its value after the loop is exited, unlike some situations that arise in C++ and Java. Thus, immediately after a <strong>for</strong> loop, the loop counter’s value is the value that first exceeded the <strong>for</strong> loop bound.[<sup>6</sup>](clrs-2-notes.md#b10) We used this property in our correctness argument for insertion sort. The <strong>for</strong> loop header in line 1 is <strong>for</strong> <em>i</em> = 2 <strong>to</strong> <em>n</em>, and so when this loop terminates, <em>i</em> equals <em>n</em> + 1. We use the keyword <strong>to</strong> when a <strong>for</strong> loop increments its loop counter in each iteration, and we use the keyword <strong>downto</strong> when a <strong>for</strong> loop <strong><em>decrements</em></strong> its loop counter (reduces its value by 1 in each iteration). When the loop counter changes by an amount greater than 1, the amount of change follows the optional keyword <strong>by</strong>.

<a id="b31"></a>

- The symbol “<strong>//</strong>” indicates that the remainder of the line is a comment.

<a id="b32"></a>

- Variables (such as <em>i</em>, <em>j</em>, and <em>key</em>) are local to the given procedure. We won’t use global variables without explicit indication.

<a id="b33"></a>

- We access array elements by specifying the array name followed by the index in square brackets. For example, <em>A</em>\[<em>i</em>\] indicates the <em>i</em>th element of the array <em>A</em>.

<a id="b34"></a>

Although many programming languages enforce 0-origin indexing for arrays (0 is the smallest valid index), we choose whichever indexing scheme is clearest for human readers to understand. Because people usually start counting at 1, not 0, most—but not all—of the arrays in this book use 1-origin indexing. To be clear about whether a particular algorithm assumes 0-origin or 1-origin indexing, we’ll specify the bounds of the arrays explicitly. If you are implementing an algorithm that we specify using 1-origin indexing, but you’re writing in a programming language that enforces 0-origin indexing (such as C, C++, Java, Python, or JavaScript), then give yourself credit for being able to adjust. You can either always subtract 1 from each index or allocate each array with one extra position and just ignore position 0.

<a id="b35"></a>

The notation “:” denotes a subarray. Thus, <em>A</em>\[<em>i</em> : <em>j</em>\] indicates the subarray of <em>A</em> consisting of the elements <em>A</em>\[<em>i</em>\], <em>A</em>\[<em>i</em> + 1\], … , <em>A</em>\[<em>j</em>\].[<sup>7</sup>](clrs-2-notes.md#b11) We also use this notation to indicate the bounds of an array, as we did earlier when discussing the array <em>A</em>\[1 : <em>n</em>\].

<a id="b36"></a>

- We typically organize compound data into <strong><em>objects</em></strong>, which are composed of <strong><em>attributes</em></strong>. We access a particular attribute using the syntax found in many object-oriented programming languages: the object name, followed by a dot, followed by the attribute name. For example, if an object <em>x</em> has attribute <em>f</em>, we denote this attribute by <em>x</em><em>.</em><em>f</em>.

<a id="b37"></a>

We treat a variable representing an array or object as a pointer (known as a reference in some programming languages) to the data representing the array or object. For all attributes <em>f</em> of an object <em>x</em>, setting <em>y</em> = <em>x</em> causes <em>y</em><em>.</em><em>f</em> to equal <em>x</em><em>.</em><em>f</em>. Moreover, if we now set <em>x</em><em>.</em><em>f</em> = 3, then afterward not only does <em>x</em><em>.</em><em>f</em> equal 3, but <em>y</em><em>.</em><em>f</em> equals 3 as well. In other words, <em>x</em> and <em>y</em> point to the same object after the assignment <em>y</em> = <em>x</em>. This way of treating arrays and objects is consistent with most contemporary programming languages.

<a id="b38"></a>

Our attribute notation can “cascade.” For example, suppose that the attribute <em>f</em> is itself a pointer to some type of object that has an attribute <em>g</em>. Then the notation <em>x</em><em>.</em><em>f</em><em>.</em><em>g</em> is implicitly parenthesized as (<em>x.f</em>).<em>g</em>. In other words, if we had assigned <em>y</em> = <em>x</em><em>.</em><em>f</em>, then <em>x</em><em>.</em><em>f</em><em>.</em><em>g</em> is the same as <em>y</em><em>.</em><em>g</em>.

<a id="b39"></a>

Sometimes a pointer refers to no object at all. In this case, we give it the special value NIL.

<a id="b40"></a>

- We pass parameters to a procedure <strong><em>by value</em></strong>: the called procedure receives its own copy of the parameters, and if it assigns a value to a parameter, the change is <em>not</em> seen by the calling procedure. When objects are passed, the pointer to the data representing the object is copied, but the object’s attributes are not. For example, if <em>x</em> is a parameter of a called procedure, the assignment <em>x</em> = <em>y</em> within the called procedure is not visible to the calling procedure. The assignment <em>x</em><em>.</em><em>f</em> = 3, however, is visible if the calling procedure has a pointer to the same object as <em>x</em>. Similarly, arrays are passed by pointer, so that a pointer to the array is passed, rather than the entire array, and changes to individual array elements are visible to the calling procedure. Again, most contemporary programming languages work this way.

<a id="b41"></a>

- A <strong>return</strong> statement immediately transfers control back to the point of call in the calling procedure. Most <strong>return</strong> statements also take a value to pass back to the caller. Our pseudocode differs from many programming languages in that we allow multiple values to be returned in a single <strong>return</strong> statement without having to create objects to package them together.[<sup>8</sup>](clrs-2-notes.md#b12)

<a id="b42"></a>

- The boolean operators “and” and “or” are <strong><em>short circuiting</em></strong>. That is, evaluate the expression “<em>x</em> and <em>y</em>” by first evaluating <em>x</em>. If <em>x</em> evaluates to FALSE, then the entire expression cannot evaluate to TRUE, and therefore <em>y</em> is not evaluated. If, on the other hand, <em>x</em> evaluates to TRUE, <em>y</em> must be evaluated to determine the value of the entire expression. Similarly, in the expression “<em>x</em> or <em>y</em>” the expression <em>y</em> is evaluated only if <em>x</em> evaluates to FALSE. Short-circuiting operators allow us to write boolean expressions such as “<em>x</em> ≠ NIL and <em>x</em><em>.</em><em>f</em> = <em>y</em>” without worrying about what happens upon evaluating <em>x</em><em>.</em><em>f</em> when <em>x</em> is NIL.

<a id="b43"></a>

- The keyword <strong>error</strong> indicates that an error occurred because conditions were wrong for the procedure to have been called, and the procedure immediately terminates. The calling procedure is responsible for handling the error, and so we do not specify what action to take.

<a id="b44"></a>

### Exercises

<a id="b45"></a>

<strong>2.1-1</strong> Using [Figure 2.2](clrs-2-1.md#b12) as a model, illustrate the operation of INSERTION-SORT on an array initially containing the sequence 〈31, 41, 59, 26, 41, 58〉.

<a id="b46"></a>

<strong>2.1-2</strong> Consider the procedure [SUM-ARRAY](clrs-2-1.md#b47). It computes the sum of the <em>n</em> numbers in array <em>A</em>\[1 : <em>n</em>\]. State a loop invariant for this procedure, and use its initialization, maintenance, and termination properties to show that the SUM-ARRAY procedure returns the sum of the numbers in <em>A</em>\[1 : <em>n</em>\].

[Solution](clrs-sup-3-s-2-1-2.md#b0) · [Manual](clrs-sup-2-s-2-1-2.md#b0)

<a id="b47"></a>

```
SUM-ARRAY(A, n)
1  sum = 0
2  for i = 1 to n
3      sum = sum + A[i]
4  return sum
```

<a id="b48"></a>

<strong>2.1-3</strong> Rewrite the INSERTION-SORT procedure to sort into monotonically decreasing instead of monotonically increasing order.

[Solution](clrs-sup-3-s-2-1-3.md#b0) · [Manual](clrs-sup-2-s-2-1-3.md#b0)

<a id="b49"></a>

<strong>2.1-4</strong> Consider the <strong><em>searching problem</em></strong>:

[Solution](clrs-sup-3-s-2-1-4.md#b0) · [Manual](clrs-sup-2-s-2-1-4.md#b0)

<a id="b50"></a>

<strong>Input:</strong> A sequence of <em>n</em> numbers 〈<em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub>〉 stored in array <em>A</em>\[1 : <em>n</em>\] and a value <em>x</em>.

<a id="b51"></a>

<strong>Output:</strong> An index <em>i</em> such that <em>x</em> equals <em>A</em>\[<em>i</em>\] or the special value NIL if <em>x</em> does not appear in <em>A</em>.

<a id="b52"></a>

Write pseudocode for <strong><em>linear search</em></strong>, which scans through the array from beginning to end, looking for <em>x</em>. Using a loop invariant, prove that your algorithm is correct. Make sure that your loop invariant fulfills the three necessary properties.

<a id="b53"></a>

<strong>2.1-5</strong> Consider the problem of adding two <em>n</em>-bit binary integers <em>a</em> and <em>b</em>, stored in two <em>n</em>-element arrays <em>A</em>\[0 : <em>n</em> – 1\] and <em>B</em>\[0 : <em>n</em> – 1\], where each element is either 0 or 1, $a=\sum_{i=0}^{n-1}A[i]\cdot 2^i$, and $b=\sum_{i=0}^{n-1}B[i]\cdot 2^i$. The sum <em>c</em> = <em>a</em> + <em>b</em> of the two integers should be stored in binary form in an (<em>n</em> + 1)-element array <em>C</em> \[0 : <em>n</em>\], where $c=\sum_{i=0}^{n}C[i]\cdot 2^i$. Write a procedure ADD-BINARY-INTEGERS that takes as input arrays <em>A</em> and <em>B</em>, along with the length <em>n</em>, and returns array <em>C</em> holding the sum.

[Solution](clrs-sup-3-s-2-1-5.md#b0) · [Manual](clrs-sup-2-s-2-1-5.md#b0)
