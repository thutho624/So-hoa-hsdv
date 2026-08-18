import React, { useState } from 'react';
import { Users, UserCheck, Edit2, Check, Shield, Lock, Building2, School } from 'lucide-react';
import { NhomSoHoa, ChiBo, NhomId } from '../types';

interface NhomManagementProps {
  nhomList: NhomSoHoa[];
  chiBoList: ChiBo[];
  onSaveNhom: (updated: NhomSoHoa) => void;
}

export const NhomManagement: React.FC<NhomManagementProps> = ({
  nhomList,
  chiBoList,
  onSaveNhom,
}) => {
  const [editingNhomId, setEditingNhomId] = useState<NhomId | null>(null);
  const [truongNhom, setTruongNhom] = useState('');
  const [thanhVienText, setThanhVienText] = useState('');
  const [ghiChu, setGhiChu] = useState('');

  const handleStartEdit = (nhom: NhomSoHoa) => {
    setEditingNhomId(nhom.id);
    setTruongNhom(nhom.truongNhom);
    setThanhVienText(nhom.thanhVien.join(', '));
    setGhiChu(nhom.ghiChu || '');
  };

  const handleSave = (nhom: NhomSoHoa) => {
    const members = thanhVienText
      .split(/[,;\n]+/)
      .map((m) => m.trim())
      .filter((m) => m.length > 0);

    onSaveNhom({
      ...nhom,
      truongNhom: truongNhom.trim(),
      thanhVien: members.length > 0 ? members : nhom.thanhVien,
      ghiChu: ghiChu.trim(),
    });

    setEditingNhomId(null);
  };

  const getNhomColorClass = (nhomId: NhomId) => {
    switch (nhomId) {
      case 'nhom-1':
        return {
          border: 'border-blue-300',
          dot: 'bg-blue-600',
          badge: 'bg-blue-50 text-blue-800 border-blue-200'
        };
      case 'nhom-2':
        return {
          border: 'border-emerald-300',
          dot: 'bg-emerald-600',
          badge: 'bg-emerald-50 text-emerald-800 border-emerald-200'
        };
      case 'nhom-3':
        return {
          border: 'border-amber-300',
          dot: 'bg-amber-600',
          badge: 'bg-amber-50 text-amber-900 border-amber-200'
        };
      case 'nhom-4':
        return {
          border: 'border-purple-300',
          dot: 'bg-purple-600',
          badge: 'bg-purple-50 text-purple-900 border-purple-200'
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span>Tổ Chức &amp; Phân Công Nhiệm Vụ 4 Nhóm Số Hóa (QĐ 545)</span>
          </h2>
          <p className="text-xs text-slate-700 mt-1 max-w-3xl">
            Quản lý danh sách cán bộ, Tổ trưởng trực tiếp phụ trách (Nhóm 1, 2, 3) và cơ chế hướng dẫn 11 Đảng bộ tự số hóa bàn giao file về Thư ký tổ tổng hợp (Nhóm 4).
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 text-red-800 border border-red-200 text-xs font-bold shrink-0">
          <Lock className="w-4 h-4 text-red-600" />
          <span>Bảo mật tuyệt đối hồ sơ mật</span>
        </div>
      </div>

      {/* 4 Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {nhomList.map((nhom) => {
          const isEditing = editingNhomId === nhom.id;
          const assignedCb = chiBoList.filter((c) => c.nhomPhuTrachId === nhom.id);
          const totalDangVien = assignedCb.reduce((s, c) => s + (Number(c.tongSoDangVien) || 0), 0);
          const colors = getNhomColorClass(nhom.id);

          return (
            <div
              key={nhom.id}
              className={`rounded-2xl border bg-white p-5 shadow-xs flex flex-col justify-between transition-all ${colors.border}`}
            >
              <div className="space-y-4">
                
                {/* Card Title */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${colors.dot}`} />
                    <h3 className="font-black text-base text-slate-900">{nhom.tenNhom}</h3>
                  </div>

                  {!isEditing ? (
                    <button
                      onClick={() => handleStartEdit(nhom)}
                      className="p-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 rounded-lg flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Sửa</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSave(nhom)}
                      className="px-2.5 py-1 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-1 shadow-2xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Lưu</span>
                    </button>
                  )}
                </div>

                {/* Edit Form or View Details */}
                {!isEditing ? (
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                        Phụ trách trực tiếp / Đầu mối tiếp nhận:
                      </span>
                      <p className="font-bold text-slate-900 mt-0.5">{nhom.truongNhom}</p>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                        Cán bộ thực hiện ({nhom.thanhVien.length}):
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {nhom.thanhVien.map((tv, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[11px] font-medium border border-slate-200"
                          >
                            {tv}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-slate-700 uppercase tracking-wider text-[10px] block">
                        Nhiệm vụ phân công:
                      </span>
                      <p className="text-slate-700 mt-0.5 leading-relaxed">{nhom.ghiChu}</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Phụ trách trực tiếp / Đầu mối:</label>
                      <input
                        type="text"
                        value={truongNhom}
                        onChange={(e) => setTruongNhom(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-bold focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        Thành viên (ngăn cách bằng dấu phẩy):
                      </label>
                      <input
                        type="text"
                        value={thanhVienText}
                        onChange={(e) => setThanhVienText(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Ghi chú phân công:</label>
                      <textarea
                        rows={2}
                        value={ghiChu}
                        onChange={(e) => setGhiChu(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Assigned Stats */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-700 flex items-center gap-1 font-medium">
                  <Building2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>{assignedCb.length} Đơn vị</span>
                </span>
                <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  {totalDangVien} Chỉ tiêu HS
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
