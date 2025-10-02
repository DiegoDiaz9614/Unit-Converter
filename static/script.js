document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("converter-form");
  const resultDiv = document.getElementById("result");
  const historyList = document.getElementById("history");
  const swapBtn = document.getElementById("swap-btn");
  const conversionSelect = document.getElementById("conversion");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const value = document.getElementById("value").value;
    const conversion = conversionSelect.value;
    const response = await fetch("/convert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value, conversion }),
    });

    const data = await response.json();

    if (data.result) {
      resultDiv.textContent = data.result;
      resultDiv.classList.remove("d-none");
      const li = document.createElement("li");
      li.textContent = data.result;
      li.classList.add("list-group-item");
      historyList.prepend(li);
    } else {
      resultDiv.textContent = "Error: " + data.error;
      resultDiv.classList.remove("d-none");
    }
  });
  swapBtn.addEventListener("click", () => {
    const current = conversionSelect.value;
    const swapMap = {
      cm_to_in: "in_to_cm",
      in_to_cm: "cm_to_in",
      kg_to_lb: "lb_to_kg",
      lb_to_kg: "kg_to_lb",
      c_to_f: "f_to_c",
      f_to_c: "c_to_f",
      min_to_hr: "hr_to_min",
      hr_to_min: "min_to_hr",
    };
    conversionSelect.value = swapMap[current] || current;
  });
});
