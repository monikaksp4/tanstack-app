import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchCart, updateCartItem, deleteCartItem } from "../api/cart";
import { CartTable } from "../components/table/CartTable";
import { CartForm } from "../components/forms/CartForm";
import type { CartItem } from "../types";

export default function CartPage() {
  const [editingId, setEditingId] = useState<number | null>(null);
  const { data: cart } = useQuery({ queryKey: ["cart"], queryFn: fetchCart });
  const queryClient = useQueryClient();

  const updateMutation = useMutation<void, unknown, { id: number; quantity: number }>({
    mutationFn: ({ id, quantity }) => updateCartItem(id, quantity),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  const deleteMutation = useMutation<void, unknown, number>({
    mutationFn: id => deleteCartItem(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });

  const editingItem = cart?.find((item) => item.id === editingId);

  const handleFormSubmit = (values: Omit<CartItem, "id">) => {
    if (editingId) {
      updateMutation.mutate({ id: editingId, quantity: values.quantity });
      setEditingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Shopping Cart</h1>
          <span className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            {cart?.length || 0} items
          </span>
        </div>

        {editingItem && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 50,
              padding: "16px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                maxWidth: "448px",
                width: "100%",
                padding: "32px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#111827", margin: 0 }}>
                  Edit Cart Item
                </h2>
                <button
                  onClick={() => setEditingId(null)}
                  style={{
                    backgroundColor: "transparent",
                    border: "none",
                    fontSize: "28px",
                    color: "#9ca3af",
                    cursor: "pointer",
                    padding: "0",
                    lineHeight: "1",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4b5563")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
                >
                  ✕
                </button>
              </div>
              <div
                style={{
                  marginBottom: "24px",
                  padding: "12px",
                  backgroundColor: "#f0f9ff",
                  borderRadius: "8px",
                  border: "1px solid #bfdbfe",
                }}
              >
                <p style={{ fontSize: "14px", color: "#374151", margin: 0 }}>
                  <span style={{ fontWeight: "600", color: "#111827" }}>Product ID:</span> {editingItem.productId}
                </p>
              </div>
              <CartForm
                defaultValues={{
                  productId: editingItem.productId,
                  quantity: editingItem.quantity,
                }}
                onSubmit={handleFormSubmit}
              />
            </div>
          </div>
        )}

        <CartTable
          data={cart || []}
          onQuantityChange={(id, newQuantity) =>
            updateMutation.mutate({ id, quantity: newQuantity })
          }
          onDelete={(id) => deleteMutation.mutate(id)}
          onEdit={(item) => setEditingId(item.id)}
        />
      </div>
    </div>
  );
}

