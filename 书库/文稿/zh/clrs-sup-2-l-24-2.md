# 流网络

原版第 599–603 页 · [English](../en/clrs-sup-2-l-24-2.md) · [目录](../目录.md)

<a id="b0"></a>

G = (V, E) 是有向图。

<a id="b1"></a>

每条边 (u, v) 都有容量 c(u, v) ≥ 0。

<a id="b2"></a>

若 $(u,v)\notin E$，则 c(u, v) = 0。

<a id="b3"></a>

若 (u, v) ∈ E，则反向边满足 (v, u) ∉ E。（可以设法绕过这个限制。）

<a id="b4"></a>

源点为 s，汇点为 t。假设对所有 v ∈ V 均有 s ⇝ v ⇝ t，即每个顶点都位于从源点到汇点的某条路径上。

<a id="b5"></a>

例　\[边上的标注是容量。\]

<a id="b6"></a>

![Diagram from Flow networks](../../assets/supfig/c110.svg)

<a id="b7"></a>

#### 流

<a id="b8"></a>

满足以下条件的函数 f: V × V → ℝ

<a id="b9"></a>

- 容量限制　对任意一对顶点，要求 u, v ∈ V, 0 ≤ f(u, v) ≤ c(u, v)，

<a id="b10"></a>

$$
\bullet\quad\textbf{\textit{流量守恒：}}\text{对任意 }u\in V-\{s,t\},\;\underbrace{\sum_{v\in V}f(v,u)}_{\text{流入 }u\text{ 的流量}}=\underbrace{\sum_{v\in V}f(u,v)}_{\text{流出 }u\text{ 的流量}}.
$$

<a id="b11"></a>

$$
\text{等价地，}\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)=0.
$$

<a id="b12"></a>

> \[在前面的例子中添上流量。这里边上的标注为流量／容量。保留在黑板上。\]

<a id="b13"></a>

![Diagram from Flow networks](../../assets/supfig/c111.svg)

<a id="b14"></a>

- 注意，所有边上的流量都 ≤ 相应的容量。

<a id="b15"></a>

- 选几个顶点，分别把流入量和流出量加起来，验证流量守恒。

<a id="b16"></a>

- 注意，所有边的流量都 = 0 也是合法的。

<a id="b17"></a>

#### 流 f 的值为 |f |

<a id="b18"></a>

$$
=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)
$$

<a id="b19"></a>

= 从源点流出的流量 − 流入源点的流量 .

<a id="b20"></a>

在上例中，流的值为 f = |f | = 3。

<a id="b21"></a>

#### 反向平行边

<a id="b22"></a>

流网络的定义不允许 (u, v) 和 (v, u) 同时为边。这两条边称为反向平行边。

<a id="b23"></a>

如果确实需要反向平行边，该怎么办？

<a id="b24"></a>

- 从中选一条，例如 (u, v)。

<a id="b25"></a>

- 创建一个新顶点 v′。

<a id="b26"></a>

- 用两条新边 (u, v′) 和 (v′, v) 替换 (u, v)，并令 c(u, v′) = c(v′, v) =

<a id="b27"></a>

$$
c(u,\allowbreak  v) .
$$

<a id="b28"></a>

- 得到一个没有反向平行边的等价流网络。

<a id="b29"></a>

#### 多个源点和汇点

<a id="b30"></a>

如果需要多个源点 s<sub>1</sub>, …, s<sub>m</sub>，就创建一个超级源点 s。对每个 i = 1, …, m，添加边 (s, s<sub>i</sub>)，并把每条边的容量设为无穷大。

<a id="b31"></a>

多个汇点也可以用同样的办法处理。创建一个超级汇点，从每个汇点向超级汇点引一条容量为无穷大的边。

<a id="b32"></a>

现在就只有一个源点和一个汇点了。

<a id="b33"></a>

### 割

<a id="b34"></a>

流网络 G = (V, E) 的一个割 (S, T) 把 V 划分为 S 和 T = V − S，并且满足 s ∈ S 和 t ∈ T。

<a id="b35"></a>

- 这与最小生成树中用到的割类似，只是这里的图是有向图，还要求 s ∈ S 且 t ∈ T。

<a id="b36"></a>

对于流 f，横跨割 (S, T) 的净流量为

<a id="b37"></a>

$$
f(S,T)=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u).
$$

<a id="b38"></a>

割 (S, T) 的容量为

<a id="b39"></a>

$$
c(S,T)=\sum_{u\in S}\sum_{v\in T}c(u,v).
$$

<a id="b40"></a>

G 的最小割是 G 的所有割中容量最小的割。

<a id="b41"></a>

跨越割的净流量与割容量的计算方式并不对称。计算容量时，只计从 S 指向 T 的边的容量，忽略反向的边。计算净流量时，则要计入所有跨越割的边上的流量，即从 S 到 T 的边上的流量减去从 T 到 S 的边上的流量。

<a id="b42"></a>

在前面的例子中，考虑割 S = {s, w, y}, T = {x, z, t}。

<a id="b43"></a>

$$
f(S,T)=\underbrace{f(w,x)+f(y,z)}_{\text{从 }S\text{ 到 }T}-\underbrace{f(x,y)}_{\text{从 }T\text{ 到 }S}
$$

