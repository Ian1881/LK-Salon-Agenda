import * as model from "./model.js";
import FormView from "./views/formView.js";
import CalendarView from "./views/calendarView.js";
import AppointmentViews from "./views/appointmentViews.js";

const controlAppointments = function (data) {
  const appData = model.createAppointment(data);

  CalendarView.renderWeekCalendar(appData, model.state.anchorMonday);
  AppointmentViews.renderAppointments(appData);
};

const controlAppointmentList = function () {
  const data = model.getData();
  AppointmentViews.renderAppointments(data);
};

const controlWeekCalendar = function () {
  CalendarView.renderWeekCalendar(
    model.state.appointments,
    model.state.anchorMonday,
  );
};

const controlCalendarChange = function (direction) {
  model.shiftWeek(direction);
  CalendarView.renderWeekCalendar(
    model.state.appointments,
    model.state.anchorMonday,
  );
};

const removeAppointment = function (id) {
  model.removeAppointment(id);
  controlWeekCalendar();
  controlAppointmentList();
  checkUI();
};

const controlDoneAppointment = function (id, bool) {
  model.markDoneAppointment(id, bool);
  controlAppointmentList();
};

const checkUI = function () {
  const data = model.getData();
  if (!data || data.length === 0) {
    AppointmentViews.resetUI();
    CalendarView.renderWeekCalendar([], model.state.anchorMonday);
  }
};

const init = function () {
  FormView.getFormData(controlAppointments);
  CalendarView.addHandlerChangeWeek(controlCalendarChange);
  window.addEventListener("load", function () {
    const data = model.getData();
    if (data) {
      AppointmentViews.renderAppointments(data);
      CalendarView.renderWeekCalendar(data, model.state.anchorMonday);
    }
  });
  AppointmentViews.handleRemoveAppointment(removeAppointment);
  AppointmentViews.handleDoneAppointment(controlDoneAppointment);
  checkUI();
};

init();

if (module.hot) {
  module.hot.accept();
}

AppointmentViews.resetUI();
// The calendar naturally renders an empty grid when state.appointments is empty.
CalendarView.renderWeekCalendar([], model.state.anchorMonday);
