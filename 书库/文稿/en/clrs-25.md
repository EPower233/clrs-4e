# 25 Matchings in Bipartite Graphs

Source pages 911–912 · [中文](../zh/clrs-25.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-25-0.md#b0) · [Manual](clrs-sup-2-l-25-0.md#b0)

<a id="b0"></a>

Many real-world problems can be modeled as finding matchings in an undirected graph. For an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), a <strong><em>matching</em></strong> is a subset of edges <em>M</em> ⊆ <em>E</em> such that every vertex in <em>V</em> has at most one incident edge in <em>M</em>.

<a id="b1"></a>

For example, consider the following scenario. You have one or more positions to fill and several candidates to interview. According to your schedule, you are able to interview candidates at certain time slots. You ask the candidates to indicate the subsets of time slots at which they are available. How can you schedule the interviews so that each time slot has at most one candidate scheduled, while maximizing the number of candidates that you can interview? You can model this scenario as a matching problem on a bipartite graph in which each vertex represents either a candidate or a time slot, with an edge between a candidate and a time slot if the candidate is available then. If an edge is included in the matching, that means you are scheduling a particular candidate for a particular time slot. Your goal is to find a <strong><em>maximum matching</em></strong>: a matching of maximum cardinality. One of the authors of this book was faced with exactly this situation when hiring teaching assistants for a large class. He used the Hopcroft-Karp algorithm in [Section 25.1](clrs-25-1.md) to schedule the interviews.

<a id="b2"></a>

Another application of matching is the U.S. National Resident Matching Program, in which medical students are matched to hospitals where they will be stationed as medical residents. Each student ranks the hospitals by preference, and each hospital ranks the students. The goal is to assign students to hospitals so that there is never a student and a hospital that both have regrets because the student was not assigned to the hospital, yet each ranked the other higher than who or where they were assigned. This scenario is perhaps the best-known real-world example of the “stable-marriage problem,” which [Section 25.2](clrs-25-2.md) examines.

<a id="b3"></a>

Yet another instance where matching comes into play occurs when workers must be assigned to tasks in order to maximize the overall effectiveness of the assignment. For each worker and each task, the worker has some quantified effectiveness for that task. Assuming that there are equal numbers of workers and tasks, the goal is to find a matching with the maximum total effectiveness. Such a situation is an example of an assignment problem, which [Section 25.3](clrs-25-3.md) shows how to solve.

<a id="b4"></a>

The algorithms in this chapter find matchings in <strong><em>bipartite</em></strong> graphs. As in [Section 24.3](clrs-24-3.md), the input is an undirected graph <em>G</em> = (<em>V</em>, <em>E</em>), where <em>V</em> = <em>L</em> ∪ <em>R</em>, the vertex sets <em>L</em> and <em>R</em> are disjoint, and every edge in <em>E</em> is incident on one vertex in <em>L</em> and one vertex in <em>R</em>. A matching, therefore, matches vertices in <em>L</em> with vertices in <em>R</em>. In some applications, the sets <em>L</em> and <em>R</em> have equal cardinality, and in other applications they need not be the same size.

<a id="b5"></a>

An undirected graph need not be bipartite for the concept of matching to apply. Matching in general undirected graphs has applications in areas such as scheduling and computational chemistry. It models problems in which you want to pair up entities, represented by vertices. Two vertices are adjacent if they represent compatible entities, and you need to find a large set of compatible pairs. Maximum-matching and maximum-weight matching problems on general graphs can be solved by polynomial-time algorithms whose running times are similar to those for bipartite matching, but the algorithms are significantly more complicated. [Exercise 25.2-5](clrs-25-2.md#b61) discusses the general version of the stable-marriage problem, known as the “stable-roommates problem.” Although matching applies to general undirected graphs, this chapter deals only with bipartite graphs.
