# 稳定婚姻问题

原版第 278–282 页 · [English](../en/clrs-sup-1-l-25-2.md) · [目录](../目录.md)

[教材](clrs-25-2.md#b0)

<a id="b0"></a>

输入是一个完全二分图：L 中的每个顶点与 R 中的每个顶点之间都有一条边。假设 |L| = |R| = n。

<a id="b1"></a>

L 中的每个顶点都对 R 中的所有顶点按偏好排序，反之亦然。

<a id="b2"></a>

目标：将 L 中的每个顶点与 R 中的一个顶点匹配，同时避免出现阻塞对。所谓阻塞对，是指分别属于 L 和 R 的两个顶点没有相互匹配，但双方都更喜欢对方，胜过各自当前匹配的顶点。我们希望得到稳定匹配，即不存在阻塞对的匹配。否则，匹配就是不稳定的。

<a id="b3"></a>

由于 |L| = |R|，可以让每个顶点都得到匹配。

<a id="b4"></a>

#### 例

<a id="b5"></a>

女方：Ann、Bea、Carol、Deb　男方：Ed、Fred、Greg、Henry

<a id="b6"></a>

偏好顺序：

<a id="b7"></a>

Ann：Greg、Henry、Ed、Fred　Bea：Fred、Henry、Ed、Greg　Carol：Greg、Fred、Henry、Ed　Deb：Greg、Henry、Fred、Ed

<a id="b8"></a>

Ed：Ann、Deb、Carol、Bea　Fred：Ann、Carol、Deb、Bea　Greg：Carol、Deb、Ann、Bea　Henry：Carol、Ann、Bea、Deb

<a id="b9"></a>

一个稳定匹配：

<a id="b10"></a>

Carol 与 Greg　Ann 与 Henry　Deb 与 Fred　Bea 与 Ed

<a id="b11"></a>

> ［本例只把教材示例中的人名换了一下。将偏好表保留在黑板上，后面举例时还要用到。］

<a id="b12"></a>

这个匹配中没有阻塞对。如果最后 2 对改成

<a id="b13"></a>

Bea 与 Fred　Deb 与 Ed

<a id="b14"></a>

那么 Deb 和 Fred 就构成一个阻塞对，因为他们没有配在一起，而 Deb 在 Ed 和 Fred 之间更喜欢 Fred，Fred 在 Bea 和 Deb 之间更喜欢 Deb。

<a id="b15"></a>

稳定匹配未必唯一。

<a id="b16"></a>

#### 例

<a id="b17"></a>

女方：Inez、Jill、Kate　男方：Leo、Mike、Neil

<a id="b18"></a>

偏好顺序：

<a id="b19"></a>

Inez：Leo、Mike、Neil　Jill：Mike、Neil、Leo　Kate：Neil、Leo、Mike

<a id="b20"></a>

Leo：Jill、Kate、Inez　Mike：Kate、Inez、Jill　Neil：Inez、Jill、Kate

<a id="b21"></a>

3 个稳定匹配：

<a id="b22"></a>

| 匹配 1 | 匹配 2 | 匹配 3 |
| --- | --- | --- |
| Inez 与 Leo | Jill 与 Leo | Kate 与 Leo |
| Jill 与 Mike | Kate 与 Mike | Inez 与 Mike |
| Kate 与 Neil | Inez 与 Neil | Jill 与 Neil |

<a id="b23"></a>

> ［这个例子也只是把教材示例中的人名换了一下。］

<a id="b24"></a>

- 匹配 1：每位女性都与自己的第一选择配对，每位男性都与自己的最后选择配对。

<a id="b25"></a>

- 匹配 2　所有男士都与自己的第一选择配对，所有女士都与自己的最后一个选择配对。

<a id="b26"></a>

- 匹配 3　每个人都与自己的第二选择配对。

<a id="b27"></a>

### Gale-Shapley 算法

<a id="b28"></a>

无论偏好次序如何，总能构造出一个稳定匹配。Gale-Shapley 算法总能产生一个稳定匹配。

<a id="b29"></a>

有两种相互对称的版本，即“女方主动”和“男方主动”。

<a id="b30"></a>

女方主动的版本如下。

<a id="b31"></a>

- 每位女士或男士都处于“自由”或“已订婚”两种状态之一。

<a id="b32"></a>

- 开始时，所有人都是自由的。

<a id="b33"></a>

- 一位女士向一位男士求婚，双方就有可能订婚。

<a id="b34"></a>

- 一位男士第一次收到求婚时，就从自由状态转为已订婚状态。此后他一直处于已订婚状态，但订婚对象可能改变。

<a id="b35"></a>

- 如果一位已订婚的男士收到另一位女士的求婚，且他比起当前的未婚妻更喜欢这位女士，他就会解除原有的婚约。原来的未婚妻恢复自由，他则与更喜欢的女士订婚。

<a id="b36"></a>

- 每位女士按自己的偏好次序依次向名单中的男士求婚，直到她最后一次订婚为止。

<a id="b37"></a>

- 女士一旦订婚，就暂时停止求婚。如果恢复自由，就顺着自己的名单继续向下求婚。

<a id="b38"></a>

- 当所有人都已订婚时，过程停止。

<a id="b39"></a>

- 这里有选择的余地，下一次求婚可由任意一位自由的女士发起。

<a id="b40"></a>

男方主动的版本将双方的角色互换。

<a id="b41"></a>

```
GALE-SHAPLEY(men, women, rankings)
  assign each woman and man as free
  while some woman w is free
    let m be the first man on w’s ranked list to whom she has not proposed
    if m is free
      w and m become engaged to each other (and not free)
    elseif m ranks w higher than the woman w′ he is currently engaged to
      m breaks the engagement to w′, who becomes free
      w and m become engaged to each other (and not free)
    else m rejects w, with w remaining free
  return the stable matching comprising the engaged pairs
```

<a id="b42"></a>

例如，仍以前面的 4 位女士和 4 位男士为例。

<a id="b43"></a>

1\. Ann 向 Greg 求婚。Greg 是自由的。Ann 和 Greg 订婚。

<a id="b44"></a>

2\. Bea 向 Fred 求婚。Fred 是自由的。Bea 和 Fred 订婚。

<a id="b45"></a>

3\. Carol 向 Greg 求婚。Greg 已与 Ann 订婚，但他更喜欢 Carol。Greg 解除与 Ann 的婚约，Ann 恢复自由。Carol 和 Greg 订婚。

<a id="b46"></a>

4\. Deb 向 Greg 求婚。Greg 已与 Carol 订婚，比起 Deb，他更喜欢 Carol。Greg 拒绝 Deb，Deb 仍然自由。

<a id="b47"></a>

5\. Deb 向 Henry 求婚。Henry 是自由的。Deb 和 Henry 订婚。

<a id="b48"></a>

6\. Ann 向 Henry 求婚。Henry 已与 Deb 订婚，但他更喜欢 Ann。Henry 解除与 Deb 的婚约，Deb 恢复自由。Ann 和 Henry 订婚。

<a id="b49"></a>

7\. Deb 向 Fred 求婚。Fred 已与 Bea 订婚，但他更喜欢 Deb。Fred 解除与 Bea 的婚约，Bea 恢复自由。Deb 和 Fred 订婚。

<a id="b50"></a>

8\. Bea 向 Henry 求婚。Henry 已与 Ann 订婚，比起 Bea，他更喜欢 Ann。Henry 拒绝 Bea，Bea 仍然自由。

<a id="b51"></a>

9\. Bea 向 Ed 求婚。Ed 是自由的。Bea 和 Ed 订婚。

<a id="b52"></a>

此时所有人都已订婚，没有人处于自由状态，所以 <strong>while</strong> 循环终止。得到的就是先前那个稳定匹配。

<a id="b53"></a>

#### Gale-Shapley 算法的正确性证明

<a id="b54"></a>

#### 定理

<a id="b55"></a>

`GALE-SHAPLEY` 总会终止，并且给出一个稳定匹配。

<a id="b56"></a>

注意，既然 `GALE-SHAPLEY` 总能终止并给出一个稳定匹配，就说明稳定匹配总是存在的。

<a id="b57"></a>

证明　先用反证法证明 <strong>while</strong> 循环总会终止。假设循环不终止。

<a id="b58"></a>

循环不终止。⇒ 有一位女士始终处于自由状态。⇒ 这位女士向所有男士都求过婚，又被每一位男士拒绝了。男士要拒绝求婚，必须已经订婚。⇒ 所有男士都已订婚。男士一旦订婚，就一直处于已订婚状态。由于男女人数相等，⇒ 所有女士也都已订婚。⇒ <strong>while</strong> 循环终止。

<a id="b59"></a>

再证明 <strong>while</strong> 循环的迭代次数有界。n 位女士中，每位女士求婚的对象人数 ≤ n ⇒ ≤ n<sup>2</sup> 次迭代。

<a id="b60"></a>

证明不存在阻塞对。假设女士 w 与男士 m 配对，但她更喜欢男士 m′。下面证明，比起自己的伴侣，m′ 并不更喜欢 w，因此 w 和 m′ 不构成阻塞对。w 把 m′ 排在 m 前面。⇒ w 先向 m′ 求婚，后向 m 求婚。⇒ m′ 要么当时就拒绝了她，要么当时答应了，后来又解除了婚约。如果 m′ 当时拒绝了她，说明 m′ 已与另一位女士 w′ 订婚，且比起 w 更喜欢那位女士。如果 m′ 当时答应了她，那么 m′ 曾与 w 订婚，但最后的伴侣是他比 w 更喜欢的人。无论哪种情况，m′ 都更喜欢自己的伴侣而非 w。⇒ w 和 m′ 不构成阻塞对。∎

<a id="b61"></a>

可以将 `GALE-SHAPLEY` 实现为在 O(n<sup>2</sup>) 时间内运行的算法（[练习 25.2-1](clrs-25-2.md#b56)）。

<a id="b62"></a>

既然 <strong>while</strong> 循环可以选择任意一位自由的女士作为下一位求婚者，不同的选择会不会产生不同的稳定匹配？不会。

<a id="b63"></a>

#### 定理

<a id="b64"></a>

对于给定输入，无论选择哪位自由的女士，`GALE-SHAPLEY` 总会返回同一个稳定匹配。在这个稳定匹配中，每位女士都得到了她可能得到的最佳伴侣。

<a id="b65"></a>

证明　用反证法。假设 `GALE-SHAPLEY` 返回稳定匹配 M，但还存在另一个稳定匹配 M′。⇒ 有一位女士 w 在 M 中与男士 m 配对，在 M′ 中则与她更喜欢的另一位男士 m′ 配对。⇒ w 在向 m 求婚之前就已向 m′ 求过婚。m′ 要么拒绝了 w，要么先接受，后来又解除了婚约。

<a id="b66"></a>

无论哪种情况，总有一个时刻，m′ 在 w 和另一位女士 w′ 之间选择了后者。不失一般性，假定这是第一次发生这种情况，即第一次有男士拒绝了在某个稳定匹配中可与他配对的女士。

<a id="b67"></a>

> 断言　不存在一个稳定匹配，能让 w′ 得到比 m′ 更令她满意的伴侣。

<a id="b68"></a>

断言的证明　假设 w′ 在某个稳定匹配中的伴侣为 m′′，且她比起 m′ 更喜欢这位伴侣。那么，w′ 在向 m′ 求婚之前，一定已向 m′′ 求过婚并在某个时刻遭到拒绝。由于 m′ 拒绝 w 是第一次有人拒绝自己在某个稳定匹配中的伴侣，而 w′ 又先向 m′′ 求婚，后向 m′ 求婚，所以 m′′ 不可能在 m′ 拒绝 w 之前就拒绝了 w′。矛盾，断言得证。

<a id="b69"></a>

根据断言，比起自己在 M′ 中的伴侣，w′ 更喜欢 m′。w′ 比起自己在 M′ 中的伴侣更喜欢 m′，而 m′ 比起自己在 M′ 中的伴侣 w 更喜欢 w′。⇒ w′ 和 m′ 在 M′ 中构成阻塞对。⇒ M′ 不是稳定匹配。这与假设 `GALE-SHAPLEY` 会返回另一个稳定匹配矛盾。我们没有对自由女士的求婚次序施加任何限制。⇒ 所有可能的次序都会得到同一个匹配。∎

<a id="b70"></a>

#### 推论

<a id="b71"></a>

可能存在 `GALE-SHAPLEY` 找不到的匹配。

<a id="b72"></a>

证明　先前那个有 3 位女士和 3 位男士的例子共有 3 个稳定匹配。`GALE-SHAPLEY` 只能返回其中 1 个。∎

<a id="b73"></a>

女方主动的版本让每位女士得到她最满意的伴侣，却让每位男士得到他最不满意的伴侣。

<a id="b74"></a>

#### 推论

<a id="b75"></a>

在女方主动的 `GALE-SHAPLEY` 找到的稳定匹配中，每位男士得到的都是他在所有稳定匹配中可能得到的最不满意的伴侣。

<a id="b76"></a>

证明　设 `GALE-SHAPLEY` 找到稳定匹配 M。假设有另一个稳定匹配 M′，且存在一位男士 m，比起自己在 M′ 中的伴侣 w′，他更喜欢自己在 M 中的伴侣 w。设 w 在 M′ 中的伴侣为 m′。由定理可知，m 是 w 在所有稳定匹配中可能得到的最佳伴侣。⇒ w 比起 m′ 更喜欢 m。在 M′ 中，w 比起 m′ 更喜欢 m，而 m 比起 w′ 更喜欢 w。⇒ w 和 m 在 M′ 中构成阻塞对。⇒ M′ 不是稳定匹配。∎
