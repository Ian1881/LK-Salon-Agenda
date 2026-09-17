import * as model from "./model.js";
import FormView from "./views/formView.js";
import CalendarView from "./views/calendarView.js";
import ModalView from "./views/modalView.js";
import AppointmentViews from "./views/appointmentViews.js";
import { isSameMonthAndYear } from "./helpers.js";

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

const controlOpenModal = function () {
  const currentMonthDone = model.state.appointments.filter((el) => {
    return el.done && isSameMonthAndYear(el.date, model.state.anchorMonday);
  });

  ModalView.generateRevenueMarkup(currentMonthDone);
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
  const data = model.getData();

  if (data && data.length > 0) {
    AppointmentViews.renderAppointments(data);
    CalendarView.renderWeekCalendar(data, model.state.anchorMonday);
  } else {
    checkUI();
  }

  FormView.getFormData(controlAppointments);
  CalendarView.addHandlerChangeWeek(controlCalendarChange);
  AppointmentViews.handleRemoveAppointment(removeAppointment);
  AppointmentViews.handleDoneAppointment(controlDoneAppointment);
  ModalView.addHandlerOpenModal(controlOpenModal);
  ModalView.hideModal();
};

init();

if (module.hot) {
  module.hot.accept();
}
// The calendar naturally renders an empty grid when state.appointments is empty.

// AppointmentViews.resetUI();
// CalendarView.renderWeekCalendar([], model.state.anchorMonday);
