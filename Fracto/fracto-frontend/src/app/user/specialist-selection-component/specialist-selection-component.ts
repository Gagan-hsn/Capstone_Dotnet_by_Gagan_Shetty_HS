import { Component, OnInit } from '@angular/core';
import { DoctorService, DoctorDto, SpecializationDto } from '../doctor-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DoctorListComponent } from '../doctor-list-component/doctor-list-component';

@Component({
  selector: 'app-specialist-selection',
  imports: [FormsModule, CommonModule, DoctorListComponent],
  templateUrl: './specialist-selection-component.html',
  styleUrls: ['./specialist-selection-component.css']
})
export class SpecialistSelectionComponent implements OnInit {
  cities: string[] = [];
  specializations: SpecializationDto[] = [];
  selectedCity: string = '';
  selectedSpecializationId: number = 0;
  minRating: number = 0;

  doctors: DoctorDto[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private doctorService: DoctorService, private router: Router) {}

  ngOnInit() {
    if (this.isTokenExpired()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadCities();
    this.loadSpecializations();
    this.loadAllDoctors(); // Load all doctors on init
  }

  isTokenExpired(): boolean {
    const token = localStorage.getItem('authToken') ?? localStorage.getItem('token');
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp;
      return Date.now() / 1000 > exp;
    } catch {
      return true;
    }
  }

  async loadCities() {
    try {
      const res = await this.doctorService.getCities();
      this.cities = res;
    } catch (err) {
      console.error(err);
    }
  }

  async loadSpecializations() {
    try {
      const res = await this.doctorService.getSpecializations();
      this.specializations = res;
    } catch (err) {
      console.error(err);
    }
  }

  async loadAllDoctors() {
    this.loading = true;
    this.errorMessage = '';

    try {
      const res = await this.doctorService.getAllDoctors();
      this.doctors = res;
      if (this.doctors.length === 0) {
        this.errorMessage = 'No doctors available';
      }
    } catch (err) {
      console.error(err);
      this.errorMessage = 'Failed to load doctors';
    } finally {
      this.loading = false;
    }
  }

  async SearchDoctors() {
    this.errorMessage = '';

    if (!this.selectedCity && this.selectedSpecializationId <= 0) {
      // show all doctors without filtering
      this.loadAllDoctors();
      return;
    }

    // Apply filtering
    this.loading = true;
    try {
      const res = await this.doctorService.searchDoctors(this.selectedCity, this.selectedSpecializationId, this.minRating);
      this.doctors = res;
      if (this.doctors.length === 0) {
        this.errorMessage = 'No doctors found for the selected criteria';
      }
    } catch (err) {
      console.error(err);
      this.errorMessage = 'No Doctor Found In City';
    } finally {
      this.loading = false;
    }
  }
}
