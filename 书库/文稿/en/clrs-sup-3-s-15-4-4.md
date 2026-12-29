# Solution to Exercise 15.4-4

Source page 230 · [中文](../zh/clrs-sup-3-s-15-4-4.md) · [目录](../目录.md)

[Question](clrs-15-4.md#b48)

<a id="b0"></a>

For a given request sequence, let S be the sequence of blocks brought into the cache upon each request, where some requests may entail multiple blocks brought into the cache. We’ll construct a sequence S′ that brings in at most one block per request and at most as many blocks as S brings in altogether.

<a id="b1"></a>

Suppose that S and S′ have the same cache contents until a request for block b<sub>i</sub> causes a cache miss, and that S brings in not only b<sub>i</sub> but also some other block b<sub>k</sub> ≠ b<sub>i</sub>. Sequence S′ does not bring in b<sub>k</sub>, but instead waits until the next request for b<sub>k</sub> before bringing it in, assuming that there is a future request for b<sub>k</sub>. If there is a future request for b<sub>k</sub>, then S′ incurs a cache miss upon that request. Since S has already brought b<sub>k</sub> into the cache, both S and S′ incur the cost of bringing in b<sub>k</sub>. If there is no future request for b<sub>k</sub>, then S incurs a cost that S′ does not.
