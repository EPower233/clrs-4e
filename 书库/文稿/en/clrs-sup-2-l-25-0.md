# Chapter 25 introduction

Source page 634 · [中文](../zh/clrs-sup-2-l-25-0.md) · [目录](../目录.md)

[Textbook](clrs-25.md#b0)

<a id="b0"></a>

In an undirected graph G = (V, E), a <strong><em>matching</em></strong> is a subset of edges M ⊆ E such that every vertex in V has at most one incident edge in M.

<a id="b1"></a>

This chapter considers matchings in bipartite graphs: V = L ∪ R, and every edge is incident on one vertex in L and one vertex in R. A matching matches vertices in L with vertices in R.

<a id="b2"></a>

In some applications, |L| = |R|. In other applications, L and R need not be the same size.

<a id="b3"></a>

### Example applications of matching

<a id="b4"></a>

- Assigning job candidates to interview slots.

<a id="b5"></a>

- One vertex in L for each candidate.

<a id="b6"></a>

- One vertex in R for each interview slot.

<a id="b7"></a>

- Edge (l, r), where l ∈ L and r ∈ R, if candidate l is available for an interview in slot r.

<a id="b8"></a>

- A matching assigns candidates to interview slots.

<a id="b9"></a>

- Want a <strong><em>maximum matching</em></strong>: a matching of maximum size. That maximizes the number of candidates interviewed.

<a id="b10"></a>

- U.S. National Resident Matching Program.

<a id="b11"></a>

- Assigns medical students to residencies in hospitals.

<a id="b12"></a>

- Each student ranks hospitals by preference.

<a id="b13"></a>

- Each hospital ranks students.

<a id="b14"></a>

- Goal is to assign students to hospitals so that never have a student and hospital that are not matched, yet each ranked the other higher than their match.

<a id="b15"></a>

- Example of the “stable-marriage problem.”

<a id="b16"></a>

- Assigning workers to tasks.

<a id="b17"></a>

- For each worker, have scores for how good the worker is at each task.

<a id="b18"></a>

- Assume equal numbers of workers and tasks.

<a id="b19"></a>

- Want to assign workers to tasks to maximize the overall score.

<a id="b20"></a>

Matchings in non-bipartite graphs are also important, but not dealt with in this chapter. <strong><em>Example:</em></strong> Matching roommates.
