/**
 * Chrono Prism — Google Apps Script สำหรับรับฟีดแบ็กลง Google Sheet
 *
 * วิธีใช้งาน:
 * 1. สร้าง Google Sheet ใหม่ (หรือเปิด Sheet เดิม)
 * 2. ไปที่เมนู ส่วนขยาย (Extensions) -> Apps Script
 * 3. ลบโค้ดเดิมออก แล้ววางโค้ดนี้ทั้งหมดลงไป จากนั้นกดบันทึก (Save)
 * 4. กดปุ่ม "ทำให้ใช้งานได้" (Deploy) -> "การทำให้ใช้งานได้ใหม่" (New deployment)
 * 5. เลือกประเภท: เว็บแอป (Web app)
 *    - ดำเนินการในฐานะ (Execute as): ฉัน (Me)
 *    - ผู้ที่มีสิทธิ์เข้าถึง (Who has access): ทุกคน (Anyone)
 * 6. กด Deploy แล้วคัดลอก "Web app URL" ไปวางในตัวแปร GOOGLE_SHEET_WEBAPP_URL ในไฟล์ js/feedback.js
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // สร้างหัวตารางอัตโนมัติหากยังเป็นชีตว่าง
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'เวลาที่ส่ง (Timestamp)',
        'คะแนนดาว (1-5)',
        'ชอบตรงไหน',
        'ไม่ชอบตรงไหน',
        'อยากให้ปรับปรุงอะไร',
        'ด่านที่เล่นอยู่'
      ]);
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }

    var data = JSON.parse(e.postData.contents);
    var thaiTime = Utilities.formatDate(
      new Date(data.timestamp || new Date()),
      'Asia/Bangkok',
      'yyyy-MM-dd HH:mm:ss'
    );

    sheet.appendRow([
      thaiTime,
      Number(data.rating) || '',
      data.liked || '',
      data.disliked || '',
      data.suggestion || '',
      data.level || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}