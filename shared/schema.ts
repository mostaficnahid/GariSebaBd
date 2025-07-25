import { pgTable, text, serial, integer, boolean, jsonb, timestamp, varchar, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table for authentication
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name"),
  email: text("email").unique(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Vehicles table for BRTA vehicle information
export const vehicles = pgTable("vehicles", {
  id: serial("id").primaryKey(),
  registrationNumber: text("registration_number").notNull().unique(),
  ownerName: text("owner_name").notNull(),
  makeModel: text("make_model").notNull(),
  registrationDate: text("registration_date").notNull(),
  engineNumber: text("engine_number").notNull(),
  chassisNumber: text("chassis_number").notNull(),
  vehicleClass: text("vehicle_class").notNull(),
  fitnessExpiry: text("fitness_expiry").notNull(),
  taxTokenExpiry: text("tax_token_expiry").notNull(),
  insuranceStatus: text("insurance_status"),
  userId: integer("user_id").references(() => users.id),
});

// Traffic fines table
export const trafficFines = pgTable("traffic_fines", {
  id: serial("id").primaryKey(),
  vehicleRegistration: text("vehicle_registration").notNull(),
  driverLicense: text("driver_license"),
  fineAmount: integer("fine_amount").notNull(),
  offenseType: text("offense_type").notNull(),
  offenseDate: text("offense_date").notNull(),
  location: text("location").notNull(),
  status: text("status").notNull(), // 'paid', 'unpaid'
  paymentDate: text("payment_date"),
  userId: integer("user_id").references(() => users.id),
});

// Vehicle listings for marketplace
export const vehicleListings = pgTable("vehicle_listings", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  makeModel: text("make_model").notNull(),
  year: integer("year").notNull(),
  price: integer("price").notNull(),
  mileage: integer("mileage").notNull(),
  fuelType: text("fuel_type").notNull(),
  transmission: text("transmission").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  features: text("features").array(),
  imageUrls: text("image_urls").array(),
  contactPhone: text("contact_phone").notNull(),
  contactEmail: text("contact_email"),
  listingDate: timestamp("listing_date").defaultNow(),
  status: text("status").notNull(), // 'active', 'sold', 'expired'
  userId: integer("user_id").references(() => users.id),
});

// Service history records
export const serviceHistory = pgTable("service_history", {
  id: serial("id").primaryKey(),
  vehicleId: integer("vehicle_id").references(() => vehicles.id),
  serviceDate: text("service_date").notNull(),
  serviceType: text("service_type").notNull(),
  kmReading: integer("km_reading").notNull(),
  serviceCenter: text("service_center").notNull(),
  description: text("description"),
  cost: integer("cost"),
  partsReplaced: text("parts_replaced").array(),
  nextServiceDue: text("next_service_due"),
  userId: integer("user_id").references(() => users.id),
});

// Fuel prices
export const fuelPrices = pgTable("fuel_prices", {
  id: serial("id").primaryKey(),
  fuelType: text("fuel_type").notNull(), // 'petrol', 'diesel', 'cng'
  region: text("region").notNull(),
  price: integer("price").notNull(), // in paisa
  lastUpdated: timestamp("last_updated").defaultNow(),
});

// Export schemas for validation
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  email: true,
  phone: true,
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
});

export const insertTrafficFineSchema = createInsertSchema(trafficFines).omit({
  id: true,
});

export const insertVehicleListingSchema = createInsertSchema(vehicleListings).omit({
  id: true,
  listingDate: true,
});

export const insertServiceHistorySchema = createInsertSchema(serviceHistory).omit({
  id: true,
});

export const insertFuelPriceSchema = createInsertSchema(fuelPrices).omit({
  id: true,
  lastUpdated: true,
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

export type TrafficFine = typeof trafficFines.$inferSelect;
export type InsertTrafficFine = z.infer<typeof insertTrafficFineSchema>;

export type VehicleListing = typeof vehicleListings.$inferSelect;
export type InsertVehicleListing = z.infer<typeof insertVehicleListingSchema>;

export type ServiceRecord = typeof serviceHistory.$inferSelect;
export type InsertServiceRecord = z.infer<typeof insertServiceHistorySchema>;

export type FuelPrice = typeof fuelPrices.$inferSelect;
export type InsertFuelPrice = z.infer<typeof insertFuelPriceSchema>;
