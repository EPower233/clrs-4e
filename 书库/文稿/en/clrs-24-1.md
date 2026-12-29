# 24.1 Flow networks

Source pages 870–876 · [中文](../zh/clrs-24-1.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-24-2.md#b0) · [Manual](clrs-sup-2-l-24-2.md#b0)

参校 · 中文第 3 版 · 26.1 流网络 · 第 428 页

<a id="b0"></a>

This section gives a graph-theoretic definition of flow networks, discusses their properties, and defines the maximum-flow problem precisely. It also introduces some helpful notation.

<a id="b1"></a>

### Flow networks and flows

<a id="b2"></a>

A <strong><em>flow network</em></strong> <em>G</em> = (<em>V</em>, <em>E</em>) is a directed graph in which each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em> has a nonnegative <strong><em>capacity</em></strong> <em>c</em>(<em>u</em>, <em>v</em>) ≥ 0. We further require that if <em>E</em> contains an edge (<em>u</em>, <em>v</em>), then there is no edge (<em>v</em>, <em>u</em>) in the reverse direction. (We’ll see shortly how to work around this restriction.) If (<em>u</em>, <em>v</em>) ∉ <em>E</em>, then for convenience we define <em>c</em>(<em>u</em>, <em>v</em>) = 0, and we disallow self-loops. Each flow network contains two distinguished vertices: a <strong><em>source</em></strong> <em>s</em> and a <strong><em>sink</em></strong> <em>t</em>. For convenience, we assume that each vertex lies on some path from the source to the sink. That is, for each vertex <em>v</em> ∈ <em>V</em>, the flow network contains a path <em>s</em> ⇝ <em>v</em> ⇝ <em>t</em>. Because each vertex other than <em>s</em> has at least one entering edge, we have |<em>E</em>| ≥ |<em>V</em> | − 1. [Figure 24.1](clrs-24-1.md#b3) shows an example of a flow network.

<a id="b3"></a>

![Figure 24.1 · Shipping network and flow](../../assets/art4/i13441-en.svg)

<a id="b4"></a>

<strong>[Figure 24.1](clrs-24-1.md#b3) (a)</strong> A flow network <em>G</em> = (<em>V</em>, <em>E</em>) for the Lucky Puck Company’s trucking problem. The Vancouver factory is the source <em>s</em>, and the Winnipeg warehouse is the sink <em>t</em>. The company ships pucks through intermediate cities, but only <em>c</em>(<em>u</em>, <em>v</em>) crates per day can go from city <em>u</em> to city <em>v</em>. Each edge is labeled with its capacity. <strong>(b)</strong> A flow <em>f</em> in <em>G</em> with value |<em>f</em> | = 19. Each edge (<em>u</em>, <em>v</em>) is labeled by <em>f</em> (<em>u</em>, <em>v</em>)/<em>c</em>(<em>u</em>, <em>v</em>). The slash notation merely separates the flow and capacity and does not indicate division.

<a id="b5"></a>

We are now ready to define flows more formally. Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network with a capacity function <em>c</em>. Let <em>s</em> be the source of the network, and let <em>t</em> be the sink. A <strong><em>flow</em></strong> in <em>G</em> is a real-valued function <em>f</em> : <em>V</em> × <em>V</em> → ℝ that satisfies the following two properties:

<a id="b6"></a>

<strong>Capacity constraint:</strong> For all <em>u</em>, <em>v</em> ∈ <em>V</em>, we require

<a id="b7"></a>

$$
0 \le  f(u,\allowbreak  v) \le  c(u,\allowbreak  v).
$$

<a id="b8"></a>

The flow from one vertex to another must be nonnegative and must not exceed the given capacity.

<a id="b9"></a>

<strong>Flow conservation:</strong> For all <em>u</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}, we require

<a id="b10"></a>

$$
\sum_{v\in V}f(v,u)=\sum_{v\in V}f(u,v).
$$

<a id="b11"></a>

The total flow into a vertex other than the source or sink must equal the total flow out of that vertex—informally, “flow in equals flow out.”

<a id="b12"></a>

When (<em>u</em>, <em>v</em>) ∉ <em>E</em>, there can be no flow from <em>u</em> to <em>v</em>, and <em>f</em> (<em>u</em>, <em>v</em>) = 0.

<a id="b13"></a>

We call the nonnegative quantity <em>f</em> (<em>u</em>, <em>v</em>) the flow from vertex <em>u</em> to vertex <em>v</em>. The <strong><em>value</em></strong> |<em>f</em> | of a flow <em>f</em> is defined as

<a id="b14"></a>

<math displaystyle="true"><mo stretchy="false" lspace="0" rspace="0">|</mo><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">|</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>s</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>s</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo>,</mo></math>(24.1)

<a id="b15"></a>

that is, the total flow out of the source minus the flow into the source. (Here, the |·| notation denotes flow value, not absolute value or cardinality.) Typically, a flow network does not have any edges into the source, and the flow into the source, given by the summation Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em>(<em>v</em>, <em>s</em>), is 0. We include it, however, because when we introduce residual networks later in this chapter, the flow into the source can be positive. In the <strong><em>maximum-flow problem</em></strong>, the input is a flow network <em>G</em> with source <em>s</em> and sink <em>t</em>, and the goal is to find a flow of maximum value.

<a id="b16"></a>

### An example of flow

<a id="b17"></a>

A flow network can model the trucking problem shown in [Figure 24.1](clrs-24-1.md#b3)(a). The Lucky Puck Company has a factory (source <em>s</em>) in Vancouver that manufactures hockey pucks, and it has a warehouse (sink <em>t</em>) in Winnipeg that stocks them. Lucky Puck leases space on trucks from another firm to ship the pucks from the factory to the warehouse. Because the trucks travel over specified routes (edges) between cities (vertices) and have a limited capacity, Lucky Puck can ship at most <em>c</em>(<em>u</em>, <em>v</em>) crates per day between each pair of cities <em>u</em> and <em>v</em> in [Figure 24.1](clrs-24-1.md#b3)(a). Lucky Puck has no control over these routes and capacities, and so the company cannot alter the flow network shown in [Figure 24.1](clrs-24-1.md#b3)(a). They need to determine the largest number <em>p</em> of crates per day that they can ship and then to produce this amount, since there is no point in producing more pucks than they can ship to their warehouse. Lucky Puck is not concerned with how long it takes for a given puck to get from the factory to the warehouse. They care only that <em>p</em> crates per day leave the factory and <em>p</em> crates per day arrive at the warehouse.

<a id="b18"></a>

![Figure 24.2 · Replacing antiparallel edges](../../assets/art4/i13452-en.svg)

<a id="b19"></a>

<strong>[Figure 24.2](clrs-24-1.md#b18)</strong> Converting a network with antiparallel edges to an equivalent one with no antiparallel edges. <strong>(a)</strong> A flow network containing both the edges (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) and (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>). <strong>(b)</strong> An equivalent network with no antiparallel edges. A new vertex <em>v</em>′ was added, and edge (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) was replaced by the pair of edges (<em>v</em><sub>1</sub>, <em>v</em>′) and (<em>v</em>′, <em>v</em><sub>2</sub>), both with the same capacity as (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>).

<a id="b20"></a>

A flow in this network models the “flow” of shipments because the number of crates shipped per day from one city to another is subject to a capacity constraint. Additionally, the model must obey flow conservation, for in a steady state, the rate at which pucks enter an intermediate city must equal the rate at which they leave. Otherwise, crates would accumulate at intermediate cities.

<a id="b21"></a>

### Modeling problems with antiparallel edges

<a id="b22"></a>

Suppose that the trucking firm offers Lucky Puck the opportunity to lease space for 10 crates in trucks going from Edmonton to Calgary. It might seem natural to add this opportunity to our example and form the network shown in [Figure 24.2](clrs-24-1.md#b18)(a). This network suffers from one problem, however: it violates the original assumption that if edge (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) ∈ <em>E</em>, then (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>) ∉ <em>E</em>. We call the two edges (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) and (<em>v</em><sub>2</sub>, <em>v</em><sub>1</sub>) <strong><em>antiparallel</em></strong>. Thus, to model a flow problem with antiparallel edges, the network must be transformed into an equivalent one containing no antiparallel edges. [Figure 24.2](clrs-24-1.md#b18)(b) displays this equivalent network. To transform the network, choose one of the two antiparallel edges, in this case (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>), and split it by adding a new vertex <em>v</em>′ and replacing edge (<em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>) with the pair of edges (<em>v</em><sub>1</sub>, <em>v</em>′) and (<em>v</em>′, <em>v</em><sub>2</sub>). Also set the capacity of both new edges to the capacity of the original edge. The resulting network satisfies the property that if an edge belongs to the network, the reverse edge does not. As [Exercise 24.1-1](clrs-24-1.md#b29) asks you to prove, the resulting network is equivalent to the original one.

<a id="b23"></a>

![Figure 24.3 Converting a multiple-source, multiple-sink maximum-flow problem into a pro…](../../assets/credA/i13457.svg)

<a id="b24"></a>

<strong>[Figure 24.3](clrs-24-1.md#b23)</strong> Converting a multiple-source, multiple-sink maximum-flow problem into a problem with a single source and a single sink. <strong>(a)</strong> A flow network with three sources <em>S</em> = {<em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>, <em>s</em><sub>3</sub>} and two sinks <em>T</em> = {<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>}. <strong>(b)</strong> An equivalent single-source, single-sink flow network. Add a supersource <em>s</em> and an edge with infinite capacity from <em>s</em> to each of the multiple sources. Also add a supersink <em>t</em> and an edge with infinite capacity from each of the multiple sinks to <em>t</em>.

<a id="b25"></a>

### Networks with multiple sources and sinks

<a id="b26"></a>

A maximum-flow problem may have several sources and sinks, rather than just one of each. The Lucky Puck Company, for example, might actually have a set of <em>m</em> factories {<em>s</em><sub>1</sub>, <em>s</em><sub>2</sub>, …, <em>s</em><sub><em>m</em></sub>} and a set of <em>n</em> warehouses {<em>t</em><sub>1</sub>, <em>t</em><sub>2</sub>, …, <em>t</em><sub><em>n</em></sub>}, as shown in [Figure 24.3](clrs-24-1.md#b23)(a). Fortunately, this problem is no harder than ordinary maximum flow.

<a id="b27"></a>

The problem of determining a maximum flow in a network with multiple sources and multiple sinks reduces to an ordinary maximum-flow problem. [Figure 24.3](clrs-24-1.md#b23)(b) shows how to convert the network from (a) to an ordinary flow network with only a single source and a single sink. Add a <strong><em>supersource</em></strong> <em>s</em> and add a directed edge (<em>s</em>, <em>s</em><sub><em>i</em></sub>) with capacity <em>c</em>(<em>s</em>, <em>s</em><sub><em>i</em></sub>) = ∞ for each <em>i</em> = 1, 2, …, <em>m</em>. Similarly, create a new <strong><em>supersink</em></strong> <em>t</em> and add a directed edge (<em>t</em><sub><em>i</em></sub>, <em>t</em>) with capacity <em>c</em>(<em>t</em><sub><em>i</em></sub>, <em>t</em>) = ∞ for each <em>i</em> = 1, 2, …, <em>n</em>. Intuitively, any flow in the network in (a) corresponds to a flow in the network in (b), and vice versa. The single supersource <em>s</em> provides as much flow as desired for the multiple sources <em>s</em><sub><em>i</em></sub>, and the single supersink <em>t</em> likewise consumes as much flow as desired for the multiple sinks <em>t</em><sub><em>i</em></sub>. [Exercise 24.1-2](clrs-24-1.md#b30) asks you to prove formally that the two problems are equivalent.

<a id="b28"></a>

### Exercises

<a id="b29"></a>

<strong>24.1-1</strong> Show that splitting an edge in a flow network yields an equivalent network. More formally, suppose that flow network <em>G</em> contains edge (<em>u</em>, <em>v</em>), and define a new flow network <em>G</em>′ by creating a new vertex <em>x</em> and replacing (<em>u</em>, <em>v</em>) by new edges (<em>u</em>, <em>x</em>) and (<em>x</em>, <em>v</em>) with <em>c</em>(<em>u</em>, <em>x</em>) = <em>c</em>(<em>x</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>). Show that a maximum flow in <em>G</em>′ has the same value as a maximum flow in <em>G</em>.

[Solution](clrs-sup-3-s-24-1-1.md#b0) · [Manual](clrs-sup-2-s-24-1-1.md#b0)

<a id="b30"></a>

<strong>24.1-2</strong> Extend the flow properties and definitions to the multiple-source, multiple-sink problem. Show that any flow in a multiple-source, multiple-sink flow network corresponds to a flow of identical value in the single-source, single-sink network obtained by adding a supersource and a supersink, and vice versa.

[Solution](clrs-sup-3-s-24-1-2.md#b0) · [Manual](clrs-sup-2-s-24-1-2.md#b0)

<a id="b31"></a>

<strong>24.1-3</strong> Suppose that a flow network <em>G</em> = (<em>V</em>, <em>E</em>) violates the assumption that the network contains a path <em>s</em> ⇝ <em>v</em> ⇝ <em>t</em> for all vertices <em>v</em> ∈ <em>V</em>. Let <em>u</em> be a vertex for which there is no path <em>s</em> ⇝ <em>u</em> ⇝ <em>t</em>. Show that there must exist a maximum flow <em>f</em> in <em>G</em> such that <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) = 0 for all vertices <em>v</em> ∈ <em>V</em>.

[Solution](clrs-sup-3-s-24-1-3.md#b0) · [Manual](clrs-sup-2-s-24-1-3.md#b0)

<a id="b32"></a>

<strong>24.1-4</strong> Let <em>f</em> be a flow in a network, and let <em>α</em> be a real number. The <strong><em>scalar flow product</em></strong>, denoted <em>αf</em>, is a function from <em>V</em> × <em>V</em> to ℝ defined by

[Solution](clrs-sup-3-s-24-1-4.md#b0) · [Manual](clrs-sup-2-s-24-1-4.md#b0)

<a id="b33"></a>

$$
(\alpha f)(u,\allowbreak  v) = \alpha  \cdot  f (u,\allowbreak  v).
$$

<a id="b34"></a>

Prove that the flows in a network form a <strong><em>convex set</em></strong>. That is, show that if <em>f</em><sub>1</sub> and <em>f</em><sub>2</sub> are flows, then so is <em>αf</em><sub>1</sub> + (1 − <em>α</em>) <em>f</em><sub>2</sub> for all <em>α</em> in the range 0 ≤ <em>α</em> ≤ 1.

<a id="b35"></a>

<strong>24.1-5</strong> State the maximum-flow problem as a linear-programming problem.

[Solution](clrs-sup-3-s-24-1-5.md#b0) · [Manual](clrs-sup-2-s-24-1-5.md#b0)

<a id="b36"></a>

<strong>24.1-6</strong> Professor Adam has two children who, unfortunately, dislike each other. The problem is so severe that not only do they refuse to walk to school together, but in fact each one refuses to walk on any block that the other child has stepped on that day. The children have no problem with their paths crossing at a corner. Fortunately both the professor’s house and the school are on corners, but beyond that he is not sure if it is going to be possible to send both of his children to the same school. The professor has a map of his town. Show how to formulate the problem of determining whether both his children can go to the same school as a maximum-flow problem.

[Solution](clrs-sup-3-s-24-1-6.md#b0) · [Manual](clrs-sup-2-s-24-1-6.md#b0)

<a id="b37"></a>

<strong>24.1-7</strong> Suppose that, in addition to edge capacities, a flow network has <strong><em>vertex capacities</em></strong>. That is each vertex <em>v</em> has a limit <em>l</em>(<em>v</em>) on how much flow can pass through <em>v</em>. Show how to transform a flow network <em>G</em> = (<em>V</em>, <em>E</em>) with vertex capacities into an equivalent flow network <em>G</em>′ = (<em>V</em>′, <em>E</em>′) without vertex capacities, such that a maximum flow in <em>G</em>′ has the same value as a maximum flow in <em>G</em>. How many vertices and edges does <em>G</em>′ have?

[Solution](clrs-sup-3-s-24-1-7.md#b0) · [Manual](clrs-sup-2-s-24-1-7.md#b0)
