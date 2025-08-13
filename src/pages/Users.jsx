import { useGetNhanVienQuery, useCreateNhanVienMutation, useDeleteNhanVienMutation } from "../services/api";
import { useState } from "react";

export default function Users() {
  const { data, isLoading, isError } = useGetNhanVienQuery();
  const [createNhanVien, { isLoading: isCreating }] = useCreateNhanVienMutation();
  const [deleteNhanVien] = useDeleteNhanVienMutation();
  const [form, setForm] = useState({ ho_va_ten: "", email: "", so_dien_thoai: "" });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await createNhanVien(form).unwrap();
      setForm({ ho_va_ten: "", email: "", so_dien_thoai: "" });
    } catch (e) { console.error(e); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ocean-900">Nhân viên</h1>
      </div>

      <form onSubmit={onSubmit} className="grid sm:grid-cols-4 gap-3 p-4 rounded-xl bg-white/70 border border-ocean-100/70">
        <input className="px-3 py-2 rounded-lg border border-ocean-100" placeholder="Họ và tên" value={form.ho_va_ten} onChange={e=>setForm(v=>({...v, ho_va_ten:e.target.value}))} />
        <input className="px-3 py-2 rounded-lg border border-ocean-100" placeholder="Email" value={form.email} onChange={e=>setForm(v=>({...v, email:e.target.value}))} />
        <input className="px-3 py-2 rounded-lg border border-ocean-100" placeholder="SĐT" value={form.so_dien_thoai} onChange={e=>setForm(v=>({...v, so_dien_thoai:e.target.value}))} />
        <button disabled={isCreating} className="px-4 py-2 rounded-lg bg-ocean-500 text-white">{isCreating? "Đang tạo..." : "Thêm mới"}</button>
      </form>

      {isLoading && <div>Đang tải...</div>}
      {isError && <div className="text-red-600">Lỗi tải dữ liệu</div>}
      <div className="grid gap-2">
        {(data?.data || data || []).map((u) => (
          <div key={u.id} className="flex items-center justify-between p-4 rounded-xl bg-white/70 border border-ocean-100/70">
            <div>
              <div className="font-medium text-ocean-900">{u.ho_va_ten || u.name}</div>
              <div className="text-sm text-ocean-500">{u.email} — {u.so_dien_thoai}</div>
            </div>
            <button className="text-red-600" onClick={()=>deleteNhanVien(u.id)}>Xoá</button>
          </div>
        ))}
      </div>
    </div>
  );
}
