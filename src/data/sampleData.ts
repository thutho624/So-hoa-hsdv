import { NhomSoHoa, ChiBo, NhatKySoHoa } from '../types';

export const INITIAL_NHOM_LIST: NhomSoHoa[] = [
  {
    id: 'nhom-1',
    tenNhom: 'Nhóm 1',
    truongNhom: 'Đ/c Phạm Văn Hoản (Phụ trách trực tiếp)',
    thanhVien: ['Phạm Văn Hoản', 'Phạm Quang Văn', 'Phạm Thị Ngọc'],
    ghiChu: 'Phụ trách số hóa hồ sơ 07 Chi bộ/Đảng bộ (Hòa Liễu, Xuân Úc, Úc Gián, Phương Đôi, Quế Lâm, ĐB Cơ quan Đảng, THPT Nguyễn Huệ)',
    mauSac: 'blue'
  },
  {
    id: 'nhom-2',
    tenNhom: 'Nhóm 2',
    truongNhom: 'Đ/c Đào Thị Dung (Phụ trách trực tiếp)',
    thanhVien: ['Đào Thị Dung', 'Nguyễn Thị Tươi', 'Ngô Thị Loan'],
    ghiChu: 'Phụ trách số hóa hồ sơ 06 Chi bộ/Đảng bộ (Văn Hòa, Kim Đới 1, Kim Đới 2, Tam Kiệt, Thọ Xuân, ĐB UBND xã)',
    mauSac: 'emerald'
  },
  {
    id: 'nhom-3',
    tenNhom: 'Nhóm 3',
    truongNhom: 'Đ/c Đoàn Chiến Thắng (Phụ trách trực tiếp)',
    thanhVien: ['Đoàn Chiến Thắng', 'Lương Thị Nga', 'Vũ Long Vương'],
    ghiChu: 'Phụ trách số hóa hồ sơ 10 Chi bộ (Cầu Đen, Cẩm Hoàn, Cẩm La, Xuân La, Trà Phương, Cty MT, QTD Thuận Thiên, Núi Đối Plaza, Quân sự, BQL Dự án)',
    mauSac: 'amber'
  },
  {
    id: 'nhom-4',
    tenNhom: 'Nhóm 4 (Hướng dẫn tự số hóa)',
    truongNhom: 'Thư ký Tổ công tác số hóa (Tiếp nhận & Tổng hợp)',
    thanhVien: ['Thư ký Tổ công tác', 'Cán bộ đầu mối 11 đơn vị'],
    ghiChu: 'Hướng dẫn 11 Đảng bộ (08 trường học, TT GDNN-GDTX, TT Y tế, Công an xã) tự số hóa và gửi file về Thư ký tổ để tổng hợp',
    mauSac: 'purple'
  }
];

