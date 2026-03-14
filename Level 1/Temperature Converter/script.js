// Temperature Converter logic
const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const kelvinInput = document.getElementById('kelvin');
const resetBtn = document.getElementById('reset-btn');

function updateCelsius(c) {
    fahrenheitInput.value = ((c * 9/5) + 32).toFixed(2);
    kelvinInput.value = (parseFloat(c) + 273.15).toFixed(2);
}

function updateFahrenheit(f) {
    celsiusInput.value = ((f - 32) * 5/9).toFixed(2);
    kelvinInput.value = ((parseFloat(f) - 32) * 5/9 + 273.15).toFixed(2);
}

function updateKelvin(k) {
    celsiusInput.value = (k - 273.15).toFixed(2);
    fahrenheitInput.value = ((k - 273.15) * 9/5 + 32).toFixed(2);
}

celsiusInput.addEventListener('input', () => {
    if (celsiusInput.value === '') {
        fahrenheitInput.value = '';
        kelvinInput.value = '';
    } else {
        updateCelsius(parseFloat(celsiusInput.value));
    }
});

fahrenheitInput.addEventListener('input', () => {
    if (fahrenheitInput.value === '') {
        celsiusInput.value = '';
        kelvinInput.value = '';
    } else {
        updateFahrenheit(parseFloat(fahrenheitInput.value));
    }
});

kelvinInput.addEventListener('input', () => {
    if (kelvinInput.value === '') {
        celsiusInput.value = '';
        fahrenheitInput.value = '';
    } else {
        updateKelvin(parseFloat(kelvinInput.value));
    }
});

resetBtn.addEventListener('click', () => {
    celsiusInput.value = '';
    fahrenheitInput.value = '';
    kelvinInput.value = '';
});
