"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Trash2, Edit, Plus, X } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  adminRoles,
  adminRolesCreate,
  adminRolesDelete,
  adminRolesUpdate,
} from "../api/adminRoleApi";

// Role ma'lumotlari uchun interface
interface Role {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Create/Update uchun form ma'lumotlari
interface RoleFormData {
  name: string;
  description: string;
}

const AdminRole = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState<RoleFormData>({
    name: "",
    description: "",
  });
  const [formLoading, setFormLoading] = useState(false);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await adminRoles(page, size, search);
      setRoles(res?.data?.content || []);
      setTotalPages(res?.data?.totalPages || 0);
      setTotalElements(res?.data?.totalElements || 0);
    } catch (error) {
      console.error("Roles yuklashda xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, [page, size, search]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) setPage(newPage);
  };

  // Modalni ochish va yopish funksiyalari
  const openCreateModal = () => {
    setEditingRole(null);
    setFormData({ name: "", description: "" });
    setModalOpen(true);
  };

  const openEditModal = (role: Role) => {
    setEditingRole(role);
    setFormData({
      name: role.name,
      description: role.description,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingRole(null);
    setFormData({ name: "", description: "" });
  };

  // Form inputlarini boshqarish
  const handleInputChange = (field: keyof RoleFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Role yaratish
  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert("Role name is required");
      return;
    }

    setFormLoading(true);
    try {
      await adminRolesCreate(formData);
      closeModal();
      fetchRoles(); // Ro'yxatni yangilash
      alert("Role created successfully!");
    } catch (error) {
      console.error("Role yaratishda xatolik:", error);
      alert("Error creating role. Please try again.");
    } finally {
      setFormLoading(false);
    }
  };

  // Role yangilash
  const handleUpdateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !editingRole) {
      alert("Role name is required");
      return;
    }

    setFormLoading(true);
    try {
      await adminRolesUpdate(editingRole.id, formData);
      closeModal();
      fetchRoles(); // Ro'yxatni yangilash
      alert("Role updated successfully!");
    } catch (error) {
      console.error("Role yangilashda xatolik:", error);
      alert("Error updating role. Please try again.");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteRole = async (roleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this role?")) {
      try {
        // Bu yerda delete API chaqiruvi bo'ladi
        await adminRolesDelete(roleId);
        console.log("Deleting role:", roleId);
        fetchRoles(); // Ro'yxatni yangilash
      } catch (error) {
        console.error("Role o'chirishda xatolik:", error);
      }
    }
  };

  // Pagination sahifalarini hisoblash
  const getPageNumbers = () => {
    const pageNumbers: number[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Barcha sahifalarni ko'rsatish
      for (let i = 0; i < totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Chegaraviy sahifalarni ko'rsatish
      if (page < 3) {
        // Dastlabki sahifalar
        for (let i = 0; i < maxVisiblePages - 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push(-1); // Ellipsis
        pageNumbers.push(totalPages - 1); // Oxirgi sahifa
      } else if (page > totalPages - 4) {
        // Oxirgi sahifalar
        pageNumbers.push(0); // Birinchi sahifa
        pageNumbers.push(-1); // Ellipsis
        for (let i = totalPages - (maxVisiblePages - 1); i < totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        // O'rtadagi sahifalar
        pageNumbers.push(0); // Birinchi sahifa
        pageNumbers.push(-1); // Ellipsis
        for (let i = page - 1; i <= page + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push(-1); // Ellipsis
        pageNumbers.push(totalPages - 1); // Oxirgi sahifa
      }
    }

    return pageNumbers;
  };

  const getStatusBadge = (status: boolean) => {
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${
          status
            ? "bg-green-100 text-green-800 border border-green-200"
            : "bg-red-100 text-red-800 border border-red-200"
        }`}
      >
        {status ? "Active" : "Inactive"}
      </span>
    );
  };

  return (
    <div className="w-full flex flex-col gap-6 p-6">
      {/* Sarlavha va Create button */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Role Management</h1>
          <p className="text-gray-600 mt-1">
            Manage user roles and permissions in the system
          </p>
        </div>
        <Button
          onClick={openCreateModal}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Role
        </Button>
      </div>

      {/* Search bar */}
      <div className="w-full max-w-md relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
        <Input
          placeholder="Search roles by name or description..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          className="pl-10 pr-4 py-2 bg-white rounded-lg border-gray-300 focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Jadval */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow>
                <TableHead className="font-semibold text-gray-700 py-4">
                  #
                </TableHead>
                <TableHead className="font-semibold text-gray-700 py-4">
                  Role Name
                </TableHead>
                <TableHead className="font-semibold text-gray-700 py-4">
                  Description
                </TableHead>
                <TableHead className="font-semibold text-gray-700 py-4">
                  Status
                </TableHead>
                <TableHead className="font-semibold text-gray-700 py-4 text-center">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roles.length > 0 ? (
                roles.map((role, idx) => (
                  <TableRow
                    key={role.id}
                    className="hover:bg-gray-50 transition-colors group"
                  >
                    <TableCell className="font-medium py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-semibold text-sm">
                          {page * size + idx + 1}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                          {role.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800">
                            {role.name}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="text-gray-600 line-clamp-2">
                        {role.description || "No description provided"}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      {getStatusBadge(role.isActive)}
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-blue-50 text-blue-600 transition-colors"
                          onClick={() => openEditModal(role)}
                          title="Edit role"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-red-50 text-red-600 transition-colors"
                          onClick={(e) => handleDeleteRole(role.id, e)}
                          title="Delete role"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-12 text-gray-500"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                        <Search className="h-8 w-8 text-gray-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-600 text-lg">
                          No roles found
                        </h3>
                        <p className="text-gray-500 mt-1">
                          {search
                            ? "Try adjusting your search terms"
                            : "Get started by creating your first role"}
                        </p>
                      </div>
                      {!search && (
                        <Button
                          onClick={openCreateModal}
                          className="mt-2 bg-green-600 hover:bg-green-700"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Create Role
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 0 && (
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-500">
            Showing {roles.length > 0 ? page * size + 1 : 0}–
            {Math.min((page + 1) * size, totalElements)} of {totalElements}{" "}
            results
          </div>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => handlePageChange(page - 1)}
                  className={
                    page === 0
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-gray-100"
                  }
                />
              </PaginationItem>

              {getPageNumbers().map((pageNum, index) => (
                <PaginationItem key={index}>
                  {pageNum === -1 ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      isActive={page === pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={
                        page === pageNum
                          ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white"
                          : "hover:bg-gray-100 text-gray-700"
                      }
                    >
                      {pageNum + 1}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() => handlePageChange(page + 1)}
                  className={
                    page + 1 >= totalPages
                      ? "pointer-events-none opacity-30"
                      : "cursor-pointer hover:bg-gray-100"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">
                {editingRole ? "Edit Role" : "Create New Role"}
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeModal}
                className="h-8 w-8 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Modal Form */}
            <form
              onSubmit={editingRole ? handleUpdateRole : handleCreateRole}
              className="p-6 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role Name *
                </label>
                <Input
                  type="text"
                  placeholder="Enter role name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Enter role description"
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  className="flex-1"
                  disabled={formLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  disabled={formLoading}
                >
                  {formLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      {editingRole ? "Updating..." : "Creating..."}
                    </div>
                  ) : editingRole ? (
                    "Update Role"
                  ) : (
                    "Create Role"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRole;
