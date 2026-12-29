# Chapter 19 overview

Source page 465 · [中文](../zh/clrs-sup-2-l-19-1.md) · [目录](../目录.md)

[Textbook](clrs-19.md#b0)

<a id="b0"></a>

### Disjoint-set data structures

<a id="b1"></a>

- Also known as “union find.”

<a id="b2"></a>

- Maintain collection 𝓢 = {S<sub>1</sub>, …, S<sub>k</sub>} of disjoint dynamic (changing over time) sets.

<a id="b3"></a>

- Each set is identified by a <em>representative</em>, which is some member of the set.

<a id="b4"></a>

Doesn’t matter which member is the representative, as long as if you ask for the representative twice without modifying the set, you get the same answer both times.

<a id="b5"></a>

> \[We do not include notes for the proof of running time of the disjoint-set forest implementation, which is covered in [Section 19.4](clrs-19-4.md).\]
