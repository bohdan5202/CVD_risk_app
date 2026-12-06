import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
  IonInput, IonLabel, IonSegment, IonSegmentButton, IonButton, IonNote,
} from '@ionic/angular';

import { Lipid } from '../services/lipid';
import type { LipidValues } from '../services/lipid.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem,
    IonInput, IonLabel, IonSegment, IonSegmentButton, IonButton, IonNote,
  ],
})
export class HomePage {
  lipid = inject(Lipid);

  fields: { key: keyof LipidValues; label: string }[] = [
    { key: 'total', label: 'Total cholesterol' },
    { key: 'ldl',   label: 'LDL' },
    { key: 'hdl',   label: 'HDL' },
    { key: 'tg',    label: 'Triglycerides' },
  ];

  get unitLabel() {
    return this.lipid.unit() === 'mmol' ? 'mmol/L' : 'mg/dL';
  }

  onInput(key: keyof LipidValues, event: CustomEvent) {
    this.lipid.setValue(key, Number(event.detail.value));
  }
}
