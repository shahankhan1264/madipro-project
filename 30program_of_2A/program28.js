let draggedTask = null;

document.querySelectorAll(".task").forEach(task => {
    task.addEventListener("dragstart", () => {
        draggedTask = task;
        setTimeout(() => task.style.display = "none", 0);
    });

    task.addEventListener("dragend", () => {
        setTimeout(() => {
            draggedTask.style.display = "block";
            draggedTask = null;
        }, 0);
    });
});

document.querySelectorAll(".column").forEach(column => {

    column.addEventListener("dragover", e => {
        e.preventDefault();
        column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("drag-over");
    });

    column.addEventListener("drop", () => {
        column.classList.remove("drag-over");
        column.appendChild(draggedTask);
    });
});
