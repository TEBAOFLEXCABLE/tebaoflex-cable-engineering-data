# Industrial Cable Engineering Reference Data & Cross-Reference Matrix

Open-access, machine-readable engineering tables (CSV / JSON / Markdown) and a zero-dependency Node.js sizing CLI for heavy-duty **mining trailing**, **port crane reeling**, **flexible rubber**, and **offshore marine** industrial cables across **DIN VDE 0250**, **EN 50525 / IEC 60228**, **ICEA S-75-381 / UL**, **JIS C 3327**, **NEK 606**, and **AS/NZS 1802 / 2802** standards.

Maintained by the engineering team at **[Jiangsu TEBAOFLEX Special Cable Co., Ltd.](https://tebaoflexrubbercable.com/)** (Taicang, Suzhou, China — ISO 9001 / 14001 / 45001 certified, equipped with an in-house 35 kV shielded partial-discharge Faraday testing laboratory).

> **Interactive Web Workbench:** Need instant multi-layer drum thermal diagrams, live voltage-drop comparison, and searchable cross-referencing in your browser? Use our free online **[Industrial Cable Sizing, Reel Derating & Cross-Reference Calculator](https://tebaoflexrubbercable.com/cable-engineering-calculator/)** or browse **[PDF Technical Datasheets](https://tebaoflexrubbercable.com/technical-datasheets/)**.

---

## Repository Contents

| Path | Format | Engineering Scope |
|---|---|---|
| [`data/iec-60228-class5-copper-ampacity.csv`](data/iec-60228-class5-copper-ampacity.csv) | CSV | IEC 60228 Class 5 flexible copper DC/AC resistance (`20 °C` & `90 °C`), reactance, nearest AWG/kcmil, and `90 °C EPR` vs `60 °C` free-air ampacity (`1.5`–`300 mm²`) |
| [`data/din-vde-0298-4-reel-drum-derating.csv`](data/din-vde-0298-4-reel-drum-derating.csv) | CSV | DIN VDE 0298-4 Table 27 multi-layer cable reeling drum reduction factors (`1–5 layers`, festoon) and ambient temperature correction (`20 °C`–`60 °C`) |
| [`data/international-cable-cross-reference.csv`](data/international-cable-cross-reference.csv) | CSV | 13 core industrial cable families mapped across DIN VDE, ICEA/UL, JIS C 3327, EN/IEC, NEK 606, BS, and AS/NZS with substitution caveats |
| [`data/international-cable-cross-reference.json`](data/international-cable-cross-reference.json) | JSON | Structured JSON version of the 13-family cross-reference dataset for BOM automation and engineering scripts |
| [`data/shd-gc-2kv-35kv-dimensions-ampacity.csv`](data/shd-gc-2kv-35kv-dimensions-ampacity.csv) | CSV | ICEA S-75-381 `Type SHD-GC` 2 kV–35 kV shielded mining trailing cable OD, weight, EPR wall, grounding & 90 °C ampacity |
| [`data/type-g-gc-2kv-ampacity-od-weight.csv`](data/type-g-gc-2kv-ampacity-od-weight.csv) | CSV | ICEA S-75-381 / UL 1650 `Type G-GC` 2000 V portable mining cable (`8 AWG`–`500 kcmil`) OD, weight, bend radius & ampacity |
| [`data/dlo-2kv-14awg-1111kcmil-ampacity.csv`](data/dlo-2kv-14awg-1111kcmil-ampacity.csv) | CSV | UL 44 RHH/RHW-2 `DLO` 2000 V flexible power cable (`14 AWG`–`1111.1 kcmil`) stranding, OD, 90 °C & 75 °C terminal ampacity |
| [`data/pnct-2pnct-3pnct-jis-c-3327-sizes.csv`](data/pnct-2pnct-3pnct-jis-c-3327-sizes.csv) | CSV | JIS C 3327 / JCS 4363 `2PNCT`, `3PNCT`, `2PNCT-SB`, `2PNCT-H-U` & `H-3PNCT` 6.6 kV crane cable sizes & bend radii |
| [`data/nek-606-rfou-bfou-06-1kv-specs.csv`](data/nek-606-rfou-bfou-06-1kv-specs.csv) | CSV | NEK 606 `RFOU (P1/P8)` vs `BFOU (P5/P12)` IEC 60331 fire-resistant SHF2 MUD offshore OD, weight & 45 °C ampacity |
| [`standards/din-vde-0250-nsshou-ntscgewou.md`](standards/din-vde-0250-nsshou-ntscgewou.md) | Markdown | DIN VDE 0250-812 `NSSHÖU (NSSHOU / NSSHOEU)` & DIN VDE 0250-813 `(N)TSCGEWÖU (NTSCGEWOU / NTSCGEWOEU)` reference |
| [`standards/jis-c-3327-2pnct-3pnct-crane-cables.md`](standards/jis-c-3327-2pnct-3pnct-crane-cables.md) | Markdown | JIS C 3327 / JCS 4363 `2PNCT`, `2PNCT-B`, `3PNCT`, and `H-3PNCT` (600 V – 6.6 kV) port crane cable reference |
| [`standards/icea-s-75-381-shd-gc-dlo-mining-cables.md`](standards/icea-s-75-381-shd-gc-dlo-mining-cables.md) | Markdown | ICEA S-75-381 `Type SHD-GC` (2 kV–25 kV), `Type G-GC`, `Mining VFD 3+3+GC`, and `UL 44 DLO 2000 V` reference |
| [`standards/nek-606-rfou-bfou-offshore-cables.md`](standards/nek-606-rfou-bfou-offshore-cables.md) | Markdown | NEK 606 `RFOU (P1/P8)` flame-retardant vs `BFOU (P5/P12)` IEC 60331 fire-resistant SHF2 MUD offshore cable reference |
| [`tools/voltage_drop_derating.mjs`](tools/voltage_drop_derating.mjs) | JavaScript | Zero-dependency Node.js CLI calculator computing voltage drop and DIN VDE 0298-4 multi-layer drum ampacity directly from the CSV datasets |

---

## Quick-Reference: DIN VDE 0298-4 Cable Reel Multi-Layer Derating

| Winding Condition | Energized Layers | Derating Factor (`k_drum`) |
|---|---|---:|
| Straight trailing / free air | 0 (unwound) | `1.00` |
| Monospiral / cylindrical drum | 1 layer | `0.80` |
| Cylindrical reeling drum | 2 layers | `0.61` |
| Cylindrical reeling drum | 3 layers | `0.49` |
| Cylindrical reeling drum | 4 layers | `0.42` |
| Cylindrical reeling drum | 5 layers | `0.38` |
| Bundled overhead crane festoon | Stacked loops | `0.75` |

---

## Quick-Reference: International Standard Cross-Reference Matrix

| Primary Designation | Standard | Voltage | Functional Equivalents (Verify Specs Before Substituting) | Datasheet |
|---|---|---|---|---|
| **NSSHÖU / NSSHOU / NSSHOEU** | DIN VDE 0250-812 | `0.6/1 kV` | ICEA Type W / G-GC (2 kV); BS 6708 Type 7; AS/NZS 1802 Type 209 | [NSSHÖU Specs](https://tebaoflexrubbercable.com/product/nsshoeu-0-6-1kv-heavy-duty-rubber-mining-cable/) |
| **(N)TSCGEWÖU / NTSCGEWOU** | DIN VDE 0250-813 | `3.6/6–20/35 kV` | ICEA Type SHD-GC (5–25 kV); AS/NZS 2802 Types 409–455; JIS H-3PNCT | [(N)TSCGEWÖU Specs](https://tebaoflexrubbercable.com/product/ntscgewou-flexible-trailing-cable-mining-tunnelling-power-supply-vde-0250-813-3-6-6kv-20-35kv/) |
| **Type SHD-GC** | ICEA S-75-381 | `2–35 kV` | DIN VDE 0250-813 (N)TSCGEWÖU; AS/NZS 2802; BS 6708 Type 7S/11 | [SHD-GC 2–35 kV Hub](https://tebaoflexrubbercable.com/shd-gc-cable/) |
| **Type G-GC** | ICEA S-75-381 / UL 1650 | `2000 V` | DIN VDE 0250-812 NSSHÖU; AS/NZS 1802 Type 209 | [Type G-GC 2 kV Specs](https://tebaoflexrubbercable.com/product/type-g-gc-2kv-mining-power-cable-with-reinforced-tse-jacket-tebaoflex/) |
| **PNCT / 2PNCT / 3PNCT** | JIS C 3327 | `600 V–6.6 kV` | DIN VDE 0250-814 (N)SHTOEU-J; EN 50525 H07RN-F (non-reeling) | [PNCT Series Hub](https://tebaoflexrubbercable.com/pnct-2pnct-3pnct-rubber-cable-series/) |
| **H-3PNCT / FG-RE-3PNCT** | JCS 4363 | `3.3 & 6.6 kV` | DIN VDE 0250-813 (N)TSCGEWÖU (3.6/6 & 6/10 kV); SHD-GC 5/8 kV | [H-3PNCT Specs](https://tebaoflexrubbercable.com/product/h-3pnct-fg-re-3pnct-3-3kv-6-6kv-mv-crane-reeling-cable/) |
| **H07RN-F / H07RN8-F** | EN 50525-2-21 | `450/750 V` | UL 62 SOOW (600 V); JIS 2PNCT (600 V); BS 7919 | [H07RN-F Specs](https://tebaoflexrubbercable.com/product/h07rn-f-450-750v-heavy-duty-flexible-rubber-cable-tebaoflex/) |
| **DLO 2000 V** | UL 44 / AAR S-501 | `2000 V` | DIN VDE 0250-602 NSGAFÖU (1.8/3 kV); IEEE 1580 Type P | [DLO 2 kV Specs](https://tebaoflexrubbercable.com/product/dlo-2kv-flexible-diesel-locomotive-cable/) |
| **RFOU (P1/P8) / BFOU (P5/P12)** | NEK 606 | `0.6/1–18/30 kV` | BS 6883 / BS 7917; IEEE 1580 Type P (armored / mica fire-resistant) | [RFOU](https://tebaoflexrubbercable.com/product/rfou-0-6-1kv-offshore-power-cable-tebaoflex/) / [BFOU](https://tebaoflexrubbercable.com/product/bfou-0-6-1kv-fire-resistant-power-cable-tebaoflex/) |

---

## Running the CLI Sizing Script

Requires Node.js 18+ (zero external npm packages):

```bash
# Example: 1000 V 3-phase mining reeling drum, 140 A, 180 m, 2 layers wound, 30 C ambient
node tools/voltage_drop_derating.mjs --voltage 1000 --current 140 --length 180 --layers 2 --ambient 30 --maxvd 5

# Example: 6600 V 3-phase port crane drum, 95 A, 250 m, 3 layers wound, 40 C ambient
node tools/voltage_drop_derating.mjs --voltage 6600 --current 95 --length 250 --layers 3 --ambient 40 --maxvd 3
```

---

## Official Engineering Resources & Verified Factory Profile

- **Official Technical Catalog (669+ Cable Constructions):** https://tebaoflexrubbercable.com/
- **Interactive Sizing & Cross-Reference Workbench:** https://tebaoflexrubbercable.com/cable-engineering-calculator/
- **Downloadable PDF Technical Datasheets:** https://tebaoflexrubbercable.com/technical-datasheets/
- **DIN VDE 0250 Cables Hub:** https://tebaoflexrubbercable.com/din-vde-cables/
- **UL / CSA / ICEA / MSHA Cables Hub:** https://tebaoflexrubbercable.com/ul-csa-icea-cables/
- **SHD-GC 2 kV – 35 kV Mining Trailing Cable Hub:** https://tebaoflexrubbercable.com/shd-gc-cable/
- **JIS PNCT / 2PNCT / 3PNCT Port Crane Hub:** https://tebaoflexrubbercable.com/pnct-2pnct-3pnct-rubber-cable-series/
- **Medium-Voltage Flexible Cables (3.6/6 kV – 25 kV):** https://tebaoflexrubbercable.com/medium-voltage-flexible-cables/
- **Global Export Delivery Cases (28+ Projects):** https://tebaoflexrubbercable.com/global-cable-application-cases/
- **Certifications & 35 kV HV Testing Lab:** https://tebaoflexrubbercable.com/certifications/
- **Engineering Video Cutaways (YouTube):** https://www.youtube.com/@tebaoflexrubbercable
- **Verified Organization Profile (Crunchbase):** https://www.crunchbase.com/organization/tebaoflex-cable

---

## Disclaimer & License

All engineering lookup values are provided for preliminary electrical and mechanical sizing reference. Final cable selection must verify site-specific fault current, ground-monitoring relay impedance, altitude derating, axial pulling tension, and applicable regional approvals.

- **Code (`tools/`):** [MIT License](LICENSE)
- **Reference Data & Documentation (`data/`, `standards/`):** CC BY 4.0 — attribution to **TEBAOFLEX Cable** (https://tebaoflexrubbercable.com/).
