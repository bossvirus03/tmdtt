import React, { useState, useEffect } from "react";
import { useGetAllUsers } from "../../hooks/useGetAllUsers";
import useDeleteUser from "../../hooks/useDeleteUser";
import Modal from "../Modal";
import useUpdateUser from "../../hooks/useUpdateUser";
import { useQueryClient } from "@tanstack/react-query";
import useCreateCustomer from "../../hooks/useCreateCustomer";

function Customers() {
  const { data: allUserData, isPending, isError, error } = useGetAllUsers();
  const queryClient = useQueryClient();

  // Xử lý xóa người dùng từ API
  const {
    isLoading: isDeleting,
    mutate: mutateDelete,
    isError: isDeleteError,
    error: deleteError,
  } = useDeleteUser();

  // Xử lý cập nhật người dùng từ API
  const {
    isLoading: isUpdating,
    mutate: mutateEdit,
    isError: isUpdateError,
    error: updateErrorApi,
  } = useUpdateUser();

  // Xử lý tạo user mới
  const {
    isLoading: isCreating,
    mutate: mutateCreate,
    isError: isCreateError,
    error: createError,
  } = useCreateCustomer();

  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "USER",
    password: "",
  });
  const [updateError, setUpdateError] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState({
    name: "",
    email: "",
    role: "USER",
    password: "",
    confirmPassword: "",
  });
  const [addError, setAddError] = useState("");
  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Xử lý mở modal thêm user
  const handleAdd = () => {
    setShowAddModal(true);
    setAddForm({ name: "", email: "", role: "USER", password: "" });
    setAddError("");
    setShowAddSuccess(false);
  };

  // Xử lý submit thêm user sử dụng useCreateCustomer
  const handleAddSubmit = (e) => {
    e.preventDefault();
    setAddError("");
    if (!addForm.name.trim() || !addForm.email.trim() || !addForm.password.trim() || !addForm.confirmPassword.trim()) {
      setAddError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    if (addForm.password !== addForm.confirmPassword) {
      setAddError("Mật khẩu xác nhận không khớp");
      return;
    }
    const payload = {
      name: addForm.name,
      email: addForm.email,
      password: addForm.password,
      role: addForm.role,
    };
    mutateCreate(payload, {
      onSuccess: () => {
        setShowAddSuccess(true);
        // invalidate ngay để cập nhật danh sách không cần reload
        queryClient.invalidateQueries({ queryKey: ["get-all-users"] });
        setTimeout(() => {
          setShowAddModal(false);
          setAddForm({ name: "", email: "", role: "USER", password: "", confirmPassword: "" });
          setShowAddSuccess(false);
        }, 1000);
      },
      onError: (err) => {
        setAddError(err?.response?.data?.message || "Tạo user thất bại");
      },
    });
  };

  // Xử lý xóa user
  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };
  const confirmDelete = () => {
    if (!deleteId) return;
    mutateDelete(deleteId, {
      onSuccess: () => {
        setShowDeleteModal(false);
        setDeleteId(null);
        queryClient.invalidateQueries({ queryKey: ["get-all-users"] });
      },
    });
  };

  //Xử lý cập nhật thông tin người dùng
  const handleUpdate = (e) => {
    e.preventDefault();
    setUpdateError("");
    mutateEdit(
      { id: selectedUser.id, userData: editForm },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["get-all-users"] });
          setIsModalOpen(false);
          setSelectedUser(null);
        },
        onError: () => {
          setUpdateError("Failed to update user. Please try again.");
          setIsModalOpen(false);
          setSelectedUser(null);
        },
      }
    );
  };

  //Xử lý đóng modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
    setEditForm({ name: "", email: "", role: "USER", password: "" });
    setUpdateError("");
  };

  useEffect(() => {
    if (selectedUser) {
      setEditForm({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        role: (selectedUser.role || "USER").toUpperCase(),
        password: "",
      });
      setUpdateError("");
    }
  }, [selectedUser]);

  let content = null;
  if (isPending) {
    content = <div className="text-center text-gray-500 py-4">Loading...</div>;
  } else if (isError) {
    content = (
      <div className="text-center text-red-500">Error: {error.message}</div>
    );
  } else {
    content = (
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-5 text-left text-base font-bold text-gray-700 tracking-wide uppercase">Tên</th>
              <th className="px-6 py-5 text-left text-base font-bold text-gray-700 tracking-wide uppercase">Email</th>
              <th className="px-6 py-5 text-left text-base font-bold text-gray-700 tracking-wide uppercase">Role</th>
              <th className="px-6 py-5 text-left text-base font-bold text-gray-700 tracking-wide uppercase">Ngày tạo</th>
              <th className="px-6 py-5 text-center text-base font-bold text-gray-700 tracking-wide uppercase">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {allUserData.data.data.map((user, index) => (
              <tr
                onClick={() => {
                  setSelectedUser(user);
                  setIsModalOpen(true);
                }}
                key={user.id}
                className={`border-b cursor-pointer group ${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition-all duration-150`}
              >
                <td className="px-6 py-4 text-base text-gray-900 font-semibold group-hover:text-blue-700 transition-all duration-150">
                  {user.name}
                </td>
                <td className="px-6 py-4 text-base text-gray-700 group-hover:text-blue-600 transition-all duration-150">
                  {user.email}
                </td>
                <td className="px-6 py-4 text-base">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wide ${user.role === 'ADMIN' ? 'bg-gray-800 text-white' : 'bg-gray-300 text-gray-800'}`}>{user.role}</span>
                </td>
                <td className="px-6 py-4 text-base text-gray-500 font-mono">
                  {user.created_at}
                </td>
                <td className="px-6 py-4 text-center">
                  <button
                    className={`bg-red-500 text-white px-5 py-2 rounded-xl text-base font-bold shadow hover:scale-105 hover:shadow-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-300 ${isDeleting ? "opacity-50 cursor-not-allowed" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(user.id);
                    }}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Đang xóa..." : "Xóa"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="p-0 sm:p-8 w-full  flex flex-col">
      <div className="flex flex-col sm:flex-row sm:justify-between items-center mb-8 gap-4 w-full">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow text-center sm:text-left">Quản lý khách hàng</h1>
        <button
          className="bg-gray-800 text-white px-8 py-3 font-extrabold rounded-2xl text-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 tracking-wider"
          onClick={handleAdd}
        >
          <span className="mr-2 text-2xl align-middle">＋</span> Thêm khách hàng
        </button>
      </div>
      <div className="flex w-full flex flex-col justify-center items-center">
        <div className="w-full max-w-none" style={{width: '100%'}}>
          {content}
        </div>
      </div>


      {/* Modal thêm user */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="relative w-full max-w-lg p-0">
            <div className="bg-white rounded-2xl shadow-2xl px-10 py-8 border-0 relative animate-fadeIn overflow-hidden">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-3xl font-bold z-10 transition-all duration-150"
                onClick={() => setShowAddModal(false)}
                disabled={isCreating}
                aria-label="Đóng"
              >
                x
              </button>
              <h2 className="text-3xl font-extrabold mb-8 text-gray-800 text-center tracking-tight drop-shadow-lg">
                Thêm User mới
              </h2>
              <form onSubmit={handleAddSubmit} className="space-y-6 relative z-10">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Tên</label>
                  <input
                    className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                    value={addForm.name}
                    onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                    disabled={isCreating}
                    required
                    placeholder="Nhập tên người dùng"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Email</label>
                  <input
                    className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                    value={addForm.email}
                    onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                    disabled={isCreating}
                    required
                    placeholder="Nhập email"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Mật khẩu</label>
                  <input
                    type="password"
                    className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                    value={addForm.password}
                    onChange={(e) => setAddForm({ ...addForm, password: e.target.value })}
                    disabled={isCreating}
                    required
                    placeholder="Nhập mật khẩu"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Xác nhận mật khẩu</label>
                  <input
                    type="password"
                    className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                    value={addForm.confirmPassword}
                    onChange={(e) => setAddForm({ ...addForm, confirmPassword: e.target.value })}
                    disabled={isCreating}
                    required
                    placeholder="Nhập lại mật khẩu"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-gray-700">Role</label>
                  <select
                    className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                    value={addForm.role}
                    onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
                    disabled={isCreating}
                    required
                  >
                    <option value="ADMIN">ADMIN</option>
                    <option value="USER">USER</option>
                  </select>
                </div>
                {addError && (
                  <div className="text-red-500 text-sm font-semibold text-center mt-2">
                    {addError}
                  </div>
                )}
                {isCreateError && (
                  <div className="text-red-500 text-sm font-semibold text-center mt-2">
                    {createError?.response?.data?.data.message || "Tạo user thất bại"}
                  </div>
                )}
                {showAddSuccess && (
                  <div className="text-green-600 text-sm font-semibold text-center mt-2">
                    Tạo thành công! Đang tải lại...
                  </div>
                )}
                <button
                  type="submit"
                  className="bg-gray-800 text-white px-8 py-3 rounded-xl font-bold w-full mt-2 shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 text-lg tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isCreating}
                >
                  {isCreating ? "Đang tạo..." : "Tạo mới"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      
      {/* Modal hiển thị thông tin user và form cập nhật */}
      {isModalOpen && selectedUser && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <div className="p-0 sm:p-8 bg-white rounded-2xl shadow-2xl border border-gray-200 relative animate-fadeIn">
            {/* <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-3xl font-bold z-10 transition-all duration-150"
              onClick={handleCloseModal}
              disabled={isUpdating}
              aria-label="Đóng"
            >
              ×
            </button> */}
            <h2 className="text-2xl font-extrabold mb-8 text-gray-800 text-center tracking-tight drop-shadow-lg">
              Chỉnh sửa thông tin khách hàng
            </h2>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-base font-semibold text-gray-700">Tên</label>
                <input
                  type="text"
                  className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  required
                  placeholder="Nhập tên khách hàng"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-base font-semibold text-gray-700">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  required
                  placeholder="Nhập email"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-base font-semibold text-gray-700">Mật khẩu mới</label>
                <input
                  type="password"
                  className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                  value={editForm.password}
                  onChange={(e) => setEditForm({ ...editForm, password: e.target.value })}
                  placeholder="Để trống để giữ mật khẩu hiện tại"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-base font-semibold text-gray-700">Role</label>
                <select
                  className="w-full border border-gray-200 bg-gray-100 focus:bg-white p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition text-base shadow-inner"
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                  required
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="USER">USER</option>
                </select>
              </div>
              {updateError && (
                <div className="text-red-500 text-base font-bold text-center animate-shake">{updateError}</div>
              )}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  className="px-6 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-base transition-all duration-150"
                  onClick={handleCloseModal}
                  disabled={isUpdating}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-8 py-2 rounded-xl bg-gray-800 text-white font-extrabold text-base shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isUpdating}
                >
                  {isUpdating ? "Đang lưu..." : "Lưu thay đổi"}
                </button>
              </div>
            </form>
          </div>
        </Modal>
      )}

      
      {/* Modal xác nhận xóa */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative animate-fadeIn border-t-8 border-red-500">
            <h2 className="text-xl font-bold mb-4 text-red-600 text-center">
              Xác nhận xóa
            </h2>
            <p className="text-gray-700 text-center">
              Bạn có chắc chắn muốn xóa user này?
            </p>
            {isDeleteError && (
              <div className="text-red-500 text-sm mt-2 text-center font-semibold">
                {deleteError?.response?.data?.message || "Xóa thất bại"}
              </div>
            )}
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold"
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                Hủy
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-semibold shadow"
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Đang xóa..." : "Xóa"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
