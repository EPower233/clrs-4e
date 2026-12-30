# Solution to Problem 19-2

Source pages 273–275 · [中文](../zh/clrs-sup-3-s-19-2.md) · [目录](../目录.md)

[Question](clrs-19-problems.md#b11)

<a id="b0"></a>

<strong><em>a.</em></strong> Denote the number of nodes by n, and let n = (m + 1)/3, so that m = 3n − 1. First, perform the n operations `MAKE-TREE`(v<sub>1</sub>), `MAKE-TREE`(v<sub>2</sub>),..., `MAKE-TREE`(v<sub>n</sub>). Then perform the sequence of n − 1 `GRAFT` operations `GRAFT`(v<sub>1</sub>, v<sub>2</sub>), `GRAFT`(v<sub>2</sub>, v<sub>3</sub>), ..., `GRAFT`(v<sub>n−1</sub>, v<sub>n</sub>); this sequence produces a single disjoint-set tree that is a linear chain of n nodes with v<sub>n</sub> at the root and v<sub>1</sub> as the only leaf. Then perform `FIND-DEPTH`(v<sub>1</sub>) repeatedly, n times. The total number of operations is n + (n − 1) + n = 3n − 1 = m.

<a id="b1"></a>

Each `MAKE-TREE` and `GRAFT` operation takes O(1) time. Each `FIND-DEPTH` operation has to follow an n-node find path, and so each of the n `FIND-DEPTH` operations takes Θ(n) time. The total time is

<a id="b2"></a>

$$
\begin{aligned}n\cdot\Theta(n)+(2n-1)\cdot O(1)&=\Theta(n^2)\\&=\Theta(m^2).\end{aligned}
$$

<a id="b3"></a>

<strong><em>b.</em></strong> `MAKE-TREE` is like `MAKE-SET`, except that it also sets the d value to 0:

<a id="b4"></a>

```
MAKE-TREE(v)
  v.p = v
  v.rank = 0
  v.d = 0
```

<a id="b5"></a>

It is correct to set v.d to 0, because the depth of the node in the single-node disjoint-set tree is 0, and the sum of the depths on the find path for v consists only of v.d.

<a id="b6"></a>

<strong><em>c.</em></strong> `FIND-DEPTH` will call a procedure `FIND-ROOT`:

<a id="b7"></a>

```
FIND-ROOT(v)
  if v.p ≠ v.p.p
    y = v.p
    v.p = FIND-ROOT(y)
    v.d = v.d + y.d
  return v.p
```

<a id="b8"></a>

```
FIND-DEPTH(v)
  FIND-ROOT(v)  // no need to save the return value
  if v == v.p
    return v.d
  else return v.d + v.p.d
```

<a id="b9"></a>

`FIND-ROOT` performs path compression and updates pseudodistances along the find path from v. It is similar to `FIND-SET` on page 530, but with three changes. First, when v is either the root or a child of a root (one of these conditions holds if and only if v.p = v.p.p) in the disjoint-set forest, the procedure does not have to recurse; instead, it just returns v.p. Second, when it recurses, it saves the pointer v.p into a new variable y. Third, when it recurses, it updates v.d by adding into it the d values of all nodes on the find path that are no longer proper ancestors of v after path compression; these nodes are precisely the proper ancestors of v other than the root. Thus, as long as v does not start out the `FIND-ROOT` call as either the root or a child of the root, y.d is added into v.d. Note that y.d has been updated prior to updating v.d, if y is also neither the root nor a child of the root.

<a id="b10"></a>

`FIND-DEPTH` first calls `FIND-ROOT` to perform path compression and update pseudodistances. Afterward, the find path from v consists of either just v (if v is a root) or just v and v.p (if v is not a root, in which case it is a child of the root after path compression). In the former case, the depth of v is just v.d, and in the latter case, the depth is v.d + v.p.d.

<a id="b11"></a>

<strong><em>d.</em></strong> Our procedure for `GRAFT` is a combination of `UNION` and `LINK`:

<a id="b12"></a>

```
GRAFT(r, v)
  r′ = FIND-ROOT(r)
  v′ = FIND-ROOT(v)
  z = FIND-DEPTH(v)
  if r′.rank > v′.rank
    v′.p = r′
    r′.d = r′.d + z + 1
    v′.d = v′.d − r′.d
  else r′.p = v′
    r′.d = r′.d + z + 1 − v′.d
    if r′.rank == v′.rank
      v′.rank = v′.rank + 1
```

<a id="b13"></a>

This procedure works as follows. First, it calls `FIND-ROOT` on r and v in order to find the roots r′ and v′, respectively, of their trees in the disjoint-set forest. As we saw in part (c), these `FIND-ROOT` calls also perform path compression and update pseudodistances on the find paths from r and v. The procedure then calls `FIND-DEPTH`(v), saving the depth of v in the variable z. (Since v’s find path has just been compressed, this call of `FIND-DEPTH` takes O(1) time.) Next, emulate the action of `LINK`, by making the root (r′ or v′) of smaller rank a child of the root of larger rank; in case of a tie, make r′ a child of v′.

<a id="b14"></a>

If v′ has the smaller rank, then all nodes in r’s tree will have their depths increased by the depth of v plus 1 (because r is to become a child of v). Altering the psuedodistance of the root of a disjoint-set tree changes the computed depth of all nodes in that tree, and so adding z + 1 to r′.d accomplishes this update for all nodes in r’s disjoint-set tree. Since v′ will become a child of r′ in the disjoint-set forest, the computed depth of all nodes in the disjoint-set tree rooted at v′ has just increased by r′.d. These computed depths should not have changed, however. Thus, the procedure subtracts off r′.d from v′.d, so that the sum v′.d + r′.d after making v′ a child of r′ equals v′.d before making v′ a child of r′.

<a id="b15"></a>

On the other hand, if r′ has the smaller rank, or if the ranks are equal, then r′ becomes a child of v′ in the disjoint-set forest. In this case, v′ remains a root in the disjoint-set forest afterward, leaving v′.d alone. The procedure needs to update r′.d, however, so that after making r′ a child of v′, the depth of each node in r’s disjoint-set tree is increased by z + 1. The procedure adds z + 1 to r′.d, but it also subtracts out v′.d, since it has just made r′ a child of v′. Finally, if the ranks of r′ and v′ are equal, the rank of v′ is incremented, as is done in the `LINK` procedure.

<a id="b16"></a>

<strong><em>e.</em></strong> The asymptotic running times of `MAKE-TREE`, `FIND-DEPTH`, and `GRAFT` are equivalent to those of `MAKE-SET`, `FIND-SET`, and `UNION`, respectively. Thus, a sequence of m operations, n of which are `MAKE-TREE` operations, takes Θ(m α(n)) time in the worst case.
