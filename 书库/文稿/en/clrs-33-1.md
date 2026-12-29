# 33.1 Clustering

Source pages 1296–1308 · [中文](../zh/clrs-33-1.md) · [目录](../目录.md)

<a id="b0"></a>

Suppose that you have a large number of data points (examples), and you wish to group them into classes based on how similar they are to each other. For example, each data point might represent a celestial star, giving its temperature, size, and spectral characteristics. Or, each data point might represent a fragment of recorded speech. Grouping these speech fragments appropriately might reveal the set of accents of the fragments. Once a grouping of the training data points is found, new data can be placed into an appropriate group, facilitating star-type recognition or speech recognition.

<a id="b1"></a>

These situations, along with many others, fall under the umbrella of clustering. The input to a <strong><em>clustering</em></strong> problem is a set of <em>n</em> examples (objects) and an integer <em>k</em>, with the goal of dividing the examples into at most <em>k</em> disjoint clusters such that the examples in each cluster are similar to each other. The clustering problem has several variations. For example, the integer <em>k</em> might not be given, but instead arises out of the clustering procedure. In this section we presume that <em>k</em> is given.

<a id="b2"></a>

### Feature vectors and similarity

<a id="b3"></a>

Let’s formally define the clustering problem. The input is a set of <em>n</em> <strong><em>examples</em></strong>. Each example has a set of <strong><em>attributes</em></strong> in common with all other examples, though the attribute values may vary among examples. For example, the clustering problem shown in [Figure 33.1](clrs-33-1.md#b10) clusters <em>n</em> = 49 examples—48 state capitals plus the District of Columbia—into <em>k</em> = 4 clusters. Each example has two attributes: the latitude and longitude of the capital. In a given clustering problem, each example has <em>d</em> attributes, with an example <strong>x</strong> specified by a <em>d</em>-dimensional <strong><em>feature vector</em></strong>

<a id="b4"></a>

$$
\mathbf{x} = (x_{1},\allowbreak  x_{2},\allowbreak  \ldots ,\allowbreak  x_{d}).
$$

<a id="b5"></a>

Here, <em>x</em><sub><em>a</em></sub> for <em>a</em> = 1, 2, …, <em>d</em> is a real number giving the value of attribute <em>a</em> for example <strong>x</strong>. We call <strong>x</strong> the <strong><em>point</em></strong> in ℝ<sup><em>d</em></sup> representing the example. For the example in [Figure 33.1](clrs-33-1.md#b10), each capital <strong>x</strong> has its latitude in <em>x</em><sub>1</sub> and its longitude in <em>x</em><sub>2</sub>.

<a id="b6"></a>

In order to cluster similar points together, we need to define similarity. Instead, let’s define the opposite: the <strong><em>dissimilarity</em></strong> Δ(<strong>x</strong>, <strong>y</strong>) of points <strong>x</strong> and <strong>y</strong> is the squared Euclidean distance between them:

<a id="b7"></a>

$$
\begin{aligned}\Delta(\mathbf x,\mathbf y)&=\lVert\mathbf x-\mathbf y\rVert^2\\&=\sum_{a=1}^d(x_a-y_a)^2.\end{aligned}\tag{33.1}
$$

<a id="b8"></a>

Of course, for Δ(<strong>x</strong>, <strong>y</strong>) to be well defined, all attribute values must be present. If any are missing, then you might just ignore that example, or you could fill in a missing attribute value with the median value for that attribute.

<a id="b9"></a>

The attribute values are often “messy” in other ways, so that some “data cleaning” is necessary before the clustering algorithm is run. For example, the scale of attribute values can vary widely across attributes. In the example of [Figure 33.1](clrs-33-1.md#b10), the scales of the two attributes vary by a factor of 2, since latitude ranges from −90 to +90 degrees but longitude ranges from −180 to +180 degrees. You can imagine other scenarios where the differences in scales are even greater. If the examples contain information about students, one attribute might be grade-point average but another might be family income. Therefore, the attribute values are usually scaled or normalized, so that no single attribute can dominate the others when computing dissimilarities. One way to do so is by scaling attribute values with a linear transform so that the minimum value becomes 0 and the maximum value becomes 1. If the attribute values are binary values, then no scaling may be needed. Another option is scaling so that the values for each attribute have mean 0 and unit variance. Sometimes it makes sense to choose the same scaling rule for several related attributes (for example, if they are lengths measured to the same scale).

<a id="b10"></a>

![Figure 33.1 The iterations of Lloyd’s procedure when clustering the capitals of the low…](../../assets/clrs/i18828.jpg)

**Data from the figure**

Sum of squared distances for capital clusters

| Panel | Iteration | <em>f</em> |
| --- | --- | --- |
| (a) | Initial | 3659.13 |
| (b) | 1 | 2129.76 |
| (c) | 2 | 1788.67 |
| (d) | 3 | 1694.64 |
| (e) | 4 | 1661.55 |
| (f) | 5 | 1644.05 |
| (g) | 6 | 1625.42 |
| (h) | 7 | 1565.79 |
| (i) | 8 | 1494.49 |
| (j) | 9 | 1406.74 |
| (k) | 10 | 1395.73 |
| (l) | 11 | 1395.73 |

<a id="b11"></a>

<strong>[Figure 33.1](clrs-33-1.md#b10)</strong> The iterations of Lloyd’s procedure when clustering the capitals of the lower 48 states and the District of Columbia into <em>k</em> = 4 clusters. Each capital has two attributes: latitude and longitude. Each iteration reduces the value <em>f</em>, measuring the sum of squares of distances of all capitals to their cluster centers, until the value of <em>f</em> does not change. <strong>(a)</strong> The initial four clusters, with the capitals of Arkansas, Kansas, Louisiana, and Tennessee chosen as centers. <strong>(b)– (k)</strong> Iterations of Lloyd’s procedure. <strong>(l)</strong> The 11th iteration results in the same value of <em>f</em> as the 10th iteration in part (k), and so the procedure terminates.

<a id="b12"></a>

Also, the choice of dissimilarity measure is somewhat arbitrary. The use of the sum of squared differences as in equation (33.1) is not required, but it is a conventional choice and mathematically convenient. For the example of [Figure 33.1](clrs-33-1.md#b10), you might use the actual distance between capitals rather than equation (33.1).

<a id="b13"></a>

### Clusterings

<a id="b14"></a>

With the notion of similarity (actually, <em>dis</em>similarity) defined, let’s see how to define clusters of similar points. Let <em>S</em> denote the given set of <em>n</em> points in ℝ<sup><em>d</em></sup>. In some applications the points are not necessarily distinct, so that <em>S</em> is a multiset rather than a set.

<a id="b15"></a>

Because the goal is to create <em>k</em> clusters, we define a <strong><em>k-clustering</em></strong> of <em>S</em> as a decomposition of <em>S</em> into a sequence 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 of <em>k</em> disjoint subsets, or <strong><em>clusters</em></strong>, so that

<a id="b16"></a>

$$
S=S^{(1)}\cup S^{(2)}\cup\cdots\cup S^{(k)}.
$$

<a id="b17"></a>

A cluster may be empty, for example if <em>k</em> &gt; 1 but all of the points in <em>S</em> have the same attribute values.

<a id="b18"></a>

There are many ways to define a <em>k</em>-clustering of <em>S</em> and many ways to evaluate the quality of a given <em>k</em>-clustering. We consider here only <em>k</em>-clusterings of <em>S</em> that are defined by a sequence <em>C</em> of <em>k</em> <strong><em>centers</em></strong>

<a id="b19"></a>

$$
C = \langle \mathbf{c}^{\mathbf{(1)}},\allowbreak  \mathbf{c}^{\mathbf{(2)}},\allowbreak  \ldots ,\allowbreak  \mathbf{c}^{\mathbf{(k)}}\rangle ,\allowbreak
$$

<a id="b20"></a>

where each center is a point in ℝ<sup><em>d</em></sup>, and the <strong><em>nearest-center rule</em></strong> says that a point <strong>x</strong> may belong to cluster <em>S</em><sup>(ℓ)</sup> if the center of no other cluster is closer to <strong>x</strong> than the center <strong>c</strong><sup><strong>(ℓ)</strong></sup> of <em>S</em><sup>(ℓ)</sup>:

<a id="b21"></a>

<strong>x</strong> ∈ <em>S</em><sup>(ℓ)</sup> only if Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(ℓ)</strong></sup>) = min {Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(<em>j</em>)</strong></sup>): 1 ≤ <em>j</em> ≤ <em>k</em>}.

<a id="b22"></a>

A center can be anywhere, and not necessarily a point in <em>S</em>.

<a id="b23"></a>

Ties are possible and must be broken so that each point lies in exactly one cluster. In general, ties may be broken arbitrarily, although we’ll need the property that we never change which cluster a point <strong>x</strong> is assigned to unless the distance from <strong>x</strong> to its new cluster center is <em>strictly smaller</em> than the distance from <strong>x</strong> to its old cluster center. That is, if the current cluster has a center that is one of the closest cluster centers to <strong>x</strong>, then don’t change which cluster <strong>x</strong> is assigned to.

<a id="b24"></a>

The <strong><em>k-means problem</em></strong> is then the following: given a set <em>S</em> of <em>n</em> points and a positive integer <em>k</em>, find a sequence <strong><em>C</em></strong> = 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉 of <em>k</em> center points minimizing the sum <em>f</em>(<em>S</em>, <em>C</em>) of the squared distance from each point to its nearest center, where

<a id="b25"></a>

$$
\begin{aligned}f(S,C)&=\sum_{\mathbf x\in S}\min\{\Delta(\mathbf x,\mathbf c^{(j)}):1\le j\le k\}\\&=\sum_{\ell=1}^k\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)}).\end{aligned}\tag{33.2}
$$

