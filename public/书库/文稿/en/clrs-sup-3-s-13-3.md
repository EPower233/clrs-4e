# Solution to Problem 13-3

Source pages 176–179 · [中文](../zh/clrs-sup-3-s-13-3.md) · [目录](../目录.md)

[Question](clrs-13-problems.md#b20)

<a id="b0"></a>

<strong><em>a.</em></strong> Let N(h) be the minimum number of nodes in an AVL tree of height h. We will show by induction on h that N(h) ≥ F<sub>h</sub>.

<a id="b1"></a>

The bases cases are for h = 0 and h = 1. A tree with height 0 has only a root, so that N(0) = 1 &gt; 0 = F<sub>0</sub>. A tree with height 1 has at least two nodes, so that

<a id="b2"></a>

$$
N(1) = 2 > 1 = F_{1} .
$$

<a id="b3"></a>

For the inductive step, the root of an AVL tree of height h has two children. One has height h − 1 and the other has height at least h − 2. By the inductive hypothesis, N(h − 1) ≥ F<sub>h−1</sub> and N(h − 2) ≥ F<sub>h−2</sub>. Therefore, we have that N(h) ≥ N(h − 1) + N(h − 2) ≥ F<sub>h−1</sub> + F<sub>h−2</sub> = F<sub>h</sub>. By how we defined N(h), we have N(h) ≤ n for any n-node AVL tree of height h, so that n ≥ F<sub>h</sub>.

<a id="b4"></a>

Since $F_h\ge\varphi^h/\sqrt{5}$, we have $n\ge\varphi^h/\sqrt{5}$ or, equivalently, $h\le\log_\varphi\sqrt{5}n$. By equation (3.19), h = O(lg n).

<a id="b5"></a>

<strong><em>b.</em></strong> Following the hint, we’ll use rotations to balance out subtree heights. The h attribute should be such that x.h = 1 + max {x.left.h, x.right.h}. Under this rule, an empty subtree has an h attribute of −1 so that a leaf has h = 0.

<a id="b6"></a>

To illustrate the possibilities, we’ll look only at the situation where x.left.h = x.right.h + 2. The situations in which x.right.h = x.left.h + 2 are symmetric. In the illustrations, the value k denotes the heights of some subtrees, and other heights are in terms of k. There are two possibilities. Let y = x.left. In the first possibility, y.left.h = y.right.h + 1. A right rotation on x restores the AVL property.

<a id="b7"></a>

![Diagram from Solution to Problem 13-3](../../assets/supfig/c161.svg)

<a id="b8"></a>

In the other possibility, y.right.h = y.left.h + 1. A left rotation on y followed by a right rotation on x restores the AVL property.

<a id="b9"></a>

![Diagram from Solution to Problem 13-3](../../assets/supfig/c162.svg)

<a id="b10"></a>

Here is the `BALANCE` procedure. It assumes that if x.left.h and x.right.h differ by more than 1, then they differ by 2. It also assumes that the parent of the root is `NIL`. It returns a pointer to the root of the subtree that originally had root x.

<a id="b11"></a>

```
BALANCE(x)
  if |x.left.h − x.right.h| > 1
    if x.left.h > x.right.h
      y = x.left
      if y.right.h > y.left.h
        RIGHT-ROTATE(x)
        x.h = x.h − 1
        y.h = y.h + 1
        return y
      else w = y.right
        LEFT-ROTATE(y)
        RIGHT-ROTATE(x)
        x.h = x.h − 2
        y.h = y.h − 1
        w.h = w.h + 1
        return w
    else y = x.right
      if y.left.h > y.right.h
        LEFT-ROTATE(x)
        x.h = x.h − 1
        y.h = y.h + 1
        return y
      else w = y.left
        RIGHT-ROTATE(y)
        LEFT-ROTATE(x)
        x.h = x.h − 2
        y.h = y.h − 1
        w.h = w.h + 1
        return w
  else return x  // the subtree rooted at x did not change
```

<a id="b12"></a>

A call of `BALANCE` takes O(1) time and performs O(1) rotations.

<a id="b13"></a>

<strong><em>c.</em></strong> Here is pseudocode for `AVL-INSERT`:

<a id="b14"></a>

```
AVL-INSERT(T, z)
  TREE-INSERT(T, z)
  x = z.p
  if x.h == 0
    x.h = 1
    repeat
      x = x.p
      subtree-height = x.h
      x = BALANCE(x)
    until x == NIL or subtree-height == x.h
```

<a id="b15"></a>

The procedure sets x to be z’s parent after inserting z via `TREE-INSERT`. Before calling `TREE-INSERT`, x was either a leaf or had one child. If x had a child, then its height had to have been 1 beforehand, and adding z as x’s other child does not change x’s height. Since x’s height doesn’t change, the tree remains an AVL tree.

<a id="b16"></a>

If x was a leaf, however, then its height goes from 0 to 1. If x does not have a sibling, then that missing sibling’s height is −1, and now x’s parent has children whose heights differ by 2. We need to run `BALANCE` on x’s parent. If that execution of `BALANCE` doesn’t change x’s parent’s height, we’re done. Otherwise, we have to go up one level in the tree. We keep going up until either a node’s height does not change or we have run `BALANCE` on the root.

<a id="b17"></a>

<strong><em>d.</em></strong> Since the height of the tree is O(lg n) and each call of `BALANCE` takes O(1) time and makes O(1) rotations, a call of `AVL-INSERT` takes O(lg n) and performs O(lg n) rotations.
