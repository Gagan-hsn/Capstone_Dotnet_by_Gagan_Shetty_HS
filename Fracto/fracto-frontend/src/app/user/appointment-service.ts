// src/app/appointment-service.ts
import { Injectable } from '@angular/core';
import { api } from '../api';

// Must match backend DTO exactly
export interface CreateAppointmentDto {
  doctorId: number;
  appointmentDate: string; // "YYYY-MM-DD"
  timeSlot: string;
}

export interface AppointmentDto {
  id: number;
  userId: number;
  userName: string;
  doctorId: number;
  doctorName: string;
  appointmentDate: string;
  timeSlot: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  constructor() {}

  // Book a new appointment
  async bookAppointment(createDto: CreateAppointmentDto): Promise<AppointmentDto> {
    const res = await api.post<AppointmentDto>('/api/Appointment', createDto);
    return res.data;
  }

  // Get all appointments for logged-in user
  async getMyAppointments(): Promise<AppointmentDto[]> {
    const res = await api.get<AppointmentDto[]>('/api/Appointment/my-appointments');
    return res.data;
  }

  // Cancel an appointment
  async cancelAppointment(id: number): Promise<void> {
    await api.put(`/api/Appointment/${id}/cancel`, {});
  }

  // Admin: Get all appointments
  async getAllAppointments(): Promise<AppointmentDto[]> {
    const res = await api.get<AppointmentDto[]>('/api/Appointment');
    return res.data;
  }
}