<a id="b26"></a>

In the second line, the <em>k</em>-clustering 〈<em>S</em><sup>(1)</sup>,<em>S</em><sup>(2)</sup>,…,<em>S</em><sup>(<em>k</em>)</sup>〉 is defined by the centers <strong><em>C</em></strong> and the nearest-center rule. See [Exercise 33.1-1](clrs-33-1.md#b73) for an alternative formulation based on pairwise interpoint distances.

<a id="b27"></a>

Is there a polynomial-time algorithm for the <em>k</em>-means problem? Probably not, because it is NP-hard [\[310\]](clrs-bibliography-301.md#b9). As we’ll see in [Chapter 34](clrs-34.md), NP-hard problems have no known polynomial-time algorithm, but nobody has ever proven that polynomial-time algorithms for NP-hard problems cannot exist. Although we know of no polynomial-time algorithm that finds the global minimum over all clusterings (according to equation (33.2)), we <em>can</em> find a local minimum.

<a id="b28"></a>

Lloyd [\[304\]](clrs-bibliography-301.md#b3) proposed a simple procedure that finds a sequence <strong><em>C</em></strong> of <em>k</em> centers that yields a local minimum of <em>f</em>(<strong><em>S</em></strong>, <strong><em>C</em></strong>). A local minimum in the <em>k</em>-means problem satisfies two simple properties: each cluster has an optimal center (defined below), and each point is assigned to the cluster (or one of the clusters) with the closest center. Lloyd’s procedure finds a good clustering—possibly optimal—that satisfies these two properties. These properties are necessary, but not sufficient, for optimality.

<a id="b29"></a>

### Optimal center for a given cluster

<a id="b30"></a>

In an optimal solution to the <em>k</em>-means problem, each center point must be the <strong><em>centroid</em></strong>, or <strong><em>mean</em></strong>, of the points in its cluster. The centroid is a <em>d</em>-dimensional point, where the value in each dimension is the mean of the values of all the points in the cluster in that dimension (that is, the mean of the corresponding attribute values in the cluster). That is, if <strong>c</strong><sup><strong>(ℓ)</strong></sup> is the centroid for cluster <em>S</em><sup>(ℓ)</sup>, then for attributes <em>a</em> = 1, 2, …, <em>d</em>, we have

<a id="b31"></a>

$$
c_a^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}x_a.
$$

<a id="b32"></a>

Over all attributes, we write

<a id="b33"></a>

$$
\mathbf c^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}\mathbf x.\tag{33.3}
$$

<a id="b34"></a>

> <strong><em>Theorem 33.1</em></strong>

<a id="b35"></a>

Given a nonempty cluster <em>S</em><sup>(ℓ)</sup>, its centroid (or mean) is the unique choice for the cluster center <strong>c</strong><sup><strong>(ℓ)</strong></sup> ∈ ℝ<sup><em>d</em></sup> that minimizes

<a id="b36"></a>

$$
\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)}).
$$

