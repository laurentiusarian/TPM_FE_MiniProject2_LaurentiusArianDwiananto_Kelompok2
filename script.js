let modal = document.getElementById("modal");

function setModal(eyebrow, title, buttonText) {
  document.getElementById("modalEyebrow").textContent = eyebrow;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("submitBtn").textContent = buttonText;
}

function fillForm(name, price, category, description) {
  document.getElementById("name").value = name;
  document.getElementById("price").value = price;
  document.getElementById("category").value = category;
  document.getElementById("image").value = "";
  document.getElementById("description").value = description;
}

function openAdd() {
  setModal("NEW INVENTORY", "Add product", "Add product");
  fillForm("", "", "electronics", "");
  modal.showModal();
}

// number = nomor card (1 sampai 4)
function openEdit(number) {
  let name = document.getElementById("name" + number).textContent;
  let price = document.getElementById("price" + number).textContent.replace("$", "");
  let category = document.getElementById("category" + number).textContent;
  let description = document.getElementById("desc" + number).textContent;

  setModal("PRODUCT EDITOR", "Update product", "Save changes");
  fillForm(name, price, category, description);
  modal.showModal();
}

function closeModal() {
  modal.close();
}
