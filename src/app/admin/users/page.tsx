"use client";
import { useState, useEffect } from "react";
import adminService, { type AdminUser } from "@/services/admin-service";
import apiClient from "@/services/api-client";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState({ name: "", role: "user", isActive: true });
  const [showCreate, setShowCreate] = useState(false);
  const [createData, setCreateData] = useState({ name: "", email: "", password: "", role: "user" });
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const load = () => adminService.getUsers().then(setUsers).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleCreate = async () => {
    if (!createData.name || !createData.email || !createData.password) { setError("Điền đầy đủ thông tin."); return; }
    setError("");
    try {
      await apiClient.post("/auth/register", { name: createData.name, email: createData.email, password: createData.password });
      // Update role if not user
      if (createData.role !== "user") {
        const users = await adminService.getUsers();
        const newUser = users.find((u) => u.email === createData.email);
        if (newUser) await apiClient.patch(`/users/${newUser.id}`, { role: createData.role });
      }
      setShowCreate(false);
      setCreateData({ name: "", email: "", password: "", role: "user" });
      load();
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message || "Lỗi tạo user");
    }
  };

  const handleEdit = (u: AdminUser) => {
    setEditingId(u.id);
    setEditData({ name: u.name, role: u.role, isActive: u.isActive });
  };

  const handleSave = async (id: number) => {
    await apiClient.patch(`/users/${id}`, editData);
    setEditingId(null);
    load();
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Xóa "${name}"? Hành động này không thể hoàn tác.`)) return;
    await adminService.deleteUser(id);
    setUsers((p) => p.filter((u) => u.id !== id));
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="flex justify-center py-20"><span className="material-symbols-outlined animate-spin text-3xl text-zinc-300">progress_activity</span></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Quản lý người dùng</h1>
          <p className="text-sm text-zinc-500 mt-1">{users.length} người dùng</p>
        </div>
        <button onClick={() => setShowCreate(true)}
          className="h-10 px-5 bg-[#1a1a2e] text-white text-sm font-medium rounded-lg hover:bg-[#2d2d4e] transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">person_add</span> Thêm người dùng
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xl">search</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          className="w-full h-11 pl-11 pr-4 bg-white border border-zinc-200/80 rounded-xl text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-zinc-400 transition-colors"
          placeholder="Tìm theo tên hoặc email..." />
      </div>

      {/* Create modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 z-[200] flex items-center justify-center" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-[#1a1a2e] mb-5">Thêm người dùng mới</h3>
            {error && <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2.5 mb-4 text-sm text-red-600">{error}</div>}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1.5">Họ tên</label>
                <input value={createData.name} onChange={(e) => setCreateData({ ...createData, name: e.target.value })}
                  className="w-full h-11 px-4 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-400" placeholder="Nguyễn Văn A" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1.5">Email</label>
                <input type="email" value={createData.email} onChange={(e) => setCreateData({ ...createData, email: e.target.value })}
                  className="w-full h-11 px-4 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-400" placeholder="email@company.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1.5">Mật khẩu</label>
                <input type="password" value={createData.password} onChange={(e) => setCreateData({ ...createData, password: e.target.value })}
                  className="w-full h-11 px-4 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-400" placeholder="Tối thiểu 8 ký tự" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-600 mb-1.5">Vai trò</label>
                <select value={createData.role} onChange={(e) => setCreateData({ ...createData, role: e.target.value })}
                  className="w-full h-11 px-4 border border-zinc-200 rounded-lg text-sm outline-none focus:border-zinc-400">
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowCreate(false); setError(""); }}
                className="flex-1 h-11 border border-zinc-200 rounded-lg text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors">Hủy</button>
              <button onClick={handleCreate}
                className="flex-1 h-11 bg-[#1a1a2e] text-white rounded-lg text-sm font-medium hover:bg-[#2d2d4e] transition-colors">Tạo</button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-zinc-200/80 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Người dùng</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Vai trò</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Trạng thái</th>
              <th className="text-left px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Ngày tạo</th>
              <th className="text-right px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {filtered.map((user) => (
              <tr key={user.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4">
                  {editingId === user.id ? (
                    <input value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="h-9 px-3 border border-zinc-300 rounded-lg text-sm w-48 outline-none focus:border-blue-400" />
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-xs font-bold text-[#1a1a2e]">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#1a1a2e]">{user.name}</p>
                        <p className="text-[11px] text-zinc-400">{user.email}</p>
                      </div>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === user.id ? (
                    <select value={editData.role} onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                      className="h-9 px-3 border border-zinc-300 rounded-lg text-sm outline-none focus:border-blue-400">
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  ) : (
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                      user.role === "admin" ? "bg-amber-100 text-amber-700" : "bg-zinc-100 text-zinc-600"
                    }`}>{user.role}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {editingId === user.id ? (
                    <select value={editData.isActive ? "true" : "false"} onChange={(e) => setEditData({ ...editData, isActive: e.target.value === "true" })}
                      className="h-9 px-3 border border-zinc-300 rounded-lg text-sm outline-none focus:border-blue-400">
                      <option value="true">Hoạt động</option>
                      <option value="false">Vô hiệu</option>
                    </select>
                  ) : (
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                      user.isActive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${user.isActive ? "bg-emerald-500" : "bg-red-500"}`} />
                      {user.isActive ? "Hoạt động" : "Vô hiệu"}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-zinc-500">{new Date(user.createdAt).toLocaleDateString("vi-VN")}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  {editingId === user.id ? (
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => handleSave(user.id)}
                        className="w-8 h-8 rounded-lg hover:bg-emerald-50 flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-lg text-emerald-600">check</span>
                      </button>
                      <button onClick={() => setEditingId(null)}
                        className="w-8 h-8 rounded-lg hover:bg-zinc-100 flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-lg text-zinc-400">close</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 justify-end">
                      <button onClick={() => handleEdit(user)}
                        className="w-8 h-8 rounded-lg hover:bg-blue-50 flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-lg text-blue-500">edit</span>
                      </button>
                      <button onClick={() => handleDelete(user.id, user.name)}
                        className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-lg text-red-400">delete</span>
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-zinc-400">Không tìm thấy người dùng</div>
        )}
      </div>
    </div>
  );
}