<a id="b37"></a>

<strong><em>Proof</em></strong> We wish to minimize, by choosing <strong>c</strong><sup><strong>(ℓ)</strong></sup> ∈ ℝ<sup><em>d</em></sup>, the sum

<a id="b38"></a>

$$
\begin{aligned}\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)})&=\sum_{\mathbf x\in S^{(\ell)}}\sum_{a=1}^d(x_a-c_a^{(\ell)})^2\\&=\sum_{a=1}^d\left(\sum_{\mathbf x\in S^{(\ell)}}x_a^2-2\left(\sum_{\mathbf x\in S^{(\ell)}}x_a\right)c_a^{(\ell)}+|S^{(\ell)}|(c_a^{(\ell)})^2\right).\end{aligned}
$$

<a id="b39"></a>

For each attribute <em>a</em>, the term summed is a convex quadratic function in c<sub>a</sub><sup>(ℓ)</sup>. To minimize this function, take its derivative with respect to c<sub>a</sub><sup>(ℓ)</sup> and set it to 0:

<a id="b40"></a>

$$
-2\sum_{\mathbf x\in S^{(\ell)}}x_a+2|S^{(\ell)}|c_a^{(\ell)}=0
$$

<a id="b41"></a>

or, equivalently,

<a id="b42"></a>

