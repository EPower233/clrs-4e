# Chapter 16 overview

Source page 189 · [中文](../zh/clrs-sup-1-l-16-1.md) · [目录](../目录.md)

[Textbook](clrs-16.md#b0)

<a id="b0"></a>

### Amortized analysis

<a id="b1"></a>

- Analyze a <em>sequence</em> of operations on a data structure.

<a id="b2"></a>

- <strong><em>Goal:</em></strong> Show that although some individual operations may be expensive, <em>on average</em> the cost per operation is small.

<a id="b3"></a>

<em>Average</em> in this context does not mean that we’re averaging over a distribution of inputs.

<a id="b4"></a>

- No probability is involved.

<a id="b5"></a>

- We’re talking about <em>average cost in the worst case</em>.

<a id="b6"></a>

### Organization

<a id="b7"></a>

We’ll look at 3 methods:

<a id="b8"></a>

- aggregate analysis

<a id="b9"></a>

- accounting method

<a id="b10"></a>

- potential method

<a id="b11"></a>

Using 3 examples:

<a id="b12"></a>

- stack with multipop operation

<a id="b13"></a>

- binary counter

<a id="b14"></a>

- dynamic tables (later on)
