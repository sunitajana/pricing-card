
const periodButtons = document.querySelectorAll(".sunita-pricing-period");
const planButtons = document.querySelectorAll(".sunita-pricing-button");
const prices = document.querySelectorAll(".sunita-pricing-price");
const units = document.querySelectorAll(".sunita-pricing-unit");
const message = document.querySelector(".sunita-pricing-message");

function showPeriod(period) {
  // Prices come from the data attributes in the HTML

  prices.forEach((price) => {
    price.textContent = Number(
      price.dataset[period]
    ).toLocaleString("en-IN");
  });

  units.forEach((unit) => {
    unit.textContent =
      period === "yearly" ? "per year" : "per month";
  });

  periodButtons.forEach((button) => {
    const isSelected = button.dataset.period === period;

    button.classList.toggle(
      "sunita-pricing-active",
      isSelected
    );

    button.setAttribute("aria-pressed", isSelected);
  });

  message.textContent = "";
}

periodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showPeriod(button.dataset.period);
  });
});

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent =
      `You selected the ${button.dataset.plan} plan. This is a demo, so no payment is taken.`;
  });
});

showPeriod("monthly");
  