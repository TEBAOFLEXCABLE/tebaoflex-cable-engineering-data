#!/usr/bin/env node
/**
 * TEBAOFLEX Open Cable Voltage Drop & DIN VDE 0298-4 Reel Drum Derating CLI
 * Zero external dependencies (Node.js 18+).
 *
 * Interactive Web Version + 13-Family Cross-Reference Matrix:
 *   https://tebaoflexrubbercable.com/cable-engineering-calculator/
 *
 * Usage:
 *   node tools/voltage_drop_derating.mjs --voltage 1000 --current 140 --length 180 --layers 2 --ambient 30 --maxvd 5
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');

function parseArgs(argv) {
  const out = { voltage: 1000, current: 140, length: 180, layers: 2, ambient: 30, pf: 0.85, maxvd: 5, system: '3ph' };
  for (let i = 2; i < argv.length; i += 2) {
    const k = (argv[i] || '').replace(/^--/, '');
    const v = argv[i + 1];
    if (v === undefined) continue;
    if (k === 'system') out.system = v;
    else if (k in out) out[k] = Number(v);
  }
  return out;
}

function loadCsv(file) {
  const lines = fs.readFileSync(path.join(dataDir, file), 'utf8').trim().split(/\r?\n/);
  const headers = lines[0].split(',');
  return lines.slice(1).map(l => {
    const vals = l.split(',');
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = vals[idx]; });
    return obj;
  });
}

const args = parseArgs(process.argv);
const sizes = loadCsv('iec-60228-class5-copper-ampacity.csv');
const drumMap = { 0: 1.00, 1: 0.80, 2: 0.61, 3: 0.49, 4: 0.42, 5: 0.38 };
const amb90Map = { 20: 1.08, 25: 1.04, 30: 1.00, 35: 0.96, 40: 0.91, 45: 0.87, 50: 0.82, 55: 0.76, 60: 0.71 };

const kDrum = drumMap[args.layers] ?? 0.61;
const kAmb = amb90Map[args.ambient] ?? 1.00;
const kTotal = kDrum * kAmb;
const pf = args.system === 'dc' ? 1.0 : Math.min(1, Math.max(0.5, args.pf));
const sinPhi = Math.sqrt(Math.max(0, 1 - pf * pf));
const mult = args.system === '3ph' ? Math.sqrt(3) : 2.0;

let recommended = null;
for (const row of sizes) {
  const rOp = Number(row.r_ac_90c_ohm_per_km);
  const xOp = args.system === 'dc' ? 0 : Number(row.reactance_x_ohm_per_km);
  const i0 = Number(row.ampacity_90c_epr_30c_air_a);
  const iDerated = i0 * kTotal;
  const vdV = mult * args.current * (args.length / 1000) * (rOp * pf + xOp * sinPhi);
  const vdPct = (vdV / args.voltage) * 100;
  if (iDerated >= args.current && vdPct <= args.maxvd) {
    recommended = {
      size_mm2: Number(row.cross_section_mm2),
      nearest_awg: row.nearest_awg_kcmil,
      r_ac_90c_ohm_per_km: rOp,
      free_air_i0_a: i0,
      derated_ampacity_a: Math.floor(iDerated),
      voltage_drop_v: Number(vdV.toFixed(2)),
      voltage_drop_pct: Number(vdPct.toFixed(2)),
    };
    break;
  }
}

console.log(JSON.stringify({
  inputs: args,
  derating: { k_drum: kDrum, k_ambient: kAmb, k_total: Number(kTotal.toFixed(3)) },
  recommended: recommended || 'Exceeds 300 mm2 single run — evaluate parallel runs or higher system voltage',
  interactive_web_tool: 'https://tebaoflexrubbercable.com/cable-engineering-calculator/',
}, null, 2));
