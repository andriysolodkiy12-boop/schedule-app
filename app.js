const MONTHS_GENITIVE = [
  "січня", "лютого", "березня", "квітня", "травня", "червня",
  "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
];

const SCHEDULE_DATA = {
  "11-2": [
    {
      start: "08:30",
      end: "09:50",
      type: "ЛЕКЦІЯ",
      title: "Теоретичні основи електротехніки",
      room: "214",
      group: "Група ЕЕ-21"
    }
  ],
  "11-4": [
    {
      start: "11:15",
      end: "12:35",
      type: "ЕКЗАМЕН",
      title: "Електричні вимірювання",
      room: "354",
      group: "Зб.група ЕЕЕ-21, ЕЕЕ-22"
    },
    {
      start: "13:00",
      end: "14:20",
      type: "ЕКЗАМЕН",
      title: "Електричні вимірювання",
      room: "354",
      group: "Зб.група ЕЕЕ-21, ЕЕЕ-22"
    }
  ]
};

// Усі предмети з фото, окрім англійської ("Іноземна мова" прибрано)
const SUBJECTS_SEMESTER_1 = [
  "Техніка високих напруг",
  "Електричні машини",
  "Електричні вимірювання",
  "Теоретичні основи електротехніки",
  "Історія українсько-російського протистояння у XX-XXI столітті, (1 сем.)"
];

// Список 29 студентів
const GROUP_STUDENTS = [
  { name: "Боровець Марія Василівна", form: "Контракт" },
  { name: "Волошин Андрій Васильович", form: "Контракт" },
  { name: "Гавриленко Владислав Сергійович", form: "Контракт" },
  { name: "Гац Владислав Андрійович", form: "Держ.замовлення" },
  { name: "Глущук Анастасія Сергіївна", form: "Держ.замовлення" },
  { name: "Головатюк Вадим Володимирович", form: "Держ.замовлення" },
  { name: "Голошівський Святослав Вікторович", form: "Держ.замовлення" },
  { name: "Грабар Сергій Вікторович", form: "Держ.замовлення" },
  { name: "Гринчук Святослав Юрійович", form: "Держ.замовлення" },
  { name: "Дикий Владислав Ігорович", form: "Контракт" },
  { name: "Дмитришин Андрій Богданович", form: "Держ.замовлення" },
  { name: "Добровольський Артем Олексійович", form: "Держ.замовлення" },
  { name: "Карабан Юлія Юріївна", form: "Контракт" },
  { name: "Килюшик Максим Геннадійович", form: "Держ.замовлення" },
  { name: "Ковальчук Максим Дмитрович", form: "Контракт" },
  { name: "Козак Євгеній Миколайович", form: "Держ.замовлення" },
  { name: "Коновалов Денис Олександрович", form: "Держ.замовлення" },
  { name: "Кушнірук Катерина Василівна", form: "Держ.замовлення" },
  { name: "Литвинчук Костянтин Олегович", form: "Держ.замовлення" },
  { name: "Марчук Ярослав Вадимович", form: "Держ.замовлення" },
  { name: "Павлюк Ілля Віталійович", form: "Держ.замовлення" },
  { name: "Полюхович Максим Станіславович", form: "Держ.замовлення" },
  { name: "Радчишина Анна Миколаївна", form: "Держ.замовлення" },
  { name: "Руднік Анастасія Ярославівна", form: "Держ.замовлення" },
  { name: "Семенюк Олександр Юрійович", form: "Держ.замовлення" },
  { name: "Соболь Віталій Вадимович", form: "Держ.замовлення" },
  { name: "Солодкий Андрій Олександрович", form: "Держ.замовлення" },
  { name: "Федорук Костянтин Сергійович", form: "Держ.замовлення" },
  { name: "Ярема Максим Андрійович", form: "Держ.замовлення" }
];

const LETTER_COLORS = [
  "#1e78c8", "#3b873e", "#6f38b8", "#c46210",
  "#187a8c", "#9e2a5b", "#4659b8", "#5a7d1e"
];

const monthSelect = document.getElementById("monthSelect");
const daysStrip = document.getElementById("daysStrip");
const scheduleList = document.getElementById("scheduleList");
const backTodayBtn = document.getElementById("backTodayBtn");
const subjectsList = document.getElementById("subjectsList");
const groupList = document.getElementById("groupList");

const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");

const modal = document.getElementById("maintenanceModal");
const modalTitle = document.getElementById("maintenanceTitle");
const closeModalBtn = document.getElementById("closeModalBtn");

let currentMonth = 11; // грудень
let currentDay = 4;    // 4 грудня

function randomScore60to75() {
  return Math.floor(Math.random() * (75 - 60 + 1)) + 60;
}

function getDaysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function renderDays() {
  const totalDays = getDaysInMonth(2026, currentMonth);
  if (currentDay > totalDays) currentDay = 1;

  daysStrip.innerHTML = "";
  for (let day = 1; day <= totalDays; day++) {
    const btn = document.createElement("button");
    btn.className = "day-tab" + (day === currentDay ? " active" : "");
    btn.textContent = `${day} ${MONTHS_GENITIVE[currentMonth]}`;
    btn.addEventListener("click", () => {
      currentDay = day;
      renderDays();
      renderSchedule();
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    daysStrip.appendChild(btn);
  }

  const activeBtn = daysStrip.querySelector(".day-tab.active");
  if (activeBtn) {
    activeBtn.scrollIntoView({ inline: "center", block: "nearest" });
  }
}

function renderSchedule() {
  const key = `${currentMonth}-${currentDay}`;
  const items = SCHEDULE_DATA[key] || [];

  if (!items.length) {
    scheduleList.innerHTML = `<div class="empty-day">На ${currentDay} ${MONTHS_GENITIVE[currentMonth]} подій немає</div>`;
    return;
  }

  scheduleList.innerHTML = items.map(item => `
    <article class="lesson-card">
      <div class="lesson-time">
        <span class="time-start">${item.start}</span>
        <span class="time-end">${item.end}</span>
      </div>
      <div class="lesson-divider"></div>
      <div class="lesson-body">
        <div class="lesson-type">${item.type}</div>
        <div class="lesson-title">${item.title}</div>
        <div class="lesson-room">${item.room}</div>
        <div class="lesson-group">${item.group}</div>
      </div>
    </article>
  `).join("");
}

function renderSubjectsWithRandomArcs() {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;

  subjectsList.innerHTML = SUBJECTS_SEMESTER_1.map(subjectName => {
    const score = randomScore60to75();
    const progressRatio = score / 100;
    const dashOffset = circumference * (1 - progressRatio);

    return `
      <div class="subject-row">
        <div class="subject-name">${subjectName}</div>
        <div class="score-ring-wrap" title="Бал: ${score} зі 100">
          <svg class="score-ring-svg" viewBox="0 0 44 44">
            <circle class="score-ring-track" cx="22" cy="22" r="${radius}"></circle>
            <circle
              class="score-ring-progress"
              cx="22"
              cy="22"
              r="${radius}"
              stroke-dasharray="${circumference.toFixed(2)}"
              stroke-dashoffset="${dashOffset.toFixed(2)}"
            ></circle>
          </svg>
          <span class="score-value">${score}</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderGroupList() {
  groupList.innerHTML = GROUP_STUDENTS.map((student, idx) => {
    const firstLetter = student.name.trim().charAt(0).toUpperCase();
    const bgColor = LETTER_COLORS[idx % LETTER_COLORS.length];

    return `
      <div class="student-row">
        <div class="student-badge-wrap">
          <span class="student-num">${idx + 1}</span>
          <div class="student-letter-box" style="background-color: ${bgColor};">${firstLetter}</div>
          <span class="student-status-dot"></span>
        </div>
        <div class="student-info">
          <div class="student-name">${student.name}</div>
          <div class="student-form">${student.form}</div>
        </div>
      </div>
    `;
  }).join("");
}

function showScreen(screenId, activeBottomTab = null) {
  screens.forEach(sec => {
    sec.classList.toggle("active", sec.id === `screen-${screenId}`);
  });

  if (screenId === "grades") {
    renderSubjectsWithRandomArcs();
  }

  if (activeBottomTab) {
    navItems.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === activeBottomTab);
    });
  }
}

function openMaintenance(sectionName) {
  modalTitle.textContent = sectionName ? `${sectionName} — На обслуговуванні` : "На обслуговуванні";
  modal.classList.remove("hidden");
}

function closeMaintenance() {
  modal.classList.add("hidden");
}

monthSelect.addEventListener("change", () => {
  currentMonth = Number(monthSelect.value);
  currentDay = 1;
  renderDays();
  renderSchedule();
});

backTodayBtn.addEventListener("click", () => {
  currentMonth = 11;
  currentDay = 4;
  monthSelect.value = "11";
  renderDays();
  renderSchedule();
});

navItems.forEach(btn => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    if (tab === "schedule") {
      showScreen("schedule", "schedule");
    } else if (tab === "profile") {
      showScreen("profile", "profile");
    } else {
      openMaintenance(btn.dataset.maintenance);
    }
  });
});

document.querySelectorAll(".cabinet-row").forEach(row => {
  row.addEventListener("click", () => {
    if (row.dataset.subscreen) {
      showScreen(row.dataset.subscreen, "profile");
    } else if (row.dataset.maintenance) {
      openMaintenance(row.dataset.maintenance);
    }
  });
});

document.querySelectorAll(".back-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.back || "profile";
    showScreen(target, "profile");
  });
});

document.querySelectorAll("[data-maintenance]").forEach(el => {
  if (!el.classList.contains("nav-item") && !el.classList.contains("cabinet-row")) {
    el.addEventListener("click", () => openMaintenance(el.dataset.maintenance));
  }
});

document.getElementById("avatarScheduleBtn").addEventListener("click", () => showScreen("profile", "profile"));
document.getElementById("avatarProfileBtn").addEventListener("click", () => showScreen("profile", "profile"));

closeModalBtn.addEventListener("click", closeMaintenance);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeMaintenance();
});

// Перший запуск
renderDays();
renderSchedule();
renderSubjectsWithRandomArcs();
renderGroupList();