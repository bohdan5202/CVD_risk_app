import { Service, signal } from '@angular/core';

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
}
