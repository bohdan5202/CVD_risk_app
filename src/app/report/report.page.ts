import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton,
  IonList, IonItem, IonLabel, IonBadge, IonNote,IonButton
} from '@ionic/angular';

import { Lipid } from '../services/lipid';

@Component({
  selector: 'app-report',
  templateUrl: './report.page.html',
  styleUrls: ['./report.page.scss'],
  imports: [
    DecimalPipe, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton,
    IonBackButton, IonList, IonItem, IonLabel, IonBadge, IonNote, RouterLink
  ],
})
export class ReportPage {
  lipid = inject(Lipid);
}
