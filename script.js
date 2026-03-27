async function getData() {
  try {
    const res = await fetch("https://api.jsonbin.io/v3/b/69c6ce0db7ec241ddcae0ac0/latest");
    const data = await res.json();

    const record = data.record;

    document.getElementById("temp").innerText = record.temp;
    document.getElementById("hum").innerText = record.hum;
    document.getElementById("pred").innerText = record.pred;

  } catch (error) {
    console.log("Error fetching data:", error);
  }
}
getData(); // run immediately
setInterval(getData, 3000);

