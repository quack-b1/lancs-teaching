---
layout: page
title: IEEE 754 Single-Precision Format
permalink: /digs/notes/IEEE-754/
weight: 20
---

[IEEE 754](https://standards.ieee.org/ieee/754/6210/) is the standard floating-point format in a 32-bit system. The 32 bits are divided into 3 parts.

# Initial: Normalization
***

**The number must already be normalized** in scientific format with ONLY `1` before the decimal point. The base of the exponent is always `2` (<ins>not `10`</ins>) because the number is in binary, not decimal.

**Ex:** 0.001101 = `1.101 x 2⁻³`

**Ex:** 0.10001 = `1.0001 x 2⁻¹`

**Ex:** 101.11 = `1.0111 x 2²`


# Part 1: Sign (1 bit)
***

`0` for positive, `1` for negative

# Part 2: Exponent (8 bits)
***

Calculated using an **Excess-127** bias. Take the normalized exponent and add `127`.

# Part 3: Mantissa (23 bits)
***

The fractional part of the normalized number. Normalized numbers always start with `1.`, hence we omit the leading `1.` to save space. We store only the bits after the decimal point.

# Extra Step: Express in Hexadecimal
***

Use the standard conversion method. **Past papers HAVE asked for the hexadecimal format in addition to the binary format**


# Example: -0.75

## Step 1: Normalize
***

0.75 x 2 = 1.5 — `1`

0.5 x 2 = 1.0 — `1`

-0.75 = `–0b0.11`

-0.11 = `-1.1 x 2⁻¹`

## Step 2: Sign bit
***

The number is negative, hence sign bit `1`

## Step 3: Exponent
***

The exponent is -1. Add bias 127:

-1 + 127 = `126`

In 8-bit binary, 126 = `0b01111110` (using normal binary conversion method)

## Step 4: Mantissa
***

Remove the leading `1.` from `1.1` and fill empty bits with zero to reach 23 bits:

`100 0000 0000 0000 0000 0000`

## Step 5: Combine
***

| Sign Bit | Exponent | Mantissa |
| `1` | `01111110` | `10000000000000000000000` |

Combine to get `0b1011 1111 0100 0000 0000 0000 0000 0000` as the final answer

## Step 6: Convert to Hexadecimal
***

This equals `0xBF400000` using the standard conversion method



# Example: 0.52

## Step 1: Normalize
***

0.52 x 2 = 1.04 — `1`

0.04 x 2 = 0.08 — `0`

0.08 x 2 = 0.16 — `0`

0.16 x 2 = 0.32 — `0`

0.32 x 2 = 0.64 — `0`

0.64 x 2 = 1.28 — `1`

0.28 x 2 = 0.56 — `0`

0.56 x 2 = 1.12 — `1`

0.12 x 2 = 0.24 — `0`

***and so on…***

0.52 = `0b0.100001010001111010111000....`

0.100001010001111010111000 = `1.00001010001111010111000 x 2⁻¹` ***— Note how we only include up to 23 bits after the decimal***

## Step 2: Sign bit
***

The number is positive, hence sign bit `0`

## Step 3: Exponent
***

The exponent is -1. Add bias 127:

-1 + 127 = `126`

In 8-bit binary, 126 = `0b01111110` (using normal binary conversion method)

## Step 4: Mantissa
***

Remove the leading `1.`:

`000 0101 0001 1110 1011 1000`

## Step 5: Combine
***

| Sign Bit | Exponent | Mantissa |
| `0` | `01111110` | `00001010001111010111000` |

Combine to get `0b0011 1111 0000 0101 0001 1110 1011 1000` as the final answer

## Step 6: Convert to Hexadecimal
***

This equals `0x3F051EB8` using the standard conversion method