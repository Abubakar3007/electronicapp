
export enum Role {
  CUSTOMER = 'CUSTOMER',
  SELLER = 'SELLER',
  ADMIN = 'ADMIN',
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  storeName?: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  sellerId: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AppContextType {
  currentUser: User | null;
  users: User[];
  products: Product[];
  cart: CartItem[];
  login: (userId: number) => void;
  logout: () => void;
  signup: (name: string, email: string, role: Role, storeName?: string) => User | null;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getSellerById: (sellerId: number) => User | undefined;
}