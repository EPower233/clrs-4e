# Solution to Exercise 16.4-3

Source page 438 · [中文](../zh/clrs-sup-2-s-16-4-3.md) · [目录](../目录.md)

[Question](clrs-16-4.md#b80)

<a id="b0"></a>

Take a cue from the potential function. When deleting from a table with α ≥ 1/2, if the item being deleted has 1 dollar on it, then remove 1 dollar from the slot of the item being deleted and remove 1 dollar from some other item currently in the table that has 1 dollar on it. Otherwise, remove 1 from two items that each have 1 dollar on them. When deleting from a table with α &lt; 1/2, leave 1 dollar in the vacated slot.

<a id="b1"></a>

When inserting into a table with α ≥ 1/2, do as before, and put 1 dollar on the newly inserted item and 1 dollar on some item that does not yet have 1 dollar on it. When inserting into a table with α &lt; 1/2, remove a dollar from some empty slot.

<a id="b2"></a>

We need to show that our balance will never go below 0. To do this, consider the cases where α = 1/2, α &gt; 1/2, and α &lt; 1/2.

<a id="b3"></a>

When α = 1/2, our balance is 0.

<a id="b4"></a>

When α &gt; 1/2, the number of dollars in the table is twice the number of items that exceed the load factor 1/2. By putting in dollars when inserting, we will have enough money by the time α = 1 to pay for moving each item when the table expands. By taking off dollars when deleting, we are able to maintain a positive balance.

<a id="b5"></a>

When α &lt; 1/2, the number of dollars in the table is equal to the number of slots that would need to be filled to get to α = 1/2. Therefore, when α &lt; 1/4, there will be enough dollars in the table to pay for moving each of the items in the table.
