import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import { addCartItem } from "../api/cart";
import type { CartItem } from "../types";

export default function ProductsPage() {
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const { data: products } = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  const queryClient = useQueryClient();
  const mutation = useMutation<void, unknown, Omit<CartItem, "id">>({
    mutationFn: addCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setAlertMessage("Item added to cart");
      window.setTimeout(() => setAlertMessage(null), 2000);
    },
  });

  return (
    <div className="px-6 py-10">
      <h1 className="mb-6 text-3xl font-semibold">Products</h1>
      {alertMessage && (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {alertMessage}
        </div>
      )}
      <div className="space-y-4">
        {products?.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold">{p.name}</p>
                <p className="text-sm text-slate-500">${p.price}</p>
              </div>
              <button
                onClick={() => mutation.mutate({ productId: p.id, quantity: 1 })}
                className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