export const INITIAL_CHIBO_LIST: ChiBo[] = [
  // ===================== NHÓM 1 (7 ĐƠN VỊ - 340 ĐẢNG VIÊN) =====================
  {
    id: 'CB-01',
    tenChiBo: 'Chi bộ Hòa Liễu',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 49,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Hòa Liễu',
    diaDiemLuuTru: 'Tủ hồ sơ số 01 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 1 trực tiếp số hóa'
  },
  {
    id: 'CB-02',
    tenChiBo: 'Chi bộ Xuân Úc',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 92,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Xuân Úc',
    diaDiemLuuTru: 'Tủ hồ sơ số 01 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Chi bộ có số lượng hồ sơ lớn'
  },
  {
    id: 'CB-03',
    tenChiBo: 'Chi bộ Úc Gián',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 62,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Úc Gián',
    diaDiemLuuTru: 'Tủ hồ sơ số 01 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 1 trực tiếp số hóa'
  },
  {
    id: 'CB-04',
    tenChiBo: 'Chi bộ Phương Đôi',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 44,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Phương Đôi',
    diaDiemLuuTru: 'Tủ hồ sơ số 01 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 1 trực tiếp số hóa'
  },
  {
    id: 'CB-05',
    tenChiBo: 'Chi bộ Quế Lâm',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 39,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Quế Lâm',
    diaDiemLuuTru: 'Tủ hồ sơ số 01 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 1 trực tiếp số hóa'
  },
  {
    id: 'CB-06',
    tenChiBo: 'Đảng bộ cơ quan Đảng',
    loaiToChuc: 'Đảng bộ cơ sở',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 38,
    nguoiLienHeCapUy: 'Đ/c Phó Bí thư Đảng bộ CQ Đảng',
    diaDiemLuuTru: 'Tủ hồ sơ mật số 01 - Ban Tổ chức',
    ghiChu: 'Hồ sơ cán bộ diện Ban Thường vụ quản lý'
  },
  {
    id: 'CB-07',
    tenChiBo: 'Chi bộ THPT Nguyễn Huệ',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-1',
    tongSoDangVien: 16,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ THPT Nguyễn Huệ',
    diaDiemLuuTru: 'Tủ hồ sơ số 01',
    ghiChu: 'Phân công Nhóm 1 trực tiếp số hóa'
  },

  // ===================== NHÓM 2 (6 ĐƠN VỊ - 372 ĐẢNG VIÊN) =====================
  {
    id: 'CB-08',
    tenChiBo: 'Chi bộ Văn Hòa',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 92,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Văn Hòa',
    diaDiemLuuTru: 'Tủ hồ sơ số 02 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 2 trực tiếp số hóa'
  },
  {
    id: 'CB-09',
    tenChiBo: 'Chi bộ Kim Đới 1',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 29,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Kim Đới 1',
    diaDiemLuuTru: 'Tủ hồ sơ số 02 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 2 trực tiếp số hóa'
  },
  {
    id: 'CB-10',
    tenChiBo: 'Chi bộ Kim Đới 2',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 44,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Kim Đới 2',
    diaDiemLuuTru: 'Tủ hồ sơ số 02 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 2 trực tiếp số hóa'
  },
  {
    id: 'CB-11',
    tenChiBo: 'Chi bộ Tam Kiệt',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 50,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Tam Kiệt',
    diaDiemLuuTru: 'Tủ hồ sơ số 02 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 2 trực tiếp số hóa'
  },
  {
    id: 'CB-12',
    tenChiBo: 'Chi bộ Thọ Xuân',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 102,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Thọ Xuân',
    diaDiemLuuTru: 'Tủ hồ sơ số 02 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Chi bộ có số lượng đảng viên đông nhất'
  },
  {
    id: 'CB-13',
    tenChiBo: 'Đảng bộ UBND xã',
    loaiToChuc: 'Đảng bộ cơ sở',
    nhomPhuTrachId: 'nhom-2',
    tongSoDangVien: 55,
    nguoiLienHeCapUy: 'Đ/c Đảng ủy viên UBND xã',
    diaDiemLuuTru: 'Tủ hồ sơ số 02',
    ghiChu: 'Phân công Nhóm 2 trực tiếp số hóa'
  },

  // ===================== NHÓM 3 (10 ĐƠN VỊ - 467 ĐẢNG VIÊN) =====================
  {
    id: 'CB-14',
    tenChiBo: 'Chi bộ Cầu Đen',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 105,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Cầu Đen',
    diaDiemLuuTru: 'Tủ hồ sơ số 03 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Chi bộ lớn, phân công Nhóm 3 số hóa'
  },
  {
    id: 'CB-15',
    tenChiBo: 'Chi bộ Cẩm Hoàn',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 97,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Cẩm Hoàn',
    diaDiemLuuTru: 'Tủ hồ sơ số 03 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 3 trực tiếp số hóa'
  },
  {
    id: 'CB-16',
    tenChiBo: 'Chi bộ Cẩm La',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 63,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Cẩm La',
    diaDiemLuuTru: 'Tủ hồ sơ số 03 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 3 trực tiếp số hóa'
  },
  {
    id: 'CB-17',
    tenChiBo: 'Chi bộ Xuân La',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 63,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Xuân La',
    diaDiemLuuTru: 'Tủ hồ sơ số 03 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 3 trực tiếp số hóa'
  },
  {
    id: 'CB-18',
    tenChiBo: 'Chi bộ Trà Phương',
    loaiToChuc: 'Chi bộ cơ sở',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 97,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Trà Phương',
    diaDiemLuuTru: 'Tủ hồ sơ số 03 - Kho lưu trữ Cấp ủy',
    ghiChu: 'Phân công Nhóm 3 trực tiếp số hóa'
  },
  {
    id: 'CB-19',
    tenChiBo: 'Chi bộ Công ty TNHH Môi trường',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 4,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Cty MT',
    diaDiemLuuTru: 'Tủ hồ sơ số 03',
    ghiChu: 'Chi bộ doanh nghiệp'
  },
  {
    id: 'CB-20',
    tenChiBo: 'Chi bộ Quỹ tín dụng Thuận Thiên',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 5,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ QTD Thuận Thiên',
    diaDiemLuuTru: 'Tủ hồ sơ số 03',
    ghiChu: 'Chi bộ khối tài chính ngân hàng'
  },
  {
    id: 'CB-21',
    tenChiBo: 'Chi bộ Công ty Cổ phần Núi Đối Plaza',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 5,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ Núi Đối Plaza',
    diaDiemLuuTru: 'Tủ hồ sơ số 03',
    ghiChu: 'Chi bộ doanh nghiệp ngoài nhà nước'
  },
  {
    id: 'CB-22',
    tenChiBo: 'Chi bộ Quân sự',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 11,
    nguoiLienHeCapUy: 'Đ/c Chi ủy viên Quân sự',
    diaDiemLuuTru: 'Tủ hồ sơ mật số 03',
    ghiChu: 'Hồ sơ bảo mật lực lượng vũ trang'
  },
  {
    id: 'CB-23',
    tenChiBo: 'Chi bộ Ban quản lý Dự án',
    loaiToChuc: 'Chi bộ trực thuộc',
    nhomPhuTrachId: 'nhom-3',
    tongSoDangVien: 17,
    nguoiLienHeCapUy: 'Đ/c Bí thư Chi bộ BQL Dự án',
    diaDiemLuuTru: 'Tủ hồ sơ số 03',
    ghiChu: 'Phân công Nhóm 3 trực tiếp số hóa'
  },

  // ===================== NHÓM 4 (11 ĐẢNG BỘ TỰ SỐ HÓA & GỬI FILE TỔNG HỢP - 739 ĐẢNG VIÊN) =====================
  {
    id: 'CB-24',
    tenChiBo: 'Đảng bộ Công an xã',
    loaiToChuc: 'Đảng bộ cơ sở',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 48,
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy Công an xã',
    diaDiemLuuTru: 'Máy chủ cô lập Công an xã',
    ghiChu: 'Đơn vị tự số hóa theo quy chuẩn bảo mật ngành Công an và gửi file về Thư ký tổ'
  },
  {
    id: 'CB-25',
    tenChiBo: 'Đảng bộ trường Mầm non Núi Đối',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 76, // 22 + 29 + 25
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy MN Núi Đối',
    diaDiemLuuTru: 'Phòng Lưu trữ trường MN Núi Đối',
    ghiChu: 'Gồm 3 điểm trường (22 + 29 + 25 = 76 ĐV), đơn vị tự số hóa và gửi file'
  },
  {
    id: 'CB-26',
    tenChiBo: 'Đảng bộ trường Tiểu học Núi Đối',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 69, // 30 + 19 + 20
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy TH Núi Đối',
    diaDiemLuuTru: 'Phòng Lưu trữ trường TH Núi Đối',
    ghiChu: 'Gồm các tổ chuyên môn (30 + 19 + 20 = 69 ĐV), đơn vị tự số hóa'
  },
  {
    id: 'CB-27',
    tenChiBo: 'Đảng bộ trường THCS Núi Đối',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 68, // 30 + 22 + 16
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy THCS Núi Đối',
    diaDiemLuuTru: 'Phòng Lưu trữ trường THCS Núi Đối',
    ghiChu: 'Gồm các tổ khoa học (30 + 22 + 16 = 68 ĐV), đơn vị tự số hóa'
  },
  {
    id: 'CB-28',
    tenChiBo: 'Đảng bộ trường Mầm non Kiến Thụy',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 70, // 34 + 36
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy MN Kiến Thụy',
    diaDiemLuuTru: 'Phòng Lưu trữ trường MN Kiến Thụy',
    ghiChu: 'Gồm 2 phân hiệu (34 + 36 = 70 ĐV), đơn vị tự số hóa'
  },
  {
    id: 'CB-29',
    tenChiBo: 'Đảng bộ trường Tiểu học Kiến Thụy',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 73, // 37 + 36
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy TH Kiến Thụy',
    diaDiemLuuTru: 'Phòng Lưu trữ trường TH Kiến Thụy',
    ghiChu: 'Gồm 2 khu (37 + 36 = 73 ĐV), đơn vị tự số hóa'
  },
  {
    id: 'CB-30',
    tenChiBo: 'Đảng bộ trường THCS Kiến Thụy',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 46, // 26 + 20
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy THCS Kiến Thụy',
    diaDiemLuuTru: 'Phòng Lưu trữ trường THCS Kiến Thụy',
    ghiChu: 'Gồm các tổ bộ môn (26 + 20 = 46 ĐV), đơn vị tự số hóa'
  },
  {
    id: 'CB-31',
    tenChiBo: 'Đảng bộ Trung tâm GDNN-GDTX',
    loaiToChuc: 'Đảng bộ cơ sở',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 50,
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy TT GDNN-GDTX',
    diaDiemLuuTru: 'Phòng Văn thư TT GDNN-GDTX',
    ghiChu: 'Đơn vị tự số hóa và chuyển file về Thư ký tổ tổng hợp'
  },
  {
    id: 'CB-32',
    tenChiBo: 'Đảng bộ Trung tâm Y tế',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 102,
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy TT Y tế',
    diaDiemLuuTru: 'Phòng Lưu trữ TT Y tế',
    ghiChu: 'Đơn vị tự số hóa theo đợt và gửi file dữ liệu số'
  },
  {
    id: 'CB-33',
    tenChiBo: 'Đảng bộ trường THPT Kiến Thụy',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 81,
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy THPT Kiến Thụy',
    diaDiemLuuTru: 'Phòng Lưu trữ THPT Kiến Thụy',
    ghiChu: 'Đơn vị tự số hóa và chuyển file về Thư ký tổ'
  },
  {
    id: 'CB-34',
    tenChiBo: 'Đảng bộ Trường THPT Thụy Hương',
    loaiToChuc: 'Đảng bộ trường học/y tế',
    nhomPhuTrachId: 'nhom-4',
    tongSoDangVien: 56,
    nguoiLienHeCapUy: 'Đ/c Bí thư Đảng ủy THPT Thụy Hương',
    diaDiemLuuTru: 'Phòng Lưu trữ THPT Thụy Hương',
    ghiChu: 'Đơn vị tự số hóa và chuyển file về Thư ký tổ'
  }
];

