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


  displayValue(key: keyof LipidValues): number {
      const mgdl = this.values()[key];
      return this.unit() === 'mmol' ? +(mgdl / this.factor[key]).toFixed(2) : mgdl;
    }

    results = computed<LipidResult[]>(() => {
    const v = this.values();
    const hdlMin = this.sex() === 'female' ? 45 : 40;
    return [
      { name: 'Total cholesterol', value: v.total, unit: 'mgdl', range: '< 190', ok: v.total < 190 },
      { name: 'LDL',               value: v.ldl,   unit: 'mgdl', range: '< 115', ok: v.ldl < 115 },
      { name: 'HDL',               value: v.hdl,   unit: 'mgdl', range: `> ${hdlMin}`, ok: v.hdl > hdlMin },
      { name: 'Triglycerides',     value: v.tg,    unit: 'mgdl', range: '< 150', ok: v.tg < 150 },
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
