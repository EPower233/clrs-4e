# Solution to Exercise 3.2-1

Source page 56 · [中文](../zh/clrs-sup-2-s-3-2-1.md) · [目录](../目录.md)

[Question](clrs-3-2.md#b91)

<a id="b0"></a>

First, let’s clarify what the function max {f(n), g(n)} is. Let’s define the function h(n) = max {f(n), g(n)}. Then

<a id="b1"></a>

$$
h(n)=\begin{cases}f(n)&\text{if }f(n)\ge g(n),\\g(n)&\text{if }f(n)<g(n).\end{cases}
$$

<a id="b2"></a>

Since f(n) and g(n) are asymptotically nonnegative, there exists n<sub>0</sub> such that f(n) ≥ 0 and g(n) ≥ 0 for all n ≥ n<sub>0</sub>. Thus for n ≥ n<sub>0</sub>, f(n) + g(n) ≥ f(n) ≥ 0 and f(n) + g(n) ≥ g(n) ≥ 0. Since for any particular n, h(n) is either f(n) or g(n), we have f(n) + g(n) ≥ h(n) ≥ 0, which shows that h(n) = max {f(n), g(n)} ≤ c<sub>2</sub>(f(n) + g(n)) for all n ≥ n<sub>0</sub> (with c<sub>2</sub> = 1 in the definition of Θ).

<a id="b3"></a>

Similarly, since for any particular n, h(n) is the larger of f(n) and g(n), we have for all n ≥ n<sub>0</sub>, 0 ≤ f(n) ≤ h(n) and 0 ≤ g(n) ≤ h(n). Adding these two inequalities yields 0 ≤ f(n) + g(n) ≤ 2h(n), or equivalently 0 ≤ (f(n) + g(n))/2 ≤ h(n), which shows that h(n) = max {f(n), g(n)} ≥ c<sub>1</sub>(f(n) + g(n)) for all n ≥ n<sub>0</sub> (with c<sub>1</sub> = 1/2 in the definition of Θ).
