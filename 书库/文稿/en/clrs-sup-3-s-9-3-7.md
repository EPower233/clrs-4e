# Solution to Exercise 9.3-7

Source pages 117–118 · [中文](../zh/clrs-sup-3-s-9-3-7.md) · [目录](../目录.md)

[Question](clrs-9-3.md#b42)

<a id="b0"></a>

The main pipeline should have a y-coordinate that is the median of the y-coordinates of the n wells. That is, the number of wells north of the pipeline should equal the number of wells south of the pipeline. If n is odd, then the pipeline should run through some well with the median y-coordinate. If n is even, the pipeline should run between the two middle wells or through one of them.

<a id="b1"></a>

To see why, let m be the median y-coordinate, and let N and S be the sets of wells north and south of m, respectively. If n is even and m runs through a well, consider that well to be in N if it’s the more northern of the two middle wells and in S if it’s the more southern. Because m is the median y-coordinate, we have |N | = |S|. For each well w, denote its y-coordinate by w<sub>y</sub>. Since wells in N have y-coordinates at least m and wells in S have y-coordinates at most m, the total length l of the spurs when the main pipeline has y-coordinate m is given by

<a id="b2"></a>

$$
l=\sum_{w\in N}(w_{y}-m)+\sum_{w\in S}(m-w_{y}).
$$

<a id="b3"></a>

Now let m′ &gt; m be the y-coordinate of some other location for the main pipeline for which some nonempty subset N′ ⊆ N of wells is south of m′ and the remaining wells in N − N′ are all north of m′. We can rewrite the formula for l as

<a id="b4"></a>

$$
\begin{aligned}l&=\sum_{w\in N}(w_y-m)+\sum_{w\in S}(m-w_y)\\ &=\sum_{w\in N-N'}(w_y-m)+\sum_{w\in N'}(w_y-m)+\sum_{w\in S}(m-w_y)\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+(|S|-(|N-N'|+|N'|))m+\sum_{w\in N'}w_y\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+\sum_{w\in N'}w_y\end{aligned}
$$

<a id="b5"></a>

because |N − N′| + |N′| = |N | = |S|.

<a id="b6"></a>

Now suppose that the main pipeline moves to y-coordinate m′ so that the spur length for each well w ∈ N′ equals m′ − w<sub>y</sub> &gt; 0. For each well w ∈ S, we have m′ − w<sub>y</sub> &gt; m − w<sub>y</sub> &gt; 0, and for each well w ∈ N − N′, we have w<sub>y</sub> − m′ &gt; 0. The total length l′ of the spurs with the main pipeline at y-coordinate m′ is given by

<a id="b7"></a>

$$
\begin{aligned}l'&=\sum_{w\in N-N'}(w_y-m')+\sum_{w\in N'}(m'-w_y)+\sum_{w\in S}(m'-w_y)\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+(|S|+|N'|-|N-N'|)m'-\sum_{w\in N'}w_y\\ &=\sum_{w\in N-N'}w_y-\sum_{w\in S}w_y+2\,|N'|\,m'-\sum_{w\in N'}w_y\end{aligned}
$$

<a id="b8"></a>

$$
>\sum_{w\in N-N^{\prime}}w_{y}-\sum_{w\in S}w_{y}+2\sum_{w\in N^{\prime}}w_{y}-\sum_{w\in N^{\prime}}w_{y}
$$

(m′ &gt; w<sub>y</sub> for all w<sub>y</sub> ∈ N′)

<a id="b9"></a>

$$
=\sum_{w\in N-N^{\prime}}w_{y}-\sum_{w\in S}w_{y}+\sum_{w\in N^{\prime}}w_{y}
$$

<a id="b10"></a>

$$
= l.
$$

<a id="b11"></a>

Thus, by moving the y-coordinate of the main pipeline up so that some wells that were north of the main pipeline become south of it, the total spur length increases. A symmetric argument shows that moving the main pipeline south so that some wells that were south of it become north of it also increases the total spur length. Hence, the median of the y-coordinates minimizes the total spur length.

<a id="b12"></a>

To find the optimal location in linear time, use `SELECT` on the y-coordinates of the n wells.
