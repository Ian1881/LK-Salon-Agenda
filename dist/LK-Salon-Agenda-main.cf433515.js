let e,t,n,a,r=["Lun","Mar","Mie","Jue","Vie","Sab","Dom"],i=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],s=function(e){let t=[];for(let n=0;n<7;n++){let a=new Date(e);a.setDate(e.getDate()+n),t.push(a)}return t},d=function(e,t){if(!e)return!1;let[n,a]=e.split("-").map(Number),r=new Date(t);return a-1===r.getMonth()&&n===r.getFullYear()},o={appointments:[],anchorMonday:(t=(e=new Date).getDay(),n=e.getDate()-t+(0===t?-6:1),new Date(e.setDate(n)))},l=function(e){let t=p(),n={dayOfWeek:r[new Date(`${e.date}T00:00:00`).getDay()-1],id:t,...e};return o.appointments.push(n),o.appointments=c(),console.log(o.appointments),o.appointments},p=function(){return+Date.now().toString().slice(-5)},c=function(){let e=u(o.appointments),t=JSON.stringify(e);return localStorage.setItem("appointments",t),e},m=function(){let e=JSON.parse(localStorage.getItem("appointments"));return e?(o.appointments=[...e],o.appointments):[]},u=function(e){return e.toSorted((e,t)=>new Date(`${e.date}T${e.startTime}`)-new Date(`${t.date}T${t.startTime}`))},g=function(e,t){o.appointments.find(t=>t.id===e).done=t,c()},b=function(e){let t=new Date(o.anchorMonday);t.setDate(t.getDate()+e),o.anchorMonday=t},x=function(e){let t=o.appointments.filter(t=>t.id!==e);if(o.appointments=t,localStorage.removeItem("appointments"),0!==o.appointments.length)return o.appointments=c(),o.appointments};class h{clear(){this._parentEl.innerHTML=""}}class v extends h{_parentEl=document.getElementById("appointment-form");_customerName=document.getElementById("client-name");_serviceType=document.getElementById("service-type");_description=document.getElementById("service-description");_appointmentDate=document.getElementById("appointment-date");_price=document.getElementById("service-price");_startTime=document.getElementById("start-time");_duration=document.getElementById("duration");getFormData(e){this._parentEl.addEventListener("submit",t=>{t.preventDefault(),e({customerName:this._customerName.value,service:this._serviceType.value,description:this._description.value,price:`C$${this._price.value<0?0:this._price.value}`,date:this._appointmentDate.value,startTime:this._startTime.value,duration:this._duration.value,done:!1}),this.clearForm()})}clearForm(){this._parentEl.reset()}}var f=new v;class y extends h{_parentEl=document.getElementById("week-calendar");_prevBtn=document.getElementById("btn-prev-week");_nextBtn=document.getElementById("btn-next-week");_appointmentList=document.getElementById("appointments-list");_btnsContainer=document.getElementById("btn-div");_curDateRange=document.getElementById("current-date-range");renderWeekCalendar(e,t){let n={nail:"bg-pink-100 text-pink-800 border-pink-200",hair:"bg-teal-100 text-teal-800 border-teal-200",tattoo:"bg-purple-100 text-purple-800 border-purple-200",pedicure:"bg-orange-100 text-orange-800 font-medium truncate border border-red-200"},a=s(t),d=new Date,o=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;this._curDateRange.textContent=`${i[a[0].getMonth()]}-${a[0].getDate()} a ${i[a[6].getMonth()]}-${a[6].getDate()}`;let l=a.map((t,a)=>{let i=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,s=e.filter(e=>e.date===i),d=i===o;if(0===s.length)return`<div
                    data-week-day="${a+1}"
                    class="min-h-[110px] p-1.5 border border-dashed border-gray-200 rounded-lg bg-gray-50/50 flex flex-col justify-between"
                  >
                    <div class="flex justify-between items-center">
                      <span class="text-xs ${d?"font-bold text-indigo-700":"font-semibold text-gray-400"}">
  <span class="md:hidden">${r[a]} </span>${t.getDate()} ${d?"(Hoy)":""}
</span>
                    </div>
                    <div class="flex-1 flex items-center justify-center">
                      <span class="text-xs text-gray-400 italic"
                        >Sin Citas</span
                      >
                    </div>
                    <span class="text-[10px] text-gray-400">Libre</span>
                  </div>`;{let e=s.map(e=>{let t=e.service;return`<div class="space-y-1 my-1">
                      <div
                        class="text-[10px] px-1.5 py-0.5 rounded ${n[t]}"
                      data-id="${e.id}" >
                        ${e.startTime} - ${e.customerName}
                      </div>
                    </div>`}).join("");return`<div
                    data-week-day="${a+1}"
                    class="${d?"min-h-[110px] p-2 md:p-1.5 border-2 border-indigo-600 rounded-lg bg-indigo-50/30 flex flex-col justify-between shadow-sm":"min-h-[110px] p-2 md:p-1.5 border border-gray-200 rounded-lg bg-white flex flex-col justify-between hover:border-indigo-400 transition-colors cursor-pointer shadow-sm"}"
                  >
                    <div class="flex justify-between items-center">
                      <span class="text-xs font-bold ${d?"text-indigo-700":"text-gray-700"}">
  <span class="md:hidden">${r[a]} </span>${t.getDate()} ${d?"(Hoy)":""}
</span>
                      ${d?'<span class="w-2 h-2 rounded-full bg-indigo-600"></span>':`<span class="text-[10px] text-indigo-600 font-semibold"
                      >${s.length} Cita${1===s.length?"":"s"}</span
                    >`}
                    </div>
                    ${e}
                    <span class="text-[10px] text-emerald-600 font-medium">Ocupada</span>
                  </div>`}}).join("");this.clear(),this._parentEl.insertAdjacentHTML("afterbegin",l)}addHandlerChangeWeek(e){this._btnsContainer.addEventListener("click",function(t){let n=t.target.closest(".btn");n&&(n.classList.contains("btn-prev-week")&&e(-7),n.classList.contains("btn-next-week")&&e(7))})}}var $=new y;class _ extends h{_parentEl=document.getElementById("revenue-modal");_overlay=document.getElementById("modal-overlay");_revenueContainer=document.getElementById("revenue-container");_btnCloseModal=document.getElementById("btn-close-modal");_appointmentModal=document.getElementById("open-modal-btn");hideModal(){this._btnCloseModal.addEventListener("click",()=>{this._parentEl.classList.add("hidden")}),this._overlay.addEventListener("click",()=>{this._parentEl.classList.add("hidden")})}addHandlerOpenModal(e){this._appointmentModal.addEventListener("click",function(t){t.preventDefault(),e()})}generateRevenueMarkup(e){let t=e=>Number(String(e).replace(/[^0-9.]/g,""))||0,n=e.reduce((e,n)=>e+t(n.price),0),a=e.filter(e=>"nail"===e.service).reduce((e,n)=>e+t(n.price),0),r=e.filter(e=>"hair"===e.service).reduce((e,n)=>e+t(n.price),0),i=e.filter(e=>"tattoo"===e.service).reduce((e,n)=>e+t(n.price),0),s=e.filter(e=>"pedicure"===e.service).reduce((e,n)=>e+t(n.price),0),d=`
      <div class="border-b pb-3 mb-4">
        <h3 class="text-xl font-bold text-gray-900">Resumen del Mes</h3>
        <p class="text-xs text-gray-500">Ingresos por citas completadas</p>
      </div>

      <div class="bg-indigo-600 text-white rounded-xl p-4 mb-5 text-center shadow-sm">
        <span class="text-xs font-medium uppercase tracking-wider text-indigo-200">Total Generado</span>
        <p class="text-3xl font-extrabold mt-1">C$${n}</p>
      </div>

      <div>
        <h4 class="text-sm font-semibold text-gray-700 mb-3">Por Servicio</h4>
        <div class="grid grid-cols-2 gap-3">
          <div class="p-3 bg-pink-50 border border-pink-200 rounded-xl">
            <span class="text-xs font-semibold text-pink-800">U\xf1as</span>
            <p class="text-base font-bold text-pink-950">C$${a}</p>
          </div>
          <div class="p-3 bg-teal-50 border border-teal-200 rounded-xl">
            <span class="text-xs font-semibold text-teal-800">Cabello</span>
            <p class="text-base font-bold text-teal-950">C$${r}</p>
          </div>
          <div class="p-3 bg-purple-50 border border-purple-200 rounded-xl">
            <span class="text-xs font-semibold text-purple-800">Tatuaje</span>
            <p class="text-base font-bold text-purple-950">C$${i}</p>
          </div>
          <div class="p-3 bg-orange-50 border border-orange-200 rounded-xl">
            <span class="text-xs font-semibold text-orange-800">Pedicure</span>
            <p class="text-base font-bold text-orange-950">C$${s}</p>
          </div>
        </div>
      </div>
    `;this._revenueContainer.innerHTML="",this._revenueContainer.insertAdjacentHTML("afterbegin",d),this.openModal()}openModal(){this._parentEl.classList.remove("hidden")}}var E=new _;class k extends h{_parentEl=document.getElementById("appointments-list");renderAppointments(e){if(!e)return;let t={nail:"Uñas",hair:"Cabello",tattoo:"Tatuaje",pedicure:"Pedicure"},n=e.map(e=>{let n=+e.date.split("-")[1],a=+e.date.split("-")[2];return`
      <li data-id="${e.id}" class="py-4 flex justify-between items-center border-b border-gray-100 last:border-0">
    <div class="pr-4">
      <p class=" ${e.done?"line-through text-gray-500":"text-sm font-medium text-blue-500"}">
        ${e.customerName} el ${e.dayOfWeek} ${a} de ${i[n-1]} a las ${e.startTime} para ${t[e.service]} "${e.description}" - "${e.price}"
      </p>
    </div>
    ${!e.done?'<label class="flex items-center gap-2 text-blue-800">Done</label>':""}
    <div>
    <input type="checkbox" ${e.done?"checked":""} class="checkbox h-5 w-5 text-blue-500 focus:ring-blue-400 border-gray-300 rounded" />
    <button class="btn-delete flex-shrink-0 text-gray-400 hover:text-red-600 p-1.5 rounded-full hover:bg-red-50 transition-colors focus:outline-none" aria-label="Eliminar cita">
      <svg class="w-5 h-5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
      </svg>
    </button>
    </div>
  </li>`}).join("");this.clear(),this._parentEl.insertAdjacentHTML("afterbegin",n)}handleRemoveAppointment(e){this._parentEl.addEventListener("click",function(t){t.target.closest(".btn-delete")&&confirm("Estas segura que quieres eliminar esta cita?")&&e(+t.target.closest("li").dataset.id)})}handleDoneAppointment(e){this._parentEl.addEventListener("click",function(t){let n=t.target.closest(".checkbox");n&&e(+t.target.closest("li").dataset.id,n.checked)})}resetUI(){let e=`<li class="py-4 flex justify-between items-center opacity-50">
              <div>
                <p class="text-sm font-medium text-gray-900">
                  Sin citas todavia
                </p>
                <p class="text-sm text-gray-500">A\xf1ade una cita</p>
              </div>
            </li>`;this.clear(),this._parentEl.insertAdjacentHTML("afterbegin",e)}}var w=new k;let M=function(){let e=m();w.renderAppointments(e)},D=function(){$.renderWeekCalendar(o.appointments,o.anchorMonday)},C=function(){let e=m();e&&0!==e.length||(w.resetUI(),$.renderWeekCalendar([],o.anchorMonday))};(a=m())&&a.length>0?(w.renderAppointments(a),$.renderWeekCalendar(a,o.anchorMonday)):C(),f.getFormData(function(e){let t=l(e);$.renderWeekCalendar(t,o.anchorMonday),w.renderAppointments(t)}),$.addHandlerChangeWeek(function(e){b(e),$.renderWeekCalendar(o.appointments,o.anchorMonday)}),w.handleRemoveAppointment(function(e){x(e),D(),M(),C()}),w.handleDoneAppointment(function(e,t){g(e,t),M()}),E.addHandlerOpenModal(function(){let e=o.appointments.filter(e=>e.done&&d(e.date,o.anchorMonday));E.generateRevenueMarkup(e)}),E.hideModal();
//# sourceMappingURL=LK-Salon-Agenda-main.cf433515.js.map
