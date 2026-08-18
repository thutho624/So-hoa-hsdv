import React from 'react';
import { 
  ShieldCheck, 
  Layers, 
  PlusCircle, 
  Building2, 
  Users, 
  FileText, 
  Database, 
  Download, 
  RefreshCw, 
  Sparkles,
  Lock
} from 'lucide-react';
import { GASConfig } from '../types';

interface HeaderProps {
  activeTab: 'dashboard' | 'form' | 'chibo' | 'nhom' | 'official';
  setActiveTab: (tab: 'dashboard' | 'form' | 'chibo' | 'nhom' | 'official') => void;
  gasConfig: GASConfig;
  onOpenSettings: () => void;
  onExportCSV: () => void;
  onSyncGAS: () => void;
  isSyncing: boolean;
  totalChiBo: number;
  totalHoSo: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  gasConfig,
  onOpenSettings,
  onExportCSV,
  onSyncGAS,
  isSyncing,
  totalChiBo,
  totalHoSo,
}) => {
  return (
    <header className="no-print bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-md">
      {/* Top Banner with Red-Gold Security Accent */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-slate-900 px-4 py-1.5 text-xs border-b border-red-950 flex items-center justify-between">
        <div className="flex items-center gap-2 font-medium text-red-100">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <span className="font-bold text-amber-300 uppercase tracking-wider">
          BAN XÂY DỰNG ĐẢNG ĐẢNG ỦY XÃ KIẾN THỤY
          </span>
          <span className="hidden md:inline text-red-300">|</span>
          <span className="hidden md:inline text-slate-200">
            Hệ thống kiểm soát quá trình số hóa hồ sơ Đảng viên (Văn bản mật)
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/80 border border-red-700/60 text-red-200 text-[11px] font-bold">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Chế độ: MẬT</span>
          </div>
          <span className="text-[11px] text-amber-200/90 font-medium hidden sm:inline">
            Thực hiện theo Quyết định 545
          </span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 p-0.5 shadow-md flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                  <span>KIỂM SOÁT TIẾN ĐỘ SỐ HÓA HỒ SƠ ĐẢNG VIÊN</span>
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-900/80 text-blue-300 border border-blue-700">
                  4 Nhóm Số Hóa
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-3">
                <span>Quy mô: <strong>{totalChiBo} Chi bộ/Đảng bộ</strong></span>
                <span>•</span>
                <span>Chỉ tiêu: <strong>{totalHoSo} Hồ sơ</strong></span>
                <span>•</span>
                <span className="text-emerald-400 font-medium">Theo dõi hàng ngày & Lũy kế</span>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center flex-wrap gap-2">
            
            {/* Export CSV / Excel */}
            <button
              onClick={onExportCSV}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Xuất Excel/CSV</span>
            </button>

            {/* Quick Log Button */}
            <button
              onClick={() => setActiveTab('form')}
              className="px-3.5 py-1.5 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Nhập Số Hóa Hôm Nay</span>
            </button>
          </div>

        </div>

        {/* Navigation Tabs */}
        <nav className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin border-t border-slate-800 pt-2.5">
          
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Tiến Độ 4 Nhóm & Chi Bộ</span>
          </button>

          <button
            onClick={() => setActiveTab('form')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'form'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Nhật Ký Số Hóa Hàng Ngày</span>
          </button>

          <button
            onClick={() => setActiveTab('chibo')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'chibo'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Danh Mục Chi Bộ & Chỉ Tiêu ({totalChiBo})</span>
          </button>

          <button
            onClick={() => setActiveTab('nhom')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'nhom'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Phân Công 4 Nhóm</span>
          </button>

          <button
            onClick={() => setActiveTab('official')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'official'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Phiếu QĐ 545 & In Báo Cáo</span>
          </button>

        </nav>

      </div>
    </header>
  );
};
