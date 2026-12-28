# 24.2 The Ford-Fulkerson method

Source pages 876–897 · [中文](../zh/clrs-24-2.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 26.2 Ford-Fulkerson方法 · 第 432 页

<a id="b0"></a>

This section presents the Ford-Fulkerson method for solving the maximum-flow problem. We call it a “method” rather than an “algorithm” because it encompasses several implementations with differing running times. The Ford-Fulkerson method depends on three important ideas that transcend the method and are relevant to many flow algorithms and problems: residual networks, augmenting paths, and cuts. These ideas are essential to the important max-flow min-cut theorem ([Theorem 24.6](clrs-24-2.md#b83)), which characterizes the value of a maximum flow in terms of cuts of the flow network. We end this section by presenting one specific implementation of the Ford-Fulkerson method and analyzing its running time.

<a id="b1"></a>

The Ford-Fulkerson method iteratively increases the value of the flow. It starts with <em>f</em> (<em>u</em>, <em>v</em>) = 0 for all <em>u</em>, <em>v</em> ∈ <em>V</em>, giving an initial flow of value 0. Each iteration increases the flow value in <em>G</em> by finding an “augmenting path” in an associated “residual network” <em>G</em><sub><em>f</em></sub>. The edges of the augmenting path in <em>G</em><sub><em>f</em></sub> indicate on which edges in <em>G</em> to update the flow in order to increase the flow value. Although each iteration of the Ford-Fulkerson method increases the value of the flow, we’ll see that the flow on any particular edge of <em>G</em> may increase or decrease. Although it might seem counterintuitive to decrease the flow on an edge, doing so may enable flow to increase on other edges, allowing more flow to travel from the source to the sink. The Ford-Fulkerson method, given in the procedure FORD-FULKERSON-METHOD, repeatedly augments the flow until the residual network has no more augmenting paths. The max-flow min-cut theorem shows that upon termination, this process yields a maximum flow.

<a id="b2"></a>

```
FORD-FULKERSON-METHOD (G, s, t)
1  initialize flow f to 0
2  while there exists an augmenting path p in the residual network G_{f}
3      augment flow f along p
4  return f
```

<a id="b3"></a>

In order to implement and analyze the Ford-Fulkerson method, we need to introduce several additional concepts.

<a id="b4"></a>

### Residual networks

<a id="b5"></a>

Intuitively, given a flow network <em>G</em> and a flow <em>f</em>, the residual network <em>G</em><sub><em>f</em></sub> consists of edges whose capacities represent how the flow can change on edges of <em>G</em>. An edge of the flow network can admit an amount of additional flow equal to the edge’s capacity minus the flow on that edge. If that value is positive, that edge goes into <em>G</em><sub><em>f</em></sub> with a “residual capacity” of <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>). The only edges of <em>G</em> that belong to <em>G</em><sub><em>f</em></sub> are those that can admit more flow. Those edges (<em>u</em>, <em>v</em>) whose flow equals their capacity have <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = 0, and they do not belong to <em>G</em><sub><em>f</em></sub>.

<a id="b6"></a>

You might be surprised that the residual network <em>G</em><sub><em>f</em></sub> can also contain edges that are not in <em>G</em>. As an algorithm manipulates the flow, with the goal of increasing the total flow, it might need to decrease the flow on a particular edge in order to increase the flow elsewhere. In order to represent a possible decrease in the positive flow <em>f</em> (<em>u</em>, <em>v</em>) on an edge in <em>G</em>, the residual network <em>G</em><sub><em>f</em></sub> contains an edge (<em>v</em>, <em>u</em>) with residual capacity <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>)—that is, an edge that can admit flow in the opposite direction to (<em>u</em>, <em>v</em>), at most canceling out the flow on (<em>u</em>, <em>v</em>). These reverse edges in the residual network allow an algorithm to send back flow it has already sent along an edge. Sending flow back along an edge is equivalent to <em>decreasing</em> the flow on the edge, which is a necessary operation in many algorithms.

<a id="b7"></a>

More formally, for a flow network <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em>, sink <em>t</em>, and a flow <em>f</em>, consider a pair of vertices <em>u</em>, <em>v</em> ∈ <em>V</em>. We define the <strong><em>residual capacity</em></strong> <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) by

<a id="b8"></a>

$$
c_f(u,v)=\begin{cases}c(u,v)-f(u,v)&\text{if }(u,v)\in E,\\f(v,u)&\text{if }(v,u)\in E,\\0&\text{otherwise}.\end{cases}\tag{24.2}
$$

<a id="b9"></a>

In a flow network, (<em>u</em>, <em>v</em>) ∈ <em>E</em> implies (<em>v</em>, <em>u</em>) ∉ <em>E</em>, and so exactly one case in equation (24.2) applies to each ordered pair of vertices.

<a id="b10"></a>

As an example of equation (24.2), if <em>c</em>(<em>u</em>, <em>v</em>) = 16 and <em>f</em> (<em>u</em>, <em>v</em>) = 11, then <em>f</em> (<em>u</em>, <em>v</em>) can increase by up to <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = 5 units before exceeding the capacity constraint on edge (<em>u</em>, <em>v</em>). Alternatively, up to 11 units of flow can return from <em>v</em> to <em>u</em>, so that <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = 11.

<a id="b11"></a>

Given a flow network <em>G</em> = (<em>V</em>, <em>E</em>) and a flow <em>f</em>, the <strong><em>residual network</em></strong> of <em>G</em> induced by <em>f</em> is <em>G</em><sub><em>f</em></sub> = (<em>V</em>, <em>E</em><sub><em>f</em></sub>), where

<a id="b12"></a>

E<sub>f</sub> = {(u, v) ∈ V × V : c<sub>f</sub>(u, v) &gt; 0}.  (24.3)

<a id="b13"></a>

![Figure 24.4 (a) The flow network G and flow f of Figure 24.1(b). (b) The residual netwo…](../../assets/clrs/i13474.jpg)

<a id="b14"></a>

