import View from "./view.js";
import { months } from "../config.js";

class AppointmentViews extends View {
  _parentEl = document.getElementById("appointments-list");

  renderAppointments(dataArr) {
    if (!dataArr) return;

    // Show the latest appointments first, leaving sooner appointments at the bottom.
    const appointmentsByDateDescending = [...dataArr].sort(
      (a, b) =>
        new Date(`${b.date}T${b.startTime}`) -
        new Date(`${a.date}T${a.startTime}`),
    );

    const serviceClasses = {
      nail: "Uñas",
      hair: "Cabello",
      tattoo: "Tatuaje",
      pedicure: "Pedicure",
    };

    const AppointmentLi = appointmentsByDateDescending
      .map((data) => {
        const monthNum = +data.date.split("-")[1];
        const dateNum = +data.date.split("-")[2];
        return `
      <li data-id="${data.id}" class="py-4 flex justify-between items-center border-b border-gray-100 last:border-0">
    <div class="pr-4">
      <p class=" ${data.done ? "line-through text-gray-500" : "text-sm font-medium text-blue-500"}">
        ${data.customerName} el ${data.dayOfWeek} ${dateNum} de ${months[monthNum - 1]} a las ${data.startTime} para ${serviceClasses[data.service]} "${data.description}" - "${data.price}"
      </p>
    </div>
    ${!data.done ? `<label class="flex items-center gap-2 text-blue-800">Done</label>` : ""}
    <div>
    <input type="checkbox" ${data.done ? "checked" : ""} class="checkbox h-5 w-5 text-blue-500 focus:ring-blue-400 border-gray-300 rounded" />
    <button class="btn-delete flex-shrink-0 text-gray-400 hover:text-red-600 p-1.5 rounded-full hover:bg-red-50 transition-colors focus:outline-none" aria-label="Eliminar cita">
      <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
    </div>
  </li>`;
      })
      .join("");
    this.clear();
    this._parentEl.insertAdjacentHTML("afterbegin", AppointmentLi);
  }

  handleRemoveAppointment(handler) {
    this._parentEl.addEventListener("click", function (e) {
      const btn = e.target.closest(".btn-delete");
      if (!btn) return;
      if (confirm("Estas segura que quieres eliminar esta cita?")) {
        const id = +e.target.closest("li").dataset.id;
        handler(id);
      }
    });
  }

  handleDoneAppointment(handler) {
    this._parentEl.addEventListener("click", function (e) {
      const checkbox = e.target.closest(".checkbox");
      if (!checkbox) return;
      const id = +e.target.closest("li").dataset.id;
      const completed = checkbox.checked;
      handler(id, completed);
    });
  }

  resetUI() {
    const markup = `<li class="py-4 flex justify-between items-center opacity-50">
              <div>
                <p class="text-sm font-medium text-gray-900">
                  Sin citas todavia
                </p>
                <p class="text-sm text-gray-500">Añade una cita</p>
              </div>
            </li>`;
    this.clear();
    this._parentEl.insertAdjacentHTML("afterbegin", markup);
  }
}

export default new AppointmentViews();

//
