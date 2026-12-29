# Solution to Exercise 5.1-3

Source page 113 · [中文](../zh/clrs-sup-2-s-5-1-3.md) · [目录](../目录.md)

[Question](clrs-5-1.md#b22)

<a id="b0"></a>

To get an unbiased random bit, given only calls to `BIASED-RANDOM`, call `BIASED-RANDOM` twice. Repeatedly do so until the two calls return different values, and when this occurs, return the first of the two bits:

<a id="b1"></a>

```
UNBIASED-RANDOM()
  while TRUE
    x = BIASED-RANDOM()
    y = BIASED-RANDOM()
    if x ≠ y
      return x
```

<a id="b2"></a>

To see that `UNBIASED-RANDOM` returns 0 and 1 each with probability 1/2, observe that the probability that a given iteration returns 0 is

<a id="b3"></a>

Pr {x = 0 and y = 1} = (1 − p)p,

<a id="b4"></a>

and the probability that a given iteration returns 1 is

<a id="b5"></a>

Pr {x = 1 and y = 0} = p(1 − p).

<a id="b6"></a>

(We rely on the bits returned by `BIASED-RANDOM` being independent.) Thus, the probability that a given iteration returns 0 equals the probability that it returns 1. Since there is no other way for `UNBIASED-RANDOM` to return a value, it returns 0 and 1 each with probability 1/2.

<a id="b7"></a>

Assuming that each iteration takes O(1) time, the expected running time of `UNBIASED-RANDOM` is linear in the expected number of iterations. We can view each iteration as a Bernoulli trial, where “success” means that the iteration returns a value. The probability of success equals the probability that 0 is returned plus the probability that 1 is returned, or 2p(1 − p). The number of trials until a success occurs is given by the geometric distribution, and by equation (C.36), the expected number of trials for this scenario is 1/(2p(1 − p)). Thus, the expected running time of `UNBIASED-RANDOM` is Θ(1/(2p(1 − p)).
