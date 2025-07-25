import {
  type User,
  type InsertUser,
  type Vehicle,
  type InsertVehicle,
  type TrafficFine,
  type InsertTrafficFine,
  type VehicleListing,
  type InsertVehicleListing,
  type ServiceRecord,
  type InsertServiceRecord,
  type FuelPrice,
  type InsertFuelPrice,
  users,
  vehicles,
  trafficFines,
  vehicleListings,
  serviceHistory,
  fuelPrices
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Storage interface with CRUD operations
export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  authenticateUser(username: string, password: string): Promise<User | null>;
  
  // Vehicle operations
  getVehicleByRegistration(registrationNumber: string): Promise<Vehicle | undefined>;
  getVehiclesByUserId(userId: number): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Traffic fine operations
  getTrafficFinesByRegistration(vehicleRegistration: string): Promise<TrafficFine[]>;
  getTrafficFinesByLicense(driverLicense: string): Promise<TrafficFine[]>;
  createTrafficFine(fine: InsertTrafficFine): Promise<TrafficFine>;
  updateTrafficFineStatus(id: number, status: string, paymentDate?: string): Promise<TrafficFine | undefined>;
  
  // Vehicle listing operations
  getAllVehicleListings(): Promise<VehicleListing[]>;
  getVehicleListingById(id: number): Promise<VehicleListing | undefined>;
  getVehicleListingsByUserId(userId: number): Promise<VehicleListing[]>;
  createVehicleListing(listing: InsertVehicleListing): Promise<VehicleListing>;
  updateVehicleListingStatus(id: number, status: string): Promise<VehicleListing | undefined>;
  
  // Service history operations
  getServiceHistoryByVehicleId(vehicleId: number): Promise<ServiceRecord[]>;
  createServiceRecord(record: InsertServiceRecord): Promise<ServiceRecord>;
  
  // Fuel price operations
  getAllFuelPrices(): Promise<FuelPrice[]>;
  getFuelPricesByRegion(region: string): Promise<FuelPrice[]>;
  createFuelPrice(price: InsertFuelPrice): Promise<FuelPrice>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private vehicles: Map<number, Vehicle>;
  private trafficFines: Map<number, TrafficFine>;
  private vehicleListings: Map<number, VehicleListing>;
  private serviceRecords: Map<number, ServiceRecord>;
  private fuelPrices: Map<number, FuelPrice>;
  
  private userCurrentId: number;
  private vehicleCurrentId: number;
  private fineCurrentId: number;
  private listingCurrentId: number;
  private serviceRecordCurrentId: number;
  private fuelPriceCurrentId: number;

  constructor() {
    this.users = new Map();
    this.vehicles = new Map();
    this.trafficFines = new Map();
    this.vehicleListings = new Map();
    this.serviceRecords = new Map();
    this.fuelPrices = new Map();
    
    this.userCurrentId = 1;
    this.vehicleCurrentId = 1;
    this.fineCurrentId = 1;
    this.listingCurrentId = 1;
    this.serviceRecordCurrentId = 1;
    this.fuelPriceCurrentId = 1;
    
    // Initialize with some sample data
    this.seedData();
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const createdAt = new Date();
    const user: User = { ...insertUser, id, createdAt };
    this.users.set(id, user);
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return undefined;
  }

  async authenticateUser(username: string, password: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.username === username && user.password === password) {
        return user;
      }
    }
    return null;
  }

  // Vehicle operations
  async getVehicleByRegistration(registrationNumber: string): Promise<Vehicle | undefined> {
    return Array.from(this.vehicles.values()).find(
      (vehicle) => vehicle.registrationNumber.toLowerCase() === registrationNumber.toLowerCase(),
    );
  }

  async getVehiclesByUserId(userId: number): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter(
      (vehicle) => vehicle.userId === userId,
    );
  }

  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    const id = this.vehicleCurrentId++;
    const newVehicle: Vehicle = { ...vehicle, id };
    this.vehicles.set(id, newVehicle);
    return newVehicle;
  }

  // Traffic fine operations
  async getTrafficFinesByRegistration(vehicleRegistration: string): Promise<TrafficFine[]> {
    return Array.from(this.trafficFines.values()).filter(
      (fine) => fine.vehicleRegistration.toLowerCase() === vehicleRegistration.toLowerCase(),
    );
  }

  async getTrafficFinesByLicense(driverLicense: string): Promise<TrafficFine[]> {
    return Array.from(this.trafficFines.values()).filter(
      (fine) => fine.driverLicense && fine.driverLicense.toLowerCase() === driverLicense.toLowerCase(),
    );
  }

  async createTrafficFine(fine: InsertTrafficFine): Promise<TrafficFine> {
    const id = this.fineCurrentId++;
    const newFine: TrafficFine = { ...fine, id };
    this.trafficFines.set(id, newFine);
    return newFine;
  }

  async updateTrafficFineStatus(id: number, status: string, paymentDate?: string): Promise<TrafficFine | undefined> {
    const fine = this.trafficFines.get(id);
    if (!fine) return undefined;
    
    const updatedFine: TrafficFine = {
      ...fine,
      status,
      paymentDate: paymentDate ?? fine.paymentDate
    };
    
    this.trafficFines.set(id, updatedFine);
    return updatedFine;
  }

  // Vehicle listing operations
  async getAllVehicleListings(): Promise<VehicleListing[]> {
    return Array.from(this.vehicleListings.values());
  }

  async getVehicleListingById(id: number): Promise<VehicleListing | undefined> {
    return this.vehicleListings.get(id);
  }

  async getVehicleListingsByUserId(userId: number): Promise<VehicleListing[]> {
    return Array.from(this.vehicleListings.values()).filter(
      (listing) => listing.userId === userId,
    );
  }

  async createVehicleListing(listing: InsertVehicleListing): Promise<VehicleListing> {
    const id = this.listingCurrentId++;
    const listingDate = new Date().toISOString();
    const newListing: VehicleListing = { ...listing, id, listingDate };
    this.vehicleListings.set(id, newListing);
    return newListing;
  }

  async updateVehicleListingStatus(id: number, status: string): Promise<VehicleListing | undefined> {
    const listing = this.vehicleListings.get(id);
    if (!listing) return undefined;
    
    const updatedListing: VehicleListing = {
      ...listing,
      status
    };
    
    this.vehicleListings.set(id, updatedListing);
    return updatedListing;
  }

  // Service history operations
  async getServiceHistoryByVehicleId(vehicleId: number): Promise<ServiceRecord[]> {
    return Array.from(this.serviceRecords.values()).filter(
      (record) => record.vehicleId === vehicleId,
    );
  }

  async createServiceRecord(record: InsertServiceRecord): Promise<ServiceRecord> {
    const id = this.serviceRecordCurrentId++;
    const newRecord: ServiceRecord = { ...record, id };
    this.serviceRecords.set(id, newRecord);
    return newRecord;
  }

  // Fuel price operations
  async getAllFuelPrices(): Promise<FuelPrice[]> {
    return Array.from(this.fuelPrices.values());
  }

  async getFuelPricesByRegion(region: string): Promise<FuelPrice[]> {
    return Array.from(this.fuelPrices.values()).filter(
      (price) => price.region.toLowerCase() === region.toLowerCase(),
    );
  }

  async createFuelPrice(price: InsertFuelPrice): Promise<FuelPrice> {
    const id = this.fuelPriceCurrentId++;
    const lastUpdated = new Date().toISOString();
    const newPrice: FuelPrice = { ...price, id, lastUpdated };
    this.fuelPrices.set(id, newPrice);
    return newPrice;
  }

  // Seed data for demo purposes
  private seedData() {
    // Seed users
    this.createUser({
      username: "demo_user",
      password: "password123",
      fullName: "Demo User",
      email: "demo@example.com",
      phone: "+8801812345678"
    });

    // Seed vehicles
    this.createVehicle({
      registrationNumber: "DHK-GA-11-5021",
      ownerName: "Mustafizur Rahman",
      makeModel: "Toyota Corolla Axio",
      registrationDate: "2018-06-05",
      engineNumber: "1NZ-A123456",
      chassisNumber: "NZE141-1234567",
      vehicleClass: "Private Car",
      fitnessExpiry: "2024-03-10",
      taxTokenExpiry: "2023-12-23",
      insuranceStatus: "Valid",
      userId: 1
    });

    this.createVehicle({
      registrationNumber: "DHK-M-12-3456",
      ownerName: "Rubel Hossain",
      makeModel: "Honda Civic",
      registrationDate: "2019-03-15",
      engineNumber: "R18Z-987654",
      chassisNumber: "CIVIC-9876543",
      vehicleClass: "Private Car",
      fitnessExpiry: "2024-01-20",
      taxTokenExpiry: "2023-11-15",
      insuranceStatus: "Valid",
      userId: 1
    });

    this.createVehicle({
      registrationNumber: "CTG-LA-15-7890",
      ownerName: "Shakib Al Hasan",
      makeModel: "Toyota Prado",
      registrationDate: "2017-09-12",
      engineNumber: "1KD-765432",
      chassisNumber: "PRADO-7654321",
      vehicleClass: "SUV",
      fitnessExpiry: "2024-04-18",
      taxTokenExpiry: "2023-10-30",
      insuranceStatus: "Valid",
      userId: 1
    });

    // Seed traffic fines
    this.createTrafficFine({
      vehicleRegistration: "DHK-GA-11-5021",
      driverLicense: "DL-123456",
      fineAmount: 1500,
      offenseType: "Speeding",
      offenseDate: "2023-05-10",
      location: "Gulshan Avenue, Dhaka",
      status: "unpaid",
      userId: 1
    });

    this.createTrafficFine({
      vehicleRegistration: "DHK-M-12-3456",
      driverLicense: "DL-987654",
      fineAmount: 2000,
      offenseType: "Red Light Violation",
      offenseDate: "2023-06-22",
      location: "Bijoy Sarani, Dhaka",
      status: "paid",
      paymentDate: "2023-07-05",
      userId: 1
    });

    // Seed vehicle listings
    this.createVehicleListing({
      title: "Toyota Corolla Axio for Sale",
      makeModel: "Toyota Corolla Axio",
      year: 2018,
      price: 1850000,
      mileage: 45000,
      fuelType: "Petrol",
      transmission: "Automatic",
      location: "Dhaka, Uttara",
      description: "Well-maintained Toyota Corolla Axio with all service records. First owner, excellent condition.",
      features: ["Power Windows", "Central Locking", "Power Steering", "AC", "Alloy Wheels"],
      imageUrls: ["https://images.unsplash.com/photo-1550355291-bbee04a92027"],
      contactPhone: "+8801712345678",
      contactEmail: "seller1@example.com",
      status: "active",
      userId: 1
    });

    this.createVehicleListing({
      title: "Honda Civic 10th Gen for Sale",
      makeModel: "Honda Civic 10th Gen",
      year: 2019,
      price: 2475000,
      mileage: 32000,
      fuelType: "Petrol",
      transmission: "Automatic",
      location: "Dhaka, Gulshan",
      description: "Mint condition Honda Civic with premium features. Regular maintenance at authorized Honda service center.",
      features: ["Sunroof", "Push Start", "Leather Seats", "Backup Camera", "Smart Key"],
      imageUrls: ["https://images.unsplash.com/photo-1533106418989-88406c7cc8ca"],
      contactPhone: "+8801898765432",
      contactEmail: "seller2@example.com",
      status: "active",
      userId: 1
    });

    this.createVehicleListing({
      title: "Toyota Prado TX-L for Sale",
      makeModel: "Toyota Prado TX-L",
      year: 2017,
      price: 7250000,
      mileage: 57000,
      fuelType: "Diesel",
      transmission: "Automatic",
      location: "Dhaka, Banani",
      description: "Luxurious Toyota Prado with all premium features. Well-maintained with full service history.",
      features: ["Leather Interior", "Sunroof", "Multi-function Steering", "Alloy Wheels", "Climate Control"],
      imageUrls: ["https://pixabay.com/get/g7f4692b5f5ef0bb0ea23a22d532a21ba65ffb18e8a508fdfcb0f0ff25aea620472a65adbb5e7432e18ba5f7c6414ed07036cc84f5b91271a2f59e6eb301ea8bc_1280.jpg"],
      contactPhone: "+8801612345678",
      contactEmail: "seller3@example.com",
      status: "active",
      userId: 1
    });

    // Seed service records
    this.createServiceRecord({
      vehicleId: 1,
      serviceDate: "2023-02-15",
      serviceType: "Regular Maintenance",
      kmReading: 40000,
      serviceCenter: "Toyota Service Center, Dhaka",
      description: "Oil change, filter replacement, overall check-up",
      cost: 6500,
      partsReplaced: ["Oil Filter", "Air Filter", "AC Filter"],
      nextServiceDue: "2023-08-15",
      userId: 1
    });

    this.createServiceRecord({
      vehicleId: 1,
      serviceDate: "2022-08-10",
      serviceType: "Regular Maintenance",
      kmReading: 35000,
      serviceCenter: "Toyota Service Center, Dhaka",
      description: "Oil change, brake check, tire rotation",
      cost: 7200,
      partsReplaced: ["Oil Filter", "Brake Pads"],
      nextServiceDue: "2023-02-10",
      userId: 1
    });

    // Seed fuel prices
    this.createFuelPrice({
      fuelType: "Petrol",
      region: "Dhaka",
      price: 13000, // 130.00 BDT
      lastUpdated: new Date().toISOString()
    });

    this.createFuelPrice({
      fuelType: "Diesel",
      region: "Dhaka",
      price: 11000, // 110.00 BDT
      lastUpdated: new Date().toISOString()
    });

    this.createFuelPrice({
      fuelType: "CNG",
      region: "Dhaka",
      price: 4300, // 43.00 BDT
      lastUpdated: new Date().toISOString()
    });

    this.createFuelPrice({
      fuelType: "Petrol",
      region: "Chittagong",
      price: 13000, // 130.00 BDT
      lastUpdated: new Date().toISOString()
    });

    this.createFuelPrice({
      fuelType: "Diesel",
      region: "Chittagong",
      price: 11000, // 110.00 BDT
      lastUpdated: new Date().toISOString()
    });

    this.createFuelPrice({
      fuelType: "CNG",
      region: "Chittagong",
      price: 4300, // 43.00 BDT
      lastUpdated: new Date().toISOString()
    });
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async authenticateUser(username: string, password: string): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    if (user && user.password === password) {
      return user;
    }
    return null;
  }

  async getVehicleByRegistration(registrationNumber: string): Promise<Vehicle | undefined> {
    const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.registrationNumber, registrationNumber));
    return vehicle || undefined;
  }

  async getVehiclesByUserId(userId: number): Promise<Vehicle[]> {
    return await db.select().from(vehicles).where(eq(vehicles.userId, userId));
  }

  async createVehicle(vehicle: InsertVehicle): Promise<Vehicle> {
    const [newVehicle] = await db
      .insert(vehicles)
      .values(vehicle)
      .returning();
    return newVehicle;
  }

  async getTrafficFinesByRegistration(vehicleRegistration: string): Promise<TrafficFine[]> {
    return await db.select().from(trafficFines).where(eq(trafficFines.vehicleRegistration, vehicleRegistration));
  }

  async getTrafficFinesByLicense(driverLicense: string): Promise<TrafficFine[]> {
    return await db.select().from(trafficFines).where(eq(trafficFines.driverLicense, driverLicense));
  }

  async createTrafficFine(fine: InsertTrafficFine): Promise<TrafficFine> {
    const [newFine] = await db
      .insert(trafficFines)
      .values(fine)
      .returning();
    return newFine;
  }

  async updateTrafficFineStatus(id: number, status: string, paymentDate?: string): Promise<TrafficFine | undefined> {
    const [updatedFine] = await db
      .update(trafficFines)
      .set({ status, paymentDate })
      .where(eq(trafficFines.id, id))
      .returning();
    return updatedFine || undefined;
  }

  async getAllVehicleListings(): Promise<VehicleListing[]> {
    return await db.select().from(vehicleListings);
  }

  async getVehicleListingById(id: number): Promise<VehicleListing | undefined> {
    const [listing] = await db.select().from(vehicleListings).where(eq(vehicleListings.id, id));
    return listing || undefined;
  }

  async getVehicleListingsByUserId(userId: number): Promise<VehicleListing[]> {
    return await db.select().from(vehicleListings).where(eq(vehicleListings.userId, userId));
  }

  async createVehicleListing(listing: InsertVehicleListing): Promise<VehicleListing> {
    const [newListing] = await db
      .insert(vehicleListings)
      .values(listing)
      .returning();
    return newListing;
  }

  async updateVehicleListingStatus(id: number, status: string): Promise<VehicleListing | undefined> {
    const [updatedListing] = await db
      .update(vehicleListings)
      .set({ status })
      .where(eq(vehicleListings.id, id))
      .returning();
    return updatedListing || undefined;
  }

  async getServiceHistoryByVehicleId(vehicleId: number): Promise<ServiceRecord[]> {
    return await db.select().from(serviceHistory).where(eq(serviceHistory.vehicleId, vehicleId));
  }

  async createServiceRecord(record: InsertServiceRecord): Promise<ServiceRecord> {
    const [newRecord] = await db
      .insert(serviceHistory)
      .values(record)
      .returning();
    return newRecord;
  }

  async getAllFuelPrices(): Promise<FuelPrice[]> {
    return await db.select().from(fuelPrices);
  }

  async getFuelPricesByRegion(region: string): Promise<FuelPrice[]> {
    return await db.select().from(fuelPrices).where(eq(fuelPrices.region, region));
  }

  async createFuelPrice(price: InsertFuelPrice): Promise<FuelPrice> {
    const [newPrice] = await db
      .insert(fuelPrices)
      .values(price)
      .returning();
    return newPrice;
  }
}

// Initialize with working in-memory storage and seed data
const memStorage = new MemStorage();
export const storage = memStorage;
