import React, { useState } from "react";
import { useGetAllCategories } from "../../hooks/useGetAllCategories";
import useCreateCategory from "../../hooks/useCreateCategory";
import useUpdateCategory from "../../hooks/useUpdateCategory";
import useDeleteCategory from "../../hooks/useDeleteCategory";

function Category() {
  const { data, isPending, isError, error, refetch } = useGetAllCategories();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });
  const [formError, setFormError] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const { mutate, isLoading, isError: isCreateError, error: createError } = useCreateCategory();
  const { mutate: mutateUpdate, isLoading: isUpdating, isError: isUpdateError, error: updateError } = useUpdateCategory();
  const { mutate: mutateDelete, isLoading: isDeleting, isError: isDeleteError, error: deleteError } = useDeleteCategory();

  // Xử lý submit form tạo mới hoặc cập nhật
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");
    if (!form.name.trim()) {
      setFormError("Tên category không được để trống");
      return;
    }
    if (editMode && editId) {
      mutateUpdate(
        { id: editId, categoryData: form },
        {
          onSuccess: () => {
            setShowUpdateSuccess(true);
            setTimeout(() => {
              setShowModal(false);
              setForm({ name: "", description: "" });
              setEditMode(false);
              setEditId(null);
              setShowUpdateSuccess(false);
              refetch();
            }, 1000);
          },
        }
      );
    } else {
      mutate(form, {
        onSuccess: () => {
          setShowSuccess(true);
          setTimeout(() => {
            setShowModal(false);
            setForm({ name: "", description: "" });
            setShowSuccess(false);
            refetch();
          }, 1000);
        },
      });
    }
  };

  // Khi click vào 1 hàng category để chỉnh sửa
  const handleEdit = (cat) => {
    setForm({ name: cat.name, description: cat.description });
    setEditMode(true);
    setEditId(cat.id);
    setShowSuccess(false);
    setShowUpdateSuccess(false);
    setShowModal(true);
  };

  // Khi mở modal thêm mới
  const handleAdd = () => {
    setShowModal(true);
    setEditMode(false);
    setForm({ name: "", description: "" });
    setEditId(null);
    setShowSuccess(false);
    setShowUpdateSuccess(false);
  };

  // Xử lý xóa category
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
        refetch();
      },
    });
  };

  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error: {error?.message || "Error"}</div>;

  return (
    <div className="p-0 sm:p-8 w-full min-h-[calc(100vh-64px)] flex flex-col bg-gray-50">
      <div className="mb-8 flex flex-col sm:flex-row sm:justify-between items-center gap-4 w-full">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow text-center sm:text-left flex items-center gap-2">
          <span className="inline-block w-2 h-8 bg-gray-800 rounded-full mr-2"></span>
          Danh mục sản phẩm
        </h1>
        <button
          className="bg-gray-800 text-white px-8 py-3 font-extrabold rounded-2xl text-lg shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 tracking-wider"
          onClick={handleAdd}
        >
          <span className="mr-2 text-2xl align-middle">＋</span> Thêm danh mục
        </button>
      </div>
      <div className="flex flex-col gap-6 w-full">
        {data?.data.data && data.data.data.length > 0 ? (
          data.data.data.map((cat) => (
            <div
              key={cat.id}
              className="border border-gray-100 bg-gradient-to-r from-gray-50 via-white to-gray-100 rounded-2xl p-4 flex flex-row items-center gap-4 shadow-md group hover:shadow-xl hover:border-gray-400 transition cursor-pointer w-full min-h-[56px] relative overflow-hidden"
              style={{ fontSize: '1rem', minHeight: 0 }}
              onClick={() => handleEdit(cat)}
            >
              {/* Decorative left bar */}
              <div className="absolute left-0 top-0 h-full w-1 bg-gray-800 rounded-l-2xl opacity-70 group-hover:opacity-100 transition"></div>
              <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:gap-6 z-10">
                <div className="flex-1 min-w-0">
                  <h2 className="font-extrabold text-lg text-gray-800 mb-0 flex items-center gap-2 tracking-tight">
                    <span className="inline-block w-2 h-5 bg-gray-800 rounded-full shadow"></span>
                    {cat.name}
                  </h2>
                  <p className="text-gray-500 text-sm mb-0 italic truncate max-w-xl">{cat.description}</p>
                  <span className="text-xs text-gray-400 font-mono">Tạo: {cat.created_at}</span>
                </div>
                <button
                  className="mx-auto sm:mx-0 text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold shadow-lg transition-all duration-150 text-xs mt-3 sm:mt-0 border-2 border-transparent hover:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
                  title="Xóa danh mục"
                  onClick={e => {
                    e.stopPropagation();
                    handleDelete(cat.id);
                  }}
                  disabled={isDeleting}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  <span className="hidden md:inline">Xóa</span>
                </button>
              </div>
              {/* Subtle hover effect overlay */}
              <div className="absolute inset-0 pointer-events-none rounded-2xl group-hover:bg-gray-800 group-hover:bg-opacity-5 transition"></div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-400 italic py-8">No categories found.</div>
        )}
      </div>

      {/* Modal thêm/sửa category */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={e => {
            if (e.target === e.currentTarget && !isLoading && !isUpdating) setShowModal(false);
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative animate-fadeIn border-t-8 border-gray-800">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              onClick={() => setShowModal(false)}
              disabled={isLoading || isUpdating}
            >
              ×
            </button>
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center tracking-tight">
              {editMode ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Tên danh mục</label>
                <input
                  className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition bg-gray-100 text-base font-medium placeholder-gray-400 shadow-inner"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  disabled={isLoading || isUpdating}
                  required
                  placeholder="Nhập tên danh mục"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700">Mô tả</label>
                <textarea
                  className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 transition bg-gray-100 text-base font-medium placeholder-gray-400 shadow-inner"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  disabled={isLoading || isUpdating}
                  placeholder="Nhập mô tả (không bắt buộc)"
                />
              </div>
              {formError && <div className="text-red-500 text-sm font-semibold">{formError}</div>}
              {isCreateError && !editMode && (
                <div className="text-red-500 text-sm font-semibold">{createError?.response?.data?.message || "Tạo danh mục thất bại"}</div>
              )}
              {isUpdateError && editMode && (
                <div className="text-red-500 text-sm font-semibold">{updateError?.response?.data?.message || "Cập nhật danh mục thất bại"}</div>
              )}
              {showSuccess && !editMode && (
                <div className="text-green-600 text-sm font-semibold">Tạo thành công! Đang tải lại...</div>
              )}
              {showUpdateSuccess && editMode && (
                <div className="text-green-600 text-sm font-semibold">Cập nhật thành công! Đang tải lại...</div>
              )}
              <button
                type="submit"
                className="bg-gray-800 text-white px-8 py-3 rounded-xl font-bold w-full mt-2 shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-200 text-lg tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={isLoading || isUpdating}
              >
                {isLoading || isUpdating
                  ? editMode
                    ? "Đang cập nhật..."
                    : "Đang tạo..."
                  : editMode
                  ? "Cập nhật"
                  : "Tạo mới"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal xác nhận xóa */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative animate-fadeIn border-t-8 border-red-500">
            <h2 className="text-xl font-bold mb-4 text-red-600 text-center">Xác nhận xóa</h2>
            <p className="text-gray-700 text-center">Bạn có chắc chắn muốn xóa danh mục này?</p>
            {isDeleteError && (
              <div className="text-red-500 text-sm mt-2 text-center font-semibold">{deleteError?.response?.data?.message || "Xóa thất bại"}</div>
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

export default Category;
