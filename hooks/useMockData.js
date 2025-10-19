import { useState, useEffect } from 'react';
import { OrderStatus } from '../types';

const mockMenuItems = [
  { id: 'm1', name: 'Margherita Pizza', description: 'Classic pizza with fresh mozzarella, tomatoes, and basil.', price: 12.99, category: 'Pizza', imageUrl: 'https://picsum.photos/seed/pizza1/400/300', available: true },
  { id: 'm2', name: 'Pepperoni Pizza', description: 'A timeless favorite with spicy pepperoni and melted cheese.', price: 14.50, category: 'Pizza', imageUrl: 'https://picsum.photos/seed/pizza2/400/300', available: true },
  { id: 'm3', name: 'Caesar Salad', description: 'Crisp romaine lettuce, croutons, parmesan cheese, and Caesar dressing.', price: 9.75, category: 'Salads', imageUrl: 'https://picsum.photos/seed/salad1/400/300', available: true },
  { id: 'm4', name: 'Spaghetti Carbonara', description: 'Pasta with a creamy sauce, pancetta, and a touch of black pepper.', price: 15.00, category: 'Pasta', imageUrl: 'https://picsum.photos/seed/pasta1/400/300', available: false },
  { id: 'm5', name: 'Tiramisu', description: 'A coffee-flavored Italian dessert. Ladyfingers dipped in coffee, layered with a whipped mixture of eggs, sugar, and mascarpone cheese.', price: 7.50, category: 'Desserts', imageUrl: 'https://picsum.photos/seed/dessert1/400/300', available: true },
];

const generateMockOrders = () => {
  const orders = [];
  const customerNames = ['John Doe', 'Jane Smith', 'Alice Johnson', 'Bob Williams', 'Charlie Brown'];
  const statuses = Object.values(OrderStatus);

  for (let i = 0; i < 20; i++) {
    const itemsCount = Math.floor(Math.random() * 3) + 1;
    const orderItems = [];
    let total = 0;
    for (let j = 0; j < itemsCount; j++) {
      const menuItem = mockMenuItems[Math.floor(Math.random() * mockMenuItems.length)];
      const quantity = Math.floor(Math.random() * 2) + 1;
      orderItems.push({ ...menuItem, quantity });
      total += menuItem.price * quantity;
    }

    orders.push({
      id: `#${1001 + i}`,
      customerName: customerNames[Math.floor(Math.random() * customerNames.length)],
      items: orderItems,
      total,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt: new Date(new Date().getTime() - Math.random() * 24 * 60 * 60 * 1000),
    });
  }
  return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

const generateAnalyticsData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        data.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short' }),
            revenue: Math.floor(Math.random() * 500) + 200,
            orders: Math.floor(Math.random() * 40) + 10,
        });
    }
    return data;
};


export const useMockData = () => {
  const [orders, setOrders] = useState([]);
  const [menuItems] = useState(mockMenuItems);
  const [analyticsData] = useState(generateAnalyticsData());

  useEffect(() => {
    setOrders(generateMockOrders());
  }, []);

  return { orders, menuItems, analyticsData };
};