import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import brandApi from "@/apis/brand.api";
import type { Brand } from "@/types/brand.type";
import DeleteService from "@/components/shared/DeleteService";
import { DataTableColumnHeader } from "@/components/ui/ColumnHeader";
import { DataTable } from "@/components/ui/DataTable";
import { type ColumnDef } from "@tanstack/react-table";
import { Trash2Icon, EditIcon, PlusCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useForm } from "react-hook-form";

type BrandFormData = {
  brandName: string;
};

const ManageBrand = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const { data: brands, isLoading, isError } = useQuery({
    queryKey: ["brand"],
    queryFn: () => brandApi.getBrand(),
    select: (res) => res.data.data,
  });

  const { mutate: createBrand, isPending: isCreating } = useMutation({
    mutationFn: (body: BrandFormData) => brandApi.createBrand(body),
    onSuccess: () => {
      toast.success("Brand created successfully");
      queryClient.invalidateQueries({ queryKey: ["brand"] });
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to create brand"),
  });

  const { mutate: updateBrand, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, body }: { id: string | number; body: BrandFormData }) => brandApi.updateBrand(id, body),
    onSuccess: () => {
      toast.success("Brand updated successfully");
      queryClient.invalidateQueries({ queryKey: ["brand"] });
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to update brand"),
  });

  const { register, handleSubmit, reset, setValue } = useForm<BrandFormData>();

  useEffect(() => {
    if (editingBrand) {
      setValue("brandName", editingBrand.brandName);
    } else {
      reset();
    }
  }, [editingBrand, setValue, reset]);

  const onSubmit = (data: BrandFormData) => {
    if (editingBrand) {
      updateBrand({ id: editingBrand.id, body: data });
    } else {
      createBrand(data);
    }
  };

  const openEditDialog = (brand: Brand) => {
    setEditingBrand(brand);
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingBrand(null);
    setIsDialogOpen(true);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading brands...</div>;

  const columns: ColumnDef<Brand>[] = [
    {
      accessorKey: "id",
      header: "ID",
    },
    {
      accessorKey: "brandName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Brand Name" />
      ),
    },
    {
      header: "Action",
      cell: ({ row }) => {
        return (
          <div className="flex gap-x-3 items-center">
            <button
              onClick={() => openEditDialog(row.original)}
              className="text-sky-500 hover:text-sky-700 transition"
            >
              <EditIcon className="size-5" />
            </button>
            <DeleteService
              api={() => brandApi.deleteBrand(row.original.id)}
              invalidates={[["brand"]]}
              successMessage="Brand deleted successfully!"
            >
              <Trash2Icon className="size-5 text-red-500" />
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
          Manage Brand
        </h2>
        
        <div className="flex justify-end mb-4">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreateDialog} className="bg-slate-900 text-white hover:bg-slate-800">
                <PlusCircleIcon className="mr-2 size-4" />
                Add Brand
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingBrand ? "Edit Brand" : "Create Brand"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium">Brand Name</label>
                  <Input 
                    {...register("brandName", { required: true })} 
                    placeholder="Enter brand name..." 
                    className="mt-1"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" disabled={isCreating || isUpdating}>
                    {(isCreating || isUpdating) ? "Saving..." : "Save"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <DataTable
          filterInput="brandName"
          columns={columns}
          data={brands ?? []}
          totalCount={brands?.length ?? 0}
          pageIndex={0}
          pageSize={100}
          onPageChange={() => {}}
        />
      </div>
    </section>
  );
};

export default ManageBrand;
