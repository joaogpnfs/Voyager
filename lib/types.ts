import type { Trip } from '@prisma/client'

export interface ItineraryActivity {
  time: string
  name: string
  description: string
  type: string
}

export interface ItineraryDay {
  day: number
  date: string
  title: string
  activities?: ItineraryActivity[]
}

export interface FlightLeg {
  airline: string
  flight: string
  departure: string
  arrival: string
  duration: string
  price: number
}

export interface FlightInfo {
  outbound?: FlightLeg
  return?: FlightLeg
}

export interface HotelInfo {
  name: string
  category: string
  address: string
  checkIn: string
  checkOut: string
  pricePerNight: number
  amenities?: string[]
}

export type TripWithAI = Omit<Trip, 'itinerary' | 'flight_info' | 'hotel_info'> & {
  itinerary?: ItineraryDay[] | null
  flight_info?: FlightInfo | null
  hotel_info?: HotelInfo | null
}

export interface FlightFiltersState {
  maxPrice: number
  stops: number | null
  airlines: string[] | null
  wifi: boolean
  refundable: boolean
  baggage: boolean
  eco: boolean
}
