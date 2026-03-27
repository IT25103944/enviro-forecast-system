async function getData() {
  const res = await fetch("https://api.jsonbin.io/v3/b/YOUR_BIN_ID/latest");
  const data = await res.json();

  const record = data.record;

  document.getElementById("temp").innerText = record.temp;
  document.getElementById("hum").innerText = record.hum;
  document.getElementById("pred").innerText = record.pred;
}

setInterval(getData, 3000);