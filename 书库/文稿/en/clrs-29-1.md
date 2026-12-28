# 29.1 Linear programming formulations and algorithms

Source pages 1101–1110 · [中文](../zh/clrs-29-1.md) · [目录](../目录.md)

参校 · 中文第 3 版 · 29.1 标准型和松弛型 · 第 513 页

<a id="b0"></a>

Linear programs take a particular form, which we will examine in this section. Multiple algorithms have been developed to solve linear programs. Some run in polynomial time, some do not, but they are all too complicated to show here. Instead, we will give an example that demonstrates some ideas behind the simplex algorithm, which is currently the most commonly deployed solution method.

<a id="b1"></a>

### General linear programs

<a id="b2"></a>

In the general linear-programming problem, we wish to optimize a linear function subject to a set of linear inequalities. Given a set of real numbers <em>a</em><sub>1</sub>, <em>a</em><sub>2</sub>, … , <em>a</em><sub><em>n</em></sub> and a set of variables <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>, we define a <strong><em>linear function</em></strong> <em>f</em> on those variables by

<a id="b3"></a>

$$
f(x_1,x_2,\ldots,x_n)=a_1x_1+a_2x_2+\cdots+a_nx_n=\sum_{j=1}^n a_j x_j.
$$

<a id="b4"></a>

If <em>b</em> is a real number and <em>f</em> is a linear function, then the equation

<a id="b5"></a>

<em>f</em>(<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>) = <em>b</em>

<a id="b6"></a>

is a <strong><em>linear equality</em></strong> and the inequalities

<a id="b7"></a>

$f(x_1,x_2,\ldots,x_n)\le b\quad\text{and}\quad f(x_1,x_2,\ldots,x_n)\ge b$

<a id="b8"></a>

are <strong><em>linear inequalities</em></strong>. We use the general term <strong><em>linear constraints</em></strong> to denote either linear equalities or linear inequalities. Linear programming does not allow strict inequalities. Formally, a <strong><em>linear-programming problem</em></strong> is the problem of either minimizing or maximizing a linear function subject to a finite set of linear constraints. If minimizing, we call the linear program a <strong><em>minimization linear program</em></strong>, and if maximizing, we call the linear program a <strong><em>maximization linear program</em></strong>.

<a id="b9"></a>

In order to discuss linear-programming algorithms and properties, it will be helpful to use a standard notation for the input. By convention, a maximization linear program takes as input <em>n</em> real numbers <em>c</em><sub>1</sub>, <em>c</em><sub>2</sub>, … , <em>c</em><sub><em>n</em></sub>; <em>m</em> real numbers <em>b</em><sub>1</sub>, <em>b</em><sub>2</sub>, … , <em>b</em><sub><em>m</em></sub>; and <em>mn</em> real numbers <em>a</em><sub><em>ij</em></sub> for <em>i</em> = 1, 2, … , <em>m</em> and <em>j</em> = 1, 2, … , <em>n</em>.

<a id="b10"></a>

The goal is to find <em>n</em> real numbers <em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub> that

<a id="b11"></a>

$$
\text{maximize}\quad\sum_{j=1}^n c_j x_j\tag{29.11}
$$

<a id="b12"></a>

subject to

<a id="b13"></a>

$$
\begin{aligned}\sum_{j=1}^n a_{ij}x_j&\le b_i&&\text{for }i=1,2,\ldots,m&&\quad(29.12)\\x_j&\ge0&&\text{for }j=1,2,\ldots,n.&&\quad(29.13)\end{aligned}
$$

<a id="b14"></a>

We call expression (29.11) the <strong><em>objective function</em></strong> and the <em>n</em> + <em>m</em> inequalities in lines (29.12) and (29.13) the <strong><em>constraints</em></strong>. The <em>n</em> constraints in line (29.13) are the <strong><em>nonnegativity constraints</em></strong>. It can sometimes be more convenient to express a linear program in a more compact form. If we create an <em>m</em> × <em>n</em> matrix <em>A</em> = (<em>a</em><sub><em>ij</em></sub>), an <em>m</em>-vector <em>b</em> = (<em>b</em><sub><em>i</em></sub>), an <em>n</em>-vector <em>c</em> = (<em>c</em><sub><em>j</em></sub>), and an <em>n</em>-vector <em>x</em> = (<em>x</em><sub><em>j</em></sub>), then we can rewrite the linear program defined in (29.11)–(29.13) as

<a id="b15"></a>

maximize c<sup>T</sup>x  (29.14)

<a id="b16"></a>

subject to

<a id="b17"></a>

Ax ≤ b  (29.15)<br>x ≥ 0.  (29.16)

<a id="b18"></a>

