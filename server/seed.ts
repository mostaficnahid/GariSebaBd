import { db } from './db';
import { users, vehicles, trafficFines, vehicleListings, serviceHistory, fuelPrices } from '@shared/schema';

async function seedDatabase() {
  console.log('🌱 Seeding database...');

  try {
    // Insert users
    const [user1] = await db.insert(users).values({
      username: 'john_doe',
      password: 'password123',
      email: 'john@example.com',
      fullName: 'John Doe',
      phone: '+880-1712-345678',
      nid: '1234567890123',
      driverLicense: 'DL123456789',
      address: 'Gulshan, Dhaka'
    }).returning();

    const [user2] = await db.insert(users).values({
      username: 'jane_smith',
      password: 'password123',
      email: 'jane@example.com',
      fullName: 'Jane Smith',
      phone: '+880-1713-456789',
      nid: '2345678901234',
      driverLicense: 'DL987654321',
      address: 'Dhanmondi, Dhaka'
    }).returning();

    // Insert vehicles
    const [vehicle1] = await db.insert(vehicles).values({
      userId: user1.id,
      registrationNumber: 'DHAKA-GA-12-3456',
      ownerName: 'John Doe',
      makeModel: 'Toyota Corolla Axio',
      registrationDate: '2018-03-15',
      engineNumber: 'T1234567',
      chassisNumber: 'C7890123',
      vehicleClass: 'Private Car',
      fitnessExpiry: '2025-03-14',
      taxTokenExpiry: '2025-03-14',
      insuranceStatus: 'Active'
    }).returning();

    const [vehicle2] = await db.insert(vehicles).values({
      userId: user2.id,
      registrationNumber: 'DHAKA-BA-98-7654',
      ownerName: 'Jane Smith',
      makeModel: 'Honda Civic',
      registrationDate: '2019-05-20',
      engineNumber: 'H9876543',
      chassisNumber: 'C1234567',
      vehicleClass: 'Private Car',
      fitnessExpiry: '2025-05-19',
      taxTokenExpiry: '2025-05-19',
      insuranceStatus: 'Active'
    }).returning();

    // Insert traffic fines
    await db.insert(trafficFines).values([
      {
        vehicleRegistration: 'DHAKA-GA-12-3456',
        driverLicense: 'DL123456789',
        fineAmount: 1000,
        offenseType: 'Speed Limit Violation',
        offenseDate: '2024-12-15',
        location: 'Gulshan Circle 1, Dhaka',
        status: 'unpaid',
        userId: user1.id
      },
      {
        vehicleRegistration: 'DHAKA-BA-98-7654',
        driverLicense: 'DL987654321',
        fineAmount: 500,
        offenseType: 'Parking Violation',
        offenseDate: '2024-12-10',
        location: 'New Market, Dhaka',
        status: 'paid',
        paymentDate: '2024-12-12',
        userId: user2.id
      }
    ]);

    // Insert vehicle listings
    await db.insert(vehicleListings).values([
      {
        title: 'Toyota Corolla Axio for Sale',
        makeModel: 'Toyota Corolla Axio',
        year: 2015,
        price: 1250000,
        mileage: 85000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        location: 'Dhaka',
        description: 'Well maintained Toyota Corolla Axio for sale. Single owner, all papers clear.',
        features: ['Air Conditioning', 'Power Steering', 'Central Locking'],
        imageUrls: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
        contactPhone: '+880-1712-345678',
        condition: 'excellent',
        status: 'active',
        userId: user1.id
      },
      {
        title: 'Honda Civic',
        makeModel: 'Honda Civic',
        year: 2017,
        price: 1850000,
        mileage: 65000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        location: 'Chittagong',
        description: 'Honda Civic in excellent condition. Low mileage, garage kept.',
        features: ['Sunroof', 'Alloy Wheels', 'Leather Seats'],
        imageUrls: ['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
        contactPhone: '+880-1713-456789',
        condition: 'excellent',
        status: 'active',
        userId: user2.id
      },
      {
        title: 'Suzuki Swift',
        makeModel: 'Suzuki Swift',
        year: 2016,
        price: 950000,
        mileage: 95000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        location: 'Sylhet',
        description: 'Reliable Suzuki Swift, perfect for city driving.',
        features: ['Power Windows', 'Music System'],
        imageUrls: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
        contactPhone: '+880-1712-345678',
        condition: 'good',
        status: 'active',
        userId: user1.id
      }
    ]);

    // Insert service history
    await db.insert(serviceHistory).values([
      {
        vehicleId: vehicle1.id,
        serviceDate: '2024-10-15',
        serviceType: 'Oil Change',
        kmReading: 88000,
        serviceCenter: 'Toyota Service Center, Dhaka',
        description: 'Engine oil and filter change',
        cost: 3500,
        partsReplaced: ['Engine Oil', 'Oil Filter'],
        nextServiceDue: '2025-04-15'
      },
      {
        vehicleId: vehicle2.id,
        serviceDate: '2024-11-20',
        serviceType: 'Regular Maintenance',
        kmReading: 67000,
        serviceCenter: 'Honda Service Center, Dhaka',
        description: 'Full service including oil change, brake check, and tune-up',
        cost: 8500,
        partsReplaced: ['Engine Oil', 'Air Filter', 'Spark Plugs'],
        nextServiceDue: '2025-05-20'
      }
    ]);

    // Insert fuel prices
    await db.insert(fuelPrices).values([
      {
        fuelType: 'Petrol',
        region: 'Dhaka',
        price: 130,
        currency: 'BDT',
        unit: 'liter'
      },
      {
        fuelType: 'Diesel',
        region: 'Dhaka',
        price: 114,
        currency: 'BDT',
        unit: 'liter'
      },
      {
        fuelType: 'CNG',
        region: 'Dhaka',
        price: 65,
        currency: 'BDT',
        unit: 'cubic meter'
      },
      {
        fuelType: 'Petrol',
        region: 'Chittagong',
        price: 132,
        currency: 'BDT',
        unit: 'liter'
      },
      {
        fuelType: 'Diesel',
        region: 'Chittagong',
        price: 116,
        currency: 'BDT',
        unit: 'liter'
      }
    ]);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Only run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export { seedDatabase };