<strong>[Figure 24.4](clrs-24-2.md#b13) (a)</strong> The flow network <em>G</em> and flow <em>f</em> of [Figure 24.1](clrs-24-1.md#b3)(b). <strong>(b)</strong> The residual network <em>G</em><sub><em>f</em></sub> with augmenting path <em>p</em>, having residual capacity <em>c</em><sub><em>f</em></sub> (<em>p</em>) = <em>c</em><sub><em>f</em></sub> (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>) = 4, in blue. Edges with residual capacity equal to 0, such as (<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>), are not shown, a convention we follow in the remainder of this section. <strong>(c)</strong> The flow in <em>G</em> that results from augmenting along path <em>p</em> by its residual capacity 4. Edges carrying no flow, such as (<em>v</em><sub>3</sub>, <em>v</em><sub>2</sub>), are labeled only by their capacity, another convention we follow throughout. <strong>(d)</strong> The residual network induced by the flow in (c).

<a id="b15"></a>

That is, as promised above, each edge of the residual network, or <strong><em>residual edge</em></strong>, can admit a flow that is greater than 0. [Figure 24.4](clrs-24-2.md#b13)(a) repeats the flow network <em>G</em> and flow <em>f</em> of [Figure 24.1](clrs-24-1.md#b3)(b), and [Figure 24.4](clrs-24-2.md#b13)(b) shows the corresponding residual network <em>G</em><sub><em>f</em></sub>. The edges in <em>E</em><sub><em>f</em></sub> are either edges in <em>E</em> or their reversals, and thus

<a id="b16"></a>

|<em>E</em><sub><em>f</em></sub>| ≤ 2 |<em>E</em>|.

<a id="b17"></a>

Observe that the residual network <em>G</em><sub><em>f</em></sub> is similar to a flow network with capacities given by <em>c</em><sub><em>f</em></sub>. It does not satisfy the definition of a flow network, however, because it could contain antiparallel edges. Other than this difference, a residual network has the same properties as a flow network, and we can define a flow in the residual network as one that satisfies the definition of a flow, but with respect to capacities <em>c</em><sub><em>f</em></sub> in the residual network <em>G</em><sub><em>f</em></sub>.

<a id="b18"></a>

A flow in a residual network provides a roadmap for adding flow to the original flow network. If <em>f</em> is a flow in <em>G</em> and <em>f</em>′ is a flow in the corresponding residual network <em>G</em><sub><em>f</em></sub>, we define <em>f</em> ↑ <em>f</em>′, the <strong><em>augmentation</em></strong> of flow <em>f</em> by <em>f</em> ′, to be a function from <em>V</em> × <em>V</em> to ℝ, defined by

<a id="b19"></a>

$$
(f\uparrow f')(u,v)=\begin{cases}f(u,v)+f'(u,v)-f'(v,u)&\text{if }(u,v)\in E,\\0&\text{otherwise}.\end{cases}\tag{24.4}
$$

<a id="b20"></a>

The intuition behind this definition follows the definition of the residual network. The flow on (<em>u</em>, <em>v</em>) increases by <em>f</em> ′(<em>u</em>, <em>v</em>), but decreases by <em>f</em> ′(<em>v</em>, <em>u</em>) because pushing flow on the reverse edge in the residual network signifies decreasing the flow in the original network. Pushing flow on the reverse edge in the residual network is also known as <strong><em>cancellation</em></strong>. For example, suppose that 5 crates of hockey pucks go from <em>u</em> to <em>v</em> and 2 crates go from <em>v</em> to <em>u</em>. That is equivalent (from the perspective of the final result) to sending 3 crates from <em>u</em> to <em>v</em> and none from <em>v</em> to <em>u</em>. Cancellation of this type is crucial for any maximum-flow algorithm.

<a id="b21"></a>

The following lemma shows that augmenting a flow in <em>G</em> by a flow in <em>G</em><sub><em>f</em></sub> yields a new flow in <em>G</em> with a greater flow value.

<a id="b22"></a>

> <strong><em>Lemma 24.1</em></strong>

<a id="b23"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network with source <em>s</em> and sink <em>t</em>, and let <em>f</em> be a flow in <em>G</em>. Let <em>G</em><sub><em>f</em></sub> be the residual network of <em>G</em> induced by <em>f</em>, and let <em>f</em> ′ be a flow in <em>G</em><sub><em>f</em></sub>. Then the function <em>f</em> ↑ <em>f</em> ′ defined in equation (24.4) is a flow in <em>G</em> with value |<em>f</em> ↑ <em>f</em> ′| = |<em>f</em> | + |<em>f</em> ′|.

<a id="b24"></a>

<strong><em>Proof</em></strong> We first verify that <em>f</em> ↑ <em>f</em> ′ obeys the capacity constraint for each edge in <em>E</em> and flow conservation at each vertex in <em>V</em> − {<em>s</em>, <em>t</em>}.

<a id="b25"></a>

For the capacity constraint, first observe that if (<em>u</em>, <em>v</em>) ∈ <em>E</em>, then <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>) = <em>f</em> (<em>u</em>, <em>v</em>). Because <em>f</em> ′ is a flow in <em>G</em><sub><em>f</em></sub>, we have <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>c</em><sub><em>f</em></sub> (<em>v</em>, <em>u</em>), which gives <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>f</em> (<em>u</em>, <em>v</em>). Therefore,

<a id="b26"></a>

(<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> ′(<em>v</em>, <em>u</em>) (by equation (24.4))<br>≥ <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>) (because <em>f</em> ′(<em>v</em>, <em>u</em>) ≤ <em>f</em> (<em>u</em>, <em>v</em>))<br>= <em>f</em> ′(<em>u</em>, <em>v</em>)<br>≥ 0.

<a id="b27"></a>

In addition,

<a id="b28"></a>

(<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) − <em>f</em> ′(<em>v</em>, <em>u</em>) (by equation (24.4)) ≤ <em>f</em> (<em>u</em>, <em>v</em>) + <em>f</em> ′(<em>u</em>, <em>v</em>) (because flows are nonnegative) ≤ <em>f</em> (<em>u</em>, <em>v</em>) + <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) (capacity constraint) = <em>f</em> (<em>u</em>, <em>v</em>) + <em>c</em>(<em>u</em>, <em>v</em>) − <em>f</em> (<em>u</em>, <em>v</em>) (definition of <em>c</em><sub><em>f</em></sub>) = <em>c</em>(<em>u</em>, <em>v</em>).

<a id="b29"></a>

To show that flow conservation holds and that |<em>f</em> ↑ <em>f</em> ′| = |<em>f</em> | + |<em>f</em> ′|, we first prove the claim that for all <em>u</em> ∈ <em>V</em>, we have

<a id="b30"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(u,v)-\sum_{v\in V}(f\uparrow f')(v,u)\\&\qquad=\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)+\sum_{v\in V}f'(u,v)-\sum_{v\in V}f'(v,u).\end{aligned}\tag{24.5}
$$

<a id="b31"></a>

Because we disallow antiparallel edges in <em>G</em> (but not in <em>G</em><sub><em>f</em></sub>), we know that for each vertex <em>u</em>, there can be an edge (<em>u</em>, <em>v</em>) or (<em>v</em>, <em>u</em>) in <em>G</em>, but never both. For a fixed vertex <em>u</em>, define <em>V</em><sub><em>l</em></sub>(<em>u</em>) = {<em>v</em> : (<em>u</em>, <em>v</em>) ∈ <em>E</em>} to be the set of vertices with edges in <em>G</em> leaving <em>u</em>, and define <em>V</em><sub><em>e</em></sub>(<em>u</em>) = {<em>v</em> : (<em>v</em>, <em>u</em>) ∈ <em>E</em>} to be the set of vertices with edges in <em>G</em> entering <em>u</em>. We have <em>V</em><sub><em>l</em></sub>(<em>u</em>) ∪ <em>V</em><sub><em>e</em></sub>(<em>u</em>) ⊆ <em>V</em> and, because <em>G</em> contains no antiparallel edges, <em>V</em><sub><em>l</em></sub>(<em>u</em>) ∩ <em>V</em><sub><em>e</em></sub>(<em>u</em>) = ∅. By the definition of flow augmentation in equation (24.4), only vertices <em>v</em> in <em>V</em><sub><em>l</em></sub>(<em>u</em>) can have positive (<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>), and only vertices <em>v</em> in <em>V</em><sub><em>e</em></sub>(<em>u</em>) can have positive (<em>f</em> ↑ <em>f</em> ′)(<em>v</em>, <em>u</em>). Starting from the left-hand side of equation (24.5), we use this fact and then reorder and group terms, giving

<a id="b32"></a>

$$
\begin{aligned}&\sum_{v\in V}(f\uparrow f')(u,v)-\sum_{v\in V}(f\uparrow f')(v,u)\\&\quad=\sum_{v\in V_l(u)}(f\uparrow f')(u,v)-\sum_{v\in V_e(u)}(f\uparrow f')(v,u)\\&\quad=\sum_{v\in V_l(u)}(f(u,v)+f'(u,v)-f'(v,u))-\sum_{v\in V_e(u)}(f(v,u)+f'(v,u)-f'(u,v))\\&\quad=\sum_{v\in V_l(u)}f(u,v)+\sum_{v\in V_l(u)}f'(u,v)-\sum_{v\in V_l(u)}f'(v,u)\\&\qquad\qquad-\sum_{v\in V_e(u)}f(v,u)-\sum_{v\in V_e(u)}f'(v,u)+\sum_{v\in V_e(u)}f'(u,v)\\&\quad=\sum_{v\in V_l(u)}f(u,v)-\sum_{v\in V_e(u)}f(v,u)\\&\qquad\qquad+\sum_{v\in V_l(u)}f'(u,v)+\sum_{v\in V_e(u)}f'(u,v)-\sum_{v\in V_l(u)}f'(v,u)-\sum_{v\in V_e(u)}f'(v,u)\\&\quad=\sum_{v\in V_l(u)}f(u,v)-\sum_{v\in V_e(u)}f(v,u)+\sum_{v\in V_l(u)\cup V_e(u)}f'(u,v)-\sum_{v\in V_l(u)\cup V_e(u)}f'(v,u).\end{aligned}\tag{24.6}
$$

<a id="b33"></a>

In equation (24.6), all four summations can extend to sum over <em>V</em>, since each additional term has value 0. ([Exercise 24.2-1](clrs-24-2.md#b136) asks you to prove this formally.) Taking all four summations over <em>V</em>, instead of just subsets of <em>V</em>, proves the claim in equation (24.5).

<a id="b34"></a>

Now we are ready to prove flow conservation for <em>f</em> ↑ <em>f</em> ′ and that |<em>f</em> ↑ <em>f</em>′| = | <em>f</em> | + |<em>f</em> ′|. For the latter property, let <em>u</em> = <em>s</em> in equation (24.5). Then, we have

<a id="b35"></a>

$$
\begin{aligned}|f\uparrow f'|&=\sum_{v\in V}(f\uparrow f')(s,v)-\sum_{v\in V}(f\uparrow f')(v,s)\\&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{v\in V}f'(s,v)-\sum_{v\in V}f'(v,s)\\&=|f|+|f'|.\end{aligned}
$$

<a id="b36"></a>

For flow conservation, observe that for any vertex <em>u</em> that is neither <em>s</em> nor <em>t</em>, flow conservation for <em>f</em> and <em>f</em> ′ means that the right-hand side of equation (24.5) is 0, and thus Σ<sub><em>v</em>∈<em>V</em></sub> (<em>f</em> ↑ <em>f</em>′)(<em>u</em>, <em>v</em>) = Σ<sub><em>v</em>∈<em>V</em></sub> (<em>f</em> ↑ <em>f</em>′)(<em>v</em>, <em>u</em>). ▪

<a id="b37"></a>

### Augmenting paths

<a id="b38"></a>

Given a flow network <em>G</em> = (<em>V</em>, <em>E</em>) and a flow <em>f</em>, an <strong><em>augmenting path</em></strong> <em>p</em> is a simple path from <em>s</em> to <em>t</em> in the residual network <em>G</em><sub><em>f</em></sub>. By the definition of the residual network, the flow on an edge (<em>u</em>, <em>v</em>) of an augmenting path may increase by up to <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) without violating the capacity constraint on whichever of (<em>u</em>, <em>v</em>) and (<em>v</em>, <em>u</em>) belongs to the original flow network <em>G</em>.

<a id="b39"></a>

The blue path in [Figure 24.4](clrs-24-2.md#b13)(b) is an augmenting path. Treating the residual network <em>G</em><sub><em>f</em></sub> in the figure as a flow network, the flow through each edge of this path can increase by up to 4 units without violating a capacity constraint, since the smallest residual capacity on this path is <em>c</em><sub><em>f</em></sub> (<em>v</em><sub>2</sub>, <em>v</em><sub>3</sub>) = 4. We call the maximum amount by which we can increase the flow on each edge in an augmenting path <em>p</em> the <strong><em>residual capacity</em></strong> of <em>p</em>, given by

<a id="b40"></a>

$c_f(p)=\min\{c_f(u,v):(u,v)\ \text{is in}\ p\}\,.$

<a id="b41"></a>

The following lemma, which [Exercise 24.2-7](clrs-24-2.md#b142) asks you to prove, makes the above argument more precise.

<a id="b42"></a>

> <strong><em>Lemma 24.2</em></strong>

<a id="b43"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network, let <em>f</em> be a flow in <em>G</em>, and let <em>p</em> be an augmenting path in <em>G</em><sub><em>f</em></sub>. Define a function <em>f</em><sub><em>p</em></sub> : <em>V</em> × <em>V</em> → ℝ by

<a id="b44"></a>

$$
f_p(u,v)=\begin{cases}c_f(p)&\text{if }(u,v)\text{ is on }p,\\0&\text{otherwise}.\end{cases}\tag{24.7}
$$

<a id="b45"></a>

Then, <em>f</em><sub><em>p</em></sub> is a flow in <em>G</em><sub><em>f</em></sub> with value |<em>f</em><sub><em>p</em></sub>| = <em>c</em><sub><em>f</em></sub> (<em>p</em>) &gt; 0. ▪

<a id="b46"></a>

The following corollary shows that augmenting <em>f</em> by <em>f</em><sub><em>p</em></sub> produces another flow in <em>G</em> whose value is closer to the maximum. [Figure 24.4](clrs-24-2.md#b13)(c) shows the result of augmenting the flow <em>f</em> from [Figure 24.4](clrs-24-2.md#b13)(a) by the flow <em>f</em><sub><em>p</em></sub> in [Figure 24.4](clrs-24-2.md#b13)(b), and [Figure 24.4](clrs-24-2.md#b13)(d) shows the ensuing residual network.

<a id="b47"></a>

> <strong><em>Corollary 24.3</em></strong>

<a id="b48"></a>

Let <em>G</em> = (<em>V</em>, <em>E</em>) be a flow network, let <em>f</em> be a flow in <em>G</em>, and let <em>p</em> be an augmenting path in <em>G</em><sub><em>f</em></sub>. Let <em>f</em><sub><em>p</em></sub> be defined as in equation (24.7), and suppose that <em>f</em> is augmented by <em>f</em><sub><em>p</em></sub>. Then the function <em>f</em> ↑ <em>f</em><sub><em>p</em></sub> is a flow in <em>G</em> with value |<em>f</em> ↑ <em>f</em><sub><em>p</em></sub>| = |<em>f</em>| + |<em>f</em><sub><em>p</em></sub>| &gt; |<em>f</em>|.

<a id="b49"></a>

<strong><em>Proof</em></strong> Immediate from [Lemmas 24.1](clrs-24-2.md#b22) and [24.2](clrs-24-2.md#b42). ▪

<a id="b50"></a>

### Cuts of flow networks

<a id="b51"></a>

The Ford-Fulkerson method repeatedly augments the flow along augmenting paths until it has found a maximum flow. How do we know that when the algorithm terminates, it has actually found a maximum flow? The max-flow min-cut theorem, which we will prove shortly, tells us that a flow is maximum if and only if its residual network contains no augmenting path. To prove this theorem, though, we must first explore the notion of a cut of a flow network.

<a id="b52"></a>

A <strong><em>cut</em></strong> (<em>S</em>, <em>T</em>) of flow network <em>G</em> = (<em>V</em>, <em>E</em>) is a partition of <em>V</em> into <em>S</em> and <em>T</em> = <em>V</em> − <em>S</em> such that <em>s</em> ∈ <em>S</em> and <em>t</em> ∈ <em>T</em>. (This definition is similar to the definition of “cut” that we used for minimum spanning trees in [Chapter 21](clrs-21.md), except that here we are cutting a directed graph rather than an undirected graph, and we insist that <em>s</em> ∈ <em>S</em> and <em>t</em> ∈ <em>T</em>.) If <em>f</em> is a flow, then the <strong><em>net flow</em></strong> <em>f</em>(<em>S</em>, <em>T</em>) across the cut (<em>S</em>, <em>T</em>) is defined to be

<a id="b53"></a>

<math displaystyle="true"><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(24.8)

<a id="b54"></a>

The <strong><em>capacity</em></strong> of the cut (<em>S</em>, <em>T</em>) is

<a id="b55"></a>

<math displaystyle="true"><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>S</mi><mo>,</mo><mi>T</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><munder><mo>∑</mo><mrow><mi>u</mi><mo>∈</mo><mi>S</mi></mrow></munder><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>T</mi></mrow></munder><mi>c</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo><mo lspace="0" rspace="0">.</mo></math>(24.9)

<a id="b56"></a>

A <strong><em>minimum cut</em></strong> of a network is a cut whose capacity is minimum over all cuts of the network.

<a id="b57"></a>

You probably noticed that the definitions of flow across a cut and capacity of a cut differ in that flow counts edges going in both directions across the cut, but capacity counts only edges going from the source side of the cut toward the sink side. This asymmetry is intentional and important. The reason for this difference will become apparent later in this section.

<a id="b58"></a>

[Figure 24.5](clrs-24-2.md#b61) shows the cut ({<em>s</em>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>}, {<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>, <em>t</em>}) in the flow network of [Figure 24.1](clrs-24-1.md#b3)(b). The net flow across this cut is

<a id="b59"></a>

<em>f</em> (<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>) + <em>f</em> (<em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>) − <em>f</em> (<em>v</em><sub>3</sub>, <em>v</em><sub>2</sub>) = 12 + 11 − 4<br>= 19,

<a id="b60"></a>

and the capacity of this cut is

<a id="b61"></a>

![Figure 24.5 A cut (S, T) in the flow network of Figure 24.1(b), where S = {s, v1, v2} a…](../../assets/credC3/fig-126.svg)

<a id="b62"></a>

<strong>[Figure 24.5](clrs-24-2.md#b61)</strong> A cut (<em>S</em>, <em>T</em>) in the flow network of [Figure 24.1](clrs-24-1.md#b3)(b), where <em>S</em> = {<em>s</em>, <em>v</em><sub>1</sub>, <em>v</em><sub>2</sub>} and <em>T</em> = {<em>v</em><sub>3</sub>, <em>v</em><sub>4</sub>, <em>t</em>}. The vertices in <em>S</em> are orange, and the vertices in <em>T</em> are tan. The net flow across (<em>S</em>, <em>T</em>) is <em>f</em> (<em>S</em>, <em>T</em>) = 19, and the capacity is <em>c</em>(<em>S</em>, <em>T</em>) = 26.

<a id="b63"></a>

<em>c</em>(<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>) + <em>c</em>(<em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>) = 12 + 14<br>= 26.

<a id="b64"></a>

The following lemma shows that, for a given flow <em>f</em>, the net flow across any cut is the same, and it equals |<em>f</em>|, the value of the flow.

<a id="b65"></a>

> <strong><em>Lemma 24.4</em></strong>

<a id="b66"></a>

Let <em>f</em> be a flow in a flow network <em>G</em> with source <em>s</em> and sink <em>t</em>, and let (<em>S</em>, <em>T</em>) be any cut of <em>G</em>. Then the net flow across (<em>S</em>, <em>T</em>) is <em>f</em> (<em>S</em>, <em>T</em>) =| <em>f</em>|.

<a id="b67"></a>

<strong><em>Proof</em></strong> For any vertex <em>u</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}, rewrite the flow-conservation condition as

<a id="b68"></a>

<math displaystyle="true"><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>u</mi><mo>,</mo><mi>v</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">−</mo><munder><mo>∑</mo><mrow><mi>v</mi><mo>∈</mo><mi>V</mi></mrow></munder><mi>f</mi><mo stretchy="false" lspace="0" rspace="0">(</mo><mi>v</mi><mo>,</mo><mi>u</mi><mo stretchy="false" lspace="0" rspace="0">)</mo></math> <math displaystyle="true"><mo lspace="0" rspace=".22em">=</mo><mn>0</mn><mo lspace="0" rspace="0">.</mo></math>(24.10)

<a id="b69"></a>

Taking the definition of| <em>f</em>| from equation (24.1) and adding the left-hand side of equation (24.10), which equals 0, summed over all vertices in <em>S</em> − {<em>s</em>}, gives

<a id="b70"></a>

$$
|f|=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\left(\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)\right).
$$

<a id="b71"></a>

Expanding the right-hand summation and regrouping terms yields

<a id="b72"></a>

$$
\begin{aligned}|f|&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\sum_{v\in V}f(u,v)-\sum_{u\in S-\{s\}}\sum_{v\in V}f(v,u)\\&=\sum_{v\in V}\left(f(s,v)+\sum_{u\in S-\{s\}}f(u,v)\right)-\sum_{v\in V}\left(f(v,s)+\sum_{u\in S-\{s\}}f(v,u)\right)\\&=\sum_{v\in V}\sum_{u\in S}f(u,v)-\sum_{v\in V}\sum_{u\in S}f(v,u).\end{aligned}
$$

<a id="b73"></a>

Because <em>V</em> = <em>S</em> ∪ <em>T</em> and <em>S</em> ∩ <em>T</em> = ∅, splitting each summation over <em>V</em> into summations over <em>S</em> and <em>T</em> gives

<a id="b74"></a>

$$
\begin{aligned}|f|&=\sum_{v\in S}\sum_{u\in S}f(u,v)+\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&\qquad+\left(\sum_{v\in S}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)\right).\end{aligned}
$$

<a id="b75"></a>

The two summations within the parentheses are actually the same, since for all vertices <em>x</em>, <em>y</em> ∈ <em>S</em>, the term <em>f</em> (<em>x</em>, <em>y</em>) appears once in each summation. Hence, these summations cancel, yielding

<a id="b76"></a>

$\begin{aligned}|f|&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\\&=f(S,T).\end{aligned}$ ▪

<a id="b77"></a>

A corollary to [Lemma 24.4](clrs-24-2.md#b65) shows how cut capacities bound the value of a flow.

<a id="b78"></a>

> <strong><em>Corollary 24.5</em></strong>

<a id="b79"></a>

The value of any flow <em>f</em> in a flow network <em>G</em> is bounded from above by the capacity of any cut of <em>G</em>.

<a id="b80"></a>

<strong><em>Proof</em></strong> Let (<em>S</em>, <em>T</em>) be any cut of <em>G</em> and let <em>f</em> be any flow. By [Lemma 24.4](clrs-24-2.md#b65) and the capacity constraint,

<a id="b81"></a>

$\begin{aligned}|f|&=f(S,T)\\&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)\\&\le\sum_{u\in S}\sum_{v\in T}f(u,v)\\&\le\sum_{u\in S}\sum_{v\in T}c(u,v)\\&=c(S,T).\end{aligned}$ ▪

<a id="b82"></a>

[Corollary 24.5](clrs-24-2.md#b78) yields the immediate consequence that the value of a maximum flow in a network is bounded from above by the capacity of a minimum cut of the network. The important max-flow min-cut theorem, which we now state and prove, says that the value of a maximum flow is in fact equal to the capacity of a minimum cut.

<a id="b83"></a>

> <strong><em>Theorem 24.6 (Max-flow min-cut theorem)</em></strong>

<a id="b84"></a>

If <em>f</em> is a flow in a flow network <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em> and sink <em>t</em>, then the following conditions are equivalent:

<a id="b85"></a>

1\. <em>f</em> is a maximum flow in <em>G</em>.

<a id="b86"></a>

2\. The residual network <em>G</em><sub><em>f</em></sub> contains no augmenting paths.

<a id="b87"></a>

3\. |<em>f</em>| = <em>c</em>(<em>S</em>, <em>T</em>) for some cut (<em>S</em>, <em>T</em>) of <em>G</em>.

<a id="b88"></a>

<strong><em>Proof</em></strong> (1) ⇒ (2): Suppose for the sake of contradiction that <em>f</em> is a maximum flow in <em>G</em> but that <em>G</em><sub><em>f</em></sub> has an augmenting path <em>p</em>. Then, by [Corollary 24.3](clrs-24-2.md#b47), the flow found by augmenting <em>f</em> by <em>f</em><sub><em>p</em></sub>, where <em>f</em><sub><em>p</em></sub> is given by equation (24.7), is a flow in <em>G</em> with value strictly greater than |<em>f</em>|, contradicting the assumption that <em>f</em> is a maximum flow.

<a id="b89"></a>

(2) ⇒ (3): Suppose that <em>G</em><sub><em>f</em></sub> has no augmenting path, that is, that <em>G</em><sub><em>f</em></sub> contains no path from <em>s</em> to <em>t</em>. Define

<a id="b90"></a>

<em>S</em> = {<em>v</em> ∈ <em>V</em> : there exists a path from <em>s</em> to <em>v</em> in <em>G</em><sub><em>f</em></sub> }

<a id="b91"></a>

and <em>T</em> = <em>V</em> − <em>S</em>. The partition (<em>S</em>, <em>T</em>) is a cut: we have <em>s</em> ∈ <em>S</em> trivially and <em>t</em> ∉ <em>S</em> because there is no path from <em>s</em> to <em>t</em> in <em>G</em><sub><em>f</em></sub>. Now consider a pair of vertices <em>u</em> ∈ <em>S</em> and <em>v</em> ∈ <em>T</em>. If (<em>u</em>, <em>v</em>) ∈ <em>E</em>, we must have <em>f</em> (<em>u</em>, <em>v</em>) = <em>c</em>(<em>u</em>, <em>v</em>), since otherwise (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>, which would place <em>v</em> in set <em>S</em>. If (<em>v</em>, <em>u</em>) ∈ <em>E</em>, we must have <em>f</em> (<em>v</em>, <em>u</em>) = 0, because otherwise <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) would be positive and we would have (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>, which again would place <em>v</em> in <em>S</em>. Of course, if neither (<em>u</em>, <em>v</em>) nor (<em>v</em>, <em>u</em>) belongs to <em>E</em>, then <em>f</em> (<em>u</em>, <em>v</em>) = <em>f</em> (<em>v</em>, <em>u</em>) = 0. We thus have

<a id="b92"></a>

$$
\begin{aligned}f(S,T)&=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{u\in S}\sum_{v\in T}c(u,v)-\sum_{v\in T}\sum_{u\in S}0\\&=c(S,T).\end{aligned}
$$

<a id="b93"></a>

By [Lemma 24.4](clrs-24-2.md#b65), therefore, |<em>f</em>| = <em>f</em> (<em>S</em>, <em>T</em>) = <em>c</em>(<em>S</em>, <em>T</em>).

<a id="b94"></a>

(3) ⇒ (1): By [Corollary 24.5](clrs-24-2.md#b78), |<em>f</em>| ≤ <em>c</em>(<em>S</em>, <em>T</em>) for all cuts (<em>S</em>, <em>T</em>). The condition |<em>f</em>| = <em>c</em>(<em>S</em>, <em>T</em>) thus implies that <em>f</em> is a maximum flow. ▪

<a id="b95"></a>

### The basic Ford-Fulkerson algorithm

<a id="b96"></a>

Each iteration of the Ford-Fulkerson method finds <em>some</em> augmenting path <em>p</em> and uses <em>p</em> to modify the flow <em>f</em>. As [Lemma 24.2](clrs-24-2.md#b42) and [Corollary 24.3](clrs-24-2.md#b47) suggest, replacing <em>f</em> by <em>f</em> ↑ <em>f</em><sub><em>p</em></sub> produces a new flow whose value is |<em>f</em>| + |<em>f</em><sub><em>p</em></sub>|. The procedure [FORD-FULKERSON](clrs-24-2.md#b97) implements the method by updating the flow attribute (<em>u</em>, <em>v</em>).<em>f</em> for each edge (<em>u</em>, <em>v</em>) ∈ <em>E</em>.[<sup>1</sup>](clrs-24-notes.md#b7) It assumes implicitly that (<em>u</em>, <em>v</em>).<em>f</em> = 0 if (<em>u</em>, <em>v</em>) ∉ <em>E</em>. The procedure also assumes that the capacities <em>c</em>(<em>u</em>, <em>v</em>) come with the flow network, and that <em>c</em>(<em>u</em>, <em>v</em>) = 0 if (<em>u</em>, <em>v</em>) ∉ <em>E</em>. The procedure computes the residual capacity <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) in accordance with the formula (24.2). The expression <em>c</em><sub><em>f</em></sub> (<em>p</em>) in the code is just a temporary variable that stores the residual capacity of the path <em>p</em>.

<a id="b97"></a>

```
FORD-FULKERSON (G, s, t)
1  for each edge (u, v) ∈ G.E
2      (u, v).f = 0
3  while there exists a path p from s to t in the residual network G_{f}
4      c_{f} (p) = min {c_{f} (u, v) : (u, v) is in p}
5      for each edge (u, v) in p
6          if (u, v) ∈ G.E
7              (u, v).f = (u, v).f + c_{f} (p)
8          else (v, u).f = (v, u).f − c_{f} (p)
9  return f
```

<a id="b98"></a>

The FORD-FULKERSON procedure simply expands on the FORD-FULKERSON-METHOD pseudocode given earlier. [Figure 24.6](clrs-24-2.md#b101) shows the result of each iteration in a sample run. Lines 1–2 initialize the flow <em>f</em> to 0. The <strong>while</strong> loop of lines 3–8 repeatedly finds an augmenting path <em>p</em> in <em>G</em><sub><em>f</em></sub> and augments flow <em>f</em> along <em>p</em> by the residual capacity <em>c</em><sub><em>f</em></sub> (<em>p</em>). Each residual edge in path <em>p</em> is either an edge in the original network or the reversal of an edge in the original network. Lines 6–8 update the flow in each case appropriately, adding flow when the residual edge is an original edge and subtracting it otherwise. When no augmenting paths exist, the flow <em>f</em> is a maximum flow.

<a id="b99"></a>

### Analysis of Ford-Fulkerson

<a id="b100"></a>

The running time of FORD-FULKERSON depends on the augmenting path <em>p</em> and how it’s found in line 3. If the edge capacities are irrational numbers, it’s possible to choose the augmenting path so that the algorithm never terminates: the value of the flow increases with successive augmentations, but never converges to the maximum flow value. The good news is that if the algorithm finds the augmenting path by using a breadth-first search (which we saw in [Section 20.2](clrs-20-2.md)), it runs in polynomial time. Before proving this result, we obtain a simple bound for the case in which all capacities are integers and the algorithm finds any augmenting path.

<a id="b101"></a>

![Figure 24.6 The execution of the basic Ford-Fulkerson algorithm. (a)–(e) Successive ite…](../../assets/credB1/fig-24-6.svg)

<a id="b102"></a>

<strong>[Figure 24.6](clrs-24-2.md#b101)</strong> The execution of the basic Ford-Fulkerson algorithm. <strong>(a)–(e)</strong> Successive iterations of the <strong>while</strong> loop. The left side of each part shows the residual network <em>G</em><sub><em>f</em></sub> from line 3 with a blue augmenting path <em>p</em>. The right side of each part shows the new flow <em>f</em> that results from augmenting <em>f</em> by <em>f</em><sub><em>p</em></sub>. The residual network in (a) is the input flow network <em>G</em>. <strong>(f)</strong> The residual network at the last <strong>while</strong> loop test. It has no augmenting paths, and the flow <em>f</em> shown in (e) is therefore a maximum flow. The value of the maximum flow found is 23.

<a id="b103"></a>

![Figure 24.7 (a) A flow network for which FORD-FULKERSON can take Θ(E  f*) time, where](../../assets/credC3/fig-128.svg)

<a id="b104"></a>

<strong>[Figure 24.7](clrs-24-2.md#b103) (a)</strong> A flow network for which FORD-FULKERSON can take Θ(<em>E</em> | <em>f</em><sup>\*</sup>|) time, where <em>f</em><sup>\*</sup> is a maximum flow, shown here with |<em>f</em><sup>\*</sup>| = 2,000,000. The blue path is an augmenting path with residual capacity 1. <strong>(b)</strong> The resulting residual network, with another augmenting path whose residual capacity is 1. <strong>(c)</strong> The resulting residual network.

<a id="b105"></a>

In practice, the maximum-flow problem often arises with integer capacities. If the capacities are rational numbers, an appropriate scaling transformation can make them all integers. If <em>f</em><sup>\*</sup> denotes a maximum flow in the transformed network, then a straightforward implementation of FORD-FULKERSON executes the <strong>while</strong> loop of lines 3–8 at most |<em>f</em><sup>\*</sup>| times, since the flow value increases by at least 1 unit in each iteration.

<a id="b106"></a>

A good implementation should perform the work done within the <strong>while</strong> loop efficiently. It should represent the flow network <em>G</em> = (<em>V</em>, <em>E</em>) with the right data structure and find an augmenting path by a linear-time algorithm. Let’s assume that the implementation keeps a data structure corresponding to a directed graph <em>G</em>′ = (<em>V</em>, <em>E</em>′), where <em>E</em>′ = {(<em>u</em>, <em>v</em>) : (<em>u</em>, <em>v</em>) ∈ <em>E</em> or (<em>v</em>, <em>u</em>) ∈ <em>E</em>}. Edges in the network <em>G</em> are also edges in <em>G</em>′, making it straightforward to maintain capacities and flows in this data structure. Given a flow <em>f</em> on <em>G</em>, the edges in the residual network <em>G</em><sub><em>f</em></sub> consist of all edges (<em>u</em>, <em>v</em>) of <em>G</em>′ such that <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) &gt; 0, where <em>c</em><sub><em>f</em></sub> conforms to equation (24.2). The time to find a path in a residual network is therefore <em>O</em>(<em>V</em> + <em>E</em>′) = <em>O</em>(<em>E</em>) using either depth-first search or breadth-first search. Each iteration of the <strong>while</strong> loop thus takes <em>O</em>(<em>E</em>) time, as does the initialization in lines 1–2, making the total running time of the FORD-FULKERSON algorithm <em>O</em>(<em>E</em> |<em>f</em><sup>\*</sup>|).

<a id="b107"></a>

When the capacities are integers and the optimal flow value |<em>f</em><sup>\*</sup>| is small, the running time of the Ford-Fulkerson algorithm is good. [Figure 24.7](clrs-24-2.md#b103)(a) shows an example of what can happen on a simple flow network for which |<em>f</em><sup>\*</sup>| is large. A maximum flow in this network has value 2,000,000: 1,000,000 units of flow traverse the path <em>s</em> → <em>u</em> → <em>t</em>, and another 1,000,000 units traverse the path <em>s</em> → <em>v</em> → <em>t</em>. If the first augmenting path found by FORD-FULKERSON is <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em>, shown in [Figure 24.7](clrs-24-2.md#b103)(a), the flow has value 1 after the first iteration. The resulting residual network appears in [Figure 24.7](clrs-24-2.md#b103)(b). If the second iteration finds the augmenting path <em>s</em> → <em>v</em> → <em>u</em> → <em>t</em>, as shown in [Figure 24.7](clrs-24-2.md#b103)(b), the flow then has value 2. [Figure 24.7](clrs-24-2.md#b103)(c) shows the resulting residual network. If the algorithm continues alternately choosing the augmenting paths <em>s</em> → <em>u</em> → <em>v</em> → <em>t</em> and <em>s</em> → <em>v</em> → <em>u</em> → <em>t</em>, it performs a total of 2,000,000 augmentations, increasing the flow value by only 1 unit in each.

<a id="b108"></a>

### The Edmonds-Karp algorithm

<a id="b109"></a>

In the example of [Figure 24.7](clrs-24-2.md#b103), the algorithm never chooses the augmenting path with the fewest edges. It should have. By using breadth-first search to find an augmenting path in the residual network, the algorithm runs in polynomial time, independent of the maximum flow value. We call the Ford-Fulkerson method so implemented the <strong><em>Edmonds-Karp algorithm</em></strong>.

<a id="b110"></a>

Let’s now prove that the Edmonds-Karp algorithm runs in <em>O</em>(<em>VE</em><sup>2</sup>) time. The analysis depends on the distances to vertices in the residual network <em>G</em><sub><em>f</em></sub>. The notation <em>δ</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>) denotes the shortest-path distance from <em>u</em> to <em>v</em> in <em>G</em><sub><em>f</em></sub>, where each edge has unit distance.

<a id="b111"></a>

> <strong><em>Lemma 24.7</em></strong>

<a id="b112"></a>

If the Edmonds-Karp algorithm is run on a flow network <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em> and sink <em>t</em>, then for all vertices <em>v</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>}, the shortest-path distance <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) in the residual network <em>G</em><sub><em>f</em></sub> increases monotonically with each flow augmentation.

<a id="b113"></a>

<strong><em>Proof</em></strong> We’ll suppose that a flow augmentation occurs that causes the shortest-path distance from <em>s</em> to some vertex <em>v</em> ∈ <em>V</em> − {<em>s</em>, <em>t</em>} to decrease and then derive a contradiction. Let <em>f</em> be the flow just before an augmentation that decreases some shortest-path distance, and let <em>f</em>′ be the flow just afterward. Let <em>v</em> be a vertex with the minimum <em>δ</em><sub><em>f′</em></sub> (<em>s</em>, <em>v</em>) whose distance was decreased by the augmentation, so that <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>). Let <em>p</em> = <em>s</em> ⇝ <em>u</em> → <em>v</em> be a shortest path from <em>s</em> to <em>v</em> in <em>G</em><sub><em>f</em></sub>′, so that (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>′ and

<a id="b114"></a>

δ<sub>f′</sub>(s, u) = δ<sub>f′</sub>(s, v) − 1.  (24.11)

<a id="b115"></a>

Because of how we chose <em>v</em>, we know that the distance of vertex <em>u</em> from the source <em>s</em> did not decrease, that is,

<a id="b116"></a>

δ<sub>f′</sub>(s, u) ≥ δ<sub>f</sub>(s, u).  (24.12)

<a id="b117"></a>

We claim that (<em>u</em>, <em>v</em>) ∉ <em>E</em><sub><em>f</em></sub>. Why? If we have (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em></sub>, then we also have

<a id="b118"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) ≤ <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 1 (by [Lemma 22.10](clrs-22-5.md#b3), the triangle inequality)<br>≤ <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>u</em>) + 1 (by inequality (24.12))<br>= <em>δ</em><sub><em>f</em></sub>′ (<em>s</em>, <em>v</em>) (by equation (24.11)),

<a id="b119"></a>

which contradicts our assumption that <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>).

<a id="b120"></a>

How can we have (<em>u</em>, <em>v</em>) ∉ <em>E</em><sub><em>f</em></sub> and (<em>u</em>, <em>v</em>) ∈ <em>E</em><sub><em>f</em>′</sub>? The augmentation must have increased the flow from <em>v</em> to <em>u</em>, so that edge (<em>v</em>, <em>u</em>) was in the augmenting path. The augmenting path was a shortest path from <em>s</em> to <em>t</em> in <em>G</em><sub><em>f</em></sub>, and since any subpath of a shortest path is itself a shortest path, this augmenting path includes a shortest path from <em>s</em> to <em>u</em> in <em>G</em><sub><em>f</em></sub> that has (<em>v</em>, <em>u</em>) as its last edge. Therefore,

<a id="b121"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) = <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) − 1<br>≤ <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) − 1 (by inequality (24.12))<br>= <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) − 2 (by equation (24.11)),

<a id="b122"></a>

so that <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &gt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>), contradicting our assumption that <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) &lt; <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>). We conclude that our assumption that such a vertex <em>v</em> exists is incorrect. ▪

<a id="b123"></a>

The next theorem bounds the number of iterations of the Edmonds-Karp algorithm.

<a id="b124"></a>

> <strong><em>Theorem 24.8</em></strong>

<a id="b125"></a>

If the Edmonds-Karp algorithm is run on a flow network <em>G</em> = (<em>V</em>, <em>E</em>) with source <em>s</em> and sink <em>t</em>, then the total number of flow augmentations performed by the algorithm is <em>O</em>(<em>VE</em>).

<a id="b126"></a>

<strong><em>Proof</em></strong> We say that an edge (<em>u</em>, <em>v</em>) in a residual network <em>G</em><sub><em>f</em></sub> is <strong><em>critical</em></strong> on an augmenting path <em>p</em> if the residual capacity of <em>p</em> is the residual capacity of (<em>u</em>, <em>v</em>), that is, if <em>c</em><sub><em>f</em></sub> (<em>p</em>) = <em>c</em><sub><em>f</em></sub> (<em>u</em>, <em>v</em>). After flow is augmented along an augmenting path, any critical edge on the path disappears from the residual network. Moreover, at least one edge on any augmenting path must be critical. We’ll show that each of the |<em>E</em>| edges can become critical at most |<em>V</em>|/2 times.

<a id="b127"></a>

Let <em>u</em> and <em>v</em> be vertices in <em>V</em> that are connected by an edge in <em>E</em>. Since augmenting paths are shortest paths, when (<em>u</em>, <em>v</em>) is critical for the first time, we have

<a id="b128"></a>

<em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) = <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 1.

<a id="b129"></a>

Once the flow is augmented, the edge (<em>u</em>, <em>v</em>) disappears from the residual network. It cannot reappear later on another augmenting path until after the flow from <em>u</em> to <em>v</em> is decreased, which occurs only if (<em>v</em>, <em>u</em>) appears on an augmenting path. If <em>f</em> ′ is the flow in <em>G</em> when this event occurs, then we have

<a id="b130"></a>

<em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) = <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) + 1.

<a id="b131"></a>

Since <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) ≤ <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) by [Lemma 24.7](clrs-24-2.md#b111), we have

<a id="b132"></a>

<em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>u</em>) = <em>δ</em><sub><em>f</em>′</sub> (<em>s</em>, <em>v</em>) + 1<br>≥ <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>v</em>) + 1<br>= <em>δ</em><sub><em>f</em></sub> (<em>s</em>, <em>u</em>) + 2.

<a id="b133"></a>

Consequently, from the time (<em>u</em>, <em>v</em>) becomes critical to the time when it next becomes critical, the distance of <em>u</em> from the source increases by at least 2. The distance of <em>u</em> from the source is initially at least 0. Because edge (<em>u</em>, <em>v</em>) is on an augmenting path, and augmenting paths end at <em>t</em>, we know that <em>u</em> cannot be <em>t</em>, so that in any residual network that has a path from <em>s</em> to <em>u</em>, the shortest such path has at most |<em>V</em>| − 2 edges. Thus, after the first time that (<em>u</em>, <em>v</em>) becomes critical, it can become critical at most (|<em>V</em>| − 2)/2 = |<em>V</em>|/2 − 1 times more, for a total of at most |<em>V</em>|/2 times. Since there are <em>O</em>(<em>E</em>) pairs of vertices that can have an edge between them in a residual network, the total number of critical edges during the entire execution of the Edmonds-Karp algorithm is <em>O</em>(<em>VE</em>). Each augmenting path has at least one critical edge, and hence the theorem follows. ▪

<a id="b134"></a>

Because each iteration of FORD-FULKERSON takes <em>O</em>(<em>E</em>) time when it uses breadth-first search to find the augmenting path, the total running time of the Edmonds-Karp algorithm is <em>O</em>(<em>VE</em><sup>2</sup>).

<a id="b135"></a>

### Exercises

<a id="b136"></a>

<strong>24.2-1</strong> Prove that the summations in equation (24.6) equal the summations on the right-hand side of equation (24.5).

[答案](clrs-sup-3-s-24-2-1.md#b0) · [手册](clrs-sup-2-s-24-2-1.md#b0)

<a id="b137"></a>

<strong>24.2-2</strong> In [Figure 24.1](clrs-24-1.md#b3)(b), what is the net flow across the cut ({<em>s</em>, <em>v</em><sub>2</sub>, <em>v</em><sub>4</sub>}, {<em>v</em><sub>1</sub>, <em>v</em><sub>3</sub>, <em>t</em>})? What is the capacity of this cut?

[答案](clrs-sup-3-s-24-2-2.md#b0) · [手册](clrs-sup-2-s-24-2-2.md#b0)

<a id="b138"></a>

<strong>24.2-3</strong> Show the execution of the Edmonds-Karp algorithm on the flow network of [Figure 24.1](clrs-24-1.md#b3)(a).

<a id="b139"></a>

<strong>24.2-4</strong> In the example of [Figure 24.6](clrs-24-2.md#b101), what is the minimum cut corresponding to the maximum flow shown? Of the augmenting paths appearing in the example, which one cancels flow?

[答案](clrs-sup-3-s-24-2-4.md#b0) · [手册](clrs-sup-2-s-24-2-4.md#b0)

<a id="b140"></a>

<strong>24.2-5</strong> The construction in [Section 24.1](clrs-24-1.md) to convert a flow network with multiple sources and sinks into a single-source, single-sink network adds edges with infinite capacity. Prove that any flow in the resulting network has a finite value if the edges of the original network with multiple sources and sinks have finite capacity.

<a id="b141"></a>

<strong>24.2-6</strong> Suppose that each source <em>s</em><sub><em>i</em></sub> in a flow network with multiple sources and sinks produces exactly <em>p</em><sub><em>i</em></sub> units of flow, so that Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em> (<em>s</em><sub><em>i</em></sub>, <em>v</em>) = <em>p</em><sub><em>i</em></sub>. Suppose also that each sink <em>t</em><sub><em>j</em></sub> consumes exactly <em>q</em><sub><em>j</em></sub> units, so that Σ<sub><em>v</em>∈<em>V</em></sub> <em>f</em> (<em>v</em>, <em>t</em><sub><em>j</em></sub>) = <em>q</em><sub><em>j</em></sub>, where Σ<sub><em>i</em></sub> <em>p</em><sub><em>i</em></sub> = Σ<sub><em>j</em></sub> <em>q</em><sub><em>j</em></sub>. Show how to convert the problem of finding a flow <em>f</em> that obeys these additional constraints into the problem of finding a maximum flow in a single-source, single-sink flow network.

[答案](clrs-sup-3-s-24-2-6.md#b0) · [手册](clrs-sup-2-s-24-2-6.md#b0)

<a id="b142"></a>

<strong>24.2-7</strong> Prove [Lemma 24.2](clrs-24-2.md#b42).

[答案](clrs-sup-3-s-24-2-7.md#b0) · [手册](clrs-sup-2-s-24-2-7.md#b0)

<a id="b143"></a>

<strong>24.2-8</strong> Suppose that we redefine the residual network to disallow edges into <em>s</em>. Argue that the procedure FORD-FULKERSON still correctly computes a maximum flow.

[答案](clrs-sup-3-s-24-2-8.md#b0) · [手册](clrs-sup-2-s-24-2-8.md#b0)

<a id="b144"></a>

<strong>24.2-9</strong> Suppose that both <em>f</em> and <em>f</em> ′ are flows in a flow network. Does the augmented flow <em>f</em> ↑ <em>f</em> ′ satisfy the flow conservation property? Does it satisfy the capacity constraint?

[答案](clrs-sup-3-s-24-2-9.md#b0) · [手册](clrs-sup-2-s-24-2-9.md#b0)

<a id="b145"></a>

<strong>24.2-10</strong> Show how to find a maximum flow in a flow network <em>G</em> = (<em>V</em>, <em>E</em>) by a sequence of at most |<em>E</em>| augmenting paths. (<em>Hint:</em> Determine the paths <em>after</em> finding the maximum flow.)

[答案](clrs-sup-3-s-24-2-10.md#b0) · [手册](clrs-sup-2-s-24-2-10.md#b0)

<a id="b146"></a>

<strong>24.2-11</strong> The <strong><em>edge connectivity</em></strong> of an undirected graph is the minimum number <em>k</em> of edges that must be removed to disconnect the graph. For example, the edge connectivity of a tree is 1, and the edge connectivity of a cyclic chain of vertices is 2. Show how to determine the edge connectivity of an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>) by running a maximum-flow algorithm on at most |<em>V</em>| flow networks, each having <em>O</em>(<em>V</em> + <em>E</em>) vertices and <em>O</em>(<em>E</em>) edges.

[答案](clrs-sup-3-s-24-2-11.md#b0) · [手册](clrs-sup-2-s-24-2-11.md#b0)

<a id="b147"></a>

<strong>24.2-12</strong> You are given a flow network <em>G</em>, where <em>G</em> contains edges entering the source <em>s</em>. Let <em>f</em> be a flow in <em>G</em> with |<em>f</em>| ≥ 0 in which one of the edges (<em>v</em>, <em>s</em>) entering the source has <em>f</em> (<em>v</em>, <em>s</em>) = 1. Prove that there must exist another flow <em>f</em> ′ with <em>f</em> ′(<em>v</em>, <em>s</em>) = 0 such that |<em>f</em>| = |<em>f</em>′|. Give an <em>O</em>(<em>E</em>)-time algorithm to compute <em>f</em>′, given <em>f</em> and assuming that all edge capacities are integers.

[答案](clrs-sup-3-s-24-2-12.md#b0) · [手册](clrs-sup-2-s-24-2-12.md#b0)

<a id="b148"></a>

<strong>24.2-13</strong> Suppose that you wish to find, among all minimum cuts in a flow network <em>G</em> with integer capacities, one that contains the smallest number of edges. Show how to modify the capacities of <em>G</em> to create a new flow network <em>G</em>′ in which any minimum cut in <em>G</em>′ is a minimum cut with the smallest number of edges in <em>G</em>.

[答案](clrs-sup-3-s-24-2-13.md#b0) · [手册](clrs-sup-2-s-24-2-13.md#b0)
