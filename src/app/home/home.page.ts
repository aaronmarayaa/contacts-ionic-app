import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel, IonSearchbar, IonList, IonListHeader, IonItem, IonAvatar, IonSegmentView, IonSegmentContent, IonFab, IonFabButton, IonFabList, IonModal, IonImg } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {ellipsisVertical, add} from 'ionicons/icons';
import contacts from './contacts.json';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel, IonSearchbar, IonList, IonListHeader, IonItem, IonAvatar, IonSegmentView, IonSegmentContent, IonFab, IonFabButton, IonFabList, IonModal, IonImg],
})
export class HomePage {
  listContacts = contacts.names;
  constructor() {
    addIcons({ellipsisVertical, add});
  }
}
