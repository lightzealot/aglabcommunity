---
title: "200 drones that can't fly: how they learn on their own (Python simulator)"
summary: "Neuroevolution explained with the real run from the reel: 200 drones, a 68-weight network and a genetic algorithm that copies, with mistakes, the ones that get furthest. A generation-by-generation table, how to run the simulator and the viewer on your computer, and which rules to change. Read the full guide here; the simulator and the PDF (in Spanish) download with your free account."
---
200 drones that **can't fly** and a cave with two narrow passages. Nobody teaches them: each generation, the ones that get furthest are copied with small mistakes. Here you get how it works, the real figures from the run in the reel and the **Python simulator** to watch them learn on your computer.

**Before you start:** this is a simulation made for the reel, not a real drone. The figures come from a run with a fixed seed (12) on November 27, 2026; if you change the seed or the rules, you'll get different ones. The scripts have their options and comments in Spanish.

## What happens in the reel

| Generation | Clear passage 1 | Clear passage 2 | Get out of the cave |
|---|---|---|---|
| 1 | **0** | 0 | 0 |
| 2 | 3 | 0 | 0 |
| 3 | 50 | 0 | 0 |
| 4 | 161 | 0 | 0 |
| 5 | 172 | **0** | 0 |
| 6 | 196 | 4 | 4 |
| 7 | 199 | 45 | 45 |
| 8 | 199 | 128 | **128** |

Out of 200 drones, none clears the first passage in generation 1. By generation 8, 128 get out.

## Each drone's brain

Each drone carries a tiny neural network: **8 inputs, 6 hidden neurons and 2 outputs**, **68 weights** in total. At the start they are all random values.

- **In:** 7 sensors that measure the distance to the wall (from −90° to 90°) and its speed.
- **Out:** how much it turns and how much it accelerates at each step.
- **It crashes** if it touches the wall or stops moving forward.

## How they learn with nobody teaching them

1. **All 200 fly**, each with its own network, and we measure how far each one gets.
2. **The best 20 stay** (those that get out come first).
3. **They are copied with mistakes:** small noise (σ 0.15) in 10% of each copy's weights.
4. **The best one passes unchanged** to the next generation, so what was learned is never lost.

This is called **neuroevolution**: a genetic algorithm that adjusts the weights of a neural network. Nobody explains to the drone what a wall is.

## Run it on your computer

You need Python 3. Download **drones_cueva.py** and **ver_drones.py** (below, with your free account) into the same folder, open a terminal there and type:

```
pip install numpy matplotlib
python drones_cueva.py --gens 10 --seed 12
```

It takes about 30 seconds (measured on a desktop PC). It leaves you `log_seed12.json` with the figures and `tray_seed12.npz` with every flight. With seed 12 you get the same figures as in the table.

## Watch them learn

```
python ver_drones.py --seed 12
```

A window opens and the generations play one after another; the golden dot is the leader. Useful options:

- `--gen 8`: only one generation.
- `--salto 6`: faster.
- `--mp4 drones.mp4`: saves a video (you need ffmpeg installed).

## Change the rules

Try and compare how many generations it takes them to get out:

| Option | What it changes |
|---|---|
| `--seed 7` | A different random start |
| `--elite 5` | Copies only the best 5 |
| `--sigma 0.4` | Bigger mistakes |
| `--prob 0.3` | Mistakes in more weights |
| `--gens 30` | More generations |

For a different cave, edit the `TRAMOS` list at the top of `drones_cueva.py`: straight sections (`S`), curves (`A`) and the width of each one. Check the shape with `python drones_cueva.py --preview`.

If you want to ask an AI to help you change it, paste the file along with something like this:

```
This is my neuroevolution simulator (drones_cueva.py). Add a third narrow passage before the exit to the TRAMOS list, without the sections overlapping, and tell me which seed to try so you can see how they learn to get through it.
```

Follow me on Instagram as **@andresgomez.ia** to see how they keep learning.
