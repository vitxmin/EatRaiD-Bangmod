const sheetID = "YOUR_SHEET_ID";
const sheetName = "Sheet1";
const apiKey = "YOUR_API_KEY";

async function getSheetData() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetID}/values/${sheetName}?key=${apiKey}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.values.slice(1); // ตัดหัวตาราง
}

async function pick(type) {
  const data = await getSheetData();
  const filtered = data.filter(row => row[0] === type);
  const random = filtered[Math.floor(Math.random() * filtered.length)];
  document.getElementById("result").textContent = `${type}: ${random[1]}`;
}
