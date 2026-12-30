# Solution to Exercise 25.2-4

Source page 376 · [中文](../zh/clrs-sup-3-s-25-2-4.md) · [目录](../目录.md)

[Question](clrs-25-2.md#b59)

<a id="b0"></a>

Let m be the last man to become engaged when the `GALE-SHAPLEY` procedure executes, and let the proposer at that time be woman w. No woman is rejected by m, since the <strong>while</strong> loop terminates once the last man receives his first proposal. By [Theorem 25.11](clrs-25-2.md#b42), m is the best partner that w can have in any stable matching, so that no woman matched to m can be strictly better off in any other stable matching.