$$
c_a^{(\ell)}=\frac1{|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}x_a.
$$

<a id="b43"></a>

Since the minimum is obtained uniquely when each coordinate of c<sub>a</sub><sup>(ℓ)</sup> is the average of the corresponding coordinate for <strong>x</strong> ∈ <em>S</em><sup>(ℓ)</sup>, the overall minimum is obtained when <strong>c</strong><sup><strong>(ℓ)</strong></sup> is the centroid of the points <strong>x</strong>, as in equation (33.3). ▪

<a id="b44"></a>

### Optimal clusters for given centers

<a id="b45"></a>

The following theorem shows that the nearest-center rule—assigning each point <strong>x</strong> to one of the clusters whose center is nearest to <strong>x</strong>—yields an optimal solution to the <em>k</em>-means problem.

<a id="b46"></a>

> <strong><em>Theorem 33.2</em></strong>

<a id="b47"></a>

Given a set <em>S</em> of <em>n</em> points and a sequence 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉 of <em>k</em> centers, a clustering 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 minimizes

<a id="b48"></a>

$$
\sum_{\ell=1}^k\sum_{\mathbf x\in S^{(\ell)}}\Delta(\mathbf x,\mathbf c^{(\ell)})\tag{33.4}
$$

<a id="b49"></a>

if and only if it assigns each point <strong>x</strong> ∈ <em>S</em> to a cluster <em>S</em><sup>(ℓ)</sup> that minimizes Δ(<strong>x</strong>, <strong>c</strong><sup><strong>(ℓ)</strong></sup>).

