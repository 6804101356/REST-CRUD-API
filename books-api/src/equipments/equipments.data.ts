export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 300, year: 2565 },
  { id: 2, name: 'MacBook Air M2', type: 'laptop', status: 'borrowed', pricePerDay: 400, year: 2566 },
  { id: 3, name: 'Temperature Sensor', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'Epson Projector', type: 'projector', status: 'repair', pricePerDay: 250, year: 2560 },
  { id: 5, name: 'Sony A7 III', type: 'camera', status: 'borrowed', pricePerDay: 600, year: 2563 },
  { id: 6, name: 'Dell Latitude', type: 'laptop', status: 'available', pricePerDay: 200, year: 2562 },
  { id: 7, name: 'Humidity Sensor', type: 'sensor', status: 'repair', pricePerDay: 40, year: 2561 },
  { id: 8, name: 'BenQ Projector', type: 'projector', status: 'available', pricePerDay: 280, year: 2566 },
  { id: 9, name: 'GoPro Hero 12', type: 'camera', status: 'available', pricePerDay: 150, year: 2567 },
  { id: 10, name: 'Lenovo ThinkPad', type: 'laptop', status: 'borrowed', pricePerDay: 220, year: 2565 },
];