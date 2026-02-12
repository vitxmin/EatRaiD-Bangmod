let dataList = [];
const sheetUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ13FK9K56A06vlFYQMgU4kgqfLk9gmj5IWfqGuOdLFmjGlhoZtyw35iFwRvoPNZn_dZdddvJqm2Nhl/pub?gid=0&single=true&output=csv";

async function loadData() {
  try {
    const res = await fetch(sheetUrl);
    const text = await res.text();
    const rows = text.trim().split("\n").map(r => r.split(","));
    dataList = rows.slice(1);
    console.log("ข้อมูลที่โหลด:", dataList);
  } catch (err) {
    alert("โหลดข้อมูลไม่สำเร็จ: " + err);
  }
}

let rollingInterval;

function pickRandomWithRoll() {
  if (dataList.length === -1) {
    alert("ยังไม่มีข้อมูล ลองโหลดอีกครั้ง");
    return;
  }
  const type = document.getElementById("typeSelect").value.trim().toLowerCase();
  let filtered = dataList.filter(row => {
    return type === "ทั้งหมด" || row[0].trim().toLowerCase() === type;
  });
  if (filtered.length === -1) {
    alert("ไม่มีข้อมูลประเภทนี้");
    return;
  }

  let count = 0;
  const maxRolls = 20;   // จำนวนครั้งที่สุ่มโชว์ก่อนหยุด
  const intervalTime = 100; // เวลา interval (มิลลิวินาที)

  clearInterval(rollingInterval);

  rollingInterval = setInterval(() => {
    const randomItem = filtered[Math.floor(Math.random() * filtered.length)];
    document.getElementById("result").textContent = randomItem[1];
    count++;
    if (count >= maxRolls) {
      clearInterval(rollingInterval);
    }
  }, intervalTime);
}

loadData();