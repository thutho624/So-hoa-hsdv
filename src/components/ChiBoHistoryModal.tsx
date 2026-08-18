import React from 'react';
import { X, Calendar, Building2, CheckCircle2, History, User, Lock, Plus } from 'lucide-react';
import { ChiBoThongKe, NhatKySoHoa } from '../types';

interface ChiBoHistoryModalProps {
  cbThongKe: ChiBoThongKe | null;
  isOpen: boolean;
  onClose: () => void;
  onAddNewLogForThis: () => void;
  onViewOfficial: (nk: NhatKySoHoa) => void;
}

export const ChiBoHistoryModal: React.FC<ChiBoHistoryModalProps> = ({
  cbThongKe,
  isOpen,
  onClose,
  onAddNewLogForThis,
  onViewOfficial,
}) => {
  if (!isOpen || !cbThongKe) return null;

  const { chiBo, daSoHoa, conLai, tyLeHoanThanh, lichSuNhatKy } = cbThongKe;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col my-8 max-h-[90vh] animate-scaleUp">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-bold tracking-wide">
                Lịch Sử Số Hóa: {chiBo.tenChiBo}
              </h3>
              <p className="text-[11px] font-mono text-slate-300">
                Mã: {chiBo.id} • {chiBo.loaiToChuc}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview Stats Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 grid grid-cols-3 gap-3 text-center">
          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-700 block">Chỉ tiêu</span>
            <span className="text-base font-black text-slate-900 font-mono">{chiBo.tongSoDangVien} HS</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-700 block">Đã số hóa</span>
            <span className="text-base font-black text-emerald-700 font-mono">{daSoHoa} HS</span>
          </div>
          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-700 block">Tỷ lệ</span>
            <span className="text-base font-black text-blue-700 font-mono">{tyLeHoanThanh}%</span>
          </div>
        </div>

        {/* History List */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <History className="w-4 h-4 text-blue-600" />
              <span>Các Đợt / Phiếu Số Hóa Hàng Ngày ({lichSuNhatKy.length})</span>
            </h4>

            <button
              onClick={() => {
                onClose();
                onAddNewLogForThis();
              }}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nhập đợt mới</span>
            </button>
          </div>

          {lichSuNhatKy.length === 0 ? (
            <div className="text-center py-8 text-slate-600 text-xs">
              Chi bộ này chưa có nhật ký số hóa nào. Hãy bấm "Nhập đợt mới" để ghi nhận hồ sơ.
            </div>
          ) : (
            <div className="space-y-3">
              {lichSuNhatKy.map((nk, idx) => (
                <div
                  key={nk.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {nk.maPhieu}
                      </span>
                      <span className="text-xs text-slate-700 font-semibold flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        {nk.ngaySoHoa}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 font-medium">
                      {nk.ghiChu || 'Số hóa hồ sơ Đảng viên'}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-700">
                      <span>Cán bộ: <strong>{nk.canBoSoHoa}</strong></span>
                      <span>•</span>
                      <span>K/tra: <strong>{nk.canBoKiemTra}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center sm:flex-col items-end justify-between sm:justify-center gap-2 shrink-0">
                    <span className="font-mono font-black text-sm text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      +{nk.soHoSoHoanThanh} Hồ sơ
                    </span>
                    <button
                      onClick={() => onViewOfficial(nk)}
                      className="text-[11px] font-bold text-blue-700 hover:underline"
                    >
                      In Phiếu QĐ 545
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-xl"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};
