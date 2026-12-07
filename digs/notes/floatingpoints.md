---
layout: page
title: Floating Points as Binary
permalink: /digs/notes/floatingpoints-as-binary/
weight: 10
---

## Step 1: Convert the integer part
***

Take 56.32 for example. We know that 56 is `0b111000` using the normal decimal-to-binary conversion.
> **Recall:** `0b` is only the identifier for binary numbers. It is **not** part of the number itself.

## Step 2: Converting the fractional part
***

Multiply the fractional part by 2 until it becomes 0, or until you reach an approximation.

0.32 x 2 = 0.64 — `0`

0.64 x 2 = 1.28 — `1`

0.28 x 2 = 0.56 — `0`

0.56 x 2 = 1.12 — `1`

0.12 x 2 = 0.24 — `0`

0.24 x 2 = 0.48 — `0`

0.48 x 2 = 0.96 — `0`

0.96 x 2 = 1.92 — `1`

### In this case, 0.32 cannot be represented at a feasible precision, so we limit it to <ins>8 bits</ins> to conserve computer memory.

## Step 3: Write the whole number of Step 2 from TOP to BOTTOM
***

### NOTE HOW WE GO **TOP TO BOTTOM** HERE, <ins>NOT BOTTOM TO TOP</ins>

0.32 = `01010001`

## Step 4: Combine
***

56.32 = `0b111000.01010001`


# Example 2: 56.25
***

This is easier, as 0.25 can be represented as a power of 2, where 0.25 = <span class="no-wrap">2<sup>-2</sup></span>

0.25 x 2 = 0.5 — `0`

0.5 x 2 = 1.0 — `1`

56.25 = `0b111000.01`