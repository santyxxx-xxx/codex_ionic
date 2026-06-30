import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonSpinner,
  IonText,
  IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Geolocation } from '@capacitor/geolocation';
import { locationOutline, refreshOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonSpinner,
    IonText,
    IonIcon
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {
  latitude: number | null = null;
  longitude: number | null = null;
  accuracy: number | null = null;

  loading = false;
  errorMessage = '';

  constructor() {
    addIcons({
      locationOutline,
      refreshOutline
    });
  }

  async obtenerUbicacion() {
    this.loading = true;
    this.errorMessage = '';

    try {
      const permiso = await Geolocation.requestPermissions();

      if (permiso.location !== 'granted') {
        this.errorMessage = 'Permiso de ubicación denegado.';
        return;
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });

      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
      this.accuracy = position.coords.accuracy;
    } catch (error) {
      this.errorMessage = 'No se pudo obtener la ubicación.';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  abrirEnMapa() {
    if (this.latitude === null || this.longitude === null) return;

    const url = `https://www.google.com/maps?q=${this.latitude},${this.longitude}`;
    window.open(url, '_blank');
  }
}