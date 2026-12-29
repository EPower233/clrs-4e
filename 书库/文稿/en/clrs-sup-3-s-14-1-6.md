# Solution to Exercise 14.1-6

Source page 182 · [中文](../zh/clrs-sup-3-s-14-1-6.md) · [目录](../目录.md)

[Question](clrs-14-1.md#b70)

<a id="b0"></a>

```
FIBONACCI(n)
  let fib[0 : n] be a new array
  fib[0] = fib[1] = 1
  for i = 2 to n
    fib[i] = fib[i − 1] + fib[i − 2]
  return fib[n]
```

<a id="b1"></a>

`FIBONACCI` directly implements the recurrence relation of the Fibonacci sequence. Each number in the sequence is the sum of the two previous numbers in the sequence. The running time is clearly O(n).

<a id="b2"></a>

The subproblem graph consists of n + 1 vertices, v<sub>0</sub>, v<sub>1</sub>, …, v<sub>n</sub>. For i = 2, 3, …, n, vertex v<sub>i</sub> has two leaving edges: to vertex v<sub>i −1</sub> and to vertex v<sub>i −2</sub>. No edges leave vertices v<sub>0</sub> or v<sub>1</sub>. Thus, the subproblem graph has 2n − 2 edges.
