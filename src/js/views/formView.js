import View from "./view.js";

class FormView extends View {
  _parentEl = document.getElementById("appointment-form");
  _customerName = document.getElementById("client-name");
  _serviceType = document.getElementById("service-type");
  _description = document.getElementById("service-description");
  _appointmentDate = document.getElementById("appointment-date");
  _price = document.getElementById("service-price");
  _startTime = document.getElementById("start-time");
  _duration = document.getElementById("duration");

  getFormData(handler) {
    this._parentEl.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = {
        customerName: this._customerName.value,
        service: this._serviceType.value,
        description: this._description.value,
        price: `C$${this._price.value < 0 ? 0 : this._price.value}`,
        date: this._appointmentDate.value,
        startTime: this._startTime.value,
        duration: this._duration.value,
        done: false,
      };
      handler(formData);
      this.clearForm();
    });
  }

  clearForm() {
    this._parentEl.reset();
  }
}

export default new FormView();
