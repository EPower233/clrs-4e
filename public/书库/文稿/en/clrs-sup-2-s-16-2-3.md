# Solution to Exercise 16.2-3

Source pages 431–432 · [中文](../zh/clrs-sup-2-s-16-2-3.md) · [目录](../目录.md)

[Question](clrs-16-2.md#b19)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

We introduce a new field A.max to hold the index of the high-order 1 in A. Initially, A.max is set to −1, since the low-order bit of A is at index 0 and there are initially no 1s in A. The value of A.max is updated as appropriate when the counter is incremented or reset, and this value limits how much of A must be looked at to reset it. By controlling the cost of `RESET` in this way, we can limit it to an amount that can be covered by credit from earlier `INCREMENT` operations.

<a id="b2"></a>

```
INCREMENT(A, k)
  i = 0
  while i < k and A[i] == 1
    A[i] = 0
    i = i + 1
  if i < k
    A[i] = 1
    // Additions to book’s INCREMENT start here.
    A.max = max {A.max, i}
  else A.max = −1
```

<a id="b3"></a>

```
RESET(A)
  for i = 0 to A.max
    A[i] = 0
  A.max = −1
```

<a id="b4"></a>

As for the counter in the book, we assume that it costs $1 to flip a bit. In addition, we assume it costs $1 to update A.max.

<a id="b5"></a>

Setting and resetting of bits by `INCREMENT` will work exactly as for the original counter in the book: $1 pays to set one bit to 1, $1 is placed on the bit that is set to 1 as credit, and the credit on each 1 bit pays to reset the bit during incrementing.

<a id="b6"></a>

In addition, $1 pays for updating <em>max</em>, and if <em>max</em> increases, place an additional $1 of credit on the new high-order 1. (If <em>max</em> doesn’t increase, we can just waste that $1—it won’t be needed.) Since `RESET` manipulates bits at positions only up to A.max, and since each bit up to there must have become the high-order 1 at some time before the high-order 1 got up to A.max, every bit seen by `RESET` has $1 of credit on it. So the zeroing of bits of A by `RESET` can be completely paid for by the credit stored on the bits. We just need $1 to pay for resetting <em>max</em>.

<a id="b7"></a>

Thus charging $4 for each `INCREMENT` and $1 for each `RESET` is sufficient, so that the sequence of n `INCREMENT` and `RESET` operations takes O(n) time.
