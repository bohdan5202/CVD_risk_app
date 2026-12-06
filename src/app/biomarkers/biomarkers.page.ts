import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge,
} from '@ionic/angular';

import { Lipid } from '../services/lipid';

@Component({
  selector: 'app-biomarkers',
  templateUrl: './biomarkers.page.html',
  styleUrls: ['./biomarkers.page.scss'],
  imports: [
    DecimalPipe, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonBadge,
  ],
})
export class BiomarkersPage {
  lipid = inject(Lipid);

  color(rating: string) {
    return rating === 'poor' ? 'danger' : rating === 'good' ? 'warning' : 'success';
  }
}
