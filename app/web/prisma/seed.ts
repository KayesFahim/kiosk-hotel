import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create a hotel
  const hotel = await prisma.hotel.create({
    data: {
      name: 'Grand Plaza Hotel',
      address: '123 Main Street',
      city: 'New York',
      country: 'USA',
      phone: '+1-555-0123',
      email: 'info@grandplaza.com',
      website: 'https://grandplaza.com',
      checkInTime: '15:00',
      checkOutTime: '11:00',
      currency: 'USD',
      timezone: 'America/New_York',
    },
  });

  console.log('Created hotel:', hotel.name);

  // Create room types
  const roomTypes = await Promise.all([
    prisma.roomType.create({
      data: {
        name: 'Standard Room',
        description: 'Comfortable room with essential amenities',
        capacity: 2,
        basePrice: 120.00,
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar'],
        images: ['/images/standard-room.jpg'],
      },
    }),
    prisma.roomType.create({
      data: {
        name: 'Deluxe Room',
        description: 'Spacious room with premium amenities',
        capacity: 2,
        basePrice: 180.00,
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Coffee Machine', 'Bathtub'],
        images: ['/images/deluxe-room.jpg'],
      },
    }),
    prisma.roomType.create({
      data: {
        name: 'Suite',
        description: 'Luxurious suite with separate living area',
        capacity: 4,
        basePrice: 350.00,
        amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Coffee Machine', 'Bathtub', 'Living Room', 'Kitchen'],
        images: ['/images/suite.jpg'],
      },
    }),
  ]);

  console.log('Created room types:', roomTypes.length);

  // Create rooms
  const rooms = [];
  for (let floor = 1; floor <= 5; floor++) {
    for (let roomNum = 1; roomNum <= 10; roomNum++) {
      const roomNumber = `${floor}${roomNum.toString().padStart(2, '0')}`;
      const roomTypeIndex = roomNum <= 6 ? 0 : roomNum <= 9 ? 1 : 2;

      const room = await prisma.room.create({
        data: {
          roomNumber,
          floor,
          status: 'AVAILABLE',
          hotelId: hotel.id,
          roomTypeId: roomTypes[roomTypeIndex].id,
        },
      });
      rooms.push(room);
    }
  }

  console.log('Created rooms:', rooms.length);

  // Create admin staff
  const adminStaff = await prisma.staff.create({
    data: {
      hotelId: hotel.id,
      email: 'admin@grandplaza.com',
      password: '$2a$10$YourHashedPasswordHere', // In production, hash properly
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      phone: '+1-555-0124',
      isActive: true,
    },
  });

  console.log('Created admin staff:', adminStaff.email);

  // Create sample guest
  const guest = await prisma.guest.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1-555-9999',
      country: 'USA',
      address: '456 Oak Avenue',
      city: 'Boston',
      postalCode: '02101',
    },
  });

  console.log('Created sample guest:', guest.email);

  // Create sample reservation
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const checkout = new Date(tomorrow);
  checkout.setDate(checkout.getDate() + 3);

  const reservation = await prisma.reservation.create({
    data: {
      confirmationCode: 'CONF-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
      hotelId: hotel.id,
      roomId: rooms[0].id,
      guestId: guest.id,
      source: 'DIRECT',
      status: 'CONFIRMED',
      checkInDate: tomorrow,
      checkOutDate: checkout,
      adults: 2,
      children: 0,
      totalAmount: 360.00,
      paidAmount: 0,
      currency: 'USD',
    },
  });

  console.log('Created sample reservation:', reservation.confirmationCode);

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
