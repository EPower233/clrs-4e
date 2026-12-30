# Solution to Exercise 20.3-1

Source page 284 · [中文](../zh/clrs-sup-3-s-20-3-1.md) · [目录](../目录.md)

[Question](clrs-20-3.md#b58)

<a id="b0"></a>

The entries in the charts show the edge types that may occur at some point during DFS.

<a id="b1"></a>

T = tree edge B = back edge F = forward edge C = cross edge

<a id="b2"></a>

Directed graph:

<a id="b3"></a>

| from → to | white | gray | black |
| --- | --- | --- | --- |
| white | T B F C | B C | C |
| gray | T F | T B F | T F C |
| black |   | B | T B F C |

<a id="b4"></a>

Undirected graph:

<a id="b5"></a>

| from → to | white | gray | black |
| --- | --- | --- | --- |
| white | T B | T B |   |
| gray | T B | T B | T B |
| black |   | T B | T B |
