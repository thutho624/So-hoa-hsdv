import React from 'react';
import { X, Printer, Shield, CheckCircle2, Lock, FileCheck } from 'lucide-react';
import { NhatKySoHoa, ChiBo, NhomId } from '../types';

interface OfficialFormModalProps {
  nhatKy: NhatKySoHoa | null;
  chiBo: ChiBo | null;
  onClose: () => void;
}

export const OfficialFormModal: React.FC<OfficialFormModalProps> = ({
  nhatKy,
  chiBo,
  onClose,
}) => {
  if (!nhatKy) return null;

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(nhatKy.ngaySoHoa).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const nhomLabel = nhatKy.nhomId === 'nhom-1' 
    ? 'Nhóm 1' 
    : nhatKy.nhomId === 'nhom-2' 
    ? 'Nhóm 2' 
    : nhatKy.nhomId === 'nhom-3' 
    ? 'Nhóm 3' 
    : 'Nhóm 4 (Tự số hóa)';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col my-4 max-h-[95vh] animate-scaleUp">
        
        {/* Top Control Header - Hidden during print */}
        <div className="no-print p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-sm font-bold">Phiếu Kiểm Soát Số Hóa Hồ Sơ Đảng Viên (Mật)</h3>
              <p className="text-[11px] font-mono text-slate-300">
                Mã phiếu: {nhatKy.maPhieu} • Theo Quyết định 545
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>In Phiếu (Khổ A4)</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Formal Document Area (A4 Standard Format) */}
        <div className="printable-area p-8 sm:p-12 overflow-y-auto flex-1 bg-white text-slate-900 font-serif leading-relaxed text-sm">
          
          {/* Header 2 Columns */}
          <div className="grid grid-cols-2 gap-4 pb-4 border-b-2 border-slate-900">
            <div className="text-center space-y-0.5">
              <p className="font-bold text-xs uppercase tracking-tight text-slate-900">
                ĐẢNG BỘ KHỐI CƠ QUAN
              </p>
              <p className="font-bold text-xs uppercase tracking-tight text-slate-900">
                TỔ CÔNG TÁC SỐ HÓA HỒ SƠ
              </p>
              <p className="text-[11px] font-sans font-bold text-slate-700">
                Đơn vị: <strong>{nhomLabel}</strong>
              </p>
              <div className="w-20 h-0.5 bg-slate-900 mx-auto mt-1" />
            </div>

            <div className="text-center space-y-0.5">
              <p className="font-bold text-xs uppercase tracking-tight text-slate-900">
                ĐẢNG CỘNG SẢN VIỆT NAM
              </p>
              <p className="text-xs italic text-slate-700">
                Ngày {new Date(nhatKy.ngaySoHoa).getDate()} tháng {new Date(nhatKy.ngaySoHoa).getMonth() + 1} năm {new Date(nhatKy.ngaySoHoa).getFullYear()}
              </p>
              <p className="font-sans text-[11px] font-bold text-red-700 uppercase tracking-widest mt-1">
                ● TÀI LIỆU MẬT ●
              </p>
            </div>
          </div>

          {/* Slip Title */}
          <div className="text-center my-6 space-y-1">
            <h2 className="text-base sm:text-lg font-bold uppercase tracking-wider text-slate-950">
              PHIẾU KIỂM SOÁT QUÁ TRÌNH SỐ HÓA HỒ SƠ ĐẢNG VIÊN
            </h2>
            <p className="text-xs italic text-slate-700">
              (Thực hiện theo Quy chế quản lý hồ sơ và Quyết định số 545-QĐ/TU)
            </p>
            <p className="font-mono text-xs font-bold text-blue-900 mt-1">
              Số: {nhatKy.maPhieu}
            </p>
          </div>

          {/* General Information Table */}
          <div className="space-y-4 font-sans text-xs">
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <span className="font-bold text-slate-700">Chi bộ / Đảng bộ:</span>{' '}
                <span className="font-bold text-slate-950">{chiBo?.tenChiBo || nhatKy.chiBoId}</span>
              </div>
              <div>
                <span className="font-bold text-slate-700">Nhóm thực hiện:</span>{' '}
                <span className="font-bold text-slate-950">{nhomLabel}</span>
              </div>
              <div>
                <span className="font-bold text-slate-700">Ngày số hóa:</span>{' '}
                <span className="font-semibold text-slate-950">{formattedDate}</span>
              </div>
              <div>
                <span className="font-bold text-slate-700">Độ mật tài liệu:</span>{' '}
                <span className="font-bold text-red-700">Mật (Bảo vệ theo quy định)</span>
              </div>
            </div>

            {/* Detailed Table */}
            <table className="w-full border-collapse border border-slate-400 text-xs my-4">
              <thead>
                <tr className="bg-slate-200 text-slate-900 text-center font-bold">
                  <th className="border border-slate-400 p-2 w-10">STT</th>
                  <th className="border border-slate-400 p-2 text-left">Nội dung / Hạng mục kiểm soát</th>
                  <th className="border border-slate-400 p-2 w-32">Kết quả thực hiện</th>
                  <th className="border border-slate-400 p-2 w-36">Ghi chú đối chiếu</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-400 p-2 text-center font-bold">1</td>
                  <td className="border border-slate-400 p-2 font-semibold">
                    Số lượng hồ sơ Đảng viên đã số hóa xong trong đợt
                  </td>
                  <td className="border border-slate-400 p-2 text-center font-mono font-bold text-emerald-800 bg-emerald-50">
                    {nhatKy.soHoSoHoanThanh} Hồ sơ
                  </td>
                  <td className="border border-slate-400 p-2 italic text-slate-600">
                    Quét scan định dạng PDF/A, độ phân giải ≥ 300dpi
                  </td>
                </tr>

                <tr>
                  <td className="border border-slate-400 p-2 text-center font-bold">2</td>
                  <td className="border border-slate-400 p-2 font-semibold">
                    Tình trạng bảo quản hồ sơ gốc & Tính đầy đủ
                  </td>
                  <td className="border border-slate-400 p-2 text-center font-bold text-slate-800">
                    {nhatKy.tinhTrangHoSo}
                  </td>
                  <td className="border border-slate-400 p-2 text-slate-700">
                    Đã kiểm tra túi đựng hồ sơ và bìa lưu trữ
                  </td>
                </tr>

                <tr>
                  <td className="border border-slate-400 p-2 text-center font-bold">3</td>
                  <td className="border border-slate-400 p-2 font-semibold">
                    Kiểm tra an toàn thông tin & Mã hóa file số
                  </td>
                  <td className="border border-slate-400 p-2 text-center font-bold text-blue-800">
                    Đạt chuẩn an toàn
                  </td>
                  <td className="border border-slate-400 p-2 text-slate-700">
                    Lưu trữ trên hệ thống máy chủ cô lập nội bộ
                  </td>
                </tr>

                <tr>
                  <td className="border border-slate-400 p-2 text-center font-bold">4</td>
                  <td className="border border-slate-400 p-2 font-semibold">
                    Ghi chú cụ thể của Tổ công tác
                  </td>
                  <td colSpan={2} className="border border-slate-400 p-2 italic text-slate-800">
                    {nhatKy.ghiChu || 'Đã hoàn tất bóc tách, scan và đối chiếu từng trang hồ sơ gốc đúng quy trình.'}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Commitment Note */}
            <p className="italic text-slate-700 text-[11px] leading-relaxed pt-2">
              * Cán bộ số hóa và Cán bộ kiểm tra cam kết thực hiện đúng quy định về bảo vệ bí mật nhà nước trong công tác xây dựng Đảng, không sao chép, tán phát tài liệu ra ngoài môi trường cho phép.
            </p>

            {/* Signatures */}
            <div className="grid grid-cols-2 gap-8 pt-8 text-center font-serif">
              <div>
                <p className="font-bold uppercase text-xs text-slate-900">
                  CÁN BỘ TRỰC TIẾP SỐ HÓA
                </p>
                <p className="text-[11px] italic text-slate-600">(Ký và ghi rõ họ tên)</p>
                <div className="h-16 flex items-end justify-center font-bold font-sans text-xs text-slate-950">
                  {nhatKy.canBoSoHoa}
                </div>
              </div>

              <div>
                <p className="font-bold uppercase text-xs text-slate-900">
                  TỔ TRƯỞNG / CÁN BỘ KIỂM TRA
                </p>
                <p className="text-[11px] italic text-slate-600">(Ký và ghi rõ họ tên)</p>
                <div className="h-16 flex items-end justify-center font-bold font-sans text-xs text-slate-950">
                  {nhatKy.canBoKiemTra}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
