# Solution to Exercise 16.2-1

Source page 430 · [中文](../zh/clrs-sup-2-s-16-2-1.md) · [目录](../目录.md)

[Question](clrs-16-2.md#b17)

<a id="b0"></a>

Charge $2 for each `PUSH` and `POP` operation and $0 for each `COPY` operation, which copies the entire stack. Upon calling `PUSH`, $1 pays for the operation, and the other $1 is stored on the item pushed. Upon calling `POP`, again $1 pays for the operation, and the other $1 is stored in the stack itself. Because the stack size never exceeds k, the actual cost of a `COPY` operation is at most $k, which is paid by the $k found in the items in the stack and the stack itself. Since k `PUSH` and `POP` operations occur between two consecutive `COPY` operations, $k of credit are stored, either on individual items (from `PUSH` operations) or in the stack itself (from `POP` operations) by the time a `COPY` occurs. Since the amortized cost of each operation is O(1) and the amount of credit never goes negative, the total cost of n operations is O(n).
