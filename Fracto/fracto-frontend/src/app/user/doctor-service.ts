// src/app/doctor-service.ts
import { Injectable } from '@angular/core';
import { api } from '../api'; // adjust relative path if needed

export interface DoctorDto {
  id: number;
  name: string;
  city: string;
  rating: number;
  profileImagePath?: string;
  specializationId: number;
  specializationName: string;
}

export interface CreateDoctorDto {
  name: string;
  city: string;
  specializationId: number;
}

export interface UpdateDoctorDto {
  name: string;
  city: string;
  specializationId: number;
}

export interface SpecializationDto {
  specializationId: number;
  specializationName: string;
}

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  constructor() {}

  // ========================== USER SIDE ====================================

  // Fetch all unique cities from backend
  async getCities(): Promise<string[]> {
    const res = await api.get<string[]>('/api/Doctor/cities');
    return res.data;
  }

  async searchDoctors(city: string, specializationId: number, minRating: number = 0): Promise<DoctorDto[]> {
    const res = await api.get<DoctorDto[]>('/api/Doctor/search', {
      params: { city, specializationId, minRating },
    });
    return res.data;
  }

  async getSpecializations(): Promise<SpecializationDto[]> {
    const res = await api.get<SpecializationDto[]>('/api/Doctor/specializations');
    return res.data;
  }

  // getting doctors list for the user to display
  async getAllDoctors(): Promise<DoctorDto[]> {
    const res = await api.get<DoctorDto[]>('/api/Doctor/all');
    return res.data;
  }

  // ========================= ADMIN SIDE ============================

  async getDoctors(): Promise<DoctorDto[]> {
    const res = await api.get<DoctorDto[]>('/api/Doctor');
    return res.data;
  }

  async createDoctor(createDto: CreateDoctorDto, profileImage?: File): Promise<DoctorDto> {
    const formData = new FormData();
    formData.append('name', createDto.name);
    formData.append('city', createDto.city);
    formData.append('specializationId', createDto.specializationId.toString());

    if (profileImage) {
      formData.append('profileImage', profileImage);
    }

    const res = await api.post<DoctorDto>('/api/Doctor', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  }

  async updateDoctor(id: number, updateDto: UpdateDoctorDto, profileImage?: File): Promise<DoctorDto> {
    const formData = new FormData();
    formData.append('name', updateDto.name);
    formData.append('city', updateDto.city);
    formData.append('specializationId', updateDto.specializationId.toString());

    if (profileImage) {
      formData.append('profileImage', profileImage);
    }

    const res = await api.put<DoctorDto>(`/api/Doctor/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  }

  async deleteDoctor(id: number): Promise<void> {
    await api.delete(`/api/Doctor/${id}`);
  }
}
