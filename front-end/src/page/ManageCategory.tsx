import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import categoryApi from "@/apis/category.api";
import type { Category } from "@/types/category.type";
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

type CategoryFormData = {
  categoryName: string;
};

const ManageCategory = () => {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const { data: categories, isLoading, isError } = useQuery({
    queryKey: ["category"],
    queryFn: () => categoryApi.getCategories(),
    select: (res) => res.data.data,
  });

  const { mutate: createCategory, isPending: isCreating } = useMutation({
    mutationFn: (body: CategoryFormData) => categoryApi.createCategory(body),
    onSuccess: () => {
      toast.success("Category created successfully");
      queryClient.invalidateQueries({ queryKey: ["category"] });
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to create category"),
  });

  const { mutate: updateCategory, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, body }: { id: string | number; body: CategoryFormData }) => categoryApi.updateCategory(id, body),
    onSuccess: () => {
      toast.success("Category updated successfully");
      queryClient.invalidateQueries({ queryKey: ["category"] });
      setIsDialogOpen(false);
    },
    onError: () => toast.error("Failed to update category"),
  });

  const { register, handleSubmit, reset, setValue } = useForm<CategoryFormData>();

  useEffect(() => {
    if (editingCategory) {
      setValue("categoryName", editingCategory.categoryName);
    } else {
      reset();
    }
  }, [editingCategory, setValue, reset]);

  const onSubmit = (data: CategoryFormData) => {
    if (editingCategory) {
      updateCategory({ id: editingCategory.id, body: data });
    } else {
      createCategory(data);
    }
  };

  const openEditDialog = (category: Category) => {
    setEditingCategory(category);
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingCategory(null);
    setIsDialogOpen(true);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading categories...</div>;

  const columns: ColumnDef<Category>[] = [
    {
      accessorKey: "id",
      header: "ID",
    },
    {
      accessorKey: "categoryName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Category Name" />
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
              api={() => categoryApi.deleteCategory(row.original.id)}
              invalidates={[["category"]]}
              successMessage="Category deleted successfully!"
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
          Manage Category
        </h2>
        
        <div className="flex justify-end mb-4">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreateDialog} className="bg-slate-900 text-white hover:bg-slate-800">
                <PlusCircleIcon className="mr-2 size-4" />
                Add Category
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingCategory ? "Edit Category" : "Create Category"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium">Category Name</label>
                  <Input 
                    {...register("categoryName", { required: true })} 
                    placeholder="Enter category name..." 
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
          filterInput="categoryName"
          columns={columns}
          data={categories ?? []}
          totalCount={categories?.length ?? 0}
          pageIndex={0}
          pageSize={100}
          onPageChange={() => {}}
        />
      </div>
    </section>
  );
};

export default ManageCategory;
