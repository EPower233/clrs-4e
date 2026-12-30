# Solution to Exercise 2.1-4

Source pages 11–12 · [中文](../zh/clrs-sup-3-s-2-1-4.md) · [目录](../目录.md)

[Question](clrs-2-1.md#b49)

<a id="b0"></a>

```
LINEAR-SEARCH(A, n, x)
  i = 1
  while i ≤ n and A[i] ≠ x
    i = i + 1
  if i > n
    return NIL
  else return i
```

<a id="b1"></a>

The procedure checks each array element until either i &gt; n or the value x is found.

<a id="b2"></a>

> <strong>Loop invariant:</strong> At the start of each iteration of the <strong>while</strong> loop, the value x does not appear in the subarray A\[1: i − 1\].

<a id="b3"></a>

<strong>Initialization:</strong> Upon entering the first iteration, i = 1. The subarray A\[1: i − 1\] is empty, and the loop invariant is trivally true.

<a id="b4"></a>

<strong>Maintenance:</strong> At the start of an iteration for index i, the loop invariant says that x does not appear in the subarray A\[1: i − 1\]. If i ≤ n, then either A\[i\] = x or A\[i\] ≠ x. In the former case, the test in the <strong>for</strong> loop header comes up `FALSE`, and there is no iteration for i + 1. In the latter case, the test comes up `TRUE`. Since A\[i\] ≠ x and x does not appear in A\[1: i − 1\], we have that x does not appear in A\[1: i\]. Incrementing i for the next iteration preserves the loop invariant. If i &gt; n, then the test in the <strong>for</strong> loop header comes up `FALSE`, and there is no iteration for i + 1.

<a id="b5"></a>

<strong>Termination:</strong> The <strong>for</strong> loop terminated for one of two reasons. If it terminated because i &gt; n, then i = n + 1 at that time. By the loop invariant, the value x does not appear in the the subarray A\[1: i − 1\], which is the entire array A\[1: n\]. The procedure properly returns `NIL` in this case. If the loop terminated because i ≤ n and A\[i\] = x, then the procedure properly returns the index i.
