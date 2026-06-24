import { useState, type ChangeEvent } from "react";
import type { CartItem } from "../../types";

type CartFormProps = {
  defaultValues: Omit<CartItem, "id">;
  onSubmit: (values: Omit<CartItem, "id">) => void;
};

type CartFormData = Omit<CartItem, "id">;

export function CartForm({ defaultValues, onSubmit }: CartFormProps) {
  const [values, setValues] = useState<CartFormData>(defaultValues);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = event.target;
    setValues(prev => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  return (
    <form
      onSubmit={event => {
        event.preventDefault();
        onSubmit(values);
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Product ID
        </label>
        <input
          name="productId"
          type="number"
          value={values.productId}
          onChange={handleChange}
          placeholder="Enter Product ID"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Quantity
        </label>
        <input
          name="quantity"
          type="number"
          value={values.quantity}
          onChange={handleChange}
          placeholder="Enter Quantity"
          min="1"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
      >
        Save Changes
      </button>
    </form>
  );
}
