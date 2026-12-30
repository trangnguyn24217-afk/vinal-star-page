/**
 * NHẬN BIỂU MẪU TỪ WEB VINAL AUTO VỀ GOOGLE SHEET
 * Dán toàn bộ tệp này vào: Google Sheet > Tiện ích mở rộng > Apps Script.
 * Các bước chi tiết: xem HUONG-DAN-DIEN-THONG-TIN.md
 */

// Đặt một chuỗi bí mật tự nghĩ ra (từ 16 ký tự), rồi điền y hệt vào FORM_WEBHOOK_SECRET của web.
var MA_BI_MAT = '';

// Email nhận báo tin khi có khách mới. Để '' nếu không cần.
var EMAIL_BAO_TIN = '';

var TEN_TRANG_TINH = 'Khách từ web';
var TIEU_DE = ['Thời gian', 'Loại', 'Họ tên', 'Số điện thoại', 'Tỉnh thành', 'Nội dung', 'Đồng ý lúc', 'Trạng thái', 'Người phụ trách'];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (!MA_BI_MAT || data.secret !== MA_BI_MAT) {
      return traLoi({ ok: false, code: 'SAI_MA_BI_MAT' });
    }

    var khoa = LockService.getScriptLock();
    khoa.waitLock(10000);
    try {
      var trang = layTrangTinh();
      trang.appendRow([
        new Date(),
        data.formType === 'dealer' ? 'Đại lý' : 'Liên hệ',
        chuAnToan(data.fullName),
        chuAnToan(data.phone, true),
        chuAnToan(data.province),
        chuAnToan(data.message),
        data.consentGivenAt ? new Date(data.consentGivenAt) : '',
        'Mới',
        '',
      ]);
    } finally {
      khoa.releaseLock();
    }

    if (EMAIL_BAO_TIN) {
      // Gửi email lỗi thì vẫn giữ khách đã ghi vào bảng
      try {
        MailApp.sendEmail(
          EMAIL_BAO_TIN,
          'Khách mới từ web: ' + String(data.fullName || '').slice(0, 80),
          ['Họ tên: ' + data.fullName, 'Số điện thoại: ' + data.phone, 'Tỉnh thành: ' + data.province, 'Nội dung: ' + data.message].join('\n')
        );
      } catch (loiEmail) {
        console.error(loiEmail);
      }
    }

    return traLoi({ ok: true });
  } catch (loi) {
    console.error(loi);
    return traLoi({ ok: false, code: 'LOI_GHI_BANG' });
  }
}

function layTrangTinh() {
  var bang = SpreadsheetApp.getActiveSpreadsheet();
  var trang = bang.getSheetByName(TEN_TRANG_TINH);
  if (!trang) {
    trang = bang.insertSheet(TEN_TRANG_TINH);
    trang.appendRow(TIEU_DE);
    trang.getRange(1, 1, 1, TIEU_DE.length).setFontWeight('bold');
    trang.setFrozenRows(1);
  }
  return trang;
}

/** Chặn chữ của khách bị hiểu thành công thức, và giữ số 0 đầu số điện thoại. */
function chuAnToan(giaTri, luonLaChu) {
  var chu = String(giaTri === undefined || giaTri === null ? '' : giaTri).slice(0, 2000);
  return luonLaChu || /^[=+\-@\t\r]/.test(chu) ? "'" + chu : chu;
}

function traLoi(noiDung) {
  return ContentService.createTextOutput(JSON.stringify(noiDung)).setMimeType(ContentService.MimeType.JSON);
}
