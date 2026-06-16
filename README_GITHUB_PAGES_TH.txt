Passadu Card PWA Pack for GitHub Pages

GAS URL ที่ฝังไว้:
https://script.google.com/macros/s/AKfycbzKssjw5nJmvC_dkMgXblQEVZ082-QnVRVIRfAjKzTI4QOj3AOUx7fkryxz7j-3YINS2g/exec

วิธีใช้งานกับ GitHub Pages
1) แตกไฟล์ ZIP นี้
2) อัปโหลดไฟล์ทั้งหมดไปที่ repository เช่น passaducard
3) ไปที่ Settings > Pages
4) เลือก Deploy from branch และเลือก branch main / root
5) เปิด URL GitHub Pages ที่ได้ เช่น https://jumpon097.github.io/passaducard/

หมายเหตุสำคัญ
- PWA ชุดนี้เป็นตัวครอบ GAS Web App ผ่าน iframe
- ใน Code.gs ของ GAS ควรมีบรรทัดนี้ใน doGet():
  .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
- หากเปิดแล้วเห็นหน้าเปล่าหรือ iframe ไม่ขึ้น ให้ทดสอบเปิด GAS URL โดยตรงก่อน
- ถ้ามีการแก้ GAS ต้อง Deploy เป็น New version ใน Apps Script ก่อน
- ปุ่มลอยมุมขวาล่าง:
  ⬇ ติดตั้งแอป
  ↻ โหลดใหม่
  ↗ เปิด GAS โดยตรง
