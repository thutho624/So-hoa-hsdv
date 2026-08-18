import React, { useState } from 'react';
import { 
  X, 
  Database, 
  ExternalLink, 
  Copy, 
  Check, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles,
  Lock,
  Code2
} from 'lucide-react';
import { GASConfig } from '../types';
import { GOOGLE_APPS_SCRIPT_CODE } from '../data/sampleData';

interface GASIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GASConfig;
  onSaveConfig: (newConfig: GASConfig) => void;
  onTestConnection: (url: string) => Promise<{ success: boolean; message: string }>;
}

export const GASIntegrationModal: React.FC<GASIntegrationModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onTestConnection,
}) => {
  const [webAppUrl, setWebAppUrl] = useState(config.webAppUrl || '');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'setup' | 'code'>('setup');

  if (!isOpen) return null;

  const handleTest = async () => {
    if (!webAppUrl.trim()) {
      setTestResult({
        success: false,
        message: 'Vui lòng nhập Web App URL trước khi kiểm tra.',
      });
      return;
    }

    setTesting(true);
    setTestResult(null);
    try {
      const res = await onTestConnection(webAppUrl.trim());
      setTestResult(res);
    } catch (e: any) {
      setTestResult({
        success: false,
        message: e.message || 'Lỗi kiểm tra kết nối',
      });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = () => {
    onSaveConfig({
      webAppUrl: webAppUrl.trim(),
      isConnected: Boolean(webAppUrl.trim()),
      lastSynced: new Date().toISOString(),
    });
    onClose();
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col my-8 max-h-[90vh] animate-scaleUp">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold tracking-wide">
                Cấu Hình Đồng Bộ Google Sheets & Google Apps Script
              </h3>
              <p className="text-[11px] text-slate-300">
                Lưu trữ dữ liệu số hóa 3 nhóm và danh mục Chi bộ tập trung trên đám mây
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-2">
          <button
            onClick={() => setActiveSubTab('setup')}
            className={`pb-2.5 px-4 text-xs font-bold transition-all border-b-2 ${
              activeSubTab === 'setup'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            1. Kết Nối Web App URL
          </button>
          <button
            onClick={() => setActiveSubTab('code')}
            className={`pb-2.5 px-4 text-xs font-bold transition-all border-b-2 ${
              activeSubTab === 'code'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            2. Xem Mã Nguồn Apps Script (Code.gs)
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          
          {activeSubTab === 'setup' && (
            <div className="space-y-4">
              
              {/* Instructions Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs">Các bước triển khai 2 phút:</h4>
                <ol className="list-decimal list-inside space-y-1 text-slate-700 leading-relaxed text-[11px]">
                  <li>Mở bảng tính Google Sheets của bạn trên Google Drive.</li>
                  <li>Vào menu <strong>Tiện ích mở rộng (Extensions)</strong> &gt; <strong>Apps Script</strong>.</li>
                  <li>Dán mã từ tab "Xem Mã Nguồn Apps Script" vào file <code>Code.gs</code>.</li>
                  <li>Nhấn nút <strong>Triển khai (Deploy)</strong> &gt; <strong>Tùy chọn triển khai mới (New deployment)</strong>.</li>
                  <li>Chọn loại: <strong>Ứng dụng web (Web app)</strong>, quyền truy cập: <strong>Bất kỳ ai (Anyone)</strong>.</li>
                  <li>Sao chép <strong>URL Ứng dụng web</strong> và dán vào ô bên dưới.</li>
                </ol>
              </div>

              {/* URL Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Google Apps Script Web App URL (*)
                </label>
                <input
                  type="url"
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={webAppUrl}
                  onChange={(e) => setWebAppUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Test Result */}
              {testResult && (
                <div
                  className={`p-3 rounded-xl border flex items-center gap-2 text-xs font-bold ${
                    testResult.success
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-red-50 text-red-800 border-red-200'
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                  <span>{testResult.message}</span>
                </div>
              )}

              {/* Test Connection Button */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleTest}
                  disabled={testing || !webAppUrl.trim()}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all disabled:opacity-50 inline-flex items-center gap-1.5"
                >
                  <span>{testing ? 'Đang kiểm tra kết nối...' : 'Kiểm tra kết nối Web App'}</span>
                </button>
              </div>

            </div>
          )}

          {activeSubTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700 text-xs">
                  Mã nguồn <code>Code.gs</code> cho 2 trang tính: <code>NhatKySoHoa</code> &amp; <code>DanhSachChiBo</code>
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors inline-flex items-center gap-1.5"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Đã sao chép!' : 'Sao chép mã'}</span>
                </button>
              </div>

              <pre className="bg-slate-950 text-slate-200 p-4 rounded-xl text-[11px] font-mono overflow-x-auto max-h-72 border border-slate-800 leading-relaxed">
                <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
              </pre>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-xl"
          >
            Đóng
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs"
          >
            Lưu Cấu Hình
          </button>
        </div>

      </div>
    </div>
  );
};
