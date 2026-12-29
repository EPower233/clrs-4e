# 思考题 14-6 解答

原版第 204–206 页 · [English](../en/clrs-sup-3-s-14-6.md) · [目录](../目录.md)

[原题](clrs-14-problems.md#b34)

<a id="b0"></a>

我们希望最大化聚会的欢乐度，同时避免邀请任何一名员工及其直属上司共同出席。对于任意一名员工 x，我们都可以选择是否邀请 x 参加聚会。将 x 看作表示公司层级结构的树中的一个结点，x 的孩子就是结点 x 的直属下属，即以 x 为直属上司的员工。若选择不邀请 x，就可以邀请结点 x 的直属下属。我们可以让每棵以这些直属下属为根的子树自行决定是否包含其根，使各子树的欢乐度之和最大。若邀请 x，就不能邀请 x 的直属下属，但可以最大化以这些下属的直属下属为根的各棵子树的欢乐度之和。为解决这个问题，我们自底向上处理，直至层级结构顶端的总裁 P，从而使整个聚会的欢乐度最大。

<a id="b1"></a>

因此，对每名员工 x，我们计算两个值：邀请 x 时以 x 为根的子树的最大欢乐度，以及不邀请 x 时以 x 为根的子树的最大欢乐度。算出每名员工的这两个值后，比较邀请和不邀请公司总裁两种情况，就能确定最大的总欢乐度。

<a id="b2"></a>

先定义一些记号。每名员工用结点 x 表示，x 直接管理的所有员工组成的集合记为 x.reports。结点 x 的欢乐度记为 x.conviviality。邀请 x 时，以结点 x 为根的子树的最大欢乐度用属性 x.included 表示。不邀请 x 时，以 x 为根的子树的最大欢乐度用 x.excluded 表示。

<a id="b3"></a>

现在可以定义这一问题的最优子结构。对每个结点 x，我们有

<a id="b4"></a>

$$
\begin{aligned}&\text{计算以下两个值：}\\&x.\mathit{included}=x.\mathit{conviviality}+\sum_{r\in x.\mathit{reports}}r.\mathit{excluded},\end{aligned}
$$

<a id="b5"></a>

$$
\displaystyle x.\mathit{excluded}=\sum_{r\in x.\mathit{reports}}\max\{r.\mathit{excluded},r.\mathit{included}\}.
$$

<a id="b6"></a>

基本情况是结点 x 没有直属下属，即 x.reports = ∅。此时 x.included = x.conviviality 且 x.excluded = 0。

<a id="b7"></a>

树根是代表总裁的结点 P。`MAXIMIZE-CONVIVIALITY`(r) 递归计算 x.included 和 x.excluded，返回以 x 为根的子树所能达到的最大总欢乐度。对于整个公司层级结构，最大欢乐度就是调用 `MAXIMIZE-CONVIVIALITY`(P) 返回的两个值 P.included 和 P.excluded 中较大的一个。

<a id="b8"></a>

```
MAXIMIZE-CONVIVIALITY(x)
  x.included = x.conviviality
  x.excluded = 0
  for each node r in x.reports
    (r.excluded, r.included) = MAXIMIZE-CONVIVIALITY(r)
    x.included = x.included + r.excluded
    x.excluded = x.excluded + max {r.excluded, r.included}
  return (x.excluded, x.included)
```

<a id="b9"></a>

为了计算时间复杂度，注意到 `MAXIMIZE-CONVIVIALITY`(P) 对树中每个结点都调用一次 `MAXIMIZE-CONVIVIALITY`，除递归调用之外只需常数时间。这个过程对每个结点和每条边都访问一次，因此，若公司共有 n 名员工，则运行时间为 Θ(n)。空间复杂度也为 Θ(n)，因为左孩子右兄弟表示法需要 Θ(n) 空间，且每个结点有三个与结构无关的属性，即 conviviality、included 和 excluded。

<a id="b10"></a>

要输出宾客名单，需要在树上递归，利用 `MAXIMIZE-CONVIVIALITY` 计算出的值来决定是否邀请每名员工，并用布尔参数 invited 表示这一决定。假设每个结点 x 都有一个属性 x.name，给出员工姓名。

<a id="b11"></a>

```
OUTPUT-GUEST-LIST(P)
  (P.excluded, P.included) = MAXIMIZE-CONVIVIALITY(P)
  if P.excluded > P.included
    PRINT-GUESTS(P, TRUE)
  else PRINT-GUESTS(P, FALSE)
```

<a id="b12"></a>

```
PRINT-GUESTS(r, invited)
  if invited
    print x.name “is invited”
    for each node r in x.reports
      PRINT-GUESTS(a, FALSE)
  else for each node r in x.reports
      if r.included > r.excluded
        PRINT-GUESTS(r, TRUE)
      else PRINT-GUESTS(r, FALSE)
```

<a id="b13"></a>

调用 `OUTPUT-GUEST-LIST`(P) 会使 `PRINT-GUESTS` 访问每个结点。由于公司的组织结构是一棵树，该过程的时间复杂度为 Θ(n)。
