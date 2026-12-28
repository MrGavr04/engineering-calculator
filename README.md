# Engineering Calculator

**VIBE FORGE | Version 0.1**

A web-based engineering calculator for calculating the volume and mass of rectangular metal parts.

## Overview

Engineering Calculator helps users estimate the volume and mass of metal parts by entering their dimensions and selecting a material.

The application is designed as a simple engineering tool with input validation and instant calculation results.

## Features

- Mass calculation for rectangular metal parts
- Volume calculation
- Five supported materials
- Material density display
- Input validation
- Decimal dimension support
- Reset functionality
- Responsive user interface

## Supported Materials

| Material | Density (kg/m³) |
|---|---:|
| Steel | 7850 |
| Aluminum | 2700 |
| Copper | 8960 |
| Brass | 8500 |
| Titanium | 4500 |

## Calculation Formulas

**Volume:**

```text
Volume (m³) = Length × Width × Thickness / 1,000,000,000
```

**Mass:**

```text
Mass (kg) = Volume × Density
```

All dimensions are entered in millimeters.

## Calculation Example

Input parameters:

- Material: Steel
- Length: 500 mm
- Width: 200 mm
- Thickness: 10 mm
- Density: 7850 kg/m³

Results:

- Volume: 0.001 m³
- Mass: 7.85 kg

## Input Validation

The application checks that:

- All dimension fields contain values.
- Dimensions are greater than or equal to 0.001 mm.
- Negative values are rejected.
- Decimal values are supported.

## Installation and Launch

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Open `index.html`.
5. Right-click inside the editor and select **Open with Live Server**.

## Project Structure

```text
02-engineering-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Current Limitations

- Only rectangular solid parts are supported.
- Calculations use standard material density values.
- The application does not account for holes, cutouts or complex geometries.
- Results are theoretical estimates and do not include manufacturing tolerances.

## Future Improvements

- Add more materials.
- Support additional part geometries.
- Add calculation history.
- Export calculation results.
- Improve mobile interface.

## Technologies

- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- Live Server

---

**Project:** VIBE FORGE Engineering Calculator  
**Version:** 0.1