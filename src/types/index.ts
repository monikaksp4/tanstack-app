export type Product = {
  id: number; //optional
  name: string;
  price: number;
};

export type CartItem = {
  id: number; //optional
  productId: number;
  quantity: number;
};
