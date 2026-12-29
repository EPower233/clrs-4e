# Solution to Exercise 6.5-9

Source page 145 · [中文](../zh/clrs-sup-2-s-6-5-9.md) · [目录](../目录.md)

[Question](clrs-6-5.md#b36)

<a id="b0"></a>

For a stack, use a max-priority queue and keep a counter c of how many objects have been pushed onto the stack, initially 0. To push, call `INSERT` with the current value of c as the key, and then increment c. To pop, just call `MAXIMUM`.

<a id="b1"></a>

For a queue, use a min-priority queue, again keeping the counter c, initially 0. To enqueue, do the same as pushing: call `INSERT` with the current value of c as the key, and then increment c. To dequeue, call `MINIMUM`.