In line (29.14), <em>c</em><sup>T</sup><em>x</em> is the inner product of two <em>n</em>-vectors. In inequality (29.15), <em>Ax</em> is the <em>m</em>-vector that is the product of an <em>m</em> × <em>n</em> matrix and an <em>n</em>-vector, and in inequality (29.16), <em>x</em> ≥ 0 means that each entry of the vector <em>x</em> must be nonnegative. We call this representation the <strong><em>standard form</em></strong> for a linear program, and we adopt the convention that <em>A</em>, <em>b</em>, and <em>c</em> always have the dimensions given above.

<a id="b19"></a>

The standard form above may not naturally correspond to real-life situations you are trying to model. For example, you might have equality constraints or variables that can take on negative values. [Exercises 29.1-6](clrs-29-1.md#b57) and [29.1-7](clrs-29-1.md#b60) ask you to show how to convert any linear program into this standard form.

<a id="b20"></a>

We now introduce terminology to describe solutions to linear programs. We denote a particular setting of the values in a variable, say <em>x</em>, by putting a bar over the variable name: <span style="text-decoration:overline"><em>x</em></span>. If <span style="text-decoration:overline"><em>x</em></span> satisfies all the constraints, then it is a <strong><em>feasible solution</em></strong>, but if it fails to satisfy at least one constraint, then it is an <strong><em>infeasible solution</em></strong>. We say that a solution <span style="text-decoration:overline"><em>x</em></span> has <strong><em>objective value</em></strong> <em>c</em><sup>T</sup><span style="text-decoration:overline"><em>x</em></span>. A feasible solution <span style="text-decoration:overline"><em>x</em></span> whose objective value is maximum over all feasible solutions is an <strong><em>optimal solution</em></strong>, and we call its objective value <em>c</em><sup>T</sup><span style="text-decoration:overline"><em>x</em></span> the <strong><em>optimal objective value</em></strong>. If a linear program has no feasible solutions, we say that the linear program is <strong><em>infeasible</em></strong>, and otherwise, it is <strong><em>feasible</em></strong>. The set of points that satisfy all the constraints is the <strong><em>feasible region</em></strong>. If a linear program has some feasible solutions but does not have a finite optimal objective value, then the feasible region is <strong><em>unbounded</em></strong> and so is the linear program. [Exercise 29.1-5](clrs-29-1.md#b56) asks you to show that a linear program can have a finite optimal objective value even if the feasible region is unbounded.

<a id="b21"></a>

One of the reasons for the power and popularity of linear programming is that linear programs can, in general, be solved efficiently. There are two classes of algorithms, known as ellipsoid algorithms and interior-point algorithms, that solve linear programs in polynomial time. In addition, the simplex algorithm is widely used. Although it does not run in polynomial time in the worst case, it tends to perform well in practice.

<a id="b22"></a>

We will not give a detailed algorithm for linear programming, but will discuss a few important ideas. First, we will give an example of using a geometric procedure to solve a two-variable linear program. Although this example does not immediately generalize to an efficient algorithm for larger problems, it introduces some important concepts for linear programming and for optimization in general.

<a id="b23"></a>

### A two-variable linear program

<a id="b24"></a>

Let us first consider the following linear program with two variables:

<a id="b25"></a>

maximize x<sub>1</sub> + x<sub>2</sub>  (29.17)

<a id="b26"></a>

subject to

<a id="b27"></a>

4x<sub>1</sub> − x<sub>2</sub> ≤ 8  (29.18)<br>2x<sub>1</sub> + x<sub>2</sub> ≤ 10  (29.19)<br>5x<sub>1</sub> − 2x<sub>2</sub> ≥ −2  (29.20)<br>x<sub>1</sub>, x<sub>2</sub> ≥ 0.  (29.21)

<a id="b28"></a>

[Figure 29.2](clrs-29-1.md#b30)(a) graphs the constraints in the (<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>)-Cartesian coordinate system. The feasible region in the two-dimensional space (highlighted in blue in the figure) is convex.[<sup>1</sup>](clrs-29-notes.md#b6) Conceptually, you could evaluate the objective function <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> at each point in the feasible region, and then identify a point that has the maximum objective value as an optimal solution. For this example (and for most linear programs), however, the feasible region contains an infinite number of points, and so to solve this linear program, you need an efficient way to find a point that achieves the maximum objective value without explicitly evaluating the objective function at every point in the feasible region.

<a id="b29"></a>

In two dimensions, you can optimize via a graphical procedure. The set of points for which <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = <em>z</em>, for any <em>z</em>, is a line with a slope of −1. Plotting <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = 0 produces the line with slope −1 through the origin, as in [Figure 29.2](clrs-29-1.md#b30)(b). The intersection of this line and the feasible region is the set of feasible solutions that have an objective value of 0. In this case, that intersection of the line with the feasible region is the single point (0, 0). More generally, for any value <em>z</em>, the intersection of the line <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = <em>z</em> and the feasible region is the set of feasible solutions that have objective value <em>z</em>. [Figure 29.2](clrs-29-1.md#b30)(b) shows the lines <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = 0, <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = 4, and <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = 8. Because the feasible region in [Figure 29.2](clrs-29-1.md#b30) is bounded, there must be some maximum value <em>z</em> for which the intersection of the line <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = <em>z</em> and the feasible region is nonempty. Any point in the feasible region that maximizes <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> is an optimal solution to the linear program, which in this case is the vertex of the feasible region at <em>x</em><sub>1</sub> = 2 and <em>x</em><sub>2</sub> = 6, with objective value 8.

<a id="b30"></a>

![Figure 29.2 (a) The linear program given in (29.18)–(29.21). Each constraint is represe…](../../assets/clrs/i16388.jpg)

<a id="b31"></a>

<strong>[Figure 29.2](clrs-29-1.md#b30) (a)</strong> The linear program given in (29.18)–(29.21). Each constraint is represented by a line and a direction. The intersection of the constraints, which is the feasible region, is highlighted in blue. <strong>(b)</strong> The red lines show, respectively, the points for which the objective value is 0, 4, and 8. The optimal solution to the linear program is <em>x</em><sub>1</sub> = 2 and <em>x</em><sub>2</sub> = 6 with objective value 8.

<a id="b32"></a>

It is no accident that an optimal solution to the linear program occurs at a vertex of the feasible region. The maximum value of <em>z</em> for which the line <em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = <em>z</em> intersects the feasible region must be on the boundary of the feasible region, and thus the intersection of this line with the boundary of the feasible region is either a single vertex or a line segment. If the intersection is a single vertex, then there is just one optimal solution, and it is that vertex. If the intersection is a line segment, every point on that line segment must have the same objective value. In particular, both endpoints of the line segment are optimal solutions. Since each endpoint of a line segment is a vertex, there is an optimal solution at a vertex in this case as well.

<a id="b33"></a>

Although you cannot easily graph linear programs with more than two variables, the same intuition holds. If you have three variables, then each constraint corresponds to a half-space in three-dimensional space. The intersection of these half-spaces forms the feasible region. The set of points for which the objective function obtains a given value <em>z</em> is now a plane (assuming no degenerate conditions). If all coefficients of the objective function are nonnegative, and if the origin is a feasible solution to the linear program, then as you move this plane away from the origin, in a direction normal to the objective function, you find points of increasing objective value. (If the origin is not feasible or if some coefficients in the objective function are negative, the intuitive picture becomes slightly more complicated.) As in two dimensions, because the feasible region is convex, the set of points that achieve the optimal objective value must include a vertex of the feasible region. Similarly, if you have <em>n</em> variables, each constraint defines a half-space in <em>n</em>-dimensional space. We call the feasible region formed by the intersection of these half-spaces a <strong><em>simplex</em></strong>. The objective function is now a hyperplane and, because of convexity, an optimal solution still occurs at a vertex of the simplex. Any algorithm for linear programming must also identify linear programs that have no solutions, as well as linear programs that have no finite optimal solution.

<a id="b34"></a>

The <strong><em>simplex algorithm</em></strong> takes as input a linear program and returns an optimal solution. It starts at some vertex of the simplex and performs a sequence of iterations. In each iteration, it moves along an edge of the simplex from a current vertex to a neighboring vertex whose objective value is no smaller than that of the current vertex (and usually is larger.) The simplex algorithm terminates when it reaches a local maximum, which is a vertex from which all neighboring vertices have a smaller objective value. Because the feasible region is convex and the objective function is linear, this local optimum is actually a global optimum. In [Section 29.3](clrs-29-3.md), we’ll see an important concept called “duality,” which we’ll use to prove that the solution returned by the simplex algorithm is indeed optimal.

<a id="b35"></a>

The simplex algorithm, when implemented carefully, often solves general linear programs quickly in practice. With some carefully contrived inputs, however, the simplex algorithm can require exponential time. The first polynomial-time algorithm for linear programming was the <strong><em>ellipsoid algorithm</em></strong>, which runs slowly in practice. A second class of polynomial-time algorithms are known as <strong><em>interior-point methods</em></strong>. In contrast to the simplex algorithm, which moves along the exterior of the feasible region and maintains a feasible solution that is a vertex of the simplex at each iteration, these algorithms move through the interior of the feasible region. The intermediate solutions, while feasible, are not necessarily vertices of the simplex, but the final solution is a vertex. For large inputs, interior-point algorithms can run as fast as, and sometimes faster than, the simplex algorithm. The chapter notes point you to more information about these algorithms.

<a id="b36"></a>

If you add to a linear program the additional requirement that all variables take on integer values, you have an <strong><em>integer linear program</em></strong>. [Exercise 34.5-3](clrs-34-5.md#b139) on page 1098 asks you to show that just finding a feasible solution to this problem is NP-hard. Since no polynomial-time algorithms are known for any NP-hard problems, there is no known polynomial-time algorithm for integer linear programming. In contrast, a general linear-programming problem can be solved in polynomial time.

<a id="b37"></a>

### Exercises

<a id="b38"></a>

<strong>29.1-1</strong> Consider the linear program

<a id="b39"></a>

minimize −2<em>x</em><sub>1</sub> + 3<em>x</em><sub>2</sub>

<a id="b40"></a>

subject to

<a id="b41"></a>

<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> = 7<br><em>x</em><sub>1</sub> − 2<em>x</em><sub>2</sub> ≤ 4<br><em>x</em><sub>1</sub> ≥ 0.

<a id="b42"></a>

Give three feasible solutions to this linear program. What is the objective value of each one?

<a id="b43"></a>

<strong>29.1-2</strong> Consider the following linear program, which has a nonpositivity constraint:

<a id="b44"></a>

minimize 2<em>x</em><sub>1</sub> + 7<em>x</em><sub>2</sub> + <em>x</em><sub>3</sub>

<a id="b45"></a>

subject to

<a id="b46"></a>

<em>x</em><sub>1</sub> − <em>x</em><sub>3</sub> = 7<br>3<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> ≥ 24<br><em>x</em><sub>2</sub> ≥ 0<br><em>x</em><sub>3</sub> ≤ 0.

<a id="b47"></a>

Give three feasible solutions to this linear program. What is the objective value of each one?

<a id="b48"></a>

<strong>29.1-3</strong> Show that the following linear program is infeasible:

<a id="b49"></a>

maximize 3<em>x</em><sub>1</sub> − 2<em>x</em><sub>2</sub>

<a id="b50"></a>

subject to

<a id="b51"></a>

<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> ≤ 2<br>−2<em>x</em><sub>1</sub> − 2<em>x</em><sub>2</sub> ≤ −10<br><em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> ≥ 0.

<a id="b52"></a>

<strong>29.1-4</strong> Show that the following linear program is unbounded:

<a id="b53"></a>

maximize <em>x</em><sub>1</sub> − <em>x</em><sub>2</sub>

<a id="b54"></a>

subject to

<a id="b55"></a>

−2<em>x</em><sub>1</sub> + <em>x</em><sub>2</sub> ≤ −1<br>−<em>x</em><sub>1</sub> − 2<em>x</em><sub>2</sub> ≤ −2<br><em>x</em><sub>1</sub>, <em>x</em><sub>2</sub> ≥ 0.

<a id="b56"></a>

<strong>29.1-5</strong> Give an example of a linear program for which the feasible region is not bounded, but the optimal objective value is finite.

<a id="b57"></a>

<strong>29.1-6</strong> Sometimes, in a linear program, you need to convert constraints from one form to another.

<a id="b58"></a>

<strong><em>a.</em></strong> Show how to convert an equality constraint into an equivalent set of inequalities. That is, given a constraint ∑<sub>j=1</sub><sup>n</sup> a<sub>ij</sub>x<sub>j</sub> = b<sub>i</sub>, give a set of inequalities that will be satisfied if and only if ∑<sub>j=1</sub><sup>n</sup> a<sub>ij</sub>x<sub>j</sub> = b<sub>i</sub>,

<a id="b59"></a>

<strong><em>b.</em></strong> Show how to convert an inequality constraint ∑<sub>j=1</sub><sup>n</sup> a<sub>ij</sub>x<sub>j</sub> ≤ b<sub>i</sub> into an equality constraint and a nonnegativity constraint. You will need to introduce an additional variable <em>s</em>, and use the constraint that <em>s</em> ≥ 0.

<a id="b60"></a>

<strong>29.1-7</strong> Explain how to convert a minimization linear program to an equivalent maximization linear program, and argue that your new linear program is equivalent to the original one.

<a id="b61"></a>

<strong>29.1-8</strong> In the political problem at the beginning of this chapter, there are feasible solutions that correspond to winning more voters than there actually are in the district. For example, you can set <em>x</em><sub>2</sub> to 200, <em>x</em><sub>3</sub> to 200, and <em>x</em><sub>1</sub> = <em>x</em><sub>4</sub> = 0. That solution is feasible, yet it seems to say that you will win 400,000 suburban voters, even though there are only 200,000 actual suburban voters. What constraints can you add to the linear program to ensure that you never seem to win more voters than there actually are? Even if you don’t add these constraints, argue that the optimal solution to this linear program can never win more voters than there actually are in the district.
