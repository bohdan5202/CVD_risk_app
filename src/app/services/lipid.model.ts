
export type Sex = 'male' | 'female';
export type Unit = 'mgdl' | 'mmol';

export interface LipidValues {
  total: number
  ldl: number
  hdl: number
  tg: number
}

// values stored in mg/dL
export interface LipidResult {
  name: string
  value: number
  unit: Unit
  range: string
  ok: boolean
}
