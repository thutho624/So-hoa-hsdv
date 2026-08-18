import React, { useState, useEffect, useMemo } from 'react';
import { 
  PlusCircle, 
  CheckCircle2, 
  Calendar, 
  Users, 
  Building2, 
  ShieldCheck, 
  Sparkles, 
  FileCheck, 
  Lock, 
  ArrowRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { 
  NhomId, 
  ChiBo, 
  NhomSoHoa, 
  NhatKySoHoa, 
  TinhTrangHoSo,
  ChiBoThongKe,
  NhomThongKe
} from '../types';

interface FormPhieuProps {
  nhomList: NhomSoHoa[];
  chiBoList: ChiBo[];
  chiBoThongKeList: ChiBoThongKe[];
  nhomThongKeList: NhomThongKe[];
  onSubmitLog: (log: Omit<NhatKySoHoa, 'id' | 'timestamp'>) => Promise<{ success: boolean; message?: string }>;
  onViewDashboard: () => void;
  initialNhomId?: NhomId;
  initialChiBoId?: string;
  gasConnected: boolean;
}

export const FormPhieu: React.FC<FormPhieuProps> = ({
  nhomList,
  chiBoList,
  chiBoThongKeList,
  nhomThongKeList,
  onSubmitLog,
  onViewDashboard,
  initialNhomId = 'nhom-1',
  initialChiBoId,
  gasConnected,
}) => {
  // Form States
  const [selectedNhomId, setSelectedNhomId] = useState<NhomId>(initialNhomId);
  const [selectedChiBoId, setSelectedChiBoId] = useState<string>('');
  const [ngaySoHoa, setNgaySoHoa] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [soHoSoHoanThanh, setSoHoSoHoanThanh] = useState<number | ''>(3);
  const [canBoSoHoa, setCanBoSoHoa] = useState<string>('');
  const [canBoKiemTra, setCanBoKiemTra] = useState<string>('');
  const [tinhTrangHoSo, setTinhTrangHoSo] = useState<TinhTrangHoSo>('Đạt chuẩn bảo mật & lưu trữ');
  const [ghiChu, setGhiChu] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedInfo, setLastSubmittedInfo] = useState<{ maPhieu: string; tenCb: string; soHs: number } | null>(null);

  // Filter Chi Bo for the selected group
  const chiBoCuaNhom = useMemo(() => {
    return chiBoList.filter((cb) => cb.nhomPhuTrachId === selectedNhomId);
  }, [chiBoList, selectedNhomId]);

  // Set default Chi Bo when group changes
  useEffect(() => {
    if (initialChiBoId && chiBoList.some((c) => c.id === initialChiBoId && c.nhomPhuTrachId === selectedNhomId)) {
      setSelectedChiBoId(initialChiBoId);
    } else if (chiBoCuaNhom.length > 0) {
      if (!chiBoCuaNhom.some((c) => c.id === selectedChiBoId)) {
        setSelectedChiBoId(chiBoCuaNhom[0].id);
      }
    } else {
      setSelectedChiBoId('');
    }
  }, [selectedNhomId, chiBoCuaNhom, initialChiBoId]);

  // Selected Group details
  const currentNhom = useMemo(() => {
    return nhomList.find((n) => n.id === selectedNhomId);
  }, [nhomList, selectedNhomId]);

  // Set default personnel based on selected group
  useEffect(() => {
    if (currentNhom && currentNhom.thanhVien.length > 0) {
      if (selectedNhomId === 'nhom-4') {
        setCanBoSoHoa('Đơn vị tự số hóa');
        setCanBoKiemTra('Thư ký Tổ công tác');
      } else {
        setCanBoSoHoa(currentNhom.thanhVien[0]);
        setCanBoKiemTra(currentNhom.thanhVien[1] || currentNhom.truongNhom.split('(')[0].trim());
      }
    }
  }, [currentNhom, selectedNhomId]);

  // Current stats of the selected Chi Bo
  const selectedCbThongKe = useMemo(() => {
    return chiBoThongKeList.find((c) => c.chiBo.id === selectedChiBoId);
  }, [chiBoThongKeList, selectedChiBoId]);

  // Current stats of the selected Nhom
  const selectedNhomThongKe = useMemo(() => {
    return nhomThongKeList.find((n) => n.nhom.id === selectedNhomId);
  }, [nhomThongKeList, selectedNhomId]);

  // Real-time calculation: What happens after adding this number of records
  const calculatedFuture = useMemo(() => {
    const inputCount = Number(soHoSoHoanThanh) || 0;
    if (!selectedCbThongKe || !selectedNhomThongKe) return null;

    const cbCurrentDaSoHoa = selectedCbThongKe.daSoHoa;
    const cbTongTarget = selectedCbThongKe.chiBo.tongSoDangVien;
    const cbFutureDaSoHoa = cbCurrentDaSoHoa + inputCount;
    const cbCurrentPct = selectedCbThongKe.tyLeHoanThanh;
    const cbFuturePct = cbTongTarget > 0 
      ? Math.min(100, Math.round((cbFutureDaSoHoa / cbTongTarget) * 1000) / 10) 
      : 0;

    const nhomCurrentDaSoHoa = selectedNhomThongKe.tongDaSoHoaNhom;
    const nhomTongTarget = selectedNhomThongKe.tongDangVienNhom;
    const nhomFutureDaSoHoa = nhomCurrentDaSoHoa + inputCount;
    const nhomCurrentPct = selectedNhomThongKe.tyLeHoanThanhNhom;
    const nhomFuturePct = nhomTongTarget > 0 
      ? Math.min(100, Math.round((nhomFutureDaSoHoa / nhomTongTarget) * 1000) / 10) 
      : 0;

    return {
      cbCurrentDaSoHoa,
      cbFutureDaSoHoa,
      cbTongTarget,
      cbCurrentPct,
      cbFuturePct,
      cbRemainingFuture: Math.max(0, cbTongTarget - cbFutureDaSoHoa),
      nhomCurrentPct,
      nhomFuturePct,
      nhomFutureDaSoHoa,
      nhomTongTarget,
    };
  }, [selectedCbThongKe, selectedNhomThongKe, soHoSoHoanThanh]);

  // Handle Submit Log
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedChiBoId || !selectedNhomId) {
      alert('Vui lòng chọn đầy đủ Nhóm và Đơn vị phụ trách.');
      return;
    }

    const count = Number(soHoSoHoanThanh);
    if (!count || count <= 0) {
      alert('Vui lòng nhập số lượng hồ sơ hoàn thành hợp lệ (lớn hơn 0).');
      return;
    }

    setIsSubmitting(true);
    const maPhieu = `PKS-SH-${Date.now().toString().slice(-6)}`;

    const newLog: Omit<NhatKySoHoa, 'id' | 'timestamp'> = {
      maPhieu,
      ngaySoHoa,
      nhomId: selectedNhomId,
      chiBoId: selectedChiBoId,
      soHoSoHoanThanh: count,
      canBoSoHoa: canBoSoHoa.trim() || (currentNhom?.thanhVien[0] ?? 'Cán bộ số hóa'),
      canBoKiemTra: canBoKiemTra.trim() || 'Cán bộ kiểm tra',
      tinhTrangHoSo,
      ghiChu: ghiChu.trim() || `Số hóa ${count} hồ sơ của ${selectedCbThongKe?.chiBo.tenChiBo}`,
    };

    const res = await onSubmitLog(newLog);
    setIsSubmitting(false);

    if (res.success) {
      setLastSubmittedInfo({
        maPhieu,
        tenCb: selectedCbThongKe?.chiBo.tenChiBo || selectedChiBoId,
        soHs: count,
      });
      setGhiChu('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 space-y-6">
      
      {/* Header Notification Banner */}
      <div className="bg-gradient-to-r from-red-900 via-slate-900 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-red-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 text-xs font-bold border border-red-500/30">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Quy Trình Quản Lý Hồ Sơ Mật — Quyết Định 545</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Nhật Ký Kiểm Soát Số Hóa Hồ Sơ Hàng Ngày
          </h2>
          <p className="text-xs text-slate-300">
            Nhập số lượng hồ sơ số hóa mỗi ngày của 4 nhóm công tác (3 nhóm trực tiếp và Nhóm 4 gồm 11 Đảng bộ tự số hóa &amp; gửi file) để tính tỷ lệ hoàn thành tự động.
          </p>
        </div>
      </div>

      {/* Success Notification Alert */}
      {lastSubmittedInfo && (
        <div className="bg-emerald-900/90 text-emerald-100 p-4 rounded-2xl border border-emerald-700 flex items-center justify-between shadow-xs animate-fadeIn">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
            <div>
              <p className="text-xs font-bold">
                Đã ghi nhận thành công phiếu {lastSubmittedInfo.maPhieu}!
              </p>
              <p className="text-[11px] text-emerald-200">
                Đã cộng dồn +{lastSubmittedInfo.soHs} hồ sơ cho {lastSubmittedInfo.tenCb}.
              </p>
            </div>
          </div>
          <button
            onClick={onViewDashboard}
            className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1"
          >
            <span>Xem Bảng Tiến Độ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Logging Form Card */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* STEP 1: SELECT GROUP (4 GROUPS) */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-900 uppercase tracking-wider">
              1. Chọn Nhóm Phân Công / Hình Thức Số Hóa (*)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {nhomList.map((nhom) => {
                const isSelected = selectedNhomId === nhom.id;
                return (
                  <button
                    key={nhom.id}
                    type="button"
                    onClick={() => setSelectedNhomId(nhom.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all relative ${
                      isSelected
                        ? nhom.id === 'nhom-1'
                          ? 'border-blue-600 bg-blue-50/70 shadow-xs'
                          : nhom.id === 'nhom-2'
                          ? 'border-emerald-600 bg-emerald-50/70 shadow-xs'
                          : nhom.id === 'nhom-3'
                          ? 'border-amber-600 bg-amber-50/70 shadow-xs'
                          : 'border-purple-600 bg-purple-50/70 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-slate-900">
                        {nhom.tenNhom}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className={`w-4 h-4 ${
                          nhom.id === 'nhom-1' 
                            ? 'text-blue-600' 
                            : nhom.id === 'nhom-2' 
                            ? 'text-emerald-600' 
                            : nhom.id === 'nhom-3'
                            ? 'text-amber-600'
                            : 'text-purple-600'
                        }`} />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-700 font-semibold mt-1 line-clamp-1">
                      {nhom.truongNhom}
                    </p>
                    <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {chiBoList.filter((c) => c.nhomPhuTrachId === nhom.id).length} Đơn vị
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: SELECT CHI BO & DATE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Chi Bo Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-black text-slate-900 uppercase tracking-wider">
                2. Chọn Chi Bộ / Đảng Bộ Cần Nhập Số Hóa (*)
              </label>
              <select
                required
                value={selectedChiBoId}
                onChange={(e) => setSelectedChiBoId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              >
                {chiBoCuaNhom.length === 0 ? (
                  <option value="">Chưa có Chi bộ nào được phân công cho nhóm này</option>
                ) : (
                  chiBoCuaNhom.map((cb) => (
                    <option key={cb.id} value={cb.id}>
                      {cb.tenChiBo} (Chỉ tiêu: {cb.tongSoDangVien} ĐV)
                    </option>
                  ))
                )}
              </select>
              <p className="text-[11px] text-slate-700">
                Hiển thị danh sách các đơn vị được giao cho {currentNhom?.tenNhom}.
              </p>
            </div>

            {/* Date Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-black text-slate-900 uppercase tracking-wider">
                3. Ngày Thực Hiện Số Hóa / Bàn Giao (*)
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={ngaySoHoa}
                  onChange={(e) => setNgaySoHoa(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setNgaySoHoa(new Date().toISOString().split('T')[0])}
                  className="text-[11px] font-bold text-blue-700 hover:underline"
                >
                  Hôm nay
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={() => {
                    const d = new Date();
                    d.setDate(d.getDate() - 1);
                    setNgaySoHoa(d.toISOString().split('T')[0]);
                  }}
                  className="text-[11px] font-bold text-slate-700 hover:underline"
                >
                  Hôm qua
                </button>
              </div>
            </div>

          </div>

          {/* STEP 3: NUMBER OF RECORDS TODAY & REAL-TIME IMPACT PREVIEW */}
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <label className="text-sm font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>4. Số Lượng Hồ Sơ Đã Số Hóa Xong Trong Ngày (*)</span>
                </label>
                <p className="text-xs text-slate-300 mt-0.5">
                  Nhập số hồ sơ văn bản mật đã quét scan, đối chiếu và lưu trữ/bàn giao
                </p>
              </div>

              {/* Number Input */}
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="1000"
                  required
                  value={soHoSoHoanThanh}
                  onChange={(e) => setSoHoSoHoanThanh(e.target.value === '' ? '' : Number(e.target.value))}
                  placeholder="Ví dụ: 3"
                  className="w-28 px-3 py-2 bg-slate-950 border-2 border-amber-400 rounded-xl text-center text-xl font-black text-amber-300 font-mono focus:outline-hidden focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-xs font-bold text-slate-300">Hồ sơ</span>
              </div>
            </div>

            {/* REAL-TIME CALCULATION CARDS */}
            {calculatedFuture && selectedCbThongKe && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                
                {/* Chi Bo Progress Impact */}
                <div className="bg-slate-800/80 rounded-xl p-3.5 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300 truncate pr-2">
                      Tiến độ của {selectedCbThongKe.chiBo.tenChiBo}:
                    </span>
                    <span className="font-mono text-amber-300 font-bold shrink-0">
                      {calculatedFuture.cbFutureDaSoHoa} / {calculatedFuture.cbTongTarget} HS
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-300">
                      Hiện tại: <strong className="font-mono text-white">{calculatedFuture.cbCurrentPct}%</strong>
                    </span>
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span>Sau khi nhập:</span>
                      <strong className="text-sm font-mono">{calculatedFuture.cbFuturePct}%</strong>
                    </span>
                  </div>

                  {/* Progress visual */}
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${calculatedFuture.cbFuturePct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Còn lại cần làm: <strong className="text-amber-300">{calculatedFuture.cbRemainingFuture}</strong> hồ sơ
                  </p>
                </div>

                {/* Group Progress Impact */}
                <div className="bg-slate-800/80 rounded-xl p-3.5 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-300 truncate pr-2">
                      Tiến độ của {currentNhom?.tenNhom}:
                    </span>
                    <span className="font-mono text-blue-300 font-bold shrink-0">
                      {calculatedFuture.nhomFutureDaSoHoa} / {calculatedFuture.nhomTongTarget} HS
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-300">
                      Hiện tại: <strong className="font-mono text-white">{calculatedFuture.nhomCurrentPct}%</strong>
                    </span>
                    <span className="text-xs font-bold text-blue-300 flex items-center gap-1">
                      <span>Sau khi nhập:</span>
                      <strong className="text-sm font-mono">{calculatedFuture.nhomFuturePct}%</strong>
                    </span>
                  </div>

                  {/* Progress visual */}
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-400 transition-all duration-300"
                      style={{ width: `${calculatedFuture.nhomFuturePct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400">
                    Bao gồm toàn bộ {chiBoCuaNhom.length} Đơn vị được giao cho nhóm
                  </p>
                </div>

              </div>
            )}

          </div>

          {/* STEP 4: PERSONNEL & SECURITY STATUS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Cán bộ / Đơn vị số hóa (*)
              </label>
              <input
                type="text"
                required
                value={canBoSoHoa}
                onChange={(e) => setCanBoSoHoa(e.target.value)}
                placeholder="Họ tên cán bộ hoặc đơn vị"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Cán bộ kiểm tra, đối chiếu (*)
              </label>
              <input
                type="text"
                required
                value={canBoKiemTra}
                onChange={(e) => setCanBoKiemTra(e.target.value)}
                placeholder="Họ tên cán bộ kiểm tra"
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Tình trạng hồ sơ (Mật)
              </label>
              <select
                value={tinhTrangHoSo}
                onChange={(e) => setTinhTrangHoSo(e.target.value as TinhTrangHoSo)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              >
                <option value="Đạt chuẩn bảo mật & lưu trữ">Đạt chuẩn bảo mật & lưu trữ</option>
                <option value="Hồ sơ đầy đủ, scan rõ nét">Hồ sơ đầy đủ, scan rõ nét</option>
                <option value="Thiếu phiếu đảng viên/bổ sung">Thiếu phiếu đảng viên/bổ sung</option>
                <option value="Hồ sơ ố vàng, cần bảo quản đặc biệt">Hồ sơ ố vàng, cần bảo quản đặc biệt</option>
                <option value="Cần thẩm tra lại thông tin">Cần thẩm tra lại thông tin</option>
              </select>
            </div>

          </div>

          {/* Ghi chú */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Ghi chú nhật ký / Biên bản giao nhận hồ sơ gốc / File số hóa
            </label>
            <textarea
              rows={2}
              value={ghiChu}
              onChange={(e) => setGhiChu(e.target.value)}
              placeholder="Ghi chú về mã hồ sơ đặc biệt, tình trạng túi đựng hồ sơ hoặc tài liệu bổ sung..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Form Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onViewDashboard}
              className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors w-full sm:w-auto"
            >
              Quay lại Bảng Tiến Độ
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !selectedChiBoId}
              className="px-6 py-2.5 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white rounded-xl text-xs font-black transition-all shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-50 w-full sm:w-auto"
            >
              <FileCheck className="w-4 h-4" />
              <span>{isSubmitting ? 'Đang lưu nhật ký...' : 'Lưu Nhật Ký & Cập Nhật Tiến Độ'}</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
