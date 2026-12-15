---
# ✏️ PLACEHOLDER CONTENT: replace the text below with the real details
title: "Lower Control Arm"
section: baja            # baja, seaspan, typeone, or school (see _data/sections.yml)
order: 2                 # position within its section (1 = top)
when: "2025"
role: "Designer"
team: "Suspension subteam"
featured: false          # true = shows on the home page
summary: "Designed a lighter tubular lower control arm that survives landing loads and can be built in-house with our jigs."
image: /assets/images/projects/lower-control-arm/cover.svg
skills:
  - SolidWorks
  - FEA
  - Welding & fabrication
  - DFM
# PHOTOS at the bottom of the page. size can be: full, half, third, or tall
gallery:
  - image: /assets/images/projects/lower-control-arm/initial-cad.svg
    caption: "Initial CAD"
    size: half
  - image: /assets/images/projects/lower-control-arm/fea-landing-load-case.svg
    caption: "FEA, landing load case"
    size: half
  - image: /assets/images/projects/lower-control-arm/welding-fixture.svg
    caption: "Welding fixture"
    size: third
  - image: /assets/images/projects/lower-control-arm/tacked-up-in-the-jig.svg
    caption: "Tacked up in the jig"
    size: tall
  - image: /assets/images/projects/lower-control-arm/finished-arm.svg
    caption: "Finished arm"
    size: third
  - image: /assets/images/projects/lower-control-arm/installed-on-the-car.svg
    caption: "Installed on the car"
    size: half
  - image: /assets/images/projects/lower-control-arm/fatigue-check-plot.svg
    caption: "Fatigue check plot"
    size: third
---
## Overview

The lower control arm takes most of the landing load from the shock, so it is the part that most often bends on competition day.

{% include figure.html src="/assets/images/projects/lower-control-arm/fea-landing-load-case.svg" caption="Worst-case landing load, von Mises stress" wide=true %}

## What I did

- Estimated load cases from jump landings and side impacts
- Optimized tube sizes and gusset placement using FEA
- Designed a welding fixture so members could build matching left and right arms

## Result

About 15% lighter than the previous arm with a higher factor of safety in the worst load case.
