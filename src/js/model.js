import { daysOfWeek } from "./config.js";
import { getMonday, getWeekDays } from "./helpers.js";

export const state = {
  appointments: [],
  anchorMonday: getMonday(),
};

export const createAppointment = function (data) {
  const id = generateId();

  // Getting day of the week in spanish
  const dayIndex = new Date(`${data.date}T00:00:00`).getDay();
  const dayOfWeek = daysOfWeek[dayIndex - 1];

  const appointment = { dayOfWeek, id, ...data };

  state.appointments.push(appointment);

  state.appointments = saveData();
  console.log(state.appointments);
  return state.appointments;
};

const generateId = function () {
  return +Date.now().toString().slice(-5);
};

export const saveData = function () {
  const sorted = sortAppointmentsByDate(state.appointments);
  const appointments = JSON.stringify(sorted);
  localStorage.setItem("appointments", appointments);
  return sorted;
};

export const getData = function () {
  const unparsedData = localStorage.getItem("appointments");
  const data = JSON.parse(unparsedData);
  if (!data) return;
  state.appointments = [...data];
  return state.appointments;
};

const sortAppointmentsByDate = function (data) {
  const sortedData = data.toSorted(
    (a, b) =>
      new Date(`${a.date}T${a.startTime}`) -
      new Date(`${b.date}T${b.startTime}`),
  );
  return sortedData;
};

export const markDoneAppointment = function (id, bool) {
  const appointment = state.appointments.find((el) => el.id === id);

  appointment.done = bool;

  saveData();
  console.log(state.appointments);
};

export const shiftWeek = function (direction) {
  const newMonday = new Date(state.anchorMonday);
  newMonday.setDate(newMonday.getDate() + direction);
  state.anchorMonday = newMonday;
  return;
};

export const removeAppointment = function (id) {
  const updatedArr = state.appointments.filter((el) => el.id !== id);
  state.appointments = updatedArr;
  localStorage.removeItem("appointments");
  if (state.appointments.length === 0) return;
  state.appointments = saveData();

  return state.appointments;
};
