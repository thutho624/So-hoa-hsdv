import React, { useState, useEffect } from 'react';
import { X, Building2, Save, Users } from 'lucide-react';
import { ChiBo, NhomId } from '../types';

interface EditChiBoModalProps {
  chiBo: ChiBo | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: ChiBo) => void;
}

export const EditChiBoModal: React.FC<EditChiBoModalProps> = ({
  chiBo,
  isOpen,
  onClose,
  onSave,
}) => {
  const [tenChiBo, setTenChiBo] = useState('');
  const [nhomPhuTrachId, setNhomPhuTrachId] = useState<NhomId>('nhom-1');
  const [tongSoDangVien, setTongSoDangVien] = useState<number>(10);
  const [loaiToChuc, setLoaiToChuc] = useState<ChiBo['loaiToChuc']>('Chi bộ cơ sở');
  const [diaDiemLuuTru, setDiaDiemLuuTru] = useState('');
  const [ghiChu, setGhiChu] = useState('');

  useEffect(() => {
    if (chiBo) {
      setTenChiBo(chiBo.tenChiBo);
      setNhomPhuTrachId(chiBo.nhomPhuTrachId);
      setTongSoDangVien(chiBo.tongSoDangVien);
      setLoaiToChuc(chiBo.loaiToChuc);
      setDiaDiemLuuTru(chiBo.diaDiemLuuTru || '');
      setGhiChu(chiBo.ghiChu || '');
    }
  }, [chiBo]);

  if (!isOpen || !chiBo) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...chiBo,
      tenChiBo: tenChiBo.trim(),
      nhomPhuTrachId,
      tongSoDangVien: Number(tongSoDangVien) || 0,
      loaiToChuc,
      diaDiemLuuTru: diaDiemLuuTru.trim(),
      ghiChu: ghiChu.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-200 animate-scaleUp">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-sm">Chỉnh Sửa Chi Bộ & Chỉ Tiêu</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tên Chi bộ / Đảng bộ (*)
            </label>
            <input
              type="text"
              required
              value={tenChiBo}
              onChange={(e) => setTenChiBo(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Nhóm phụ trách (*)
              </label>
              <select
                value={nhomPhuTrachId}
                onChange={(e) => setNhomPhuTrachId(e.target.value as NhomId)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              >
                <option value="nhom-1">Nhóm 1</option>
                <option value="nhom-2">Nhóm 2</option>
                <option value="nhom-3">Nhóm 3</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Chỉ tiêu Đảng viên (*)
              </label>
              <input
                type="number"
                min="1"
                required
                value={tongSoDangVien}
                onChange={(e) => setTongSoDangVien(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Vị trí lưu trữ hồ sơ
            </label>
            <input
              type="text"
              value={diaDiemLuuTru}
              onChange={(e) => setDiaDiemLuuTru(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Ghi chú
            </label>
            <textarea
              rows={2}
              value={ghiChu}
              onChange={(e) => setGhiChu(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200 font-semibold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-xs inline-flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu thay đổi</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
