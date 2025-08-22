let list = ["apples", "bananas", "cereal", "milk"];

// to display items in array
function displayItems() {
  // get item list and clear it
  let itemList = document.getElementById("itemList");
  itemList.innerHTML = "";

  // loop through array and add each item to list
  list.forEach((item) => {
    let listItem = document.createElement("li");
    listItem.textContent = item;
    itemList.appendChild(listItem);
  });
}

// get list items and mark as bought
function setDefaultChecked() {
  let listItem1 = document.querySelector("#itemList li:nth-child(1)");
  let listItem2 = document.querySelector("#itemList li:nth-child(2)");

  // Mark the first two items as bought
  listItem1.classList.add("bought");
  listItem2.classList.add("bought");
}

displayItems();
setDefaultChecked();
