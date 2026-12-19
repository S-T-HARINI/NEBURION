# NEBURION Scientific & Simulation Models

NEBURION prioritizes scientific honesty: every interactive simulator documents its governing equations, units, assumptions, and limits.

## 1. J2000.0 Keplerian Ephemeris (`src/lib/physics/kepler.ts`)
- Source: Standish, E. M. (1992), *Keplerian Elements for Approximate Positions of the Major Planets*, JPL SSD Table 1.
- Solves Kepler's equation $M = E - e \sin E$ via damped Newton–Raphson iteration ($|{\Delta E}| < 10^{-8}\text{ rad}$).
- Transforms perifocal coordinates into J2000 heliocentric ecliptic $(X, Y, Z)$ in AU and rotates into Three.js Y-up space $(X, Z, -Y)$.
- Instantaneous orbital speed is computed via the vis-viva equation $v = \sqrt{\mu_\odot (2/r - 1/a)}$.
- **Limitation**: Neglects mutual planetary perturbations and relativistic precession.

## 2. Astronomical Scale Compression (`src/lib/physics/scales.ts`)
- **Observatory mode**: $r_{\text{obs}} = 10 + 18 \cdot \text{AU}^{0.42}$
- **Logarithmic mode**: $r_{\text{log}} = 8 + 26 \cdot \ln(1 + 2.2 \cdot \text{AU})$
- **Proportional Orbits**: $r_{\text{prop}} = 22 \cdot \text{AU}$ (true relative orbital distances)
- Planetary sphere radii are non-linearly inflated so worlds remain clickable and legible; numeric readouts always report true unscaled physical units.

## 3. Velocity Verlet Orbital Dynamics (`src/lib/physics/gravity.ts`)
- Second-order symplectic integrator conserving energy over long integrations in normalized units ($\mu = 4\pi^2 M_\star$).
- Reports eccentricity, specific energy, angular momentum, periapsis/apoapsis, and conic classification.

## 4. Eclipse Geometry (`src/lib/physics/eclipses.ts`)
- Computes angular diameters of Sun and Moon plus umbra length $L_u = (d_{\text{SM}}) R_m / (R_s - R_m)$.
- Distinguishes Total, Annular, Partial, and No Eclipse regimes.

## 5. Tidal Forces & Roche Limit (`src/lib/physics/tides.ts`)
- Rigid Roche: $d_R = R_M (2\rho_M/\rho_m)^{1/3}$
- Fluid Roche: $d_R \approx 2.44 R_M (\rho_M/\rho_m)^{1/3}$
- Differential tidal acceleration: $a_{\text{tide}} = 2 G M r / d^3$.

## 6. Schwarzschild Relativity & Lensing (`src/lib/physics/relativity.ts`)
- Schwarzschild radius $r_s = 2GM/c^2$, photon sphere $1.5 r_s$, ISCO $3 r_s$.
- Weak-field point-mass lensing map $\beta = \theta - \theta_E^2 / \theta$.

## 7. Stellar Evolution Scaling (`src/lib/physics/stellar-evolution.ts`)
- Piecewise empirical mass–luminosity and mass–radius relations with Stefan–Boltzmann temperature scaling ($T_{\text{eff}} \propto (L/R^2)^{1/4}$) and main-sequence lifetime $\tau_{\text{MS}} \approx 10^{10} (M/L)\text{ yr}$.
