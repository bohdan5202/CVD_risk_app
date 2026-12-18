import { Service, signal, computed } from '@angular/core';

import type {Sex,Unit ,LipidValues, LipidResult } from './lipid.model';


@Service()
export class Lipid {
  sex = signal<Sex>('male')
  unit = signal<Unit>('mgdl')

  values = signal<LipidValues>({total: 170 , ldl: 100 , hdl: 55, tg: 100})

  private readonly factor: Record<keyof LipidValues, number> = {
    total: 38.64,
    ldl: 38.64 ,
    hdl: 38.64 ,
    tg: 88.62
  };

  setValue(key: keyof LipidValues, value: number) {
    const mgdl = this.unit() === 'mmol' ? this.factor[key] * value : value;
    this.values.update(old => ({ ...old ,[key]: mgdl}))
  }


  unitLabel = computed(() => (this.unit() === 'mmol' ? 'mmol/L' : 'mg/dL'));

  // mg/dL → the unit the user picked (for display only)
  private toUnit(key: keyof LipidValues, mgdl: number, digits = 2): number {
    return this.unit() === 'mmol' ? +(mgdl / this.factor[key]).toFixed(digits) : mgdl;
  }

  // For the input field: 3 decimals, so typing e.g. 5.125 is not rewritten to 5.13
  displayValue(key: keyof LipidValues): number {
    return this.toUnit(key, this.values()[key], 3);
  }

  results = computed<LipidResult[]>(() => {
    const v = this.values();
    const hdlMin = this.sex() === 'female' ? 45 : 40;

    const row = (name: string, key: keyof LipidValues, sign: '<' | '>', limit: number): LipidResult => ({
      name,
      value: this.toUnit(key, v[key]),
      unit: this.unit(),
      range: `${sign} ${this.toUnit(key, limit)}`,
      ok: sign === '<' ? v[key] < limit : v[key] > limit,
    });

    return [
      row('Total cholesterol', 'total', '<', 190),
      row('LDL',               'ldl',   '<', 115),
      row('HDL',               'hdl',   '>', hdlMin),
      row('Triglycerides',     'tg',    '<', 150),
    ];
  });

  outOfRange = computed(() => this.results().filter(r => !r.ok).length);

  biomarkers = computed(() => {
    const v = this.values();
    const ratio = v.tg / v.hdl;
    const remnant = v.total - v.ldl - v.hdl;
    return {
      ratio,
      ratioRating:   ratio > 2 ? 'poor' : ratio >= 1 ? 'good' : 'very good',
      remnant,
      remnantRating: remnant > 25 ? 'poor' : remnant >= 18 ? 'good' : 'very good',
    };
  });

  valid = computed(() => Object.values(this.values()).every(v => v > 0));
}
