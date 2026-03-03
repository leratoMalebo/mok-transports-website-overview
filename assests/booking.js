document.addEventListener("DOMContentLoaded", function () {
  M.FormSelect.init(document.querySelectorAll("select"));

  const shipmentReasons = {
    Documents: ["Invoice", "Contract", "Passport", "Legal Papers"],
    Package: ["Commercial", "Personal Effects"],
    Sample: ["Non-Commercial Sample", "Prototype"]
  };

  document.querySelectorAll('input[name="shipmentType"]').forEach(radio => {
    radio.addEventListener("change", function () {
      const reasonSelect = document.getElementById("shipmentReason");
      reasonSelect.innerHTML = '<option value="" disabled selected>Select shipment reason</option>';

      shipmentReasons[this.value].forEach(reason => {
        const opt = document.createElement("option");
        opt.value = reason;
        opt.textContent = reason;
        reasonSelect.appendChild(opt);
      });

      M.FormSelect.init(reasonSelect);
    });
  });
});

function addRow() {
  const table = document.getElementById("shipmentTable");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td><input type="number" value="1" min="1"></td>
    <td><input type="text"></td>
    <td><input type="number" class="actualWeight" oninput="calculateWeights()"></td>
    <td><input type="number"></td>
    <td>
      <button type="button" class="btn red btn-small" onclick="removeRow(this)">
        <i class="material-icons">delete</i>
      </button>
    </td>
  `;

  table.appendChild(row);
}

function removeRow(btn) {
  btn.closest("tr").remove();
  calculateWeights();
}

function calculateWeights() {
  let totalActualWeight = 0;
  document.querySelectorAll(".actualWeight").forEach(input => {
    totalActualWeight += Number(input.value) || 0;
  });

  const length = Number(document.getElementById("length").value) || 0;
  const width = Number(document.getElementById("width").value) || 0;
  const height = Number(document.getElementById("height").value) || 0;

  const volumetricWeight = (length * width * height) / 5000;

  document.getElementById("volumetricWeight").value = volumetricWeight.toFixed(2);
  document.getElementById("chargeableWeight").value =
    Math.max(totalActualWeight, volumetricWeight).toFixed(2);
}

function saveBooking() {
  alert("Booking saved successfully.");
}

function generateWaybill() {
  alert("Waybill generated.");
}

function createInvoice() {
  window.location.href = "invoice.html";
}

scope: "LOCAL"
shipmentScope: "LOCAL"

