import type { LocationServiceContent } from "@/data/location-services-types";
import { MIRA_LOMA_SERVICES } from "@/data/location-services-mira-loma";
import { RUBIDOUX_SERVICES } from "@/data/location-services-rubidoux";
import { PEDLEY_SERVICES } from "@/data/location-services-pedley";
import { GLEN_AVON_SERVICES } from "@/data/location-services-glen-avon";
import { JURUPA_HILLS_SERVICES } from "@/data/location-services-jurupa-hills";

export type { LocationServiceContent, LocationServiceFaq } from "@/data/location-services-types";

export const ALL_LOCATION_SERVICES: LocationServiceContent[] = [
  ...MIRA_LOMA_SERVICES,
  ...RUBIDOUX_SERVICES,
  ...PEDLEY_SERVICES,
  ...GLEN_AVON_SERVICES,
  ...JURUPA_HILLS_SERVICES,
];

export function getLocationService(
  locationSlug: string,
  serviceSlug: string
): LocationServiceContent | undefined {
  return ALL_LOCATION_SERVICES.find(
    (item) =>
      item.locationSlug === locationSlug && item.serviceSlug === serviceSlug
  );
}

export function getServicesForLocation(locationSlug: string): LocationServiceContent[] {
  return ALL_LOCATION_SERVICES.filter(
    (item) => item.locationSlug === locationSlug
  );
}
