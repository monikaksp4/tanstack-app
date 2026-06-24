import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { fetchProducts } from "../../api/products";
import type { CartItem } from "../../types";

type CartTableProps = {
  data: CartItem[];
  onQuantityChange: (id: number, newQuantity: number) => void;
  onDelete: (id: number) => void;
  onEdit: (item: CartItem) => void;
};

const columnHelper = createColumnHelper<CartItem>();

export function CartTable({ data, onQuantityChange, onDelete, onEdit }: CartTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const { data: products } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const productMap = useMemo(
    () => new Map(products?.map((p) => [p.id, p.name]) ?? []),
    [products]
  );

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", {
        header: "ID",
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor("productId", {
        header: "Product",
        cell: (info) => productMap.get(info.getValue()) || "Unknown",
        sortingFn: (rowA, rowB) => {
          const nameA = productMap.get(rowA.getValue("productId")) || "Unknown";
          const nameB = productMap.get(rowB.getValue("productId")) || "Unknown";
          return nameA.localeCompare(nameB);
        },
      }),
      columnHelper.accessor("quantity", {
        header: "Quantity",
        cell: (info) => info.getValue(),
      }),
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: (info) => (
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button
              onClick={() =>
                onQuantityChange(
                  info.row.original.id,
                  Math.max(1, info.row.original.quantity - 1)
                )
              }
              style={{
                padding: "4px 8px",
                backgroundColor: "#f0f0f0",
                border: "1px solid #ccc",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              −
            </button>
            <span style={{ minWidth: "20px", textAlign: "center" }}>
              {info.row.original.quantity}
            </span>
            <button
              onClick={() =>
                onQuantityChange(
                  info.row.original.id,
                  info.row.original.quantity + 1
                )
              }
              style={{
                padding: "4px 8px",
                backgroundColor: "#f0f0f0",
                border: "1px solid #ccc",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              +
            </button>
            <button
              onClick={() => onEdit(info.row.original)}
              style={{
                padding: "4px 8px",
                backgroundColor: "#e3f2fd",
                color: "#1976d2",
                border: "1px solid #90caf9",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(info.row.original.id)}
              style={{
                padding: "4px 8px",
                backgroundColor: "#ffebee",
                color: "#c62828",
                border: "1px solid #ef5350",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ),
      }),
    ],
    [productMap, onQuantityChange, onDelete, onEdit]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
    },
    onSortingChange: setSorting,
  });

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  textAlign: "left",
                  cursor: header.column.getCanSort() ? "pointer" : "default",
                  userSelect: "none",
                }}
                onClick={header.column.getToggleSortingHandler()}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                  {header.column.getCanSort() && (
                    <span>
                      {{
                        asc: " 🔼",
                        desc: " 🔽",
                      }[header.column.getIsSorted() as string] ?? " ⇅"}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td
                key={cell.id}
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                }}
              >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
