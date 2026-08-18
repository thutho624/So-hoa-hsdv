import { 
  NhomSoHoa, 
  ChiBo, 
  NhatKySoHoa, 
  ChiBoThongKe, 
  NhomThongKe, 
  TongHopToanDan, 
  GASConfig 
} from '../types';
import { INITIAL_NHOM_LIST, INITIAL_CHIBO_LIST, INITIAL_NHATKY_LIST } from '../data/sampleData';

const STORAGE_KEYS = {
  NHOM_LIST: 'dang_sohoa_nhom_list_v3_exact',
  CHIBO_LIST: 'dang_sohoa_chibo_list_v3_exact',
  NHATKY_LIST: 'dang_sohoa_nhatky_list_v4_zero',
  GAS_CONFIG: 'dang_sohoa_gas_config_v3'
};

// 1. Get and Save Nhom List
export function getStoredNhomList(): NhomSoHoa[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NHOM_LIST);
    if (!raw) return INITIAL_NHOM_LIST;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length >= 4 ? parsed : INITIAL_NHOM_LIST;
  } catch {
    return INITIAL_NHOM_LIST;
  }
}

export function saveNhomList(list: NhomSoHoa[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NHOM_LIST, JSON.stringify(list));
  } catch (e) {
    console.error('Lỗi khi lưu danh sách nhóm:', e);
  }
}

// 2. Get and Save Chi Bo List
export function getStoredChiBoList(): ChiBo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CHIBO_LIST);
    if (!raw) return INITIAL_CHIBO_LIST;
    const parsed = JSON.parse(raw);
    // If it has old placeholder names like "Chi bộ A", refresh to the real 34 Chi bo list
    if (Array.isArray(parsed) && parsed.length >= 30 && !parsed.some(c => c.tenChiBo.includes('Chi bộ A'))) {
      return parsed;
    }
    return INITIAL_CHIBO_LIST;
  } catch {
    return INITIAL_CHIBO_LIST;
  }
}

export function saveChiBoList(list: ChiBo[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CHIBO_LIST, JSON.stringify(list));
  } catch (e) {
    console.error('Lỗi khi lưu danh sách chi bộ:', e);
  }
}

// 3. Get and Save Nhat Ky List
export function getStoredNhatKyList(): NhatKySoHoa[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NHATKY_LIST);
    if (!raw) return INITIAL_NHATKY_LIST;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_NHATKY_LIST;
  } catch {
    return INITIAL_NHATKY_LIST;
  }
}

export function saveNhatKyList(list: NhatKySoHoa[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.NHATKY_LIST, JSON.stringify(list));
  } catch (e) {
    console.error('Lỗi khi lưu nhật ký số hóa:', e);
  }
}

// 4. GAS Config
export function getStoredGASConfig(): GASConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAS_CONFIG);
    if (!raw) {
      return {
        webAppUrl: '',
        isConnected: false,
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      webAppUrl: '',
      isConnected: false,
    };
  }
}

export function saveGASConfig(cfg: GASConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.GAS_CONFIG, JSON.stringify(cfg));
  } catch (e) {
    console.error('Lỗi khi lưu cấu hình GAS:', e);
  }
}

