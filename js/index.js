import { getSalesCoffee } from "./requirements.js";

const processSalesCoffee = async () => {
  const result = await getSalesCoffee();

  if (result.success) {
    const tableBody = document.querySelector("#example tbody");

    const parser = new DOMParser();
    const xml = parser.parseFromString(result.body, "application/xml");

    const rows = xml.querySelectorAll("row");

    let contentHTML = "";

    rows.forEach((row) => {
      const date = row.querySelector("Date")?.textContent ?? "";
      const time = row.querySelector("Time")?.textContent ?? "";
      const hourOfDay = row.querySelector("hour_of_day")?.textContent ?? "";
      const cashType = row.querySelector("cash_type")?.textContent ?? "";
      const coffeeName = row.querySelector("coffee_name")?.textContent ?? "";
      const money = row.querySelector("money")?.textContent ?? "";

      let rowHTML = `
        <tr>
          <td class="border px-4 py-2">[SALE.DATE]</td>
          <td class="border px-4 py-2">[SALE.TIME]</td>
          <td class="border px-4 py-2">[SALE.HOUR]</td>
          <td class="border px-4 py-2">[SALE.CASH_TYPE]</td>
          <td class="border px-4 py-2">[SALE.COFFEE]</td>
          <td class="border px-4 py-2">[SALE.MONEY]</td>
        </tr>
      `;

      rowHTML = rowHTML.replaceAll("[SALE.DATE]", date);
      rowHTML = rowHTML.replaceAll("[SALE.TIME]", time);
      rowHTML = rowHTML.replaceAll("[SALE.HOUR]", hourOfDay);
      rowHTML = rowHTML.replaceAll("[SALE.CASH_TYPE]", cashType);
      rowHTML = rowHTML.replaceAll("[SALE.COFFEE]", coffeeName);
      rowHTML = rowHTML.replaceAll("[SALE.MONEY]", money);

      contentHTML += rowHTML;
    });

    tableBody.innerHTML = contentHTML;

    $("#example").DataTable();

  } else {
    alert("Error al cargar los datos");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  processSalesCoffee();
});