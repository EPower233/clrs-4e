# 15.2 Elements of the greedy strategy

Source pages 563–570 · [中文](../zh/clrs-15-2.md) · [目录](../目录.md)

[Lecture notes](clrs-sup-1-l-15-3.md#b0) · [Manual](clrs-sup-2-l-15-3.md#b0)

参校 · 中文第 3 版 · 16.2 贪心算法原理 · 第 256 页

<a id="b0"></a>

A greedy algorithm obtains an optimal solution to a problem by making a sequence of choices. At each decision point, the algorithm makes the choice that seems best at the moment. This heuristic strategy does not always produce an optimal solution, but as in the activity-selection problem, sometimes it does. This section discusses some of the general properties of greedy methods.

<a id="b1"></a>

The process that we followed in [Section 15.1](clrs-15-1.md) to develop a greedy algorithm was a bit more involved than is typical. It consisted of the following steps:

<a id="b2"></a>

1\. Determine the optimal substructure of the problem.

<a id="b3"></a>

2\. Develop a recursive solution. (For the activity-selection problem, we formulated recurrence (15.2), but bypassed developing a recursive algorithm based solely on this recurrence.) 3. Show that if you make the greedy choice, then only one subproblem remains.

<a id="b4"></a>

4\. Prove that it is always safe to make the greedy choice. (Steps 3 and 4 can occur in either order.)

<a id="b5"></a>

5\. Develop a recursive algorithm that implements the greedy strategy.

<a id="b6"></a>

6\. Convert the recursive algorithm to an iterative algorithm.

<a id="b7"></a>

These steps highlighted in great detail the dynamic-programming underpinnings of a greedy algorithm. For example, the first cut at the activity-selection problem defined the subproblems <em>S</em><sub><em>ij</em></sub>, where both <em>i</em> and <em>j</em> varied. We then found that if you always make the greedy choice, you can restrict the subproblems to be of the form <em>S</em><sub><em>k</em></sub>.

<a id="b8"></a>

An alternative approach is to fashion optimal substructure with a greedy choice in mind, so that the choice leaves just one subproblem to solve. In the activity-selection problem, start by dropping the second subscript and defining subproblems of the form <em>S</em><sub><em>k</em></sub>. Then prove that a greedy choice (the first activity <em>a</em><sub><em>m</em></sub> to finish in <em>S</em><sub><em>k</em></sub>), combined with an optimal solution to the remaining set <em>S</em><sub><em>m</em></sub> of compatible activities, yields an optimal solution to <em>S</em><sub><em>k</em></sub>. More generally, you can design greedy algorithms according to the following sequence of steps:

<a id="b9"></a>

1\. Cast the optimization problem as one in which you make a choice and are left with one subproblem to solve.

<a id="b10"></a>

2\. Prove that there is always an optimal solution to the original problem that makes the greedy choice, so that the greedy choice is always safe.

<a id="b11"></a>

3\. Demonstrate optimal substructure by showing that, having made the greedy choice, what remains is a subproblem with the property that if you combine an optimal solution to the subproblem with the greedy choice you have made, you arrive at an optimal solution to the original problem.

<a id="b12"></a>

Later sections of this chapter will use this more direct process. Nevertheless, beneath every greedy algorithm, there is almost always a more cumbersome dynamic-programming solution.

<a id="b13"></a>

How can you tell whether a greedy algorithm will solve a particular optimization problem? No way works all the time, but the greedy-choice property and optimal substructure are the two key ingredients. If you can demonstrate that the problem has these properties, then you are well on the way to developing a greedy algorithm for it.

<a id="b14"></a>

### Greedy-choice property

<a id="b15"></a>

The first key ingredient is the <strong><em>greedy-choice property</em></strong>: you can assemble a globally optimal solution by making locally optimal (greedy) choices. In other words, when you are considering which choice to make, you make the choice that looks best in the current problem, without considering results from subproblems.

<a id="b16"></a>

Here is where greedy algorithms differ from dynamic programming. In dynamic programming, you make a choice at each step, but the choice usually depends on the solutions to subproblems. Consequently, you typically solve dynamic-programming problems in a bottom-up manner, progressing from smaller subproblems to larger subproblems. (Alternatively, you can solve them top down, but memoizing. Of course, even though the code works top down, you still must solve the subproblems before making a choice.) In a greedy algorithm, you make whatever choice seems best at the moment and then solve the subproblem that remains. The choice made by a greedy algorithm may depend on choices so far, but it cannot depend on any future choices or on the solutions to subproblems. Thus, unlike dynamic programming, which solves the subproblems before making the first choice, a greedy algorithm makes its first choice before solving any subproblems. A dynamic-programming algorithm proceeds bottom up, whereas a greedy strategy usually progresses top down, making one greedy choice after another, reducing each given problem instance to a smaller one.

<a id="b17"></a>

Of course, you need to prove that a greedy choice at each step yields a globally optimal solution. Typically, as in the case of [Theorem 15.1](clrs-15-1.md#b20), the proof examines a globally optimal solution to some subproblem. It then shows how to modify the solution to substitute the greedy choice for some other choice, resulting in one similar, but smaller, subproblem.

<a id="b18"></a>

You can usually make the greedy choice more efficiently than when you have to consider a wider set of choices. For example, in the activity-selection problem, assuming that the activities were already sorted in monotonically increasing order by finish times, each activity needed to be examined just once. By preprocessing the input or by using an appropriate data structure (often a priority queue), you often can make greedy choices quickly, thus yielding an efficient algorithm.

<a id="b19"></a>

### Optimal substructure

<a id="b20"></a>

As we saw in [Chapter 14](clrs-14.md), a problem exhibits <strong><em>optimal substructure</em></strong> if an optimal solution to the problem contains within it optimal solutions to subproblems. This property is a key ingredient of assessing whether dynamic programming applies, and it’s also essential for greedy algorithms. As an example of optimal substructure, recall how [Section 15.1](clrs-15-1.md) demonstrated that if an optimal solution to subproblem <em>S</em><sub><em>ij</em></sub> includes an activity <em>a</em><sub><em>k</em></sub>, then it must also contain optimal solutions to the subproblems <em>S</em><sub><em>ik</em></sub> and <em>S</em><sub><em>kj</em></sub>. Given this optimal substructure, we argued that if you know which activity to use as <em>a</em><sub><em>k</em></sub>, you can construct an optimal solution to <em>S</em><sub><em>ij</em></sub> by selecting <em>a</em><sub><em>k</em></sub> along with all activities in optimal solutions to the subproblems <em>S</em><sub><em>ik</em></sub> and <em>S</em><sub><em>kj</em></sub>. This observation of optimal substructure gave rise to the recurrence (15.2) that describes the value of an optimal solution.

<a id="b21"></a>

You will usually use a more direct approach regarding optimal substructure when applying it to greedy algorithms. As mentioned above, you have the luxury of assuming that you arrived at a subproblem by having made the greedy choice in the original problem. All you really need to do is argue that an optimal solution to the subproblem, combined with the greedy choice already made, yields an optimal solution to the original problem. This scheme implicitly uses induction on the subproblems to prove that making the greedy choice at every step produces an optimal solution.

<a id="b22"></a>

### Greedy versus dynamic programming

<a id="b23"></a>

Because both the greedy and dynamic-programming strategies exploit optimal substructure, you might be tempted to generate a dynamic-programming solution to a problem when a greedy solution suffices or, conversely, you might mistakenly think that a greedy solution works when in fact a dynamic-programming solution is required. To illustrate the subtle differences between the two techniques, let’s investigate two variants of a classical optimization problem.

<a id="b24"></a>

The <strong><em>0-1 knapsack problem</em></strong> is the following. A thief robbing a store wants to take the most valuable load that can be carried in a knapsack capable of carrying at most <em>W</em> pounds of loot. The thief can choose to take any subset of <em>n</em> items in the store. The <em>i</em>th item is worth <em>v</em><sub><em>i</em></sub> dollars and weighs <em>w</em><sub><em>i</em></sub> pounds, where <em>v</em><sub><em>i</em></sub> and <em>w</em><sub><em>i</em></sub> are integers. Which items should the thief take? (We call this the 0-1 knapsack problem because for each item, the thief must either take it or leave it behind. The thief cannot take a fractional amount of an item or take an item more than once.)

<a id="b25"></a>

In the <strong><em>fractional knapsack problem</em></strong>, the setup is the same, but the thief can take fractions of items, rather than having to make a binary (0-1) choice for each item. You can think of an item in the 0-1 knapsack problem as being like a gold ingot and an item in the fractional knapsack problem as more like gold dust.

<a id="b26"></a>

Both knapsack problems exhibit the optimal-substructure property. For the 0-1 problem, if the most valuable load weighing at most <em>W</em> pounds includes item <em>j</em>, then the remaining load must be the most valuable load weighing at most <em>W</em> − <em>w</em><sub><em>j</em></sub> pounds that the thief can take from the <em>n</em> − 1 original items excluding item <em>j</em>. For the comparable fractional problem, if if the most valuable load weighing at most <em>W</em> pounds includes weight <em>w</em> of item <em>j</em>, then the remaining load must be the most valuable load weighing at most <em>W</em> − <em>w</em> pounds that the thief can take from the <em>n</em> − 1 original items plus <em>w</em><sub><em>j</em></sub> − <em>w</em> pounds of item <em>j</em>.

<a id="b27"></a>

Although the problems are similar, a greedy strategy works to solve the fractional knapsack problem, but not the 0-1 problem. To solve the fractional problem, first compute the value per pound <em>v</em><sub><em>i</em></sub>/<em>w</em><sub><em>i</em></sub> for each item. Obeying a greedy strategy, the thief begins by taking as much as possible of the item with the greatest value per pound. If the supply of that item is exhausted and the thief can still carry more, then the thief takes as much as possible of the item with the next greatest value per pound, and so forth, until reaching the weight limit <em>W</em>. Thus, by sorting the items by value per pound, the greedy algorithm runs in <em>O</em>(<em>n</em> lg <em>n</em>) time. You are asked to prove that the fractional knapsack problem has the greedy-choice property in [Exercise 15.2-1](clrs-15-2.md#b33).

<a id="b28"></a>

To see that this greedy strategy does not work for the 0-1 knapsack problem, consider the problem instance illustrated in [Figure 15.3](clrs-15-2.md#b30)(a). This example has three items and a knapsack that can hold 50 pounds. Item 1 weighs 10 pounds and is worth $60. Item 2 weighs 20 pounds and is worth $100. Item 3 weighs 30 pounds and is worth $120. Thus, the value per pound of item 1 is $6 per pound, which is greater than the value per pound of either item 2 ($5 per pound) or item 3 ($4 per pound). The greedy strategy, therefore, would take item 1 first. As you can see from the case analysis in [Figure 15.3](clrs-15-2.md#b30)(b), however, the optimal solution takes items 2 and 3, leaving item 1 behind. The two possible solutions that take item 1 are both suboptimal.

<a id="b29"></a>

For the comparable fractional problem, however, the greedy strategy, which takes item 1 first, does yield an optimal solution, as shown in [Figure 15.3](clrs-15-2.md#b30)(c). Taking item 1 doesn’t work in the 0-1 problem, because the thief is unable to fill the knapsack to capacity, and the empty space lowers the effective value per pound of the load. In the 0-1 problem, when you consider whether to include an item in the knapsack, you must compare the solution to the subproblem that includes the item with the solution to the subproblem that excludes the item before you can make the choice. The problem formulated in this way gives rise to many overlapping subproblems—a hallmark of dynamic programming, and indeed, as [Exercise 15.2-2](clrs-15-2.md#b34) asks you to show, you can use dynamic programming to solve the 0-1 problem.

<a id="b30"></a>

![Figure 15.3 · 0-1 and fractional knapsacks](../../assets/art4/i8794-en.svg)

<a id="b31"></a>

<strong>[Figure 15.3](clrs-15-2.md#b30)</strong> An example showing that the greedy strategy does not work for the 0-1 knapsack problem. <strong>(a)</strong> The thief must select a subset of the three items shown whose weight must not exceed 50 pounds. <strong>(b)</strong> The optimal subset includes items 2 and 3. Any solution with item 1 is suboptimal, even though item 1 has the greatest value per pound. <strong>(c)</strong> For the fractional knapsack problem, taking the items in order of greatest value per pound yields an optimal solution.

<a id="b32"></a>

### Exercises

<a id="b33"></a>

<strong>15.2-1</strong> Prove that the fractional knapsack problem has the greedy-choice property.

[Solution](clrs-sup-3-s-15-2-1.md#b0) · [Manual](clrs-sup-2-s-15-2-1.md#b0)

<a id="b34"></a>

<strong>15.2-2</strong> Give a dynamic-programming solution to the 0-1 knapsack problem that runs in <em>O</em>(<em>n W</em>) time, where <em>n</em> is the number of items and <em>W</em> is the maximum weight of items that the thief can put in the knapsack.

[Solution](clrs-sup-3-s-15-2-2.md#b0) · [Manual](clrs-sup-2-s-15-2-2.md#b0)

<a id="b35"></a>

<strong>15.2-3</strong> Suppose that in a 0-1 knapsack problem, the order of the items when sorted by increasing weight is the same as their order when sorted by decreasing value. Give an efficient algorithm to find an optimal solution to this variant of the knapsack problem, and argue that your algorithm is correct.

<a id="b36"></a>

<strong>15.2-4</strong> Professor Gekko has always dreamed of inline skating across North Dakota. The professor plans to cross the state on highway U.S. 2, which runs from Grand Forks, on the eastern border with Minnesota, to Williston, near the western border with Montana. The professor can carry two liters of water and can skate <em>m</em> miles before running out of water. (Because North Dakota is relatively flat, the professor does not have to worry about drinking water at a greater rate on uphill sections than on flat or downhill sections.) The professor will start in Grand Forks with two full liters of water. The professor has an official North Dakota state map, which shows all the places along U.S. 2 to refill water and the distances between these locations.

[Solution](clrs-sup-3-s-15-2-4.md#b0) · [Manual](clrs-sup-2-s-15-2-4.md#b0)

<a id="b37"></a>

The professor’s goal is to minimize the number of water stops along the route across the state. Give an efficient method by which the professor can determine which water stops to make. Prove that your strategy yields an optimal solution, and give its running time.

<a id="b38"></a>

<strong>15.2-5</strong> Describe an efficient algorithm that, given a set {<em>x</em><sub>1</sub>, <em>x</em><sub>2</sub>, … , <em>x</em><sub><em>n</em></sub>} of points on the real line, determines the smallest set of unit-length closed intervals that contains all of the given points. Argue that your algorithm is correct.

[Solution](clrs-sup-3-s-15-2-5.md#b0) · [Manual](clrs-sup-2-s-15-2-5.md#b0)

<a id="b39"></a>

<strong>★ 15.2-6</strong> Show how to solve the fractional knapsack problem in <em>O</em>(<em>n</em>) time.

[Solution](clrs-sup-3-s-15-2-6.md#b0) · [Manual](clrs-sup-2-s-15-2-6.md#b0)

<a id="b40"></a>

<strong>15.2-7</strong> You are given two sets <em>A</em> and <em>B</em>, each containing <em>n</em> positive integers. You can choose to reorder each set however you like. After reordering, let <em>a</em><sub><em>i</em></sub> be the <em>i</em>th element of set <em>A</em>, and let <em>b</em><sub><em>i</em></sub> be the <em>i</em>th element of set <em>B</em>. You then receive a payoff of ∏<sub>i=1</sub><sup>n</sup> a<sub>i</sub><sup>b<sub>i</sub></sup>. Give an algorithm that maximizes your payoff. Prove that your algorithm maximizes the payoff, and state its running time, omitting the time for reordering the sets.

[Solution](clrs-sup-3-s-15-2-7.md#b0) · [Manual](clrs-sup-2-s-15-2-7.md#b0)
