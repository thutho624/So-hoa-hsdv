import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { FormPhieu } from './components/FormPhieu';
import { ChiBoManagement } from './components/ChiBoManagement';
import { NhomManagement } from './components/NhomManagement';
import { OfficialFormModal } from './components/OfficialFormModal';
import { GASIntegrationModal } from './components/GASIntegrationModal';
import { EditChiBoModal } from './components/EditChiBoModal';
import { ChiBoHistoryModal } from './components/ChiBoHistoryModal';
import { 
  NhomSoHoa, 
  ChiBo, 
  NhatKySoHoa, 
  GASConfig, 
  NhomId,
  ChiBoThongKe 
} from './types';
import { 
  getStoredNhomList, 
  saveNhomList, 
  getStoredChiBoList, 
  saveChiBoList, 
  getStoredNhatKyList, 
  saveNhatKyList, 
  getStoredGASConfig, 
  saveGASConfig, 
  calculateAllStatistics, 
  syncPostNhatKyToGAS, 
  syncPostChiBoListToGAS, 
  fetchFullDataFromGAS, 
  exportToCSVReport 
} from './services/storageService';
import { 
  INITIAL_NHOM_LIST, 
  INITIAL_CHIBO_LIST, 
  INITIAL_NHATKY_LIST, 
  GOOGLE_APPS_SCRIPT_CODE 
} from './data/sampleData';
import { 
  FileSpreadsheet, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  Check, 
  Code2, 
  ExternalLink,
  Shield,
  Lock,
  Printer,
  FileText,
  Phone
} from 'lucide-react';

