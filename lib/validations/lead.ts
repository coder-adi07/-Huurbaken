import { z } from "zod";

export const PROPERTY_TYPES = [
  "rented_apartment",
  "multi_family",
  "residential_investment",
  "other",
] as const;

export const OCCUPANCY_STATUSES = [
  "fully_rented",
  "partially_rented",
  "vacant_or_mixed",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type OccupancyStatus = (typeof OCCUPANCY_STATUSES)[number];

export interface LeadValidationMessages {
  fullNameRequired: string;
  emailInvalid: string;
  phoneRequired: string;
  propertyAddressRequired: string;
  postalCodeRequired: string;
  cityRequired: string;
  propertyTypeRequired: string;
  residentialUnitsMin: string;
  occupancyStatusRequired: string;
  privacyConsentRequired: string;
}

const DEFAULT_MESSAGES: LeadValidationMessages = {
  fullNameRequired: "Full name is required.",
  emailInvalid: "Please enter a valid email address.",
  phoneRequired: "Phone number is required.",
  propertyAddressRequired: "Property address is required.",
  postalCodeRequired: "Postal code is required.",
  cityRequired: "City is required.",
  propertyTypeRequired: "Please select a property type.",
  residentialUnitsMin: "Please enter at least 1 residential unit.",
  occupancyStatusRequired: "Please select the occupancy status.",
  privacyConsentRequired: "You must agree to the privacy policy.",
};

export function createLeadSchema(
  messages: LeadValidationMessages = DEFAULT_MESSAGES
) {
  return z.object({
    fullName: z.string().trim().min(2, messages.fullNameRequired).max(120),
    email: z.string().trim().email(messages.emailInvalid).max(160),
    phone: z.string().trim().min(6, messages.phoneRequired).max(40),
    propertyAddress: z
      .string()
      .trim()
      .min(3, messages.propertyAddressRequired)
      .max(200),
    postalCode: z.string().trim().min(3, messages.postalCodeRequired).max(20),
    city: z.string().trim().min(2, messages.cityRequired).max(100),
    propertyType: z.enum(PROPERTY_TYPES, {
      error: messages.propertyTypeRequired,
    }),
    residentialUnits: z.coerce
      .number()
      .int()
      .min(1, messages.residentialUnitsMin)
      .max(10000),
    occupancyStatus: z.enum(OCCUPANCY_STATUSES, {
      error: messages.occupancyStatusRequired,
    }),
    message: z.string().trim().max(2000).optional().default(""),
    privacyConsent: z.boolean().refine((val) => val === true, {
      message: messages.privacyConsentRequired,
    }),
    locale: z.enum(["nl", "en"]).optional().default("nl"),
    website: z.string().max(0).optional().default(""),
  });
}

export const leadServerSchema = createLeadSchema(DEFAULT_MESSAGES);

export type LeadFormValues = z.input<ReturnType<typeof createLeadSchema>>;
export type LeadParsedValues = z.output<ReturnType<typeof createLeadSchema>>;
