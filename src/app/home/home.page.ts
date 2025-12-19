import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel, IonSearchbar, IonList, IonListHeader, IonItem, IonAvatar, IonSegmentView, IonSegmentContent, IonFab, IonFabButton, IonModal, IonInput, IonBadge, IonToast, IonCheckbox } from '@ionic/angular/standalone';
import {addIcons} from 'ionicons';
import {ellipsisVertical, add, checkmarkOutline, closeOutline, personOutline, callOutline, idCardOutline, call, informationCircleOutline, backspaceOutline, keypad, trashBin, trash} from 'ionicons/icons';
import contacts from './contacts.json';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, IonSegment, IonSegmentButton, IonLabel, IonSearchbar, IonList, IonListHeader, IonItem, IonAvatar, IonSegmentView, IonSegmentContent, IonFab, IonFabButton, IonModal, IonInput, IonBadge, IonToast, IonCheckbox],
})
export class HomePage {
  listContacts = contacts.names;
  newName = '';
  newNumber = '';

  contactIcons = [
    '../../assets/img/contactIcon1.svg',
    '../../assets/img/contactIcon2.svg',
    '../../assets/img/contactIcon3.svg'
  ];
  
  getRandomIcon(index: number): string {
    return this.contactIcons[index % this.contactIcons.length];
  }

  saveContact() {
    if (!this.newName.trim() || !this.newNumber.trim()) return;
  
    const firstLetter = this.newName.charAt(0).toUpperCase();
  
    const group = this.listContacts.find(c => c.letter === firstLetter);
  
    if (group) {
      group.items.push({
        name: this.newName.trim(),
        phone: this.newNumber.trim(),
        callCount: 0,
        missedCall: false,
        missedCount: 0
      });
    }
    this.newName = '';
    this.newNumber = '';
  }

  isFormValid(): boolean {
    return (
      this.newName.trim().length > 0 &&
      this.newNumber.length === 11
    );
  }

  contactInfo(names: any, phone: string, index: number) {
    this.router.navigate(['/contact-info'], {
      state: { names, phone, index }
    })
  }

  dialValue = '';

  keys = [
    { number: '1', letters: '' },
    { number: '2', letters: 'ABC' },
    { number: '3', letters: 'DEF' },
    { number: '4', letters: 'GHI' },
    { number: '5', letters: 'JKL' },
    { number: '6', letters: 'MNO' },
    { number: '7', letters: 'PQRS' },
    { number: '8', letters: 'TUV' },
    { number: '9', letters: 'WXYZ' },
    { number: '*', letters: '' },
    { number: '0', letters: '+' },
    { number: '#', letters: '' },
  ];

  pressKey(key: any) {
    this.dialValue += key.number;
  }

  deleteLast() {
    this.dialValue = this.dialValue.slice(0, -1);
  }

  editMode = false;
  selectedContacts: any[] = [];

  toggleEdit() {
    this.editMode = !this.editMode;

    if (!this.editMode) {
      this.selectedContacts = [];
    }
  }

  toggleSelection(person: any) {
    const index = this.selectedContacts.indexOf(person);

    if (index > -1) {
      this.selectedContacts.splice(index, 1);
    } else {
      this.selectedContacts.push(person);
    }
  }

  isSelected(person: any): boolean {
    return this.selectedContacts.includes(person);
  }

  public toastButtons = [
    {
      text: 'Delete',
      handler: () => {
        this.deleteSelected();
      },
    },
  ];

  deleteSelected() {
    this.listContacts.forEach(group => {
      group.items = group.items.filter(person => 
        !this.selectedContacts.includes(person)
      );
    });
    this.selectedContacts = [];
  }

  constructor(private router: Router) {
    addIcons({
      ellipsisVertical, 
      add, 
      checkmarkOutline, 
      closeOutline, 
      personOutline, 
      callOutline,
      idCardOutline,
      call,
      informationCircleOutline,
      backspaceOutline,
      keypad,
      trash
    });
  }
}
