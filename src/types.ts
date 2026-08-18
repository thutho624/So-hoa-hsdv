export type NhomId = 'nhom-1' | 'nhom-2' | 'nhom-3' | 'nhom-4';

export type TinhTrangHoSo = 
  | 'Đạt chuẩn bảo mật & lưu trữ' 
  | 'Hồ sơ đầy đủ, scan rõ nét'
  | 'Thiếu phiếu đảng viên/bổ sung' 
  | 'Hồ sơ ố vàng, cần bảo quản đặc biệt' 
  | 'Đơn vị tự số hóa gửi file hoàn chỉnh'
  | 'Cần thẩm tra lại thông tin';

export interface NhomSoHoa {
  id: NhomId;
  tenNhom: string; // 'Nhóm 1', 'Nhóm 2', 'Nhóm 3', 'Nhóm 4'
  truongNhom: string;
  thanhVien: string[];
  ghiChu?: string;
  mauSac?: string; // color code for UI
}

export interface ChiBo {
  id: string; // e.g. 'CB-01'
  tenChiBo: string; // e.g. 'Chi bộ Hòa Liễu', 'Đảng bộ Công an xã'...
  loaiToChuc: 'Chi bộ trực thuộc' | 'Chi bộ cơ sở' | 'Đảng bộ bộ phận' | 'Đảng bộ cơ sở' | 'Đảng bộ trường học/y tế';
  nhomPhuTrachId: NhomId;
  tongSoDangVien: number; // Chỉ tiêu số lượng hồ sơ cần số hóa
  nguoiLienHeCapUy?: string;
  soDienThoai?: string;
  diaDiemLuuTru?: string;
  ghiChu?: string;
}

export interface NhatKySoHoa {
  id: string; // e.g. 'NK-1723901234'
  maPhieu: string; // e.g. 'PKS-SH-001'
  ngaySoHoa: string; // YYYY-MM-DD
  nhomId: NhomId;
  chiBoId: string;
  soHoSoHoanThanh: number; // Số lượng hồ sơ số hóa xong trong ngày/phiếu này
  canBoSoHoa: string; // Cán bộ trực tiếp scan / bóc tách / tiếp nhận
  canBoKiemTra: string; // Cán bộ kiểm tra, đối chiếu hồ sơ gốc
  tinhTrangHoSo: TinhTrangHoSo;
  ghiChu?: string;
  timestamp: string;
}

export interface ChiBoThongKe {
  chiBo: ChiBo;
  daSoHoa: number; // Tổng số hồ sơ đã số hóa lũy kế
  conLai: number; // tongSoDangVien - daSoHoa (>= 0)
  tyLeHoanThanh: number; // 0 - 100%
  trangThai: 'Chưa bắt đầu' | 'Đang số hóa' | 'Hoàn thành' | 'Vượt chỉ tiêu';
  soLanNhap: number;
  lanCapNhatCuoi?: string;
  lichSuNhatKy: NhatKySoHoa[];
}

export interface NhomThongKe {
  nhom: NhomSoHoa;
  danhSachChiBo: ChiBoThongKe[];
  tongDangVienNhom: number;
  tongDaSoHoaNhom: number;
  tongConLaiNhom: number;
  tyLeHoanThanhNhom: number; // 0 - 100%
  soHoSoHomNay: number;
  soChiBoHoanThanh: number;
  tongSoChiBo: number;
}

export interface TongHopToanDan {
  tongDangVien: number;
  tongDaSoHoa: number;
  tongConLai: number;
  tyLeChung: number;
  tongSoChiBo: number;
  tongChiBoHoanThanh: number;
  soHoSoHomNay: number;
  tongSoNhatKy: number;
}

export interface GASConfig {
  webAppUrl: string;
  sheetName?: string;
  lastSynced?: string;
  isConnected: boolean;
}

export interface FilterState {
  search: string;
  nhomId: string;
  trangThai: string;
  loaiToChuc: string;
  sortBy: 'tenChiBo' | 'tongSoDangVien' | 'daSoHoa' | 'tyLeHoanThanh' | 'lanCapNhatCuoi';
  sortOrder: 'asc' | 'desc';
}