// 5. Calculate Comprehensive Statistics
export function calculateAllStatistics(
  chiBoList: ChiBo[],
  nhatKyList: NhatKySoHoa[],
  nhomList: NhomSoHoa[]
): {
  chiBoThongKe: ChiBoThongKe[];
  nhomThongKe: NhomThongKe[];
  tongHop: TongHopToanDan;
} {
  const todayStr = new Date().toISOString().split('T')[0];

  // Map each chi bo statistics
  const chiBoThongKe: ChiBoThongKe[] = chiBoList.map((cb) => {
    const logsOfCb = nhatKyList.filter((nk) => nk.chiBoId === cb.id);
    const daSoHoa = logsOfCb.reduce((sum, item) => sum + (Number(item.soHoSoHoanThanh) || 0), 0);
    const conLai = Math.max(0, cb.tongSoDangVien - daSoHoa);
    const tyLe = cb.tongSoDangVien > 0 
      ? Math.min(100, Math.round((daSoHoa / cb.tongSoDangVien) * 1000) / 10) 
      : 0;

    let trangThai: ChiBoThongKe['trangThai'] = 'Chưa bắt đầu';
    if (daSoHoa === 0) {
      trangThai = 'Chưa bắt đầu';
    } else if (daSoHoa >= cb.tongSoDangVien) {
      trangThai = daSoHoa > cb.tongSoDangVien ? 'Vượt chỉ tiêu' : 'Hoàn thành';
    } else {
      trangThai = 'Đang số hóa';
    }

    const sortedLogs = [...logsOfCb].sort(
      (a, b) => new Date(b.ngaySoHoa).getTime() - new Date(a.ngaySoHoa).getTime()
    );

    return {
      chiBo: cb,
      daSoHoa,
      conLai,
      tyLeHoanThanh: tyLe,
      trangThai,
      soLanNhap: logsOfCb.length,
      lanCapNhatCuoi: sortedLogs[0]?.ngaySoHoa,
      lichSuNhatKy: sortedLogs,
    };
  });

  // Calculate Nhom statistics
  const nhomThongKe: NhomThongKe[] = nhomList.map((nhom) => {
    const cbOfNhom = chiBoThongKe.filter((c) => c.chiBo.nhomPhuTrachId === nhom.id);
    const tongDangVienNhom = cbOfNhom.reduce((sum, c) => sum + c.chiBo.tongSoDangVien, 0);
    const tongDaSoHoaNhom = cbOfNhom.reduce((sum, c) => sum + c.daSoHoa, 0);
    const tongConLaiNhom = Math.max(0, tongDangVienNhom - tongDaSoHoaNhom);
    const tyLeHoanThanhNhom = tongDangVienNhom > 0 
      ? Math.min(100, Math.round((tongDaSoHoaNhom / tongDangVienNhom) * 1000) / 10) 
      : 0;

    // Today's logs for this group
    const logsToday = nhatKyList.filter(
      (nk) => nk.nhomId === nhom.id && nk.ngaySoHoa === todayStr
    );
    const soHoSoHomNay = logsToday.reduce((s, i) => s + (Number(i.soHoSoHoanThanh) || 0), 0);

    const soChiBoHoanThanh = cbOfNhom.filter(
      (c) => c.trangThai === 'Hoàn thành' || c.trangThai === 'Vượt chỉ tiêu'
    ).length;

    return {
      nhom,
      danhSachChiBo: cbOfNhom,
      tongDangVienNhom,
      tongDaSoHoaNhom,
      tongConLaiNhom,
      tyLeHoanThanhNhom,
      soHoSoHomNay,
      soChiBoHoanThanh,
      tongSoChiBo: cbOfNhom.length,
    };
  });

  // Calculate Overall statistics
  const tongDangVien = chiBoList.reduce((sum, c) => sum + Number(c.tongSoDangVien || 0), 0);
  const tongDaSoHoa = chiBoThongKe.reduce((sum, c) => sum + c.daSoHoa, 0);
  const tongConLai = Math.max(0, tongDangVien - tongDaSoHoa);
  const tyLeChung = tongDangVien > 0 
    ? Math.min(100, Math.round((tongDaSoHoa / tongDangVien) * 1000) / 10) 
    : 0;

  const tongChiBoHoanThanh = chiBoThongKe.filter(
    (c) => c.trangThai === 'Hoàn thành' || c.trangThai === 'Vượt chỉ tiêu'
  ).length;

  const logsTodayAll = nhatKyList.filter((nk) => nk.ngaySoHoa === todayStr);
  const soHoSoHomNay = logsTodayAll.reduce((s, i) => s + (Number(i.soHoSoHoanThanh) || 0), 0);

  const tongHop: TongHopToanDan = {
    tongDangVien,
    tongDaSoHoa,
    tongConLai,
    tyLeChung,
    tongSoChiBo: chiBoList.length,
    tongChiBoHoanThanh,
    soHoSoHomNay,
    tongSoNhatKy: nhatKyList.length,
  };

  return { chiBoThongKe, nhomThongKe, tongHop };
}

