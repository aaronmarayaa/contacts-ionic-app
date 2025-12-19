import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonBackButton, IonAvatar, IonButton, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { call, chatboxEllipses, ellipsisVertical, phonePortraitOutline, videocam } from 'ionicons/icons';

@Component({
  selector: 'app-contact-info',
  templateUrl: './contact-info.page.html',
  styleUrls: ['./contact-info.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonBackButton, IonAvatar, IonButton, IonIcon, IonLabel]
})
export class ContactInfoPage implements OnInit {

  contact: any;
  phone: string;
  index: number;

  constructor() {
    this.contact = history.state.names;
    this.phone = history.state.phone;
    this.index = history.state.index;

    addIcons({ellipsisVertical, call, chatboxEllipses, videocam})
  }

  contactIcons = [
    '../../assets/img/contactIcon1.svg',
    '../../assets/img/contactIcon2.svg',
    '../../assets/img/contactIcon3.svg'
  ];
  
  getRandomIcon(): string {
    return this.contactIcons[this.index % this.contactIcons.length];
  }

  ngOnInit() {
  }

}
