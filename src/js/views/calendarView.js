import View from './view.js';
import { getMonday, getWeekDays } from '../helpers.js';
import { daysOfWeek } from '../config.js';
import { months } from '../config.js';

class CalendarView extends View {
  _parentEl = document.getElementById('week-calendar');
  _prevBtn = document.getElementById('btn-prev-week');
  _nextBtn = document.getElementById('btn-next-week');
  _appointmentList = document.getElementById('appointments-list');
  _btnsContainer = document.getElementById('btn-div');
  _curDateRange = document.getElementById('current-date-range');

  renderWeekCalendar(appointments, anchorMonday) {
    const serviceClasses = {
      nail: 'bg-pink-100 text-pink-800 border-pink-200',
      hair: 'bg-teal-100 text-teal-800 border-teal-200',
      tattoo: 'bg-purple-100 text-purple-800 border-purple-200',
      pedicure:
        'bg-orange-100 text-orange-800 font-medium truncate border border-red-200',
    };
    //
    const weekDays = getWeekDays(anchorMonday);

    const today = new Date();
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    this._curDateRange.textContent = `${months[weekDays[0].getMonth()]}-${weekDays[0].getDate()} a ${months[weekDays[6].getMonth()]}-${weekDays[6].getDate()}`;

    const dayCardsHtml = weekDays.map((dayDate, index) => {
      const formattedDateString = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(dayDate.getDate()).padStart(2, '0')}`;

      const daysAppointments = appointments.filter(
        el => el.date === formattedDateString,
      );

      const isToday = formattedDateString === todayString;

      if (daysAppointments.length === 0) {
        return `<div
                    data-week-day="${index + 1}"
                    class="min-h-[110px] p-1.5 border border-dashed border-gray-200 rounded-lg bg-gray-50/50 flex flex-col justify-between"
                  >
                    <div class="flex justify-between items-center">
                      <span class="text-xs ${isToday ? 'font-bold text-indigo-700' : 'font-semibold text-gray-400'}">
  <span class="md:hidden">${daysOfWeek[index]} </span>${dayDate.getDate()} ${isToday ? '(Hoy)' : ''}
</span>
                    </div>
                    <div class="flex-1 flex items-center justify-center">
                      <span class="text-xs text-gray-400 italic"
                        >Sin Citas</span
                      >
                    </div>
                    <span class="text-[10px] text-gray-400">Libre</span>
                  </div>`;
      } else {
        const badgesHtml = daysAppointments
          .map(appointment => {
            const service = appointment.service;
            return `<div class="space-y-1 my-1">
                      <div
                        class="text-[10px] px-1.5 py-0.5 rounded ${serviceClasses[service]}"
                      data-id="${appointment.id}" >
                        ${appointment.startTime} - ${appointment.customerName}
                      </div>
                    </div>`;
          })
          .join('');

        const busyClass = `min-h-[110px] p-2 md:p-1.5 border border-gray-200 rounded-lg bg-white flex flex-col justify-between hover:border-indigo-400 transition-colors cursor-pointer shadow-sm`;
        const todayClass = `min-h-[110px] p-2 md:p-1.5 border-2 border-indigo-600 rounded-lg bg-indigo-50/30 flex flex-col justify-between shadow-sm`;

        return `<div
                    data-week-day="${index + 1}"
                    class="${isToday ? todayClass : busyClass}"
                  >
                    <div class="flex justify-between items-center">
                      <span class="text-xs font-bold ${isToday ? 'text-indigo-700' : 'text-gray-700'}">
  <span class="md:hidden">${daysOfWeek[index]} </span>${dayDate.getDate()} ${isToday ? '(Hoy)' : ''}
</span>
                      ${
                        isToday
                          ? `<span class="w-2 h-2 rounded-full bg-indigo-600"></span>`
                          : `<span class="text-[10px] text-indigo-600 font-semibold"
                      >${daysAppointments.length} Cita${daysAppointments.length === 1 ? '' : 's'}</span
                    >`
                      }
                    </div>
                    ${badgesHtml}
                    <span class="text-[10px] text-emerald-600 font-medium">Ocupada</span>
                  </div>`;
      }
    });

    const finalMarkup = dayCardsHtml.join('');

    this.clear();
    this._parentEl.insertAdjacentHTML('afterbegin', finalMarkup);
  }

  addHandlerChangeWeek(handler) {
    this._btnsContainer.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn');
      if (!btn) return;
      if (btn.classList.contains('btn-prev-week')) handler(-7);
      if (btn.classList.contains('btn-next-week')) handler(7);
    });
  }
}

export default new CalendarView();