<a id="b44"></a>

$$
= 2 + 2 - 1
$$

<a id="b45"></a>

$$
= 3.
$$

<a id="b46"></a>

$$
c(S,T)=\underbrace{c(w,x)+c(y,z)}_{\text{从 }S\text{ 到 }T}
$$

<a id="b47"></a>

$$
= 2 + 3
$$

<a id="b48"></a>

$$
= 5.
$$

<a id="b49"></a>

现在考虑割 S = {s, w, x, y}, T = {z, t}。

<a id="b50"></a>

$$
f(S,T)=\underbrace{f(x,t)+f(y,z)}_{\text{从 }S\text{ 到 }T}-\underbrace{f(z,x)}_{\text{从 }T\text{ 到 }S}
$$

<a id="b51"></a>

$$
= 2 + 2 - 1
$$

<a id="b52"></a>

$$
= 3.
$$

<a id="b53"></a>

$$
c(S,T)=\underbrace{c(x,t)+c(y,z)}_{\text{从 }S\text{ 到 }T}
$$

<a id="b54"></a>

$$
= 3 + 3
$$

<a id="b55"></a>

$$
= 6.
$$

<a id="b56"></a>

净流量与上一个割相同，容量更大。

<a id="b57"></a>

#### 引理

<a id="b58"></a>

对任意割 (S, T)，都有 f(S, T) = |f |。（跨越割的净流量等于流的值。）

<a id="b59"></a>

> ［保留在黑板上。］

<a id="b60"></a>

> ［这个证明比前两版中的证明复杂得多。可以考虑略去证明，或者只做直观解释：无论从哪里切断网络中的管道，从切口流出的总流量都相同。］

<a id="b61"></a>

证明　将流量守恒条件改写为：对任意 u ∈ V − {s, t}，

<a id="b62"></a>

$$
\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)=0.
$$

<a id="b63"></a>

从 |f | 的定义出发，将上式左边对 S − {s} 中的所有顶点求和后加到定义式中。上式适用于 S − {s} 中的每个顶点（因为 t ∉ S，且显然 s ∉ S − {s}），所以这只是加上了许多个 0：

<a id="b64"></a>

$$
|f|=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\left(\sum_{v\in V}f(u,v)-\sum_{v\in V}f(v,u)\right).
$$

<a id="b65"></a>

展开右边的求和式，并重新组合各项：

<a id="b66"></a>

$$
\begin{aligned}\lvert f\rvert&=\sum_{v\in V}f(s,v)-\sum_{v\in V}f(v,s)+\sum_{u\in S-\{s\}}\sum_{v\in V}f(u,v)-\sum_{u\in S-\{s\}}\sum_{v\in V}f(v,u)\\&=\sum_{v\in V}\left(f(s,v)+\sum_{u\in S-\{s\}}f(u,v)\right)-\sum_{v\in V}\left(f(v,s)+\sum_{u\in S-\{s\}}f(v,u)\right)\\&=\sum_{v\in V}\sum_{u\in S}f(u,v)-\sum_{v\in V}\sum_{u\in S}f(v,u).\end{aligned}
$$

<a id="b67"></a>

将 V 划分为 S ∪ T，把每个对 V 的求和式拆成分别对 S 和 T 的求和式：

<a id="b68"></a>

$$
\begin{aligned}\lvert f\rvert&=\sum_{v\in S}\sum_{u\in S}f(u,v)+\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&=\sum_{v\in T}\sum_{u\in S}f(u,v)-\sum_{v\in T}\sum_{u\in S}f(v,u)\\&\qquad\quad{}+\left(\sum_{v\in S}\sum_{u\in S}f(u,v)-\sum_{v\in S}\sum_{u\in S}f(v,u)\right).\end{aligned}
$$

<a id="b69"></a>

括号内的两个求和式相同，因为对任意 x, y ∈ V，f(x, y) 在每个求和式中都恰好出现一次。这两项相消，得到

<a id="b70"></a>

$$
|f|=\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)
$$

<a id="b71"></a>

= f(S, T).（引理）∎

<a id="b72"></a>

#### 推论

<a id="b73"></a>

任意流的值 ≤ 任意割的容量。

<a id="b74"></a>

> ［保留在黑板上。］

<a id="b75"></a>

证明　设 (S, T) 为任意割，f 为任意流。

<a id="b76"></a>

|f | = f(S, T)（由引理）

<a id="b77"></a>

$\displaystyle =\sum_{u\in S}\sum_{v\in T}f(u,v)-\sum_{u\in S}\sum_{v\in T}f(v,u)$（由 f(S, T) 的定义）

<a id="b78"></a>

$$
\le\sum_{u\in S}\sum_{v\in T}f(u,v)\qquad(f(v,u)\ge0)
$$

<a id="b79"></a>

$\displaystyle \le\sum_{u\in S}\sum_{v\in T}c(u,v)$（由容量限制）

<a id="b80"></a>

= c(S, T).（由 c(S, T) 的定义）（推论）∎

<a id="b81"></a>

因此，最大流的值 ≤ 最小割的容量。

<a id="b82"></a>

稍后将看到，这个不等式实际上可以取等号。
