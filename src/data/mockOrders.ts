export type OrderStatus = "En attente" | "En préparation" | "Prêt" | "Livré" | "Annulé";

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail?: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
}

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    customerName: "Jean Dupont",
    customerEmail: "jean.dupont@example.com",
    date: new Date(new Date().getTime() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    items: [
      { id: "1", name: "Entrecôte à la Truffe", quantity: 1, price: 42 },
      { id: "5", name: "Cœur Coulant Matcha", quantity: 1, price: 16 },
    ],
    total: 58,
    status: "En préparation",
  },
  {
    id: "ORD-002",
    customerName: "Alice Martin",
    date: new Date(new Date().getTime() - 1000 * 60 * 45).toISOString(), // 45 mins ago
    items: [
      { id: "2", name: "Saumon de l'Atlantique", quantity: 2, price: 34 },
      { id: "4", name: "Risotto au Safran", quantity: 1, price: 28 },
    ],
    total: 96,
    status: "Prêt",
  },
  {
    id: "ORD-003",
    customerName: "Marc Lerois",
    customerEmail: "marc.lerois@example.com",
    date: new Date().toISOString(), // now
    items: [
      { id: "3", name: "Burrata à la Feuille d'Or", quantity: 1, price: 24 },
    ],
    total: 24,
    status: "En attente",
  },
  {
    id: "ORD-004",
    customerName: "Sophie Durand",
    date: new Date(new Date().getTime() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    items: [
      { id: "1", name: "Entrecôte à la Truffe", quantity: 2, price: 42 },
      { id: "6", name: "Éclat de Yuzu", quantity: 2, price: 12 },
    ],
    total: 108,
    status: "Livré",
  },
  {
    id: "ORD-005",
    customerName: "Lucie P.",
    date: new Date(new Date().getTime() - 1000 * 60 * 240).toISOString(), // 4 hours ago
    items: [
      { id: "4", name: "Risotto au Safran", quantity: 1, price: 28 },
      { id: "5", name: "Cœur Coulant Matcha", quantity: 1, price: 16 },
    ],
    total: 44,
    status: "Livré",
  },
  {
    id: "ORD-006",
    customerName: "Thomas B.",
    customerEmail: "thomas.b@test.com",
    date: new Date(new Date().getTime() - 1000 * 60 * 5).toISOString(), // 5 mins ago
    items: [
      { id: "8", name: "Éclat de Yuzu", quantity: 3, price: 12 },
    ],
    total: 36,
    status: "En attente",
  },
];
