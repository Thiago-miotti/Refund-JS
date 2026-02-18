const form = document.querySelector("form");
const totalValueText = document.getElementById("total-expenses-value");
let numberOfExpensesText = document.getElementById("number-of-expenses");
const expenses = [];
const ulList = document.querySelector("ul");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let formData = new FormData(form);

  const uniqueId =
    Date.now().toString(36) + Math.random().toString(36).substr(2);

  let data = Object.fromEntries(formData);

  const updatedData = { ...data, id: uniqueId };

  try {
    expenses.push(updatedData);
    renderExpenses();

    form.reset();
  } catch (error) {
    console.log(error);
  }
});

/**
 * Removes the render work from the UL and adds the expense array as the only truth source.
 */
function renderExpenses() {
  ulList.innerHTML = "";

  expenses.forEach((item) => {
    addExpenseItemToTheList(
      item.expense,
      translatingCategory(item.category),
      item.amount,
      item.id,
    );
  });
  totalAmount(expenses);
  numberOfExpensesText.textContent = `${expenses?.length} despesas`;
}

/**
 * Listens to the click event in each expense item.
 */
ulList.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-icon")) {
    const li = e.target.closest("li");
    return deleteExpenseItem(li.dataset.id);
  }
});

/**
 * Checks if item.id is equals to the expenseItemId clicked then removes from the array.
 * @param {String} expenseItemId
 * @returns
 */
function deleteExpenseItem(expenseItemId) {
  const index = expenses.findIndex((item) => item.id === expenseItemId);

  if (index > -1) {
    expenses.splice(index, 1);
  }

  return renderExpenses();
}

/**
 * Add a new expense to the array of expenses.
 * @param {String} expense
 * @param {String} category
 * @param {String} amount
 * @param {String} id
 * @returns
 */

function addExpenseItemToTheList(expense, category, amount, id) {
  const li = document.createElement("li");
  li.innerHTML = `
              <img src="./img/${category}.svg" alt="Ícone de ${category}" />

              <div class="expense-info">
                <strong>${expense}</strong>
                <span>${category}</span>
              </div>

              <span class="expense-amount"><small>R$</small>${amount}</span>

              <img src="./img/remove.svg" alt="remover" class="remove-icon" />
  `;
  li.classList.add("expense");
  li.dataset.id = id;

  return ulList.appendChild(li);
}

/**
 * Translate the category coming from the select in english to portuguese.
 * @param {String} rawCategory
 * @returns
 */

function translatingCategory(rawCategory) {
  const category = {
    food: "Alimentação",
    accommodation: "Hospedagem",
    services: "Serviços",
    transport: "Transporte",
    others: "Outros",
  };

  switch (rawCategory) {
    case "food":
      return category.food;
      break;
    case "accommodation":
      return category.accommodation;
      break;
    case "services":
      return category.services;
      break;
    case "transport":
      return category.transport;
      break;
    case "Outros":
      return category.Outros;
      break;
    default:
      console.log("Não tem nenhuma categoria com esse nome");
  }
}

/**
 * Sums the total value of the amount object in the array.
 * @param {String[]} expensesArray
 * @returns
 */
function totalAmount(expensesArray) {
  let totalSum = 0;
  expensesArray.forEach((item) => {
    totalSum += Number(item.amount);
  });

  const totalSumFormated = totalSum.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (totalValueText.textContent = `${totalSumFormated}`);
}
