function showPage(pageId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  updateHomeStatus();
}

function login() {
  showPage('homePage');
}

function logout() {
  showPage('loginPage');
}

function pad(num) {
  return String(num).padStart(2, '0');
}

function getNowTime() {
  const now = new Date();
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
}

function getTodayDisplay() {
  const now = new Date();
  return now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
}

function getAttendanceRecords() {
  return JSON.parse(localStorage.getItem('attendanceRecords') || '[]');
}

function saveAttendanceRecords(records) {
  localStorage.setItem('attendanceRecords', JSON.stringify(records));
}

function findTodayRecord() {
  const records = getAttendanceRecords();
  return records.find(record => record.date === getTodayKey());
}

function checkIn() {
  const time = getNowTime();
  const records = getAttendanceRecords();
  let today = records.find(record => record.date === getTodayKey());

  if (!today) {
    today = {
      employeeId: 'EMP001',
      date: getTodayKey(),
      checkInTime: '',
      checkInGPS: 'Demo GPS',
      checkInPhoto: 'Demo Photo',
      checkOutTime: '',
      checkOutGPS: '',
      checkOutPhoto: ''
    };
    records.unshift(today);
  }

  today.checkInTime = time;
  today.checkInGPS = 'Demo GPS';
  today.checkInPhoto = 'Demo Photo';
  saveAttendanceRecords(records);

  document.getElementById('successTime').textContent = time;
  document.getElementById('successMessage').textContent = 'เข้างานเรียบร้อย';
  document.getElementById('successDetail').textContent = 'บันทึกเวลา + GPS + รูปเรียบร้อยแล้ว';
  showPage('successPage');
}

function checkOut() {
  const time = getNowTime();
  const records = getAttendanceRecords();
  let today = records.find(record => record.date === getTodayKey());

  if (!today) {
    today = {
      employeeId: 'EMP001',
      date: getTodayKey(),
      checkInTime: '-',
      checkInGPS: '',
      checkInPhoto: '',
      checkOutTime: '',
      checkOutGPS: 'Demo GPS',
      checkOutPhoto: 'Demo Photo'
    };
    records.unshift(today);
  }

  today.checkOutTime = time;
  today.checkOutGPS = 'Demo GPS';
  today.checkOutPhoto = 'Demo Photo';
  saveAttendanceRecords(records);

  document.getElementById('successTime').textContent = time;
  document.getElementById('successMessage').textContent = 'เลิกงานเรียบร้อย';
  document.getElementById('successDetail').textContent = 'บันทึกเวลา + GPS + รูปเรียบร้อยแล้ว';
  showPage('successPage');
}

function updateClock() {
  const clock = document.getElementById('clockText');
  if (clock) {
    clock.textContent = getNowTime();
  }
}

function updateHomeStatus() {
  const todayText = document.getElementById('todayText');
  if (todayText) {
    todayText.textContent = getTodayDisplay();
  }

  const statusText = document.getElementById('statusText');
  if (!statusText) return;

  const today = findTodayRecord();
  if (!today) {
    statusText.textContent = 'ยังไม่ได้ลงเวลา';
  } else if (today.checkInTime && !today.checkOutTime) {
    statusText.textContent = `เข้างานแล้ว ${today.checkInTime}`;
  } else if (today.checkInTime && today.checkOutTime) {
    statusText.textContent = `วันนี้เข้างาน ${today.checkInTime} / เลิกงาน ${today.checkOutTime}`;
  }
}

function formatDate(dateKey) {
  const [year, month, day] = dateKey.split('-');
  return `${day}/${month}/${String(year).slice(2)}`;
}

function renderHistory() {
  const list = document.getElementById('historyList');
  const records = getAttendanceRecords();

  if (records.length === 0) {
    list.innerHTML = '<p class="hint" style="margin-top:24px;">ยังไม่มีประวัติการลงเวลา</p>';
    return;
  }

  list.innerHTML = records.map(record => `
    <div class="history-row">
      <span>${formatDate(record.date)}</span>
      <span>${record.checkInTime || '-'}</span>
      <span>${record.checkOutTime || '-'}</span>
    </div>
  `).join('');
}

setInterval(updateClock, 1000);
updateClock();
updateHomeStatus();

function showComingSoon(systemName) {
    alert(systemName + " กำลังพัฒนา");
}
