---
layout: page
title: "Flip-Flops: SR, JK, D-Type"
permalink: /digs/notes/flip-flops/
weight: 40
---

# CircuitVerse Simulator
<div class="circuitverse-embed">
  <iframe
    src="https://circuitverse.org/simulator/embed/flip-flops-822726a4-d27f-4b83-974a-2a598c785516"
    title="Interactive flip-flops simulator on CircuitVerse"
    loading="lazy"
    allowfullscreen>
  </iframe>
</div>

If the simulator does not load, [![Open in CircuitVerse](https://img.shields.io/badge/Open_in-CircuitVerse-blue?logo=circuitverse)](https://circuitverse.org/simulator/embed/flip-flops-822726a4-d27f-4b83-974a-2a598c785516).
> Note that there are many limitations when creating a flip-flop/latch circuit manually in a simulator, which is why `Q'` may not increment properly in the simulated T flip-flop. It is also not possible to set both inputs `J` and `K` to HIGH (on) in CircuitVerse to represent a flipped output.

> You will always be allowed to use **Integrated Circuit (IC)** blocks in your circuit design during the exam unless otherwise stated on the exam sheet. An IC block is a square with a label like `T`, `JK`, or `D`, where only inputs and outputs are connected to the block without any internal circuitry/gates. 


# SR (Set-Reset) Flip-Flop
***

The SR flip-flop is the most basic form of a bistable latch. It uses two inputs to control the stored output bit (`Q`) and its inverse (`Q'`):

-   **Set (S):** When `S = 1` and `R = 0`, the flip-flop sets the output `Q = 1`.

-   **Reset (R):** When `S = 0` and `R = 1`, the flip-flop resets the output `Q = 0` .

-   **Hold:** When both inputs are 0, the flip-flop simply stores and holds its current state.

-   **The Problem State:** The SR flip-flop has a major flaw: if both `S = 1` and `R = 1` are applied simultaneously, it forces both `Q` and `Q'` to output `0`. This is an invalid state because the two outputs are supposed to be exact opposites, which can lead to unpredictable behavior if both inputs drop to `0` simultaneously.

# JK Flip-Flop (Jack Kilby)
***

The JK flip-flop is an improvement over the SR flip-flop, designed to solve the "invalid state" problem. It also takes two inputs (`J` and `K`), which function almost exactly like Set and Reset:

-   `J = 1`, `K = 0` sets the output to `1`.

-   `J = 0`, `K = 1` resets the output to `0`.

-   `J = 0`, `K = 0` holds the current state.

-   **The Toggle State:** Instead of failing when both inputs are high, if `J = 1` and `K = 1`, the JK flip-flop toggles its current state. If it was storing a `1`, it flips to `0`; if it was storing a `0`, it flips to `1`. This makes JK flip-flops particularly useful for building binary counters.

# D-Type (Data) Flip-Flop
***

The D-Type flip-flop simplifies the interface entirely to safely store a single bit of data without worrying about invalid states or toggling.

-   **Structure:** It has only one Data input (`D`) and a Clock input.

-   **Behavior:** Instead of using separate inputs to set or reset the state, the D-Type flip-flop simply captures and stores whatever binary value (`0` or `1`) is currently present at the `D` input exactly when the `clock` pulses 2.

-   Because it perfectly synchronizes data storage with the clock and eliminates the possibility of conflicting Set/Reset commands, it is the fundamental building block for CPU registers and Static RAM (SRAM).

# Wait.. What about T Flip-Flops?
***
A T Flip-Flop is a variant of the D-Type flip-flop that uses a single input (`T`) instead of separate Set and Reset inputs. It toggles its output state whenever the `T` input is high. This makes T Flip-Flops useful for building binary counters and other applications where toggling is required.

In the lecture and workshop, you may have seen a T Flip-Flop represented as a JK Flip-Flop with `T` going into both `J` and `K` inputs.