export default function App() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<'dashboard' | 'form' | 'chibo' | 'nhom' | 'official'>('dashboard');

  // Core Data States
  const [nhomList, setNhomList] = useState<NhomSoHoa[]>(() => getStoredNhomList());
  const [chiBoList, setChiBoList] = useState<ChiBo[]>(() => getStoredChiBoList());
  const [nhatKyList, setNhatKyList] = useState<NhatKySoHoa[]>(() => getStoredNhatKyList());
  const [gasConfig, setGasConfig] = useState<GASConfig>(() => getStoredGASConfig());
  
  // Sync & Feedback States
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncToast, setSyncToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Modals & Selections
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedOfficialLog, setSelectedOfficialLog] = useState<NhatKySoHoa | null>(null);
  const [selectedOfficialChiBo, setSelectedOfficialChiBo] = useState<ChiBo | null>(null);
  const [editingChiBo, setEditingChiBo] = useState<ChiBo | null>(null);
  const [viewingHistoryCb, setViewingHistoryCb] = useState<ChiBoThongKe | null>(null);
  const [preSelectedNhomForLog, setPreSelectedNhomForLog] = useState<NhomId | undefined>();
  const [preSelectedChiBoForLog, setPreSelectedChiBoForLog] = useState<string | undefined>();
  const [copiedCode, setCopiedCode] = useState(false);

  // Persistence Effects
  useEffect(() => {
    saveNhomList(nhomList);
  }, [nhomList]);

  useEffect(() => {
    saveChiBoList(chiBoList);
  }, [chiBoList]);

  useEffect(() => {
    saveNhatKyList(nhatKyList);
  }, [nhatKyList]);

  useEffect(() => {
    saveGASConfig(gasConfig);
  }, [gasConfig]);

  // Real-time Statistics Calculation
  const { chiBoThongKe, nhomThongKe, tongHop } = useMemo(() => {
    return calculateAllStatistics(chiBoList, nhatKyList, nhomList);
  }, [chiBoList, nhatKyList, nhomList]);

  // Show Toast
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setSyncToast({ message, type });
    setTimeout(() => {
      setSyncToast(null);
    }, 4000);
  };

  // 1. Handle Submit Daily Log
  const handleSubmitDailyLog = async (
    item: Omit<NhatKySoHoa, 'id' | 'timestamp'>
  ): Promise<{ success: boolean; message?: string }> => {
    const timestamp = new Date().toISOString();
    const newLog: NhatKySoHoa = {
      ...item,
      id: `NK-${Date.now()}`,
      timestamp,
    };

    // Save locally
    setNhatKyList((prev) => [newLog, ...prev]);

    // Background sync to GAS if configured
    if (gasConfig.webAppUrl) {
      try {
        const gasRes = await syncPostNhatKyToGAS(newLog, gasConfig.webAppUrl);
        if (gasRes.success) {
          showToast(`Đã đồng bộ phiếu ${newLog.maPhieu} lên Google Sheets!`, 'success');
        }
      } catch (err) {
        console.warn('Error during GAS sync:', err);
      }
    }

    showToast(`Đã ghi nhận số hóa ${newLog.soHoSoHoanThanh} hồ sơ!`, 'success');
    return { success: true, message: 'Đã lưu thành công' };
  };

  // 2. Open Log Modal with preselection
  const handleOpenNewLog = (preNhomId?: NhomId, preChiBoId?: string) => {
    setPreSelectedNhomForLog(preNhomId || 'nhom-1');
    setPreSelectedChiBoForLog(preChiBoId);
    setActiveTab('form');
  };

  // 3. Delete Daily Log
  const handleDeleteDailyLog = (id: string) => {
    setNhatKyList((prev) => prev.filter((nk) => nk.id !== id));
    showToast('Đã xóa phiếu nhật ký số hóa', 'info');
  };

  // 4. Save Chi Bo (Add/Edit)
  const handleSaveChiBo = (cb: ChiBo) => {
    setChiBoList((prev) => {
      const exists = prev.some((c) => c.id === cb.id);
      let updated: ChiBo[];
      if (exists) {
        updated = prev.map((c) => (c.id === cb.id ? cb : c));
      } else {
        updated = [...prev, cb];
      }
      if (gasConfig.webAppUrl) {
        syncPostChiBoListToGAS(updated, gasConfig.webAppUrl).catch(console.warn);
      }
      return updated;
    });
    showToast(`Đã lưu chi bộ "${cb.tenChiBo}"`, 'success');
  };

  // 5. Delete Chi Bo
  const handleDeleteChiBo = (id: string) => {
    setChiBoList((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      if (gasConfig.webAppUrl) {
        syncPostChiBoListToGAS(updated, gasConfig.webAppUrl).catch(console.warn);
      }
      return updated;
    });
    showToast('Đã xóa chi bộ', 'info');
  };

  // 6. Bulk Import Chi Bo
  const handleBulkImportChiBo = (newList: ChiBo[]) => {
    setChiBoList(newList);
    if (gasConfig.webAppUrl) {
      syncPostChiBoListToGAS(newList, gasConfig.webAppUrl).catch(console.warn);
    }
    showToast(`Đã cập nhật ${newList.length} chi bộ vào danh mục!`, 'success');
  };

  // 7. Save Group
  const handleSaveNhom = (updatedNhom: NhomSoHoa) => {
    setNhomList((prev) =>
      prev.map((n) => (n.id === updatedNhom.id ? updatedNhom : n))
    );
    showToast(`Đã cập nhật thông tin ${updatedNhom.tenNhom}`, 'success');
  };

  // 8. Reset Sample Data
  const handleResetSampleData = () => {
    if (confirm('Bạn có muốn khôi phục lại dữ liệu gốc 4 nhóm số hóa theo QĐ 545 (đặt lại 0 hồ sơ đã số hóa)?')) {
      setNhomList(INITIAL_NHOM_LIST);
      setChiBoList(INITIAL_CHIBO_LIST);
      setNhatKyList(INITIAL_NHATKY_LIST);
      showToast('Đã đặt lại dữ liệu về 0 hồ sơ ban đầu!', 'success');
    }
  };

  // 9. Sync From GAS
  const handleSyncGAS = useCallback(async () => {
    if (!gasConfig.webAppUrl) {
      setIsSettingsOpen(true);
      return;
    }

    setIsSyncing(true);
    try {
      const res = await fetchFullDataFromGAS(gasConfig.webAppUrl);
      if (res.success) {
        if (res.chiBoList && res.chiBoList.length > 0) {
          setChiBoList(res.chiBoList);
        }
        if (res.nhatKyList && res.nhatKyList.length > 0) {
          setNhatKyList(res.nhatKyList);
        }
        setGasConfig((prev) => ({
          ...prev,
          isConnected: true,
          lastSynced: new Date().toISOString(),
        }));
        showToast('Đồng bộ thành công dữ liệu từ Google Sheets!', 'success');
      } else {
        showToast(res.message || 'Lỗi khi đồng bộ dữ liệu.', 'error');
      }
    } catch (err: any) {
      showToast(`Lỗi đồng bộ: ${err.message || err}`, 'error');
    } finally {
      setIsSyncing(false);
    }
  }, [gasConfig.webAppUrl]);

  // 10. Test Connection
  const handleTestConnection = async (url: string) => {
    const res = await fetchFullDataFromGAS(url);
    if (res.success) {
      return {
        success: true,
        message: `Kết nối thành công! Đã kết nối với Google Sheets của bạn.`,
      };
    }
    return {
      success: false,
      message: res.message || 'Không thể kết nối với Apps Script URL.',
    };
  };

  // 11. Export Excel / CSV
  const handleExportCSV = () => {
    exportToCSVReport(chiBoThongKe, nhomThongKe, nhatKyList);
    showToast('Đã xuất báo cáo Excel/CSV thành công!', 'success');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100/70 flex flex-col selection:bg-red-700 selection:text-white text-slate-900">
      
      {/* Toast Notification */}
      {syncToast && (
        <div className="fixed top-4 right-4 z-50 transition-all transform ease-out animate-bounce no-print">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg border text-xs font-bold flex items-center gap-2 ${
              syncToast.type === 'success'
                ? 'bg-slate-900 text-emerald-300 border-emerald-500'
                : syncToast.type === 'error'
                ? 'bg-red-900 text-red-100 border-red-700'
                : 'bg-slate-900 text-slate-100 border-slate-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{syncToast.message}</span>
          </div>
        </div>
      )}

      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        gasConfig={gasConfig}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onExportCSV={handleExportCSV}
        onSyncGAS={handleSyncGAS}
        isSyncing={isSyncing}
        totalChiBo={chiBoList.length}
        totalHoSo={tongHop.tongDangVien}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        
        {/* TAB 1: DASHBOARD (TIẾN ĐỘ 3 NHÓM & CHI BỘ) */}
        {activeTab === 'dashboard' && (
          <Dashboard
            chiBoThongKeList={chiBoThongKe}
            nhomThongKeList={nhomThongKe}
            tongHop={tongHop}
            nhatKyList={nhatKyList}
            onOpenNewLog={handleOpenNewLog}
            onOpenEditChiBo={(cb) => setEditingChiBo(cb)}
            onDeleteNhatKy={handleDeleteDailyLog}
            onViewOfficialPhieu={(nk, cb) => {
              setSelectedOfficialLog(nk);
              setSelectedOfficialChiBo(cb || chiBoList.find((c) => c.id === nk.chiBoId) || null);
            }}
            onResetSampleData={handleResetSampleData}
            onViewChiBoHistory={(cbTk) => setViewingHistoryCb(cbTk)}
          />
        )}

        {/* TAB 2: DAILY DIGITIZATION LOGGING FORM */}
        {activeTab === 'form' && (
          <FormPhieu
            nhomList={nhomList}
            chiBoList={chiBoList}
            chiBoThongKeList={chiBoThongKe}
            nhomThongKeList={nhomThongKe}
            onSubmitLog={handleSubmitDailyLog}
            onViewDashboard={() => setActiveTab('dashboard')}
            initialNhomId={preSelectedNhomForLog}
            initialChiBoId={preSelectedChiBoForLog}
            gasConnected={gasConfig.isConnected && Boolean(gasConfig.webAppUrl)}
          />
        )}

        {/* TAB 3: CHI BO & QUOTA MANAGEMENT */}
        {activeTab === 'chibo' && (
          <ChiBoManagement
            chiBoList={chiBoList}
            nhomList={nhomList}
            onSaveChiBo={handleSaveChiBo}
            onDeleteChiBo={handleDeleteChiBo}
            onBulkImport={handleBulkImportChiBo}
            onResetDefault={() => {
              if (confirm('Khôi phục lại danh sách Chi bộ mẫu ban đầu?')) {
                setChiBoList(INITIAL_CHIBO_LIST);
                showToast('Đã khôi phục danh mục Chi bộ!', 'success');
              }
            }}
          />
        )}

        {/* TAB 4: 3 GROUPS PERSONNEL & ORGANIZATION */}
        {activeTab === 'nhom' && (
          <NhomManagement
            nhomList={nhomList}
            chiBoList={chiBoList}
            onSaveNhom={handleSaveNhom}
          />
        )}

        {/* TAB 5: PRINTABLE OFFICIAL SLIPS & A4 REPORTS */}
        {activeTab === 'official' && (
          <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-red-600" />
                  <span>Phiếu Kiểm Soát Quá Trình Số Hóa Hồ Sơ Đảng Viên (QĐ 545)</span>
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Chọn bất kỳ phiếu nhật ký nào dưới đây để xem bản in khổ A4 chuẩn thể thức văn bản Đảng và xuất PDF.
                </p>
              </div>

              <button
                onClick={() => {
                  if (nhatKyList.length > 0) {
                    setSelectedOfficialLog(nhatKyList[0]);
                    setSelectedOfficialChiBo(chiBoList.find((c) => c.id === nhatKyList[0].chiBoId) || null);
                  }
                }}
                disabled={nhatKyList.length === 0}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-2 shadow-xs disabled:opacity-50"
              >
                <span>Xem phiếu mới nhất</span>
              </button>
            </div>

            {/* List of Slips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nhatKyList.map((nk) => {
                const cb = chiBoList.find((c) => c.id === nk.chiBoId);
                return (
                  <div
                    key={nk.id}
                    onClick={() => {
                      setSelectedOfficialLog(nk);
                      setSelectedOfficialChiBo(cb || null);
                    }}
                    className="bg-white border border-slate-200 hover:border-blue-500 rounded-xl p-4 shadow-2xs cursor-pointer transition-all hover:shadow-md group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {nk.maPhieu}
                      </span>
                      <span className="text-xs font-bold text-slate-700">
                        {nk.ngaySoHoa}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {cb?.tenChiBo || nk.chiBoId}
                    </h4>

                    <div className="flex items-center justify-between mt-3 text-xs text-slate-600 border-t border-slate-100 pt-2">
                      <span>Cán bộ: <strong>{nk.canBoSoHoa}</strong></span>
                      <span className="font-bold text-emerald-700">+{nk.soHoSoHoanThanh} Hồ sơ</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="no-print bg-white border-t border-slate-200 py-4 px-4 sm:px-6 text-center text-xs text-slate-700">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-bold text-slate-800 tracking-wide">
            Hệ Thống Kiểm Soát Quá Trình Số Hóa Hồ Sơ Đảng Viên
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-600 font-medium">
            <span className="text-slate-700 font-semibold">
              Bản quyền <span className="text-blue-700 font-bold">Ngô Thị Thư</span>
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a 
              href="tel:0982596042" 
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Liên hệ: 0982596042</span>
            </a>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <OfficialFormModal
        nhatKy={selectedOfficialLog}
        chiBo={selectedOfficialChiBo}
        onClose={() => {
          setSelectedOfficialLog(null);
          setSelectedOfficialChiBo(null);
        }}
      />

      <GASIntegrationModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={gasConfig}
        onSaveConfig={(newCfg) => {
          setGasConfig(newCfg);
          showToast('Đã lưu cấu hình Google Apps Script!', 'success');
        }}
        onTestConnection={handleTestConnection}
      />

      <EditChiBoModal
        chiBo={editingChiBo}
        isOpen={Boolean(editingChiBo)}
        onClose={() => setEditingChiBo(null)}
        onSave={handleSaveChiBo}
      />

      <ChiBoHistoryModal
        cbThongKe={viewingHistoryCb}
        isOpen={Boolean(viewingHistoryCb)}
        onClose={() => setViewingHistoryCb(null)}
        onAddNewLogForThis={() => {
          if (viewingHistoryCb) {
            handleOpenNewLog(viewingHistoryCb.chiBo.nhomPhuTrachId, viewingHistoryCb.chiBo.id);
          }
        }}
        onViewOfficial={(nk) => {
          setSelectedOfficialLog(nk);
          setSelectedOfficialChiBo(viewingHistoryCb?.chiBo || null);
        }}
      />

    </div>
  );
}
