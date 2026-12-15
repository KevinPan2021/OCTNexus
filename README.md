<p align="center"><img src="images/banner.png" alt="OCTNexus — Retinal &amp; Choroidal Analysis" width="640"></p>

# OCTNexus

OCTNexus is a Windows application for analysing optical coherence tomography (OCT) and OCT angiography volumes of the retina and choroid. It segments retinal and choroidal layers with deep learning, lets you review and correct them, and turns them into en-face maps and measurements for geographic atrophy, the choroid, the outer retina, drusen, hyper-reflective foci and choriocapillaris flow deficits.

<p align="center"><a href="https://script.google.com/macros/s/AKfycbzzxHsWQQ5liiECFxbX4nUsCAix-M44_p1_PGh-ao6yeHBpzF7bjEHPrwV9irS9sODWkg/exec"><img src="images/download.png" alt="Download OCTNexus" width="360"></a></p>

<p align="center">Downloads are available on request: fill in the short form and you will receive a link by email once approved.</p>

## What it does

- **Import** scans from Zeiss, Heidelberg (.e2e), Topcon (.fds/.fda), Optovue and Bioptigen (.oct), Intalight and others: DICOM, AVI, IMG and TIFF volumes, with structure and flow pairs, field of view and eye taken from the file name.
- **Segmentation** of seven boundaries (ILM, RNFL, INL, OPL, RPE, BM, CSI) on structural or OAC data, with an uncertainty view, fovea, optic nerve head and vessel detection.
- **Manual editing** by adding points, moving points or drawing, with propagation to neighbouring B-scans, smoothing and unlimited undo. Every edit saves automatically.
- **Projection**: any number of custom slabs between any two layers, for structure and angiography, exported as images and a table.
- **Link and registration** of repeated visits or devices onto one reference, so maps and edits line up.
- **GA detection** on en-face projections, with lesion area, perimeter and circularity, and pen tools for review.
- **Choroidal analysis**: thickness, vascularity and choroidal vascularity index (CVI) maps and fovea-grid measurements.
- **Outer retinal thickness**, **drusen** area and volume, **hyper-reflective foci** and **choriocapillaris flow deficits**, each with exclusion masks (optic nerve head, vessels, GA) or GA inclusion zones.
- **Runs on a GPU or CPU**: uses a compatible NVIDIA GPU when present and falls back to the CPU otherwise. Java, Python and CUDA are bundled, so nothing else needs installing.
- **Updates itself**: at start, OCTNexus shows what changed in a new version and downloads only the files that changed.

## Screenshots

| | |
|---|---|
| ![Segmentation](images/segmentation.png) | ![Projection](images/projection.png) |
| **Segmentation** with layer editing | **Projection** of custom slabs |
| ![GA detection](images/ga.png) | ![Choroidal analysis](images/choroid.png) |
| **GA detection** and lesion review | **Choroidal analysis** |
| ![Drusen](images/drusen.png) | ![Link](images/link.png) |
| **Drusen** area and volume | **Link** and registration |
| ![Import](images/import.png) | |
| **Import** of a folder of scans | |

## Requirements

- Windows 10 or 11, 64-bit
- 16 GB of memory or more recommended, and about 4 GB of free disk space for the installation
- Optional: an NVIDIA GPU with a current driver, for faster segmentation and detection

## Installing

1. Click **Download OCTNexus** above and send the request form.
2. When your request is approved you will get an email with your personal download link.
3. Download the installer and double-click it. No administrator rights are needed. If Windows shows "Windows protected your PC", choose **More info**, then **Run anyway**.
4. Start OCTNexus from the Start menu or desktop, then register or sign in with your email.

A built-in Tutorial (in the menu bar) walks through every workspace.

## Contact

- kevinpan@uw.edu
- oceanpj@uw.edu
- thanu56@uw.edu

OCTNexus is a research tool. It is not a medical device and is not intended for clinical diagnosis.
