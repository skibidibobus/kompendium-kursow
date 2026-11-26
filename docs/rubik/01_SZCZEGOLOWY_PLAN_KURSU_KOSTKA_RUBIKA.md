# Szczegółowy Plan Kursu: Kostka Rubika 2×2 i 3×3

## Konwencje techniczne w platformie
- **ID kursów**: `rubik2` (poziomy `r2-01`..`r2-06`), `rubik3` (poziomy `r3-01`..`r3-08`).
- **Prefiksy ID**:
  - `rubik2`: notatki `r2n*`, fiszki `r2f*`, quizy `r2q*`, drille `r2d*`.
  - `rubik3`: notatki `r3n*`, fiszki `r3f*`, quizy `r3q*`, drille `r3d*`.
- **Orientacja wzorcowa w silniku 3D (`cubeEngine.js`)**:
  - `U` = Żółty (`+y`), `D` = Biały (`-y`), `F` = Zielony (`+z`), `B` = Niebieski (`-z`), `R` = Pomarańczowy (`+x`), `L` = Czerwony (`-x`).
  - Każdy `setup` w `RubikCaseLab` jest matematycznie wygenerowanym odwrotnym scramblem (`invertAlgorithm(alg)`), co gwarantuje 100% powtarzalność sytuacji na fizycznej kostce oraz na symulatorze 3D / widoku z góry / siatce 6 ścian.

## Lista wszystkich zaimplementowanych algorytmów i sytuacji

### 2×2 (`RUBIK2_LEVELS`)
- **Triggery**: `R U R' U'` (Sexy Move), `L' U' L U` (Left Sexy), `R' F R F'` (Sledgehammer).
- **LBL**: `R U R'`, `U R U' R'`, `R U2 R' U' R U R'`, T-Perm (`R U R' U' R' F R2 U' R' U' R U R' F'`).
- **Ortega OLL (7/7)**:
  - Sune: `R U R' U R U2 R'`
  - Antisune: `R U2 R' U' R U' R'`
  - H: `R2 U2 R U2 R2`
  - Pi: `F R U R' U' R U R' U' F'`
  - U: `F R U R' U' F'`
  - T: `R U R' U' R' F R F'`
  - L: `F R' F' R U R U' R'`
- **Ortega PBL (5/5)**:
  - Adj/Adj (oba paski z przodu): `R2 U' B2 U2 R2 U' R2`
  - Adj/Diag (pasek góra z przodu): `R U' R F2 R' U R'`
  - Diag/Diag (brak pasków): `R2 F2 R2`
  - T-Perm (dół gotowy, pasek na L): `R U R' U' R' F R2 U' R' U' R U R' F'`
  - Y-Perm (dół gotowy, brak pasków): `F R U' R' U' R U R' F' R U R' U' R' F R F'`

### 3×3 (`RUBIK3_LEVELS`)
- **LBL**: `U R U' R' U' F' U F` (krawędź w prawo), `U' L' U L U F U' F'` (krawędź w lewo), `F R U R' U' F'` (krzyż), `R U R' U R U2 R'` (Sune), `U R U' L' U R' U' L` (Niklas).
- **F2L**: 6 sprawdzonych przypadków intuicyjnych dla slotu `FR`.
- **2-Look OLL (10/10)**:
  - EOLL: Linia (`F R U R' U' F'`), Kąt (`f R U R' U' f'`), Kropka (`F R U R' U' F' f R U R' U' f'`).
  - OCLL: Sune, Antisune, H (`R U R' U R U' R' U R U2 R'`), Pi (`R U2 R2 U' R2 U' R2 U2 R`), T (`r U R' U' r' F R F'`), U (`R2 D R' U2 R D' R' U2 R'`), L (`F' r U R' U' r' F R`).
- **2-Look PLL (6/6) + Bonus Full PLL (4)**:
  - CPLL: T-Perm, Y-Perm.
  - EPLL: Ua (`R U' R U R U R U' R' U' R2`), Ub (`R2 U R U R' U' R' U' R' U R'`), H (`M2 U M2 U2 M2 U M2`), Z (`M' U M2 U M2 U M' U2 M2`).
  - Full PLL: Jb, Aa, F, Ra.
