"use strict";

// Справочник плотности материалов, кг/м³
const materials = {
    steel: 7850,
    aluminum: 2700,
    copper: 8960,
    brass: 8500,
    titanium: 4500
};

// Проверка справочника
console.log("Engineering Calculator initialized");
console.table(materials);
// Получение элементов HTML
const calculatorForm = document.getElementById("calculator-form");

const massResult = document.getElementById("mass");
const volumeResult = document.getElementById("volume");
const densityResult = document.getElementById("density");

// Очистка устаревших результатов
function clearResults() {
    massResult.textContent = "—";
    volumeResult.textContent = "—";
    densityResult.textContent = "—";
}

// Очистка результатов при изменении параметров
calculatorForm.addEventListener("input", clearResults);
calculatorForm.addEventListener("change", clearResults);

// Проверка подключения элементов
console.log("DOM elements:");
console.log(calculatorForm);
console.log(massResult);
console.log(volumeResult);
console.log(densityResult);
// Расчёт объёма детали в мм³
function calculateVolume(length, width, thickness) {
    return length * width * thickness;
}

// Расчёт массы детали в кг
function calculateMass(volume, density) {
    return (volume / 1e9) * density;
}

// Обработка отправки формы
document.getElementById("calculator-form")
    .addEventListener("submit", function (event) {

    event.preventDefault();

    // Получение параметров детали
    const material = document.getElementById("material").value;
    const length = Number(document.getElementById("length").value);
    const width = Number(document.getElementById("width").value);
    const thickness = Number(document.getElementById("thickness").value);

    // Получение плотности материала
    const density = materials[material];

    // Выполнение расчётов
    const volume = calculateVolume(length, width, thickness);
    const mass = calculateMass(volume, density);

    // Отображение результатов
    document.getElementById("mass").textContent = mass.toFixed(2);
    document.getElementById("volume").textContent = (volume / 1000).toFixed(2);
    document.getElementById("density").textContent = density;

    console.log("Calculation completed");
});// Обработка сброса формы
document.getElementById("calculator-form")
    .addEventListener("reset", function () {

    document.getElementById("mass").textContent = "—";
    document.getElementById("volume").textContent = "—";
    document.getElementById("density").textContent = "—";

    console.log("Calculator reset");
});