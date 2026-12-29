# Solution to Exercise 15.1-4

Source pages 399–400 · [中文](../zh/clrs-sup-2-s-15-1-4.md) · [目录](../目录.md)

[Question](clrs-15-1.md#b44)

<a id="b0"></a>

> <strong><em>This solution is also posted publicly</em></strong>

<a id="b1"></a>

Let S be the set of n activities.

<a id="b2"></a>

The “obvious” solution of using `GREEDY-ACTIVITY-SELECTOR` to find a maximum-size set S<sub>1</sub> of compatible activities from S for the first lecture hall, then using it again to find a maximum-size set S<sub>2</sub> of compatible activities from S − S<sub>1</sub> for the second hall, (and so on until all the activities are assigned), requires Θ(n<sup>2</sup>) time in the worst case. Moreover, it can produce a result that uses more lecture halls than necessary. Consider activities with the intervals {\[1, 4), \[2, 5), \[6, 7), \[4, 8)}. `GREEDY-ACTIVITY-SELECTOR` would choose the activities with intervals \[1, 4) and \[6, 7) for the first lecture hall, and then each of the activities with intervals

<a id="b3"></a>

> \[2, 5) and \[4, 8) would have to go into its own hall, for a total of three halls used. An optimal solution would put the activities with intervals \[1, 4) and \[4, 8) into one hall and the activities with intervals \[2, 5) and \[6, 7) into another hall, for only two halls used.

<a id="b4"></a>

There is a correct algorithm, however, whose asymptotic time is just the time needed to sort the activities by time—O(n lg n) time for arbitrary times, or possibly as fast as O(n) if the times are small integers.

<a id="b5"></a>

The general idea is to go through the activities in order of start time, assigning each to any hall that is available at that time. To do this, move through the set of events consisting of activities starting and activities finishing, in order of event time. Maintain two lists of lecture halls: Halls that are busy at the current event-time t (because they have been assigned an activity i that started at s<sub>i</sub> ≤ t but won’t finish until f<sub>i</sub> &gt; t) and halls that are free at time t. (As in the activity-selection problem in [Section 15.1](clrs-15-1.md), we are assuming that activity time intervals are half open—i.e., that if s<sub>i</sub> ≥ f<sub>j</sub>, then activities i and j are compatible.) When t is the start time of some activity, assign that activity to a free hall and move the hall from the free list to the busy list. When t is the finish time of some activity, move the activity’s hall from the busy list to the free list. (The activity is certainly in some hall, because the event times are processed in order and the activity must have started before its finish time t, hence must have been assigned to a hall.)

<a id="b6"></a>

To avoid using more halls than necessary, always pick a hall that has already had an activity assigned to it, if possible, before picking a never-used hall. (This can be done by always working at the front of the free-halls list—putting freed halls onto the front of the list and taking halls from the front of the list—so that a new hall doesn’t come to the front and get chosen if there are previously-used halls.)

<a id="b7"></a>

This guarantees that the algorithm uses as few lecture halls as possible: The algorithm will terminate with a schedule requiring m ≤ n lecture halls. Let activity i be the first activity scheduled in lecture hall m. The reason that i was put in the mth lecture hall is that the first m − 1 lecture halls were busy at time s<sub>i</sub>. So at this time there are m activities occurring simultaneously. Therefore any schedule must use at least m lecture halls, so the schedule returned by the algorithm is optimal.

<a id="b8"></a>

Run time:

<a id="b9"></a>

- Sort the 2n activity-starts/activity-ends events. (In the sorted order, an activity-ending event should precede an activity-starting event that is at the same time.) O(n lg n) time for arbitrary times, possibly O(n) if the times are restricted (e.g., to small integers).

<a id="b10"></a>

- Process the events in O(n) time: Scan the 2n events, doing O(1) work for each (moving a hall from one list to the other and possibly associating an activity with it).

<a id="b11"></a>

Total: O(n + time to sort)

<a id="b12"></a>

> \[The idea of this algorithm is related to the rectangle-overlap algorithm in [Exercise 17.3-6](clrs-17-3.md#b54).\]
