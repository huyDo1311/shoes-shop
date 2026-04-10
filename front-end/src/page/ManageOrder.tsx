import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { orderAPI } from "@/apis/order.api";
import type { Cart } from "@/types/order.type";
import { DataTableColumnHeader } from "@/components/ui/ColumnHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, Edit, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { ColumnDef } from "@tanstack/react-table";

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Pending: "secondary",
  WaitConfirm: "secondary",
  Confirmed: "default",
  Shipped: "default",
  Delivered: "default",
  DeliveryFailed: "destructive",
  Cancelled: "destructive",
};

export default function ManageOrder() {
  const queryClient = useQueryClient();

  const { data: orderRes, isLoading } = useQuery({
    queryKey: ["admin_orders"],
    queryFn: () => orderAPI.getAllOrders(),
  });

  const updateMutation = useMutation({
    mutationFn: (data: { id: number; status: string }) =>
      orderAPI.updateOrderStatus(data.id, data.status),
    onSuccess: () => {
      toast.success("Order status updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["admin_orders"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to update status");
    },
  });

  const orders = orderRes?.data?.data || [];

  const columns: ColumnDef<Cart>[] = [
    {
      accessorKey: "id",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="ID" />
      ),
    },
    {
      accessorKey: "userEmail",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Customer Email" />
      ),
    },
    {
      accessorKey: "total",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Total Price ($)" />
      ),
      cell: ({ row }) => {
        const value = parseFloat(row.getValue("total"));
        return <div className="font-medium">${value.toFixed(2)}</div>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const orderStatus = row.original.status as string;
        const color = statusColors[orderStatus] || "secondary";
        return <Badge variant={color}>{orderStatus}</Badge>;
      },
    },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => {
        const order = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <Edit className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["Pending", "WaitConfirm", "Confirmed", "Shipped", "Delivered", "DeliveryFailed", "Cancelled"].map(
                (statusStr) => (
                  <DropdownMenuItem
                    key={statusStr}
                    disabled={updateMutation.isPending || order.status === statusStr}
                    onClick={() =>
                      updateMutation.mutate({ id: order.id, status: statusStr })
                    }
                  >
                    {order.status === statusStr && <Check className="mr-2 h-4 w-4" />}
                    Mark as {statusStr}
                  </DropdownMenuItem>
                )
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-5">Manage Orders</h1>
      <DataTable
        filterInput="userEmail"
        columns={columns}
        data={orders ?? []}
        totalCount={orders?.length ?? 0}
        pageIndex={0}
        pageSize={100}
        onPageChange={() => {}}
      />
    </div>
  );
}
