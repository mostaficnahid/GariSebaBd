import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import session from "express-session";
import MemoryStore from 'memorystore';
import { z } from "zod";
import { insertVehicleSchema, insertTrafficFineSchema, insertVehicleListingSchema, insertServiceHistorySchema } from "@shared/schema";

// Extend session interface
declare module 'express-session' {
  interface SessionData {
    user: any;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session configuration - using memory store for now
  const MemStore = MemoryStore(session);
  app.use(session({
    store: new MemStore({
      checkPeriod: 86400000 // prune expired entries every 24h
    }),
    secret: process.env.SESSION_SECRET || 'your-secret-key-dev',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  }));

  // Authentication middleware
  const requireAuth = (req: any, res: any, next: any) => {
    if (req.session?.user) {
      next();
    } else {
      res.status(401).json({ message: 'Authentication required' });
    }
  };

  // Authentication routes
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { username, password, fullName, email, phone } = req.body;

      if (!username || !password || !fullName || !email) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      // Check if user already exists
      const existingUserByUsername = await storage.getUserByUsername(username);
      if (existingUserByUsername) {
        return res.status(400).json({ message: 'Username already exists' });
      }

      const existingUserByEmail = await storage.getUserByEmail(email);
      if (existingUserByEmail) {
        return res.status(400).json({ message: 'Email already exists' });
      }

      // Create new user
      const newUser = await storage.createUser({
        username,
        password, // In production, hash the password
        fullName,
        email,
        phone,
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = newUser;
      
      res.status(201).json({ 
        message: 'User created successfully',
        user: userWithoutPassword 
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password required' });
      }

      const user = await storage.authenticateUser(username, password);
      if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Store user in session
      (req.session as any).user = user;

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      
      res.json({ 
        message: 'Login successful',
        user: userWithoutPassword 
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.post('/api/auth/logout', (req: any, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: 'Could not log out' });
      }
      res.clearCookie('connect.sid');
      res.json({ message: 'Logout successful' });
    });
  });

  app.get('/api/auth/user', (req: any, res) => {
    if (req.session?.user) {
      const { password: _, ...userWithoutPassword } = req.session.user;
      res.json(userWithoutPassword);
    } else {
      res.status(401).json({ message: 'Not authenticated' });
    }
  });
  // API routes
  const apiRouter = app.route('/api');
  
  // Vehicle info routes
  app.get('/api/vehicles/:registrationNumber', async (req, res) => {
    try {
      const registrationNumber = req.params.registrationNumber;
      
      if (!registrationNumber) {
        return res.status(400).json({ message: 'Registration number is required' });
      }
      
      const vehicle = await storage.getVehicleByRegistration(registrationNumber);
      
      if (!vehicle) {
        return res.status(404).json({ message: 'Vehicle not found' });
      }
      
      return res.json(vehicle);
    } catch (error) {
      console.error('Error fetching vehicle:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  // Traffic fine routes
  app.get('/api/traffic-fines/vehicle/:registrationNumber', async (req, res) => {
    try {
      const registrationNumber = req.params.registrationNumber;
      
      if (!registrationNumber) {
        return res.status(400).json({ message: 'Registration number is required' });
      }
      
      const fines = await storage.getTrafficFinesByRegistration(registrationNumber);
      return res.json(fines);
    } catch (error) {
      console.error('Error fetching traffic fines:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.get('/api/traffic-fines/license/:licenseNumber', async (req, res) => {
    try {
      const licenseNumber = req.params.licenseNumber;
      
      if (!licenseNumber) {
        return res.status(400).json({ message: 'License number is required' });
      }
      
      const fines = await storage.getTrafficFinesByLicense(licenseNumber);
      return res.json(fines);
    } catch (error) {
      console.error('Error fetching traffic fines:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.post('/api/traffic-fines/:id/pay', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Valid fine ID is required' });
      }
      
      const paymentDate = new Date().toISOString().split('T')[0];
      const updatedFine = await storage.updateTrafficFineStatus(id, 'paid', paymentDate);
      
      if (!updatedFine) {
        return res.status(404).json({ message: 'Fine not found' });
      }
      
      return res.json(updatedFine);
    } catch (error) {
      console.error('Error paying fine:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  // Vehicle listings routes
  app.get('/api/vehicle-listings', async (req, res) => {
    try {
      const listings = await storage.getAllVehicleListings();
      return res.json(listings);
    } catch (error) {
      console.error('Error fetching vehicle listings:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });

  app.get('/api/vehicle-listings/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Valid vehicle listing ID is required' });
      }
      
      const listing = await storage.getVehicleListingById(id);
      
      if (!listing) {
        return res.status(404).json({ message: 'Vehicle listing not found' });
      }
      
      return res.json(listing);
    } catch (error) {
      console.error('Error fetching vehicle listing:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.get('/api/vehicle-listings/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: 'Valid listing ID is required' });
      }
      
      const listing = await storage.getVehicleListingById(id);
      
      if (!listing) {
        return res.status(404).json({ message: 'Listing not found' });
      }
      
      return res.json(listing);
    } catch (error) {
      console.error('Error fetching vehicle listing:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.post('/api/vehicle-listings', async (req, res) => {
    try {
      const validationResult = insertVehicleListingSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: 'Invalid listing data', 
          errors: validationResult.error.errors 
        });
      }
      
      const newListing = await storage.createVehicleListing(validationResult.data);
      return res.status(201).json(newListing);
    } catch (error) {
      console.error('Error creating vehicle listing:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  // Service history routes
  app.get('/api/service-history/vehicle/:vehicleId', async (req, res) => {
    try {
      const vehicleId = parseInt(req.params.vehicleId);
      
      if (isNaN(vehicleId)) {
        return res.status(400).json({ message: 'Valid vehicle ID is required' });
      }
      
      const records = await storage.getServiceHistoryByVehicleId(vehicleId);
      return res.json(records);
    } catch (error) {
      console.error('Error fetching service history:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.post('/api/service-history', async (req, res) => {
    try {
      const validationResult = insertServiceHistorySchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: 'Invalid service record data', 
          errors: validationResult.error.errors 
        });
      }
      
      const newRecord = await storage.createServiceRecord(validationResult.data);
      return res.status(201).json(newRecord);
    } catch (error) {
      console.error('Error creating service record:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  // Fuel prices routes
  app.get('/api/fuel-prices', async (req, res) => {
    try {
      const prices = await storage.getAllFuelPrices();
      return res.json(prices);
    } catch (error) {
      console.error('Error fetching fuel prices:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
  
  app.get('/api/fuel-prices/:region', async (req, res) => {
    try {
      const region = req.params.region;
      
      if (!region) {
        return res.status(400).json({ message: 'Region is required' });
      }
      
      const prices = await storage.getFuelPricesByRegion(region);
      return res.json(prices);
    } catch (error) {
      console.error('Error fetching fuel prices:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
