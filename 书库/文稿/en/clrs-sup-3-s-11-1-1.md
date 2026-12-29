# Solution to Exercise 11.1-1

Source page 140 · [中文](../zh/clrs-sup-3-s-11-1-1.md) · [目录](../目录.md)

[Question](clrs-11-1.md#b10)

<a id="b0"></a>

The obvious way is to scan the entire table from m down to 1, looking for a `non-NIL` entry. Finding the maximum element takes Θ(m) time in the worst case.

<a id="b1"></a>

You can reduce the time to find the maximum down to Θ(1) by also maintaining the maximum key as a separate table attribute. You might also have to update the maximum key upon an insertion or deletion operation. For insertion, if the key being inserted is greater than the maximum, then the new key becomes the maximum, but this extra work costs only Θ(1). For deletion, if the maximum key is being deleted, then you need to scan from that entry down toward 1 to find the next highest key value, taking Θ(m) time in the worst case. In other words, this idea moves the operation taking Θ(m) time in the worst case from finding the maximum to deletion.
