# Solution to Exercise 10.1-7

Source page 231 · [中文](../zh/clrs-sup-2-s-10-1-7.md) · [目录](../目录.md)

[Question](clrs-10-1.md#b43)

<a id="b0"></a>

Call the two stacks S<sub>1</sub> and S<sub>2</sub>.

<a id="b1"></a>

To `ENQUEUE`, push a new element onto stack S<sub>1</sub>. This operation takes O(1) time.

<a id="b2"></a>

To `DEQUEUE`, pop the top element from stack S<sub>2</sub>. If stack S<sub>2</sub> is empty when a `DEQUEUE` is requested, first empty stack S<sub>1</sub> into stack S<sub>2</sub> by popping elements one at a time from stack S<sub>1</sub> and pushing them onto stack S<sub>2</sub>. Copying the stack reverses its order, so that the oldest element is then on top and can be removed with `DEQUEUE`.

<a id="b3"></a>

`DEQUEUE` takes O(1) time in the best case and O(n) time in the worst case. Each element is moved from stack S<sub>1</sub> to stack S<sub>2</sub> at most one time, so that the time averaged over all operations is O(1).
