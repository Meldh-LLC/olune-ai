// Without JavaScript both parts of the example remain readable in order.
const tabs = document.querySelector(".example-tabs");
const buttons = [...tabs.querySelectorAll("button")];
const panels = buttons.map(button => document.getElementById(button.getAttribute("aria-controls")));

function selectPart(index) {
  buttons.forEach((button, i) => {
    const selected = i === index;
    button.setAttribute("aria-selected", String(selected));
    button.tabIndex = selected ? 0 : -1;
    panels[i].hidden = !selected;
  });
}

tabs.setAttribute("role", "tablist");
tabs.setAttribute("aria-label", "Fictional example");
buttons.forEach((button, i) => {
  button.setAttribute("role", "tab");
  const panel = panels[i];
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", button.id);
  panel.tabIndex = 0;
  panel.querySelector("h2").hidden = true;
  button.addEventListener("click", () => selectPart(i));
  button.addEventListener("keydown", event => {
    const next = {
      ArrowLeft: (i + buttons.length - 1) % buttons.length,
      ArrowRight: (i + 1) % buttons.length,
      Home: 0,
      End: buttons.length - 1
    }[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    selectPart(next);
    buttons[next].focus();
  });
});
selectPart(0);
tabs.hidden = false;
