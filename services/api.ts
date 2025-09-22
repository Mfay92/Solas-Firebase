// This file will be replaced with Firebase SDK calls.
// The functions are now placeholders that return empty data.
import type { Property, Stakeholder, IvolveStaff, PpmSchedule, Person, GrowthOpportunity } from '../types';

export const fetchAllProperties = async (): Promise<Property[]> => {
  console.log('Firebase to be implemented: Fetching all properties');
  return [];
};

export const fetchPropertyById = async (propertyId: string): Promise<Property | undefined> => {
  console.log(`Firebase to be implemented: Fetching data for property: ${propertyId}`);
  return undefined;
};

export const fetchAllStakeholders = async (): Promise<Stakeholder[]> => {
  console.log('Firebase to be implemented: Fetching all stakeholders');
  return [];
};

export const fetchIvolveStaff = async (): Promise<IvolveStaff[]> => {
    console.log('Firebase to be implemented: Fetching all ivolve staff');
    return [];
};

export const fetchAllPpmSchedules = async (): Promise<PpmSchedule[]> => {
    console.log('Firebase to be implemented: Fetching all PPM schedules');
    return [];
};

export const fetchAllPeople = async (): Promise<Person[]> => {
    console.log('Firebase to be implemented: Fetching all people we support');
    return [];
};

export const fetchAllGrowthOpportunities = async (): Promise<GrowthOpportunity[]> => {
    console.log('Firebase to be implemented: Fetching all growth opportunities');
    return [];
};