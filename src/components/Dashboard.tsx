import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Users, 
  Building2, 
  Search, 
  Filter, 
  Plus, 
  ChevronRight, 
  Calendar, 
  TrendingUp, 
  FileText, 
  Edit, 
  Trash2, 
  History,
  Lock,
  ArrowUpRight,
  BarChart3,
  School,
  FileCheck2
} from 'lucide-react';
import { 
  ChiBoThongKe, 
  NhomThongKe, 
  TongHopToanDan, 
  NhatKySoHoa, 
  NhomId,
  ChiBo 
} from '../types';

interface DashboardProps {
  chiBoThongKeList: ChiBoThongKe[];
  nhomThongKeList: NhomThongKe[];
  tongHop: TongHopToanDan;
  nhatKyList: NhatKySoHoa[];
  onOpenNewLog: (preSelectedNhomId?: NhomId, preSelectedChiBoId?: string) => void;
  onOpenEditChiBo: (cb: ChiBo) => void;
  onDeleteNhatKy: (id: string) => void;
  onViewOfficialPhieu: (nk: NhatKySoHoa, cb?: ChiBo) => void;
  onResetSampleData: () => void;
  onViewChiBoHistory: (cbThongKe: ChiBoThongKe) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  chiBoThongKeList,
  nhomThongKeList,
  tongHop,
  nhatKyList,
  onOpenNewLog,
  onOpenEditChiBo,
  onDeleteNhatKy,
  onViewOfficialPhieu,
  onResetSampleData,
  onViewChiBoHistory,
}) => {
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNhomFilter, setSelectedNhomFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [activeSubTab, setActiveSubTab] = useState<'chibo' | 'nhatky'>('chibo');

  // Filtered Chi Bo List
  const filteredChiBo = useMemo(() => {
    return chiBoThongKeList.filter((item) => {
      const matchSearch = item.chiBo.tenChiBo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.chiBo.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchNhom = selectedNhomFilter === 'all' || item.chiBo.nhomPhuTrachId === selectedNhomFilter;
      const matchStatus = selectedStatusFilter === 'all' || item.trangThai === selectedStatusFilter;

      return matchSearch && matchNhom && matchStatus;
    });
  }, [chiBoThongKeList, searchTerm, selectedNhomFilter, selectedStatusFilter]);

  // Aggregate logs by day for productivity chart (4 groups)
  const logsByDate = useMemo(() => {
    const map = new Map<string, { total: number; nhom1: number; nhom2: number; nhom3: number; nhom4: number }>();
    
    nhatKyList.forEach((nk) => {
      const date = nk.ngaySoHoa;
      if (!map.has(date)) {
        map.set(date, { total: 0, nhom1: 0, nhom2: 0, nhom3: 0, nhom4: 0 });
      }
      const cur = map.get(date)!;
      const count = Number(nk.soHoSoHoanThanh) || 0;
      cur.total += count;
      if (nk.nhomId === 'nhom-1') cur.nhom1 += count;
      if (nk.nhomId === 'nhom-2') cur.nhom2 += count;
      if (nk.nhomId === 'nhom-3') cur.nhom3 += count;
      if (nk.nhomId === 'nhom-4') cur.nhom4 += count;
    });

    return Array.from(map.entries())
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .slice(-7); // Last 7 days
  }, [nhatKyList]);

  const getNhomBadge = (nhomId: NhomId) => {
    switch (nhomId) {
      case 'nhom-1':
        return {
          name: 'Nhóm 1',
          bg: 'bg-blue-50 text-blue-800 border-blue-200',
          accent: 'border-blue-500 bg-blue-600',
          ring: 'ring-blue-500/20'
        };
      case 'nhom-2':
        return {
          name: 'Nhóm 2',
          bg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          accent: 'border-emerald-500 bg-emerald-600',
          ring: 'ring-emerald-500/20'
        };
      case 'nhom-3':
        return {
          name: 'Nhóm 3',
          bg: 'bg-amber-50 text-amber-900 border-amber-200',
          accent: 'border-amber-500 bg-amber-600',
          ring: 'ring-amber-500/20'
        };
      case 'nhom-4':
        return {
          name: 'Nhóm 4 (Tự số hóa)',
          bg: 'bg-purple-50 text-purple-900 border-purple-200',
          accent: 'border-purple-500 bg-purple-600',
          ring: 'ring-purple-500/20'
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      
      {/* 1. TOP OVERALL STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Tổng Đảng viên / Chỉ tiêu */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Tổng Chỉ Tiêu Hồ Sơ
            </span>
            <div className="p-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-100">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-mono">
              {tongHop.tongDangVien}
            </span>
            <span className="text-xs font-semibold text-slate-700">
              Đảng viên / {tongHop.tongSoChiBo} Đơn vị
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-700 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>4 Nhóm Công Tác Số Hóa (QĐ 545)</span>
          </p>
        </div>

        {/* Card 2: Đã số hóa thành công */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Đã Số Hóa Lũy Kế
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono">
              {tongHop.tongDaSoHoa}
            </span>
            <span className="text-xs font-semibold text-slate-700">
              Hồ sơ ({tongHop.tyLeChung}%)
            </span>
          </div>
          <p className="mt-2 text-xs text-emerald-800 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Hôm nay hoàn thành: +<strong>{tongHop.soHoSoHomNay}</strong> hồ sơ</span>
          </p>
        </div>

        {/* Card 3: Còn lại cần số hóa */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Còn Lại Cần Số Hóa
            </span>
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-100">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-amber-700 font-mono">
              {tongHop.tongConLai}
            </span>
            <span className="text-xs font-semibold text-slate-700">Hồ sơ</span>
          </div>
          <p className="mt-2 text-xs text-slate-700">
            Chi bộ hoàn thành: <strong className="text-emerald-700">{tongHop.tongChiBoHoanThanh}</strong> / {tongHop.tongSoChiBo}
          </p>
        </div>

        {/* Card 4: Tỷ lệ hoàn thành toàn chiến dịch */}
        <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-5 shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Tiến Độ Toàn Đảng Bộ
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30">
              QĐ 545
            </span>
          </div>

          <div className="my-2">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-white font-mono">
                {tongHop.tyLeChung}%
              </span>
              <span className="text-xs text-blue-200">
                {tongHop.tongDaSoHoa}/{tongHop.tongDangVien} HS
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-2 border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-emerald-400 to-emerald-300 transition-all duration-500"
                style={{ width: `${tongHop.tyLeChung}%` }}
              />
            </div>
          </div>

          <p className="text-[11px] text-slate-300 flex items-center gap-1">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Văn bản mật - An toàn tuyệt đối</span>
          </p>
        </div>

      </div>

      {/* 2. KHỐI GIÁM SÁT 4 NHÓM SỐ HÓA */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span>Tiến Độ Giám Sát Của 4 Nhóm Công Tác Số Hóa</span>
            </h2>
            <p className="text-xs text-slate-700">
              Nhóm 1 (7 đơn vị) • Nhóm 2 (6 đơn vị) • Nhóm 3 (10 đơn vị) • Nhóm 4 (11 Đảng bộ tự số hóa &amp; gửi file)
            </p>
          </div>
          
          <button
            onClick={() => onOpenNewLog()}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nhập nhật ký số hóa</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {nhomThongKeList.map((nhomTk) => {
            const badge = getNhomBadge(nhomTk.nhom.id);
            return (
              <div
                key={nhomTk.nhom.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="min-w-0 pr-1">
                      <span className={`px-2 py-0.5 rounded-lg text-xs font-extrabold border ${badge.bg}`}>
                        {nhomTk.nhom.tenNhom}
                      </span>
                      <p className="text-[11px] font-bold text-slate-800 mt-1 truncate">
                        {nhomTk.nhom.truongNhom}
                      </p>
                    </div>

                    <span className="text-xs font-mono font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 shrink-0">
                      {nhomTk.tyLeHoanThanhNhom}%
                    </span>
                  </div>

                  {/* Big Progress Bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700 font-semibold">Tiến độ nhóm:</span>
                      <span className="font-mono font-bold text-slate-900">
                        {nhomTk.tongDaSoHoaNhom} / {nhomTk.tongDangVienNhom} HS
                      </span>
                    </div>
                    
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          nhomTk.nhom.id === 'nhom-1'
                            ? 'bg-blue-600'
                            : nhomTk.nhom.id === 'nhom-2'
                            ? 'bg-emerald-600'
                            : nhomTk.nhom.id === 'nhom-3'
                            ? 'bg-amber-600'
                            : 'bg-purple-600'
                        }`}
                        style={{ width: `${nhomTk.tyLeHoanThanhNhom}%` }}
                      />
                    </div>
                  </div>

                  {/* Summary of assigned units */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700 font-bold uppercase tracking-wider text-[10px]">
                        Đơn vị phụ trách ({nhomTk.tongSoChiBo}):
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-800">
                        Xong: {nhomTk.soChiBoHoanThanh}/{nhomTk.tongSoChiBo}
                      </span>
                    </div>

                    <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                      {nhomTk.danhSachChiBo.map((c) => (
                        <div
                          key={c.chiBo.id}
                          onClick={() => onViewChiBoHistory(c)}
                          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between text-xs cursor-pointer transition-colors group"
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                              {c.chiBo.tenChiBo}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-700">
                              <span>Số hóa: <strong className="font-mono text-slate-900">{c.daSoHoa}/{c.chiBo.tongSoDangVien}</strong></span>
                              <span>•</span>
                              <span>Còn: <strong className="font-mono text-amber-700">{c.conLai}</strong></span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span
                              className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                c.tyLeHoanThanh >= 100
                                    ? 'bg-emerald-100 text-emerald-800'
                                  : c.tyLeHoanThanh > 0
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {c.tyLeHoanThanh}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Quick Action */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-700">
                    Hôm nay: <strong className="text-emerald-700 font-bold">+{nhomTk.soHoSoHomNay} HS</strong>
                  </span>
                  
                  <button
                    onClick={() => onOpenNewLog(nhomTk.nhom.id)}
                    className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1 group"
                  >
                    <span>{nhomTk.nhom.id === 'nhom-4' ? 'Nhận file ĐB' : `Nhập ${nhomTk.nhom.tenNhom}`}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 3. PRODUCTIVITY CHART / LAST 7 DAYS */}
      {logsByDate.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                <span>Năng Suất Số Hóa Theo Ngày Của Các Nhóm (Hồ Sơ Hoàn Thành)</span>
              </h3>
              <p className="text-xs text-slate-700">
                Lượng hồ sơ văn bản mật được bóc tách, scan và chuyển giao hoàn tất mỗi ngày
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="flex items-center gap-1 font-semibold text-blue-700">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Nhóm 1
              </span>
              <span className="flex items-center gap-1 font-semibold text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Nhóm 2
              </span>
              <span className="flex items-center gap-1 font-semibold text-amber-700">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600" /> Nhóm 3
              </span>
              <span className="flex items-center gap-1 font-semibold text-purple-700">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Nhóm 4
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 pt-2">
            {logsByDate.map(([dateStr, stats]) => (
              <div
                key={dateStr}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center space-y-1"
              >
                <span className="text-[11px] font-bold text-slate-700 block">
                  {new Date(dateStr).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}
                </span>
                <span className="text-lg font-black text-slate-900 font-mono block">
                  {stats.total} <span className="text-[10px] font-normal text-slate-600">HS</span>
                </span>
                <div className="flex justify-center flex-wrap gap-1 text-[10px] font-mono font-bold">
                  {stats.nhom1 > 0 && <span className="text-blue-700 bg-blue-50 px-1 rounded border border-blue-200">N1:{stats.nhom1}</span>}
                  {stats.nhom2 > 0 && <span className="text-emerald-700 bg-emerald-50 px-1 rounded border border-emerald-200">N2:{stats.nhom2}</span>}
                  {stats.nhom3 > 0 && <span className="text-amber-700 bg-amber-50 px-1 rounded border border-amber-200">N3:{stats.nhom3}</span>}
                  {stats.nhom4 > 0 && <span className="text-purple-700 bg-purple-50 px-1 rounded border border-purple-200">N4:{stats.nhom4}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. MAIN DATA TABLE AREA */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        
        {/* Table Tab Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveSubTab('chibo')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'chibo'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Tiến Độ Từng Chi Bộ / Đảng Bộ ({filteredChiBo.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('nhatky')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'nhatky'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Nhật Ký Số Hóa Hàng Ngày ({nhatKyList.length})</span>
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm tên chi bộ, mã..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-600 w-48"
              />
            </div>

            {/* Filter Group */}
            <select
              value={selectedNhomFilter}
              onChange={(e) => setSelectedNhomFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
            >
              <option value="all">Tất cả các nhóm (4 Nhóm)</option>
              <option value="nhom-1">Nhóm 1 (7 Đơn vị)</option>
              <option value="nhom-2">Nhóm 2 (6 Đơn vị)</option>
              <option value="nhom-3">Nhóm 3 (10 Đơn vị)</option>
              <option value="nhom-4">Nhóm 4 (11 Đảng bộ tự số hóa)</option>
            </select>

            {/* Filter Status */}
            {activeSubTab === 'chibo' && (
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-2 focus:ring-blue-600"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="Đang số hóa">Đang số hóa</option>
                <option value="Hoàn thành">Hoàn thành</option>
                <option value="Chưa bắt đầu">Chưa bắt đầu</option>
              </select>
            )}

            <button
              onClick={onResetSampleData}
              title="Khôi phục dữ liệu ban đầu"
              className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-xl"
            >
              Khôi phục QĐ 545
            </button>
          </div>

        </div>

        {/* SUBTAB 1: CHI BO PROGRESS TABLE */}
        {activeSubTab === 'chibo' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  <th className="py-3 px-4">Mã / Chi Bộ - Đảng Bộ</th>
                  <th className="py-3 px-3">Nhóm Phụ Trách</th>
                  <th className="py-3 px-3 text-center">Chỉ Tiêu (Đảng Viên)</th>
                  <th className="py-3 px-3 text-center">Đã Số Hóa</th>
                  <th className="py-3 px-3 text-center">Còn Lại</th>
                  <th className="py-3 px-4 text-center min-w-[180px]">Tỷ Lệ Hoàn Thành (%)</th>
                  <th className="py-3 px-3 text-center">Trạng Thái</th>
                  <th className="py-3 px-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredChiBo.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-600">
                      Không tìm thấy Chi bộ nào phù hợp với bộ lọc tìm kiếm.
                    </td>
                  </tr>
                ) : (
                  filteredChiBo.map((item) => {
                    const badge = getNhomBadge(item.chiBo.nhomPhuTrachId);
                    return (
                      <tr key={item.chiBo.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* Chi Bo Name */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 shrink-0">
                              {item.chiBo.id}
                            </span>
                            <div>
                              <p className="font-bold text-slate-900 hover:text-blue-600 cursor-pointer" onClick={() => onViewChiBoHistory(item)}>
                                {item.chiBo.tenChiBo}
                              </p>
                              <span className="text-[11px] text-slate-700">
                                {item.chiBo.loaiToChuc} {item.chiBo.diaDiemLuuTru ? `• ${item.chiBo.diaDiemLuuTru}` : ''}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Assigned Group */}
                        <td className="py-3.5 px-3">
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border inline-block ${badge.bg}`}>
                            {badge.name}
                          </span>
                        </td>

                        {/* Target */}
                        <td className="py-3.5 px-3 text-center font-mono font-bold text-slate-800 text-sm">
                          {item.chiBo.tongSoDangVien}
                        </td>

                        {/* Digitized */}
                        <td className="py-3.5 px-3 text-center font-mono font-bold text-emerald-700 text-sm">
                          {item.daSoHoa}
                        </td>

                        {/* Remaining */}
                        <td className="py-3.5 px-3 text-center font-mono font-bold text-amber-700 text-sm">
                          {item.conLai}
                        </td>

                        {/* Progress Bar & Percentage */}
                        <td className="py-3.5 px-4">
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-mono font-black text-slate-900">
                                {item.tyLeHoanThanh}%
                              </span>
                              <span className="text-[11px] text-slate-700">
                                {item.daSoHoa}/{item.chiBo.tongSoDangVien} hồ sơ
                              </span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                              <div
                                className={`h-full transition-all duration-500 ${
                                  item.tyLeHoanThanh >= 100
                                    ? 'bg-emerald-600'
                                    : item.tyLeHoanThanh >= 50
                                    ? 'bg-blue-600'
                                    : 'bg-amber-600'
                                }`}
                                style={{ width: `${item.tyLeHoanThanh}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-3 text-center">
                          <span
                            className={`px-2 py-1 rounded-full text-[11px] font-bold border inline-flex items-center gap-1 ${
                              item.trangThai === 'Hoàn thành' || item.trangThai === 'Vượt chỉ tiêu'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : item.trangThai === 'Đang số hóa'
                                ? 'bg-blue-50 text-blue-800 border-blue-200'
                                : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {item.trangThai === 'Hoàn thành' && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                            {item.trangThai === 'Đang số hóa' && <Clock className="w-3 h-3 text-blue-600" />}
                            <span>{item.trangThai}</span>
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Quick Add Log for this Chi Bo */}
                            <button
                              onClick={() => onOpenNewLog(item.chiBo.nhomPhuTrachId, item.chiBo.id)}
                              title="Nhập số hóa hồ sơ cho đơn vị này"
                              className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>

                            {/* View History */}
                            <button
                              onClick={() => onViewChiBoHistory(item)}
                              title="Xem lịch sử số hóa"
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg border border-slate-200 transition-colors"
                            >
                              <History className="w-3.5 h-3.5" />
                            </button>

                            {/* Edit Chi Bo Info */}
                            <button
                              onClick={() => onOpenEditChiBo(item.chiBo)}
                              title="Sửa chỉ tiêu / Tên / Nhóm"
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg border border-slate-200 transition-colors"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* SUBTAB 2: DAILY LOGS TABLE */}
        {activeSubTab === 'nhatky' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  <th className="py-3 px-4">Mã Phiếu / Ngày</th>
                  <th className="py-3 px-3">Nhóm Thực Hiện</th>
                  <th className="py-3 px-4">Chi Bộ / Đảng Bộ</th>
                  <th className="py-3 px-3 text-center">Số HS Hoàn Thành</th>
                  <th className="py-3 px-3">Cán Bộ Số Hóa / Kiểm Tra</th>
                  <th className="py-3 px-3">Tình Trạng Hồ Sơ (Mật)</th>
                  <th className="py-3 px-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {nhatKyList.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-600">
                      Chưa có nhật ký số hóa nào được ghi nhận. Hãy bấm "Nhập nhật ký số hóa".
                    </td>
                  </tr>
                ) : (
                  nhatKyList.map((nk) => {
                    const badge = getNhomBadge(nk.nhomId);
                    const cbItem = chiBoThongKeList.find((c) => c.chiBo.id === nk.chiBoId);
                    const tenCb = cbItem ? cbItem.chiBo.tenChiBo : nk.chiBoId;

                    return (
                      <tr key={nk.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* Ma Phieu & Ngay */}
                        <td className="py-3.5 px-4">
                          <p className="font-mono font-bold text-blue-700">{nk.maPhieu}</p>
                          <span className="text-[11px] text-slate-700 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {nk.ngaySoHoa}
                          </span>
                        </td>

                        {/* Nhom */}
                        <td className="py-3.5 px-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-bold border ${badge.bg}`}>
                            {badge.name}
                          </span>
                        </td>

                        {/* Chi Bo */}
                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-900">{tenCb}</p>
                          {nk.ghiChu && (
                            <p className="text-[11px] text-slate-700 italic mt-0.5 line-clamp-1">
                              {nk.ghiChu}
                            </p>
                          )}
                        </td>

                        {/* So Ho So */}
                        <td className="py-3.5 px-3 text-center">
                          <span className="font-mono font-black text-sm text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                            +{nk.soHoSoHoanThanh} HS
                          </span>
                        </td>

                        {/* Can Bo */}
                        <td className="py-3.5 px-3">
                          <p className="font-semibold text-slate-900">{nk.canBoSoHoa}</p>
                          <span className="text-[11px] text-slate-700">K/tra: {nk.canBoKiemTra}</span>
                        </td>

                        {/* Tinh Trang */}
                        <td className="py-3.5 px-3">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                            {nk.tinhTrangHoSo}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* View Official Print Form QĐ 545 */}
                            <button
                              onClick={() => onViewOfficialPhieu(nk, cbItem?.chiBo)}
                              title="In phiếu kiểm soát theo QĐ 545"
                              className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg border border-blue-200 transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete Log */}
                            <button
                              onClick={() => {
                                if (confirm(`Bạn có chắc chắn muốn xóa nhật ký ${nk.maPhieu}?`)) {
                                  onDeleteNhatKy(nk.id);
                                }
                              }}
                              title="Xóa nhật ký này"
                              className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg border border-red-200 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
};
