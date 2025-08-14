function renderOrders() {
    orderList.innerHTML = "";
    orders.forEach(o => {
        const client = clients.find(c => c.id == o.clientId);
        const li = document.createElement("li");

        // Create status badge
        const statusSpan = document.createElement("span");
        statusSpan.classList.add("status-badge");
        if (o.status === "active") statusSpan.classList.add("status-active");
        else if (o.status === "completed") statusSpan.classList.add("status-completed");
        statusSpan.textContent = o.status.charAt(0).toUpperCase() + o.status.slice(1);

        li.innerHTML = `
            <div>
                <strong>${client ? client.name : "Unknown"}</strong> - ${o.description}
            </div>
        `;
        li.appendChild(statusSpan);

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.onclick = () => deleteOrder(o.id);
        li.appendChild(delBtn);

        orderList.appendChild(li);
    });
    updateStats();
}
