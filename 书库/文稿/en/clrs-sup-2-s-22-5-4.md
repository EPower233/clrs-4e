# Solution to Exercise 22.5-4

Source page 571 · [中文](../zh/clrs-sup-2-s-22-5-4.md) · [目录](../目录.md)

[Question](clrs-22-5.md#b67)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Whenever `RELAX` sets π for some vertex, it also reduces the vertex’s d value. Thus if s.π gets set to a `non-NIL` value, s.d is reduced from its initial value of 0 to a negative number. But s.d is the weight of some path from s to s, which is a cycle including s. Thus, there is a negative-weight cycle.
