import {
  createPickup,
  PICKUP_STATUS,
} from "../models/pickup.model";


const MOCK_PICKUPS = [
  createPickup({
    id: "PK-1001",
    item: "Old Laptop",
    category: "Laptop",
    weight: "4.2 kg",
    location: "Patiala",
    address: "Model Town, Patiala",
    date: "12 Aug 2026",
    time: "10:00 AM - 12:00 PM",
    status: PICKUP_STATUS.PENDING,
    collector: null,
    createdAt: "10 Aug 2026",
  }),

  createPickup({
    id: "PK-1002",
    item: "Mobile Phones",
    category: "Mobile",
    weight: "1.8 kg",
    location: "Chandigarh",
    address: "Sector 17, Chandigarh",
    date: "13 Aug 2026",
    time: "02:00 PM - 04:00 PM",
    status: PICKUP_STATUS.SCHEDULED,
    collector: "Rahul Kumar",
    createdAt: "09 Aug 2026",
  }),

  createPickup({
    id: "PK-1003",
    item: "Desktop Computer",
    category: "Computer",
    weight: "8.5 kg",
    location: "Mohali",
    address: "Phase 7, Mohali",
    date: "15 Aug 2026",
    time: "11:00 AM - 01:00 PM",
    status: PICKUP_STATUS.COMPLETED,
    collector: "Aman Singh",
    createdAt: "06 Aug 2026",
  }),

  createPickup({
    id: "PK-1004",
    item: "Old Monitor",
    category: "Monitor",
    weight: "6.1 kg",
    location: "Chandigarh",
    address: "Sector 22, Chandigarh",
    date: "18 Aug 2026",
    time: "09:00 AM - 11:00 AM",
    status: PICKUP_STATUS.SCHEDULED,
    collector: "Vikas Sharma",
    createdAt: "10 Aug 2026",
  }),
];


export async function getPickups() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...MOCK_PICKUPS]);
    }, 300);
  });
}


export async function getPickupById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const pickup = MOCK_PICKUPS.find(
        (item) => item.id === id
      );

      if (!pickup) {
        reject(
          new Error("Pickup not found")
        );

        return;
      }

      resolve(pickup);
    }, 200);
  });
}


export async function createPickupRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newPickup = createPickup({
        id: `PK-${1000 + MOCK_PICKUPS.length + 1}`,
        item: data.item,
        category: data.category || "Other",
        weight: data.weight,
        location: data.location,
        address: data.address,
        date: data.date,
        time: data.time,
        status: PICKUP_STATUS.PENDING,
        collector: null,
        createdAt: new Date().toLocaleDateString(),
      });

      resolve(newPickup);
    }, 500);
  });
}