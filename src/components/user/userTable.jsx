import React, { useState, useEffect } from "react";
import { Eye, Edit2, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import api from "@/services/api";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedUser, setSelectedUser] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({});

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);

  const limit = 10;

  // Fetch users from API
  const fetchUsers = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/users?page=${page}&limit=${limit}`);
      const root = response?.data ?? {};
      const payload = root?.data ?? root;
      const usersData = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
        ? payload.data
        : [];
      const { total = usersData.length, pages = Math.ceil(total / limit) } =
        payload?.pagination ?? {};
      setUsers(usersData);
      setTotalPages(pages || 1);
      setCurrentPage(page);
    } catch (err) {
      console.error("Fetch users error:", err);
      setError("Failed to fetch users");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  // Delete user
  const handleDelete = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      setDeleteConfirm(null);
      fetchUsers(currentPage);
    } catch (err) {
      console.error("Delete user error:", err);
      setError("Failed to delete user");
    }
  };

  // View user details
  const handleView = async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      setSelectedUser(response.data.data);
      setShowViewModal(true);
    } catch (err) {
      console.error("Fetch user details error:", err);
      setError("Failed to fetch user details");
    }
  };

  // Edit user
  const handleEdit = (user) => {
    setEditingUser(user);
    setEditForm({
      email: user.email || "",
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      is_active: user.is_active !== null ? user.is_active : true,
    });
    setShowEditModal(true);
  };

  // Create user (receives form payload from modal)
  const handleCreateUser = async (form) => {
    try {
      setCreateLoading(true);

      const createData = {
        email: form.email,
        password_hash: form.password, // <-- normalized field
        first_name: form.first_name || null,
        last_name: form.last_name || null,
        scope: form.scope,
        tenant_id: form.tenant_id,
        is_active: form.is_active,
      };

      await api.post("/users", createData);

      setShowCreateModal(false);
      fetchUsers(1);
    } catch (err) {
      console.error("Create user error:", err);
      setError(
        err?.response?.data?.message || err?.message || "Failed to create user"
      );
    } finally {
      setCreateLoading(false);
    }
  };

  // Update user
  const handleUpdateUser = async () => {
    try {
      const updateData = {
        email: editForm.email || null,
        first_name: editForm.first_name || null,
        last_name: editForm.last_name || null,
        is_active: editForm.is_active,
      };
      await api.put(`/users/${editingUser.id}`, updateData);
      setShowEditModal(false);
      setEditingUser(null);
      fetchUsers(currentPage);
    } catch (err) {
      console.error("Update user error:", err);
      setError("Failed to update user");
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Status badge
  const StatusBadge = ({ isActive }) => (
    <span
      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
        isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );

  // Pagination
  const PaginationControls = () => (
    <div className="flex items-center justify-between px-4 py-3 border-t">
      <div className="flex items-center text-sm text-gray-600">
        <span>
          Page {currentPage} of {totalPages}
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => currentPage > 1 && fetchUsers(currentPage - 1)}
          disabled={currentPage <= 1 || loading}
          className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          onClick={() =>
            currentPage < totalPages && fetchUsers(currentPage + 1)
          }
          disabled={currentPage >= totalPages || loading}
          className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const ViewModal = () => (
    <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
          <DialogDescription>
            Quick view of the selected user's information.
          </DialogDescription>
        </DialogHeader>

        {selectedUser && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email
              </label>
              <p className="mt-1 text-sm">{selectedUser.email || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                User ID
              </label>
              <p className="mt-1 text-sm">
                {selectedUser.id || selectedUser.user_id || "N/A"}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                First Name
              </label>
              <p className="mt-1 text-sm">{selectedUser.first_name || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Last Name
              </label>
              <p className="mt-1 text-sm">{selectedUser.last_name || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Scope
              </label>
              <p className="mt-1 text-sm">{selectedUser.scope || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Tenant ID
              </label>
              <p className="mt-1 text-sm">{selectedUser.tenant_id || "N/A"}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Status
              </label>
              <div className="mt-1">
                <StatusBadge isActive={selectedUser.is_active} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Created Date
              </label>
              <p className="mt-1 text-sm">
                {formatDate(selectedUser.created_at || selectedUser.createdAt)}
              </p>
            </div>
            {(selectedUser.updated_at || selectedUser.updatedAt) && (
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Updated Date
                </label>
                <p className="mt-1 text-sm">
                  {formatDate(
                    selectedUser.updated_at || selectedUser.updatedAt
                  )}
                </p>
              </div>
            )}
            {(selectedUser.last_login_at || selectedUser.lastLoginAt) && (
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Last Login
                </label>
                <p className="mt-1 text-sm">
                  {formatDate(
                    selectedUser.last_login_at || selectedUser.lastLoginAt
                  )}
                </p>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );

  const DeleteModal = () => (
    <AlertDialog
      open={!!deleteConfirm}
      onOpenChange={(open) => !open && setDeleteConfirm(null)}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete User</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this user? This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setDeleteConfirm(null)}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => handleDelete(deleteConfirm)}
            className="bg-red-600 hover:bg-red-700"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );

  const EditModal = () => {
    const derivedActive =
      (editForm?.is_active ?? editingUser?.is_active ?? true) === true;

    return (
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update user information below. Some fields are read-only for
              security.
            </DialogDescription>
          </DialogHeader>

          {editingUser && (
            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={editForm.email || ""}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  value={editForm.first_name || ""}
                  onChange={(e) =>
                    setEditForm({ ...editForm, first_name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter first name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  value={editForm.last_name || ""}
                  onChange={(e) =>
                    setEditForm({ ...editForm, last_name: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter last name"
                />
              </div>

              {/* Status */}
              <div>
                <Label htmlFor="is_active" className="mb-1 block">
                  Status
                </Label>
                <div className="mt-1 flex items-center justify-between rounded border p-3">
                  <div className="flex items-center gap-3">
                    <Switch
                      id="is_active"
                      checked={derivedActive}
                      onCheckedChange={(checked) =>
                        setEditForm({ ...editForm, is_active: checked })
                      }
                    />
                    <span className="text-sm">
                      {derivedActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <Badge
                    variant={derivedActive ? "default" : "secondary"}
                    className={
                      derivedActive ? "bg-green-600 hover:bg-green-600" : ""
                    }
                  >
                    {derivedActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-500 mb-2">
                  Read-only information:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div>
                    Scope:{" "}
                    <span className="font-medium">
                      {editingUser.scope || "N/A"}
                    </span>
                  </div>
                  <div>
                    Tenant ID:{" "}
                    <span className="font-medium">
                      {editingUser.tenant_id || "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateUser}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    );
  };

  // Create User Modal (local state to avoid typing glitches)
  const CreateModal = () => {
    const DEFAULT_FORM = {
      email: "",
      password: "",
      first_name: "",
      last_name: "",
      scope: "TENANT",
      tenant_id: "",
      is_active: true,
    };

    const [form, setForm] = useState(DEFAULT_FORM);

    useEffect(() => {
      if (showCreateModal) setForm(DEFAULT_FORM); // reset only when opening
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showCreateModal]);

    const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

    const setBool = (k) => (e) =>
      setForm((p) => ({ ...p, [k]: e.target.value === "true" }));

    const canSubmit =
      !!form.email && !!form.password && !!form.tenant_id && !createLoading;

    const submit = async (e) => {
      e.preventDefault();
      if (!canSubmit) return;
      await handleCreateUser(form);
    };

    return (
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New User</DialogTitle>
            <DialogDescription>Add a new user to the system.</DialogDescription>
          </DialogHeader>

          <form className="space-y-4 pt-2" onSubmit={submit}>
            <div>
              <label className="block text-sm font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email || ""}
                onChange={set("email")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter email"
                required
                autoFocus
                disabled={createLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                value={form.password || ""}
                onChange={set("password")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
                required
                disabled={createLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                First Name
              </label>
              <input
                type="text"
                value={form.first_name || ""}
                onChange={set("first_name")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter first name"
                disabled={createLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Last Name
              </label>
              <input
                type="text"
                value={form.last_name || ""}
                onChange={set("last_name")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter last name"
                disabled={createLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Scope <span className="text-red-500">*</span>
              </label>
              <select
                value={form.scope || "TENANT"}
                onChange={set("scope")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={createLoading}
              >
                <option value="TENANT">TENANT</option>
                <option value="ADMIN">ADMIN</option>
                <option value="USER">USER</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Tenant ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.tenant_id || ""}
                onChange={set("tenant_id")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter tenant ID"
                required
                disabled={createLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={String(form.is_active)}
                onChange={setBool("is_active")}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={createLoading}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50"
                disabled={createLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {createLoading ? "Creating..." : "Create User"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    );
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  return (
    <div className="w-full max-w mx-auto px-4 sm:px-6 lg:px-8">
      {error && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        {/* actions */}
        <div className="flex items-center justify-end p-4 sm:p-5">
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center rounded-lg bg-slate-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            + Add New User
          </button>
        </div>

        {/* table */}
        <div className="px-4 pb-4 sm:px-5 sm:pb-5">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email & ID</TableHead>
                  <TableHead>Scope</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tenant ID</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.isArray(users) && users.length > 0
                  ? users.map((user) => (
                      <TableRow key={user.id || user.user_id}>
                        <TableCell>
                          <div>
                            <div className="text-sm font-medium">
                              {user.email}
                            </div>
                            <div className="text-xs text-gray-500">
                              {user.id || user.user_id}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
                            {user.scope}
                          </span>
                        </TableCell>
                        <TableCell>
                          <StatusBadge isActive={user.is_active} />
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-600">
                            {user.tenant_id}
                          </span>
                        </TableCell>
                        <TableCell>
                          {formatDate(user.created_at || user.createdAt)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1.5">
                            <button
                              onClick={() =>
                                handleView(user.id || user.user_id)
                              }
                              className="rounded p-2 text-blue-600 hover:bg-blue-50"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleEdit(user)}
                              className="rounded p-2 text-emerald-600 hover:bg-emerald-50"
                              title="Edit User"
                            >
                              <Edit2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteConfirm(user.id || user.user_id)
                              }
                              className="rounded p-2 text-red-600 hover:bg-red-50"
                              title="Delete User"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  : null}
              </TableBody>
            </Table>
          </div>

          {(!Array.isArray(users) || users.length === 0) && !loading && (
            <div className="py-10 text-center text-sm text-gray-500">
              No users found
            </div>
          )}

          <div className="pt-4">
            <PaginationControls />
          </div>
        </div>
      </div>

      <ViewModal />
      <EditModal />
      <DeleteModal />
      <CreateModal />
    </div>
  );
};

export default UsersTable;