export const INITIAL_NHATKY_LIST: NhatKySoHoa[] = [];


export const GOOGLE_APPS_SCRIPT_CODE = `// ====================================================================
// MÃ NGUỒN GOOGLE APPS SCRIPT (Code.gs)
// HỆ THỐNG KIỂM SOÁT TIẾN ĐỘ SỐ HÓA HỒ SƠ ĐẢNG VIÊN (VĂN BẢN MẬT)
// GỒM 3 NHÓM TRỰC TIẾP + NHÓM 4 (11 ĐẢNG BỘ TỰ SỐ HÓA) - QĐ 545
// ====================================================================

function doGet(e) {
  var action = e && e.parameter ? e.parameter.action : 'getData';
  
  if (action === 'getData') {
    return handleGetData();
  }
  
  return ContentService.createTextOutput(
    JSON.stringify({ success: true, message: "Google Apps Script Server Số Hóa Hồ Sơ Đảng Viên QĐ 545 đang chạy bình thường." })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  
  try {
    var rawData = e.postData.contents;
    var data = JSON.parse(rawData);
    var action = data.action || 'logNhatKy';

    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'logNhatKy') {
      // Ghi nhật ký số hóa hàng ngày
      var sheet = getOrCreateSheet(ss, "NhatKySoHoa", [
        "Timestamp", "MaPhieu", "NgaySoHoa", "NhomId", "ChiBoId", 
        "SoHoSoHoanThanh", "CanBoSoHoa", "CanBoKiemTra", "TinhTrangHoSo", "GhiChu"
      ]);

      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.maPhieu || "PKS-SH-" + new Date().getTime(),
        data.ngaySoHoa || "",
        data.nhomId || "",
        data.chiBoId || "",
        Number(data.soHoSoHoanThanh || 0),
        data.canBoSoHoa || "",
        data.canBoKiemTra || "",
        data.tinhTrangHoSo || "Đạt chuẩn",
        data.ghiChu || ""
      ]);

      return ContentService.createTextOutput(
        JSON.stringify({ success: true, message: "Đã lưu nhật ký số hóa vào Google Sheets thành công!" })
      ).setMimeType(ContentService.MimeType.JSON);
    } 
    else if (action === 'saveChiBoList') {
      // Cập nhật danh sách Chi bộ và chỉ tiêu Đảng viên
      var sheetCB = getOrCreateSheet(ss, "DanhSachChiBo", [
        "Id", "TenChiBo", "LoaiToChuc", "NhomPhuTrachId", "TongSoDangVien", "NguoiLienHe", "DiaDiemLuuTru", "GhiChu"
      ]);
      
      // Xóa dữ liệu cũ từ dòng 2
      if (sheetCB.getLastRow() > 1) {
        sheetCB.deleteRows(2, sheetCB.getLastRow() - 1);
      }

      if (data.chiBoList && Array.isArray(data.chiBoList)) {
        var rows = data.chiBoList.map(function(cb) {
          return [
            cb.id,
            cb.tenChiBo,
            cb.loaiToChuc || "Chi bộ cơ sở",
            cb.nhomPhuTrachId || "nhom-1",
            Number(cb.tongSoDangVien || 0),
            cb.nguoiLienHeCapUy || "",
            cb.diaDiemLuuTru || "",
            cb.ghiChu || ""
          ];
        });
        if (rows.length > 0) {
          sheetCB.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
        }
      }

      return ContentService.createTextOutput(
        JSON.stringify({ success: true, message: "Đã cập nhật danh mục Chi bộ lên Google Sheets!" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ success: false, message: "Action không hợp lệ" })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function handleGetData() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetNhatKy = ss.getSheetByName("NhatKySoHoa");
    var sheetChiBo = ss.getSheetByName("DanhSachChiBo");

    var nhatKyData = [];
    if (sheetNhatKy && sheetNhatKy.getLastRow() > 1) {
      var rows = sheetNhatKy.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) {
        var r = rows[i];
        nhatKyData.push({
          timestamp: r[0],
          maPhieu: r[1],
          ngaySoHoa: r[2] instanceof Date ? Utilities.formatDate(r[2], Session.getScriptTimeZone(), "yyyy-MM-dd") : String(r[2]),
          nhomId: r[3],
          chiBoId: r[4],
          soHoSoHoanThanh: Number(r[5] || 0),
          canBoSoHoa: r[6],
          canBoKiemTra: r[7],
          tinhTrangHoSo: r[8],
          ghiChu: r[9]
        });
      }
    }

    var chiBoData = [];
    if (sheetChiBo && sheetChiBo.getLastRow() > 1) {
      var cbRows = sheetChiBo.getDataRange().getValues();
      for (var j = 1; j < cbRows.length; j++) {
        var c = cbRows[j];
        chiBoData.push({
          id: String(c[0]),
          tenChiBo: String(c[1]),
          loaiToChuc: String(c[2]),
          nhomPhuTrachId: String(c[3]),
          tongSoDangVien: Number(c[4] || 0),
          nguoiLienHeCapUy: String(c[5] || ""),
          diaDiemLuuTru: String(c[6] || ""),
          ghiChu: String(c[7] || "")
        });
      }
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        success: true,
        nhatKyList: nhatKyData,
        chiBoList: chiBoData
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground("#991B1B").setFontColor("#FFFFFF").setFontWeight("bold");
  }
  return sheet;
}
`;
