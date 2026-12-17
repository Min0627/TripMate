// Works out what goes in the passport from the list of trips. No UI code here.
//
// The rules:
//  - A trip earns its stamp the day it starts (so ongoing and past trips have stamps).
//  - Trips that haven't started yet wait as "pending" stamps.

import { Trip } from '../types/trip';
import { daysUntil, parseDateString, tripLengthInDays } from './dates';
import { getTripStatus, sortByStartDate } from './trips';

export interface PassportData {
  stamps: Trip[]; // earned, oldest first (like pages filling up)
  pending: Trip[]; // not started yet, soonest first
  daysTraveled: number;
  places: number; // different destinations
}

// "Tokyo, Japan" -> "Tokyo"
export function getCity(destination: string): string {
  return destination.split(',')[0].trim();
}

// "Tokyo, Japan" -> "Japan". Empty if there is no country part.
export function getCountry(destination: string): string {
  const parts = destination.split(',');
  return parts.length > 1 ? parts.slice(1).join(',').trim() : '';
}

export function getPassportData(trips: Trip[], today: Date = new Date()): PassportData {
  const sorted = sortByStartDate(trips);
  const stamps = sorted.filter((trip) => getTripStatus(trip, today) !== 'upcoming');
  const pending = sorted.filter((trip) => getTripStatus(trip, today) === 'upcoming');

  const daysTraveled = stamps.reduce((total, trip) => {
    if (getTripStatus(trip, today) === 'past') {
      return total + tripLengthInDays(trip.startDate, trip.endDate);
    }
    // A trip still happening: count the days from the start up to and including today.
    return total + daysUntil(today, parseDateString(trip.startDate)) + 1;
  }, 0);

  const places = new Set(stamps.map((trip) => getCity(trip.destination).toLowerCase())).size;

  return { stamps, pending, daysTraveled, places };
}
