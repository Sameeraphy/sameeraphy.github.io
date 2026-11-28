---
title: "AS 4133.4.1-2007: Understanding the Point Load Strength Index"
summary: "An introduction to the point load strength index, size correction, interpretation, and practical reporting for rock testing."
type: article
publishedAt: 2026-11-28
featured: false
url: "https://sameeraphy.github.io/engineering-tools/PLT/"
tags:
  - Rock mechanics
  - Geotechnical engineering
  - Point load test
---

The point load test is an index test used to assess the strength of rock specimens under concentrated loading. **AS 4133.4.1-2007, Methods of testing rocks for engineering purposes - Method 4.1: Rock strength tests - Determination of point load strength index**, sets out the Australian test method.

This article explains the purpose of the index, the main calculations, and points to consider when using results. It is an original overview, not a reproduction of the standard. Follow the applicable licensed standard and project requirements for specimen preparation, apparatus, test procedure, and reporting.

> **Use the companion tool:** [Open the AS 4133.4.1 Point Load Test Calculator](https://sameeraphy.github.io/engineering-tools/PLT/). It supports diametral core, axial core, block, and irregular-lump inputs.

## What does the test measure?

During a point load test, a rock specimen is loaded between two opposing points until it fails. The measured failure load is considered together with the specimen geometry to calculate the point load strength index, `Is`.

The index is useful for describing and comparing rock strength, including where preparing conventional compression-test specimens may be difficult. Results are sensitive to rock fabric, discontinuities, moisture condition, specimen dimensions, and loading orientation. For this reason, individual values should be interpreted in the context of the sample and test conditions rather than treated as a complete description of a rock mass.

## The index and size correction

The basic point load strength index is expressed as:

`Is = P / De^2`

where `P` is the peak load at failure and `De` is the equivalent diameter derived from the specimen geometry. With load in newtons and dimensions in millimetres, the result is in megapascals because `1 N/mm^2 = 1 MPa`.

To compare results from specimens of different sizes, the index is commonly corrected to a reference diameter of 50 mm:

`Is(50) = F * Is`

For rock, the size-correction factor used by the calculator is:

`F = (De / 50)^0.45`

The geometry used to determine `De` matters. Select the specimen configuration that matches the test and enter the measured dimensions in the appropriate orientation. Review the calculator's specimen sketch and calculated equivalent diameter, and confirm the geometry and procedure against the standard before relying on the result.

## Using the calculator

1. Select the specimen configuration that matches the test: diametral core, axial core, block, or irregular lump.
2. Enter the required dimensions and the peak failure load, choosing either kilonewtons or newtons.
3. Calculate the result and review `De`, `Is`, the correction factor, and `Is(50)` alongside the displayed specimen sketch.
4. Record the test conditions and observations needed to interpret the result, following the applicable standard and project requirements.

The tool also displays an estimated uniaxial compressive strength (UCS) when a conversion factor `K` is entered. This is an empirical estimate, not the point load index itself and not a substitute for a UCS test. The factor is entered manually: selecting a rock type does not establish a project-specific `K`. Use a value supported by relevant laboratory correlation or project guidance, and state its source when reporting the estimate.

## Interpreting and reporting results

When comparing results, consider whether the specimens were tested in comparable orientations and conditions. Rock anisotropy, weathering, fractures, and natural variability can produce a range of values. Avoid treating a single point load result as a universal strength value or applying an unverified UCS conversion.

A useful record identifies the standard and edition used, sample source and description, specimen configuration and orientation, measured dimensions, peak load and units, calculated `Is`, size correction and `Is(50)`, and any relevant failure observations. If an estimated UCS is included, report the `K` factor and its basis separately.

## Reference

Standards Australia, **AS 4133.4.1-2007, Methods of testing rocks for engineering purposes - Method 4.1: Rock strength tests - Determination of point load strength index**. Consult the licensed standard for the complete requirements.
