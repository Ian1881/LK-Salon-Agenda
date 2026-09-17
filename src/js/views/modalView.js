import View from "./view.js";

class ModalView extends View {
  _parentEl = document.getElementById("revenue-modal");
  _overlay = document.getElementById("modal-overlay");
  _revenueContainer = document.getElementById("revenue-container");
  _btnCloseModal = document.getElementById("btn-close-modal");
  _appointmentModal = document.getElementById("open-modal-btn");

  hideModal() {
    this._btnCloseModal.addEventListener("click", () => {
      this._parentEl.classList.add("hidden");
    });
    this._overlay.addEventListener("click", () => {
      this._parentEl.classList.add("hidden");
    });
  }

  addHandlerOpenModal(handler) {
    this._appointmentModal.addEventListener("click", function (e) {
      e.preventDefault();
      handler();
    });
  }

  generateRevenueMarkup(data) {
    const getPrice = (price) =>
      Number(String(price).replace(/[^0-9.]/g, "")) || 0;

    const totalRevenue = data.reduce(
      (acc, cur) => acc + getPrice(cur.price),
      0,
    );
    const nailsRevenue = data
      .filter((el) => el.service === "nail")
      .reduce((acc, cur) => acc + getPrice(cur.price), 0);
    const hairRevenue = data
      .filter((el) => el.service === "hair")
      .reduce((acc, cur) => acc + getPrice(cur.price), 0);
    const tattooRevenue = data
      .filter((el) => el.service === "tattoo")
      .reduce((acc, cur) => acc + getPrice(cur.price), 0);
    const pedicureRevenue = data
      .filter((el) => el.service === "pedicure")
      .reduce((acc, cur) => acc + getPrice(cur.price), 0);

    const markup = `
      <div class="border-b pb-3 mb-4">
        <h3 class="text-xl font-bold text-gray-900">Resumen del Mes</h3>
        <p class="text-xs text-gray-500">Ingresos por citas completadas</p>
      </div>

      <div class="bg-indigo-600 text-white rounded-xl p-4 mb-5 text-center shadow-sm">
        <span class="text-xs font-medium uppercase tracking-wider text-indigo-200">Total Generado</span>
        <p class="text-3xl font-extrabold mt-1">C$${totalRevenue}</p>
      </div>

      <div>
        <h4 class="text-sm font-semibold text-gray-700 mb-3">Por Servicio</h4>
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3 bg-pink-50 border border-pink-200 rounded-xl">
            <span class="text-xs font-semibold text-pink-800">Uñas</span>
            <p class="text-base font-bold text-pink-950">C$${nailsRevenue}</p>
          </div>
          <div class="p-3 bg-teal-50 border border-teal-200 rounded-xl">
            <span class="text-xs font-semibold text-teal-800">Cabello</span>
            <p class="text-base font-bold text-teal-950">C$${hairRevenue}</p>
          </div>
          <div class="p-3 bg-purple-50 border border-purple-200 rounded-xl">
            <span class="text-xs font-semibold text-purple-800">Tatuaje</span>
            <p class="text-base font-bold text-purple-950">C$${tattooRevenue}</p>
          </div>
          <div class="p-3 bg-orange-50 border border-orange-200 rounded-xl">
            <span class="text-xs font-semibold text-orange-800">Pedicure</span>
            <p class="text-base font-bold text-orange-950">C$${pedicureRevenue}</p>
          </div>
        </div>
      </div>
    `;

    this._revenueContainer.innerHTML = "";
    this._revenueContainer.insertAdjacentHTML("afterbegin", markup);
    this.openModal();
  }

  openModal() {
    this._parentEl.classList.remove("hidden");
  }
}

export default new ModalView();