// 6. Sync Post to Google Apps Script
export async function syncPostNhatKyToGAS(
  nhatKy: NhatKySoHoa,
  webAppUrl: string
): Promise<{ success: boolean; message?: string }> {
  if (!webAppUrl) return { success: false, message: 'Chưa cấu hình URL Google Apps Script' };

  try {
    const payload = {
      action: 'logNhatKy',
      ...nhatKy,
    };

    await fetch(webAppUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return {
      success: true,
      message: 'Đã gửi nhật ký số hóa lên Google Sheets!',
    };
  } catch (error: any) {
    return {
      success: false,
      message: `Lỗi kết nối GAS: ${error.message || error}`,
    };
  }
}

export async function syncPostChiBoListToGAS(
  chiBoList: ChiBo[],
  webAppUrl: string
): Promise<{ success: boolean; message?: string }> {
  if (!webAppUrl) return { success: false, message: 'Chưa cấu hình URL' };

  try {
    const payload = {
      action: 'saveChiBoList',
      chiBoList,
    };

    await fetch(webAppUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return {
      success: true,
      message: 'Đã cập nhật danh mục Chi bộ lên Google Sheets!',
    };
  } catch (error: any) {
    return {
      success: false,
      message: `Lỗi gửi danh mục: ${error.message || error}`,
    };
  }
}

// 7. Fetch From GAS
export async function fetchFullDataFromGAS(webAppUrl: string): Promise<{
  success: boolean;
  nhatKyList?: NhatKySoHoa[];
  chiBoList?: ChiBo[];
  message?: string;
}> {
  if (!webAppUrl) return { success: false, message: 'Chưa có URL Web App' };

  try {
    const url = new URL(webAppUrl);
    url.searchParams.set('action', 'getData');
    url.searchParams.set('t', Date.now().toString());

    const response = await fetch(url.toString(), {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return {
      success: true,
      nhatKyList: data.nhatKyList || [],
      chiBoList: data.chiBoList || [],
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Không thể lấy dữ liệu từ Google Apps Script',
    };
  }
}

// Helper for group display name
export function getNhomLabel(id: string): string {
  switch (id) {
    case 'nhom-1':
      return 'Nhóm 1 (Đ/c Hoản, Văn, Ngọc)';
    case 'nhom-2':
      return 'Nhóm 2 (Đ/c Dung, Tươi, Loan)';
    case 'nhom-3':
      return 'Nhóm 3 (Đ/c Thắng, Nga, Vương)';
    case 'nhom-4':
      return 'Nhóm 4 (11 ĐB Tự số hóa & Thư ký tổng hợp)';
    default:
      return id;
  }
}

// 8. Export CSV for Excel / Google Sheets
export function exportToCSVReport(
  chiBoThongKeList: ChiBoThongKe[],
  nhomThongKeList: NhomThongKe[],
  nhatKyList: NhatKySoHoa[]
): void {
  let csv = '\uFEFF'; // UTF-8 BOM

  csv += 'BÁO CÁO TIẾN ĐỘ SỐ HÓA HỒ SƠ ĐẢNG VIÊN (VĂN BẢN MẬT) THEO QĐ 545\n';
  csv += `Ngày xuất báo cáo: ${new Date().toLocaleDateString('vi-VN')} ${new Date().toLocaleTimeString('vi-VN')}\n\n`;

  // 1. Nhóm
  csv += '--- BẢNG TIẾN ĐỘ THEO CÁC NHÓM SỐ HÓA ---\n';
  csv += 'Nhóm,Tổ trưởng phụ trách,Tổng chỉ tiêu Đảng viên,Đã số hóa,Còn lại,Tỷ lệ hoàn thành (%),Số Chi bộ hoàn thành,Tổng số Chi bộ\n';
  nhomThongKeList.forEach((n) => {
    csv += `"${n.nhom.tenNhom}","${n.nhom.truongNhom}",${n.tongDangVienNhom},${n.tongDaSoHoaNhom},${n.tongConLaiNhom},${n.tyLeHoanThanhNhom}%,${n.soChiBoHoanThanh},${n.tongSoChiBo}\n`;
  });
  csv += '\n';

  // 2. Chi bộ
  csv += '--- BẢNG TIẾN ĐỘ CHI TIẾT TỪNG CHI BỘ / ĐẢNG BỘ ---\n';
  csv += 'Mã CB,Tên Chi bộ / Đảng bộ,Loại tổ chức,Nhóm phụ trách,Chỉ tiêu Đảng viên,Đã số hóa,Còn lại,Tỷ lệ (%),Trạng thái,Lần cập nhật cuối\n';
  chiBoThongKeList.forEach((c) => {
    const nhomName = c.chiBo.nhomPhuTrachId === 'nhom-1' 
      ? 'Nhóm 1' 
      : c.chiBo.nhomPhuTrachId === 'nhom-2' 
      ? 'Nhóm 2' 
      : c.chiBo.nhomPhuTrachId === 'nhom-3'
      ? 'Nhóm 3'
      : 'Nhóm 4 (Tự số hóa)';
    csv += `"${c.chiBo.id}","${c.chiBo.tenChiBo}","${c.chiBo.loaiToChuc}","${nhomName}",${c.chiBo.tongSoDangVien},${c.daSoHoa},${c.conLai},${c.tyLeHoanThanh}%,"${c.trangThai}","${c.lanCapNhatCuoi || 'Chưa cập nhật'}"\n`;
  });
  csv += '\n';

  // 3. Nhật ký chi tiết
  csv += '--- NHẬT KÝ SỐ HÓA HÀNG NGÀY ---\n';
  csv += 'Mã phiếu,Ngày số hóa,Nhóm,Chi bộ,Số HS hoàn thành,Cán bộ số hóa,Cán bộ kiểm tra,Tình trạng hồ sơ,Ghi chú\n';
  nhatKyList.forEach((nk) => {
    const chiBoObj = chiBoThongKeList.find((c) => c.chiBo.id === nk.chiBoId);
    const cbName = chiBoObj ? chiBoObj.chiBo.tenChiBo : nk.chiBoId;
    const nhomName = nk.nhomId === 'nhom-1' 
      ? 'Nhóm 1' 
      : nk.nhomId === 'nhom-2' 
      ? 'Nhóm 2' 
      : nk.nhomId === 'nhom-3'
      ? 'Nhóm 3'
      : 'Nhóm 4 (Tự số hóa)';
    csv += `"${nk.maPhieu}","${nk.ngaySoHoa}","${nhomName}","${cbName}",${nk.soHoSoHoanThanh},"${nk.canBoSoHoa}","${nk.canBoKiemTra}","${nk.tinhTrangHoSo}","${nk.ghiChu || ''}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `TienDo_SoHoa_HoSoDangVien_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