<a id="b50"></a>

<strong><em>Proof</em></strong> The proof is straightforward: each point <strong>x</strong> ∈ <em>S</em> contributes exactly once to the sum (33.4), and choosing to put <strong>x</strong> in a cluster whose center is nearest minimizes the contribution from <strong>x</strong>. ▪

<a id="b51"></a>

### Lloyd’s procedure

<a id="b52"></a>

Lloyd’s procedure just iterates two operations—assigning points to clusters based on the nearest-center rule, followed by recomputing the centers of clusters to be their centroids—until the results converge. Here is Lloyd’s procedure:

<a id="b53"></a>

<strong>Input:</strong> A set <em>S</em> of points in ℝ<sup><em>d</em></sup>, and a positive integer <em>k</em>.

<a id="b54"></a>

<strong>Output:</strong> A <em>k</em>-clustering 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 of <em>S</em> with a sequence of centers 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉.

<a id="b55"></a>

1\. <strong>Initialize centers:</strong> Generate an initial sequence 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉 of <em>k</em> centers by picking <em>k</em> points independently from <em>S</em> at random. (If the points are not necessarily distinct, see [Exercise 33.1-3](clrs-33-1.md#b76).) Assign all points to cluster <em>S</em><sup>(1)</sup> to begin.

<a id="b56"></a>

2\. <strong>Assign points to clusters:</strong> Use the nearest-center rule to define the clustering 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉. That is, assign each point <strong>x</strong> ∈ <em>S</em> to a cluster <em>S</em><sup>(ℓ)</sup> having a nearest center (breaking ties arbitrarily, but not changing the assignment for a point <strong>x</strong> unless the new cluster center is strictly closer to <strong>x</strong> than the old one).

<a id="b57"></a>

3\. <strong>Stop if no change:</strong> If step 2 did not change the assignments of any points to clusters, then stop and return the clustering 〈<em>S</em><sup>(1)</sup>, <em>S</em><sup>(2)</sup>, …, <em>S</em><sup>(<em>k</em>)</sup>〉 and the associated centers 〈<strong>c</strong><sup><strong>(1)</strong></sup>, <strong>c</strong><sup><strong>(2)</strong></sup>, …, <strong>c</strong><sup><strong>(<em>k</em>)</strong></sup>〉. Otherwise, go to step 4.

<a id="b58"></a>

4\. <strong>Recompute centers as centroids:</strong> For ℓ = 1, 2, …, <em>k</em>, compute the center <strong>c</strong><sup><strong>(ℓ)</strong></sup> of cluster <em>S</em><sup>(ℓ)</sup> as the centroid of the points in <em>S</em><sup>(ℓ)</sup>. (If <em>S</em><sup>(ℓ)</sup> is empty, let <strong>c</strong><sup><strong>(ℓ)</strong></sup> be the zero vector.) Then go to step 2.

<a id="b59"></a>

It is possible for some of the clusters returned to be empty, particularly if many of the input points are identical.

<a id="b60"></a>

Lloyd’s procedure always terminates. By [Theorem 33.1](clrs-33-1.md#b34), recomputing the centers of each cluster as the cluster centroid cannot increase <em>f</em>(<em>S</em>, <em>C</em>). Lloyd’s procedure ensures that a point is reassigned to a different cluster only when such an operation strictly decreases <em>f</em>(<em>S</em>, <em>C</em>). Thus each iteration of Lloyd’s procedure, except the last iteration, must strictly decrease <em>f</em>(<em>S</em>, <em>C</em>). Since there are only a finite number of possible <em>k</em>-clusterings of <em>S</em> (at most <em>k</em><sup><em>n</em></sup>), the procedure must terminate. Furthermore, once one iteration of Lloyd’s procedure yields no decrease in <em>f</em>, further iterations would not change anything, and the procedure can stop at this locally optimum assignment of points to clusters.

<a id="b61"></a>

If Lloyd’s procedure really required <em>k</em><sup><em>n</em></sup> iterations, it would be impractical. In practice, it sometimes suffices to terminate the procedure when the percentage decrease in <em>f</em>(<em>S</em>, <em>C</em>) in the latest iteration falls below a predetermined threshold. Because Lloyd’s procedure is guaranteed to find only a locally optimal clustering, one approach to finding a good clustering is to run Lloyd’s procedure many times with different randomly chosen initial centers, taking the best result.

<a id="b62"></a>

The running time of Lloyd’s procedure is proportional to the number <em>T</em> of iterations. In one iteration, assigning points to clusters based on the nearest-center rule requires <em>O</em>(<em>dkn</em>) time, and recomputing new centers for each cluster requires <em>O</em>(<em>dn</em>) time (because each point is in one cluster). The overall running time of the <em>k</em>-means procedure is thus <em>O</em>(<em>Tdkn</em>).

<a id="b63"></a>

Lloyd’s algorithm illustrates an approach common to many machine-learning algorithms:

<a id="b64"></a>

- First, define a hypothesis space in terms an appropriate sequence <em>θ</em> of parameters, so that each <em>θ</em> is associated with a specific hypothesis <em>h</em><sub><em>θ</em></sub>. (For the <em>k</em>-means problem, <em>θ</em> is a <em>dk</em>-dimensional vector, equivalent to <em>C</em>, containing the <em>d</em>-dimensional center of each of the <em>k</em> clusters, and <em>h</em><sub><em>θ</em></sub> is the hypothesis that each data point <strong>x</strong> should be grouped with a cluster having a center closest to <strong>x</strong>.)

<a id="b65"></a>

- Second, define a measure <em>f</em>(<em>E</em>, <em>θ</em>) describing how poorly hypothesis <em>h</em><sub><em>θ</em></sub> fits the given training data <em>E</em>. Smaller values of <em>f</em>(<em>E</em>, <em>θ</em>) are better, and a (locally) optimal solution (locally) minimizes <em>f</em>(<em>E</em>, <em>θ</em>). (For the <em>k</em>-means problem, <em>f</em>(<em>E</em>, <em>θ</em>) is just <em>f</em>(<em>S</em>, <em>C</em>).)

<a id="b66"></a>

- Third, given a set of training data <em>E</em>, use a suitable optimization procedure to find a value of <em>θ</em><sup>\*</sup> that minimizes <em>f</em>(<em>E</em>, <em>θ</em><sup>\*</sup>), at least locally. (For the <em>k</em>-means problem, this value of <em>θ</em><sup>\*</sup> is the sequence <em>C</em> of <em>k</em> center points returned by Lloyd’s algorithm.)

<a id="b67"></a>

- Return <em>θ</em><sup>\*</sup> as the answer.

<a id="b68"></a>

In this framework, we see that optimization becomes a powerful tool for machine learning. Using optimization in this way is flexible. For example, <strong><em>regularization</em></strong> terms can be incorporated in the function to be minimized, in order to penalize hypotheses that are “too complicated” and that “overfit” the training data. (Regularization is a complex topic that isn’t pursued further here.)

<a id="b69"></a>

### Examples

<a id="b70"></a>

[Figure 33.1](clrs-33-1.md#b10) demonstrates Lloyd’s procedure on a set of <em>n</em> = 49 cities: 48 U.S. state capitals and the District of Columbia. Each city has <em>d</em> = 2 dimensions: latitude and longitude. The initial clustering in part (a) of the figure has the initial cluster centers arbitrarily chosen as the capitals of Arkansas, Kansas, Louisiana, and Tennessee. As the procedure iterates, the value of the function <em>f</em> decreases, until the 11th iteration in part (l), where it remains the same as in the 10th iteration in part (k). Lloyd’s procedure then terminates with the clusters shown in part (l).

<a id="b71"></a>

As [Figure 33.2](clrs-33-1.md#b78) shows, Lloyd’s procedure can also apply to “vector quantization.” Here, the goal is to reduce the number of distinct colors required to represent a photograph, thereby allowing the photograph to be greatly compressed (albeit in a lossy manner). In part (a) of the figure, an original photograph 700 pixels wide and 500 pixels high uses 24 bits (three bytes) per pixel to encode a triple of red, green, and blue (RGB) primary color intensities. Parts (b)–(e) of the figure show the results of using Lloyd’s procedure to compress the picture from a initial space of 2<sup>24</sup> possible values per pixel to a space of only <em>k</em> = 4, <em>k</em> = 16, <em>k</em> = 64, or <em>k</em> = 256 possible values per pixel; these <em>k</em> values are the cluster centers. The photograph can then be represented with only 2, 4, 6, or 8 bits per pixel, respectively, instead of the 24-bits per pixel needed by the initial photograph. An auxiliary table, the “palette,” accompanies the compressed image; it holds the <em>k</em> 24-bit cluster centers and is used to map each pixel value to its 24-bit cluster center when the photo is decompressed.

<a id="b72"></a>

### Exercises

<a id="b73"></a>

<strong>33.1-1</strong> Show that the objective function <em>f</em>(<em>S</em>, <em>C</em>) of equation (33.2) may be alternatively written as

<a id="b74"></a>

$$
f(S,C)=\sum_{\ell=1}^k\frac1{2|S^{(\ell)}|}\sum_{\mathbf x\in S^{(\ell)}}\sum_{\mathbf y\in S^{(\ell)}:\mathbf x\ne\mathbf y}\Delta(\mathbf x,\mathbf y).
$$

<a id="b75"></a>

<strong>33.1-2</strong> Give an example in the plane with <em>n</em> = 4 points and <em>k</em> = 2 clusters where an iteration of Lloyd’s procedure does not improve <em>f</em>(<em>S</em>, <em>C</em>), yet the <em>k</em>-clustering is not optimal.

<a id="b76"></a>

<strong>33.1-3</strong> When the input to Lloyd’s procedure contains many repeated points, a different initialization procedure might be used. Describe a way to pick a number of centers at random that maximizes the number of distinct centers picked. (<em>Hint:</em> See [Exercise 5.3-5](clrs-5-3.md#b38).)

<a id="b77"></a>

<strong>33.1-4</strong> Show how to find an optimal <em>k</em>-clustering in polynomial time when there is just one attribute (<em>d</em> = 1).

<a id="b78"></a>

![Figure 33.2 Using Lloyd’s procedure for vector quantization to compress a photo by usin…](../../assets/clrs/i18864.jpg)

**Data from the figure**

Color quantization results

| Panel | <em>k</em> | <em>f</em> | Iterations |
| --- | --- | --- | --- |
| (b) | 4 | 1.29 × 10<sup>9</sup> | 31 |
| (c) | 16 | 3.31 × 10<sup>8</sup> | 36 |
| (d) | 64 | 5.50 × 10<sup>7</sup> | 59 |
| (e) | 256 | 1.52 × 10<sup>7</sup> | 104 |

<a id="b79"></a>

<strong>[Figure 33.2](clrs-33-1.md#b78)</strong> Using Lloyd’s procedure for vector quantization to compress a photo by using fewer colors. <strong>(a)</strong> The original photo has 350,000 pixels (700 × 500), each a 24-bit RGB (red/blue/green) triple of 8-bit values; these pixels (colors) are the “points” to be clustered. Points repeat, so there are only 79,083 distinct colors (less than 2<sup>24</sup>). After compression, only <em>k</em> distinct colors are used, so each pixel is represented by only ⌈lg <em>k</em>⌉ bits instead of 24. A “palette” maps these values back to 24-bit RGB values (the cluster centers). <strong>(b)–(e)</strong> The same photo with <em>k</em> = 4, 16, 64, and 256 colors. (Photo from standuppaddle, pixabay.com.)
