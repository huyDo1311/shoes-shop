import { useQuery } from "@tanstack/react-query";
import userApi from "@/apis/user.api";
import type { User } from "@/types/user.type";
import DeleteService from "@/components/shared/DeleteService";
import { DataTableColumnHeader } from "@/components/ui/ColumnHeader";
import { DataTable } from "@/components/ui/DataTable";
import { type ColumnDef } from "@tanstack/react-table";
import { Trash2Icon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ManageUser = () => {
  const { data: users, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: () => userApi.getAllUsers(),
    select: (res) => res.data.data,
  });

  if (isLoading) return <div>Loading users...</div>;
  if (isError) return <div>Error loading users...</div>;

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "id",
      header: "ID",
      cell: ({ row }) => <p className="truncate max-w-[100px]">{row.original.id}</p>
    },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
      ),
    },
    {
      accessorKey: "userName",
      header: "Name",
      cell: ({ row }) => row.original.userName || "No name",
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => {
        const active = row.original.isActive || (row.original as any).active;
        return (
          <Badge variant={active ? "default" : "secondary"}>
            {active ? "Active" : "Inactive"}
          </Badge>
        );
      },
    },
    {
      header: "Role",
      cell: ({ row }) => {
        const roles = row.original.roles?.join(", ") || "USER";
        return <Badge variant="outline">{roles}</Badge>;
      },
    },
    {
      header: "Action",
      cell: ({ row }) => {
        return (
          <div className="flex gap-x-3 items-center">
            <DeleteService
              api={() => userApi.deleteUser(row.original.id!)}
              invalidates={[["users"]]}
              successMessage="User deleted successfully!"
            >
              <Trash2Icon className="size-5 text-red-500 hover:text-red-700 cursor-pointer" />
            </DeleteService>
          </div>
        );
      },
    },
  ];

  return (
    <section className="py-8">
      <div className="container mx-auto">
        <h2 className="mb-8 uppercase text-2xl text-center text-sky-700 font-bold">
          Manage Users
        </h2>

        <DataTable
          filterInput="email"
          columns={columns}
          data={users ?? []}
          totalCount={users?.length ?? 0}
          pageIndex={0}
          pageSize={100}
          onPageChange={() => {}}
        />
      </div>
    </section>
  );
};

export default ManageUser;
