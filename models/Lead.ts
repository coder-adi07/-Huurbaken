import mongoose, { Document, Model, Schema } from "mongoose";
import {
  OCCUPANCY_STATUSES,
  PROPERTY_TYPES,
  type OccupancyStatus,
  type PropertyType,
} from "@/lib/validations/lead";

export const LEAD_STATUSES = [
  "new",
  "reviewed",
  "contacted",
  "archived",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];
export { OCCUPANCY_STATUSES, PROPERTY_TYPES, type OccupancyStatus, type PropertyType };

export interface ILead extends Document {
  fullName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  postalCode: string;
  city: string;
  propertyType: PropertyType;
  residentialUnits: number;
  occupancyStatus: OccupancyStatus;
  message?: string;
  privacyConsent: boolean;
  locale: "nl" | "en";
  status: LeadStatus;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [120, "Full name cannot exceed 120 characters"],
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
      maxlength: [160, "Email cannot exceed 160 characters"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      maxlength: [40, "Phone number cannot exceed 40 characters"],
    },
    propertyAddress: {
      type: String,
      required: [true, "Property address is required"],
      trim: true,
      maxlength: [200, "Property address cannot exceed 200 characters"],
    },
    postalCode: {
      type: String,
      required: [true, "Postal code is required"],
      trim: true,
      maxlength: [20, "Postal code cannot exceed 20 characters"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      maxlength: [100, "City cannot exceed 100 characters"],
    },
    propertyType: {
      type: String,
      required: [true, "Property type is required"],
      enum: PROPERTY_TYPES,
    },
    residentialUnits: {
      type: Number,
      required: [true, "Number of residential units is required"],
      min: [1, "Number of residential units must be at least 1"],
      max: [10000, "Number of residential units cannot exceed 10000"],
    },
    occupancyStatus: {
      type: String,
      required: [true, "Occupancy status is required"],
      enum: OCCUPANCY_STATUSES,
    },
    message: {
      type: String,
      trim: true,
      maxlength: [2000, "Message cannot exceed 2000 characters"],
      default: "",
    },
    privacyConsent: {
      type: Boolean,
      required: [true, "Privacy consent is required"],
      validate: {
        validator: (value: boolean) => value === true,
        message: "Privacy policy consent must be accepted",
      },
    },
    locale: {
      type: String,
      enum: ["nl", "en"],
      default: "nl",
    },
    status: {
      type: String,
      enum: LEAD_STATUSES,
      default: "new",
    },
  },
  {
    timestamps: true,
  }
);

LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ email: 1 });
LeadSchema.index({ status: 1 });

export const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
