function addItem() {
    let input = document.getElementById("itemInput");
    let itemText = input.value.trim();

    if (itemText === "") {
        alert("Please enter an item!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = itemText;

    // create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "x";
    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("shoppingList").appendChild(li);

    input.value = ""; // clear input
}

function clearList() {
    document.getElementById("shoppingList").innerHTML = "";
}
