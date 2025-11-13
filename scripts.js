// daily currency rates
const USD = 5.29;
const EUR = 6.14;
const GBP = 6.95;

// retrieving form elements
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

//manipulating the input amount to receive only numbers.
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;

  amount.value = amount.value.replace(hasCharactersRegex, "");
});

// capturing the form submit event
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;

    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;

    case "GBP":
      convertCurrency(amount.value, GBP, "£");
      break;
  }
};

// function to convert the currency
function convertCurrency(amount, price, symbol) {
  try {
    // displaying the exchange rate of the selected currency
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    // Calculates the total
    let total = amount * price;

    // format the total value
    total = formatCurrencyBRL(total).replace("R$", "");

    // display the total result
    result.textContent = `${total} Reais`;

    //applies the class that displays the footer to show the result
    footer.classList.add("show-result");
  } catch (error) {
    //removes the class and hides the footer
    footer.classList.remove("show-result");

    console.log(error);
    alert("Não foi possivel converter. Tente novamente mais tarde.");
  }
}

// Formats the amount as BRL (Brazilian real)
function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
