import React, { useState } from 'react';
import { 
  Building2, 
  Plus, 
  Edit3, 
  Trash2, 
  Users, 
  CheckCircle2, 
  FileSpreadsheet, 
  Upload, 
  Download, 
  AlertCircle,
  FolderPlus,
  Lock,
  ArrowRight
} from 'lucide-react';
import { ChiBo, NhomId, NhomSoHoa } from '../types';

interface ChiBoManagementProps {
  chiBoList: ChiBo[];
  nhomList: NhomSoHoa[];
  onSaveChiBo: (cb: ChiBo) => void;
  onDeleteChiBo: (id: string) => void;
  onBulkImport: (newList: ChiBo[]) => void;
  onResetDefault: () => void;
}

export const ChiBoManagement: React.FC<ChiBoManagementProps> = ({
  chiBoList,
  nhomList,
  onSaveChiBo,
  onDeleteChiBo,
  onBulkImport,
  onResetDefault,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [tenChiBo, setTenChiBo] = useState('');
  const [loaiToChuc, setLoaiToChuc] = useState<ChiBo['loaiToChuc']>('Chi bộ cơ sở');
  const [nhomPhuTrachId, setNhomPhuTrachId] = useState<NhomId>('nhom-1');
  const [tongSoDangVien, setTongSoDangVien] = useState<number>(15);
  const [nguoiLienHeCapUy, setNguoiLienHeCapUy] = useState('');
  const [diaDiemLuuTru, setDiaDiemLuuTru] = useState('');
  const [ghiChu, setGhiChu] = useState('');

  // Bulk text state
  const [bulkText, setBulkText] = useState(
`Chi bộ Hòa Liễu, 49, Nhóm 1, Chi bộ cơ sở
Chi bộ Xuân Úc, 92, Nhóm 1, Chi bộ cơ sở
Chi bộ Văn Hòa, 92, Nhóm 2, Chi bộ cơ sở
Chi bộ Thọ Xuân, 102, Nhóm 2, Chi bộ cơ sở
Chi bộ Cầu Đen, 105, Nhóm 3, Chi bộ cơ sở
Chi bộ Cẩm Hoàn, 97, Nhóm 3, Chi bộ cơ sở
Đảng bộ Công an xã, 48, Nhóm 4, Đảng bộ cơ sở
Đảng bộ trường Mầm non Núi Đối, 76, Nhóm 4, Đảng bộ trường học/y tế`
  );

  const handleOpenAdd = () => {
    setEditingId(null);
    setTenChiBo('');
    setLoaiToChuc('Chi bộ cơ sở');
    setNhomPhuTrachId('nhom-1');
    setTongSoDangVien(15);
    setNguoiLienHeCapUy('');
    setDiaDiemLuuTru('Tủ hồ sơ số 01');
    setGhiChu('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cb: ChiBo) => {
    setEditingId(cb.id);
    setTenChiBo(cb.tenChiBo);
    setLoaiToChuc(cb.loaiToChuc);
    setNhomPhuTrachId(cb.nhomPhuTrachId);
    setTongSoDangVien(cb.tongSoDangVien);
    setNguoiLienHeCapUy(cb.nguoiLienHeCapUy || '');
    setDiaDiemLuuTru(cb.diaDiemLuuTru || '');
    setGhiChu(cb.ghiChu || '');
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenChiBo.trim()) return;

    const cbId = editingId || `CB-${Date.now().toString().slice(-4)}`;

    onSaveChiBo({
      id: cbId,
      tenChiBo: tenChiBo.trim(),
      loaiToChuc,
      nhomPhuTrachId,
      tongSoDangVien: Number(tongSoDangVien) || 0,
      nguoiLienHeCapUy: nguoiLienHeCapUy.trim(),
      diaDiemLuuTru: diaDiemLuuTru.trim(),
      ghiChu: ghiChu.trim(),
    });

    setIsModalOpen(false);
  };

  // Process Bulk Input
  const handleProcessBulk = () => {
    const lines = bulkText.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const parsedList: ChiBo[] = [];

    lines.forEach((line, idx) => {
      const parts = line.split(/[,;\t|]+/).map((p) => p.trim());
      if (parts.length >= 2) {
        const name = parts[0];
        const count = parseInt(parts[1], 10) || 10;
        
        let assignedNhom: NhomId = 'nhom-1';
        if (parts[2]) {
          const nhomStr = parts[2].toLowerCase();
          if (nhomStr.includes('4') || nhomStr.includes('bốn') || nhomStr.includes('tự số')) assignedNhom = 'nhom-4';
          else if (nhomStr.includes('2') || nhomStr.includes('hai')) assignedNhom = 'nhom-2';
          else if (nhomStr.includes('3') || nhomStr.includes('ba')) assignedNhom = 'nhom-3';
        }

        let loai: ChiBo['loaiToChuc'] = 'Chi bộ cơ sở';
        if (parts[3]) {
          const loaiStr = parts[3].toLowerCase();
          if (loaiStr.includes('trường học') || loaiStr.includes('y tế')) loai = 'Đảng bộ trường học/y tế';
          else if (loaiStr.includes('bộ phận')) loai = 'Đảng bộ bộ phận';
          else if (loaiStr.includes('trực thuộc')) loai = 'Chi bộ trực thuộc';
          else if (loaiStr.includes('đảng bộ')) loai = 'Đảng bộ cơ sở';
        }

        parsedList.push({
          id: `CB-${(idx + 1).toString().padStart(2, '0')}`,
          tenChiBo: name,
          tongSoDangVien: count,
          nhomPhuTrachId: assignedNhom,
          loaiToChuc: loai,
          diaDiemLuuTru: 'Kho lưu trữ hồ sơ Đảng',
          ghiChu: 'Nhập tự động từ danh sách'
        });
      }
    });

    if (parsedList.length > 0) {
      if (confirm(`Đã phân tích được ${parsedList.length} Chi bộ/Đảng bộ. Bạn có muốn áp dụng danh sách mới này?`)) {
        onBulkImport(parsedList);
        setIsBulkOpen(false);
      }
    } else {
      alert('Không phân tích được dòng nào hợp lệ. Vui lòng kiểm tra định dạng (Tên chi bộ, Số đảng viên, Nhóm)');
    }
  };

  const totalMembers = chiBoList.reduce((s, c) => s + (Number(c.tongSoDangVien) || 0), 0);

  const getNhomBadgeClass = (nhomId: NhomId) => {
    switch (nhomId) {
      case 'nhom-1':
        return {
          cardBg: 'bg-blue-50/40 border-blue-200',
          badge: 'bg-blue-50 text-blue-800 border-blue-200',
          name: 'Nhóm 1'
        };
      case 'nhom-2':
        return {
          cardBg: 'bg-emerald-50/40 border-emerald-200',
          badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          name: 'Nhóm 2'
        };
      case 'nhom-3':
        return {
          cardBg: 'bg-amber-50/40 border-amber-200',
          badge: 'bg-amber-50 text-amber-900 border-amber-200',
          name: 'Nhóm 3'
        };
      case 'nhom-4':
        return {
          cardBg: 'bg-purple-50/40 border-purple-200',
          badge: 'bg-purple-50 text-purple-900 border-purple-200',
          name: 'Nhóm 4 (Tự số hóa)'
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <span>Danh Mục Chi Bộ, Đảng Bộ &amp; Phân Công Chỉ Tiêu Số Hóa</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
              {chiBoList.length} Đơn vị / {totalMembers} Đảng viên
            </span>
          </div>
          <p className="text-xs text-slate-700 mt-1 max-w-3xl">
            Quản lý toàn diện 34 tổ chức Đảng (Nhóm 1: 07 CB/ĐB, Nhóm 2: 06 CB/ĐB, Nhóm 3: 10 CB, Nhóm 4: 11 ĐB tự số hóa và bàn giao file).
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            onClick={() => setIsBulkOpen(true)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all border border-slate-300 inline-flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Nhập danh sách hàng loạt</span>
          </button>

          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Chi Bộ / Đảng Bộ</span>
          </button>
        </div>
      </div>

      {/* 4 Group Columns / Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {nhomList.map((nhom) => {
          const list = chiBoList.filter((c) => c.nhomPhuTrachId === nhom.id);
          const members = list.reduce((s, c) => s + (Number(c.tongSoDangVien) || 0), 0);
          const styling = getNhomBadgeClass(nhom.id);

          return (
            <div
              key={nhom.id}
              className={`rounded-2xl border p-4 shadow-2xs space-y-3 ${styling.cardBg}`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="min-w-0 pr-1">
                  <h3 className="font-bold text-sm text-slate-900 truncate">{nhom.tenNhom}</h3>
                  <p className="text-[11px] text-slate-700 truncate">{nhom.truongNhom}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-black text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-300">
                    {members} ĐV
                  </span>
                  <span className="block text-[10px] text-slate-700 mt-0.5">{list.length} Đơn vị</span>
                </div>
              </div>

              <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
                {list.length === 0 ? (
                  <p className="text-xs text-slate-600 italic py-2 text-center">Chưa có chi bộ nào</p>
                ) : (
                  list.map((cb) => (
                    <div
                      key={cb.id}
                      className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-between hover:border-blue-400 transition-colors"
                    >
                      <div className="min-w-0 pr-2">
                        <p className="font-bold text-xs text-slate-900 truncate">{cb.tenChiBo}</p>
                        <span className="text-[10px] text-slate-700">
                          Chỉ tiêu: <strong className="font-mono text-slate-800">{cb.tongSoDangVien}</strong> Đảng viên
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleOpenEdit(cb)}
                          title="Sửa"
                          className="p-1 text-slate-500 hover:text-blue-600 rounded hover:bg-slate-100"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Bạn có chắc muốn xóa chi bộ "${cb.tenChiBo}"?`)) {
                              onDeleteChiBo(cb.id);
                            }
                          }}
                          title="Xóa"
                          className="p-1 text-slate-400 hover:text-red-600 rounded hover:bg-slate-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL TABLE VIEW */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
            Bảng Tổng Hợp Toàn Diện 34 Chi Bộ / Đảng Bộ &amp; Chỉ Tiêu Hồ Sơ
          </h3>
          <button
            onClick={onResetDefault}
            className="text-xs font-semibold text-blue-700 hover:underline"
          >
            Khôi phục danh mục QĐ 545
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold">
                <th className="py-2.5 px-4">Mã</th>
                <th className="py-2.5 px-4">Tên Chi Bộ / Đảng Bộ</th>
                <th className="py-2.5 px-3">Loại Tổ Chức</th>
                <th className="py-2.5 px-3">Nhóm Phụ Trách</th>
                <th className="py-2.5 px-3 text-center">Số Đảng Viên (Chỉ tiêu)</th>
                <th className="py-2.5 px-3">Địa Điểm Lưu Trữ / Bàn Giao</th>
                <th className="py-2.5 px-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chiBoList.map((cb) => {
                const badge = getNhomBadgeClass(cb.nhomPhuTrachId);
                return (
                  <tr key={cb.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-600">{cb.id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{cb.tenChiBo}</td>
                    <td className="py-3 px-3 text-slate-700">{cb.loaiToChuc}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold border ${badge.badge}`}>
                        {badge.name}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-slate-900 text-sm">
                      {cb.tongSoDangVien}
                    </td>
                    <td className="py-3 px-3 text-slate-700">{cb.diaDiemLuuTru || 'Kho lưu trữ'}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(cb)}
                          className="px-2.5 py-1 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Bạn có chắc muốn xóa chi bộ "${cb.tenChiBo}"?`)) {
                              onDeleteChiBo(cb.id);
                            }
                          }}
                          className="px-2.5 py-1 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: ADD / EDIT CHI BO */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-200 animate-scaleUp">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>{editingId ? 'Chỉnh Sửa Đơn Vị' : 'Thêm Chi Bộ / Đảng Bộ Mới'}</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Tên Chi bộ / Đảng bộ (*)
                </label>
                <input
                  type="text"
                  required
                  value={tenChiBo}
                  onChange={(e) => setTenChiBo(e.target.value)}
                  placeholder="Ví dụ: Chi bộ Hòa Liễu hoặc Đảng bộ Công an xã"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Nhóm phân công (*)
                  </label>
                  <select
                    value={nhomPhuTrachId}
                    onChange={(e) => setNhomPhuTrachId(e.target.value as NhomId)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="nhom-1">Nhóm 1 (Đ/c Hoản, Văn, Ngọc)</option>
                    <option value="nhom-2">Nhóm 2 (Đ/c Dung, Tươi, Loan)</option>
                    <option value="nhom-3">Nhóm 3 (Đ/c Thắng, Nga, Vương)</option>
                    <option value="nhom-4">Nhóm 4 (11 Đảng bộ tự số hóa & gửi file)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Số Đảng viên (Chỉ tiêu) (*)
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={tongSoDangVien}
                    onChange={(e) => setTongSoDangVien(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-bold font-mono text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Loại hình tổ chức
                  </label>
                  <select
                    value={loaiToChuc}
                    onChange={(e) => setLoaiToChuc(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Chi bộ cơ sở">Chi bộ cơ sở</option>
                    <option value="Chi bộ trực thuộc">Chi bộ trực thuộc</option>
                    <option value="Đảng bộ cơ sở">Đảng bộ cơ sở</option>
                    <option value="Đảng bộ bộ phận">Đảng bộ bộ phận</option>
                    <option value="Đảng bộ trường học/y tế">Đảng bộ trường học/y tế</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Tủ hồ sơ / Địa điểm lưu trữ
                  </label>
                  <input
                    type="text"
                    value={diaDiemLuuTru}
                    onChange={(e) => setDiaDiemLuuTru(e.target.value)}
                    placeholder="Tủ hồ sơ mật số 01"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1 uppercase tracking-wider">
                  Ghi chú
                </label>
                <input
                  type="text"
                  value={ghiChu}
                  onChange={(e) => setGhiChu(e.target.value)}
                  placeholder="Ghi chú hồ sơ mật, phương thức số hóa..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xs"
                >
                  {editingId ? 'Cập nhật' : 'Thêm đơn vị'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: BULK IMPORT */}
      {isBulkOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-scaleUp flex flex-col max-h-[90vh]">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Nhập Nhanh Danh Sách Chi Bộ / Đảng Bộ &amp; Chỉ Tiêu Đảng Viên</span>
              </h3>
              <button
                onClick={() => setIsBulkOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="p-3 bg-blue-50 text-blue-900 rounded-xl border border-blue-200 text-xs leading-relaxed">
                <strong>Hướng dẫn định dạng:</strong> Mỗi dòng gồm: <br />
                <code>Tên Chi bộ/Đảng bộ, Số lượng Đảng viên, Nhóm phân công (Nhóm 1/Nhóm 2/Nhóm 3/Nhóm 4), Loại tổ chức</code>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Dán danh sách từ Excel / Bảng tính vào đây:
                </label>
                <textarea
                  rows={10}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  className="w-full p-3 font-mono text-xs bg-slate-900 text-slate-100 rounded-xl border border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600 leading-relaxed"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBulkOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-200"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleProcessBulk}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  Xác nhận & Cập nhật danh sách
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
