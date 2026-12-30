# Solution to Exercise 10.1-8

Source page 131 · [中文](../zh/clrs-sup-3-s-10-1-8.md) · [目录](../目录.md)

[Question](clrs-10-1.md#b44)

<a id="b0"></a>

Call the two queues Q<sub>1</sub> and Q<sub>2</sub>.

<a id="b1"></a>

To `PUSH`, enqueue a new element onto queue Q<sub>1</sub>. This operation takes O(1) time.

<a id="b2"></a>

To `POP`, dequeue all but one element from queue Q<sub>1</sub>, enqueuing them into queue Q<sub>2</sub>, leaving the last element. Return the last element, and dequeue it from Q<sub>1</sub>. After returning the last element, relabel the queues so that the queue holding all of the elements is queue Q<sub>1</sub> and the empty queue is queue Q<sub>2</sub>.

<a id="b3"></a>

The `POP` operation takes O(n) time, since all of the elements have to be dequeued.
