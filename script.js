const subject = document.getElementById("subject");
const topic = document.getElementById("topic");
const date = document.getElementById("date");
const list = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function show() {
  tasks.sort(function (a, b) {
    return (a.date || "").localeCompare(b.date || "");
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  const finished = tasks.filter(function (t) { return t.done; }).length;
  document.getElementById("status").textContent = finished + " of " + tasks.length + " tasks done";
  document.getElementById("bar").max = tasks.length || 1;
  document.getElementById("bar").value = finished;

  list.innerHTML = "";
  tasks.forEach(function (task, i) {
    const item = document.createElement("li");
    item.textContent = task.text;
    item.style.textDecoration = task.done ? "line-through" : "none";

    const done = document.createElement("button");
    done.textContent = "Done";
    done.onclick = function () {
      task.done = !task.done;
      show();
    };

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = function () {
      tasks.splice(i, 1);
      show();
    };

    item.append(" ", done, " ", remove);
    list.appendChild(item);
  });
}

document.getElementById("add").onclick = function () {
  if (!subject.value || !topic.value) {
    alert("Enter a subject and what to study");
    return;
  }
  tasks.push({ text: subject.value + ": " + topic.value + " " + date.value, date: date.value, done: false });
  topic.value = "";
  show();
};

show();