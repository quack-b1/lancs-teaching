---
layout: page
title: Number Base Conversions
permalink: /digs/notes/base-conversions/
weight: 1
---

# Decimal to Binary
***

## Step 1: Divide by 2 and note Remainder

Take 56 for example.

**56 / 2 = 28** — No remainder, write down `0`

**28 / 2 = 14** — No remainder, `0`

**14 / 2 = 7** — No remainder, `0`

**7 / 2 = 3.5** — Remainder present, write down `1`

### We don’t need the remainder; we only care whether it is present.

**3 / 2 = 1.5** — Remainder present, `1`

**1 / 2 = 0.5** — Remainder present, `1`

## Step 2: Write down the binary from **BOTTOM** to **TOP**

56 = `0b111000`

### `0b` is the identifier for binary numbers

## Step 3: Fill empty bits if needed (optional)

111000 = `0011 1000`


# Binary to Hexadecimal
***

## Step 1: Separate by bytes

Take 56 for example, where 56 = 0b111000

111000 = `0011 1000`

## Step 2: Convert each group of 4

Use the binary conversion chart, which you should know by heart

0011 = `3`

1000 = `8`

## Step 3: Combine

0b111000 = `0x38`

### `0x` is the identifier for hexadecimal numbers


# Binary to Octal
***

## Step 1: Separate by octals

Take 56 for example, where 56 = 0b111000

111000 = `111 000`

## Step 2: Convert each group of 3

Use the binary conversion chart, which you should know by heart

111 = `7`

000 = `0`

## Step 3: Combine

0b111000 = `0o70`

### `0o` is the identifier for octal numbers


#  Hexadecimal to Octal
***
> Convert to binary, then to octal using the above steps