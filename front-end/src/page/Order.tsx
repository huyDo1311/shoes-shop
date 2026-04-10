import { useQuery } from "@tanstack/react-query";
import { orderAPI } from "@/apis/order.api";
import { useAuth } from "@/hooks/useAuth";
import type { Cart, CartItem } from "@/types/order.type";
import { Badge } from "@/components/ui/badge";
import { Loader2, PackageOpen } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  Pending: "secondary",
  WaitConfirm: "secondary",
  Confirmed: "default",
  Shipped: "default",
  Delivered: "default",
  DeliveryFailed: "destructive",
  Cancelled: "destructive",
};

export default function HistoryPurchase() {
  const { currentUser } = useAuth();
  const email = currentUser?.email;

  const { data: orderRes, isLoading } = useQuery({
    queryKey: ["user_history_orders"],
    queryFn: () => orderAPI.getAllOrders(),
  });

  const allOrders = orderRes?.data?.data || [];
  
  // Filter locally by currently logged-in user email
  const myOrders = allOrders.filter((order: Cart) => order.userEmail === email);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="animate-spin w-8 h-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 max-w-4xl">
      <h1 className="text-2xl font-bold mb-5 dark:text-white flex items-center gap-2">
        <PackageOpen size={28} />
        Order History
      </h1>
      
      {myOrders.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground border-2 rounded-xl bg-slate-50 dark:bg-black/10 border-dashed">
          <p className="text-lg">You have no orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {myOrders.map((order: Cart) => (
            <div key={order.id} className="border rounded-xl shadow-sm bg-white dark:bg-black/20 p-6 flex flex-col gap-4 transition-all hover:shadow-md">
              <div className="flex w-full items-center justify-between">
                <div>
                  <span className="font-semibold text-slate-700 dark:text-white uppercase tracking-wider text-sm">
                    Order #{order.id}
                  </span>
                </div>
                <div>
                  <Badge variant={statusColors[order.status as string] || "secondary"}>
                    {order.status}
                  </Badge>
                </div>
              </div>
              <Separator />
              <div className="flex flex-col gap-4">
                {order.items?.map((item: CartItem) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img
                      src={item.imageUrl as string}
                      alt={item.productName}
                      className="size-20 bg-slate-100 object-cover rounded-md border"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-800 dark:text-zinc-200 text-lg">
                        {item.productName}
                      </span>
                      <span className="text-sm text-slate-500">
                        {item.colorName} / Size {item.sizeValue}
                      </span>
                      <span className="text-sm text-slate-500 mt-1">
                        Qty: <span className="font-semibold">{item.quantity}</span> x ${item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-slate-500">Totals include shipping & tax where applicable.</span>
                <span className="text-xl font-bold text-slate-800 dark:text-zinc-100">
                  Total: ${order.total}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
