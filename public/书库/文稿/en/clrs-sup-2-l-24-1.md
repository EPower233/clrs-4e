# Chapter 24 overview

Source page 599 · [中文](../zh/clrs-sup-2-l-24-1.md) · [目录](../目录.md)

[Textbook](clrs-24.md#b0)

<a id="b0"></a>

### Network flow

<a id="b1"></a>

> \[The third and fourth editions treat flow networks differently from the first two editions. The concept of net flow is gone, except that we do discuss net flow across a cut. Skew symmetry is also gone, as is implicit summation notation. The third and fourth editions count flows on edges directly. We find that although the mathematics is not quite as slick as in the first two editions, the approach in the newer editions matches intuition more closely, and therefore students tend to pick it up more quickly.\]

<a id="b2"></a>

Use a graph to model material that flows through conduits.

<a id="b3"></a>

Each edge represents one conduit, and has a <strong><em>capacity</em></strong>, which is an upper bound on the <strong><em>flow rate</em></strong> = units/time.

<a id="b4"></a>

Can think of edges as pipes of different sizes. But flows don’t have to be of liquids. The textbook has an example where a flow is how many trucks per day can ship hockey pucks between cities.

<a id="b5"></a>

Want to compute the maximum rate that material can be shipped from a designated <strong><em>source</em></strong> to a designated <strong><em>sink</em></strong>.
