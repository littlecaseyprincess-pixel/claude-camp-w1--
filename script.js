function convertTemperature() {
    const temperature = Number(document.getElementById("temperature").value);
    const type = document.getElementById("temperatureType").value;
    const result = document.getElementById("temperatureResult");

    if (type === "c-to-f") {
        const fahrenheit = temperature * 9 / 5 + 32;
        result.textContent = `${temperature}°C = ${fahrenheit.toFixed(2)}°F`;
    } else {
        const celsius = (temperature - 32) * 5 / 9;
        result.textContent = `${temperature}°F = ${celsius.toFixed(2)}°C`;
    }
}

function greetUser() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const result = document.getElementById("greetingResult");

    result.textContent = `你好，${name}！你今年 ${age} 岁，祝你学习 Python 顺利！`;
}

function calculateTip() {
    const mealPrice = Number(document.getElementById("mealPrice").value);
    const tipPercent = Number(document.getElementById("tipPercent").value);
    const tip = mealPrice * tipPercent / 100;
    const total = mealPrice + tip;

    document.getElementById("tipResult").textContent =
        `小费是 ${tip.toFixed(2)} 元，总金额是 ${total.toFixed(2)} 元`;
}

function generatePassword() {
    const length = Number(document.getElementById("passwordLength").value);
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";

    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * characters.length);
        password += characters[index];
    }

    document.getElementById("passwordResult").textContent = `生成的密码是：${password}`;
}

function calculateBMI() {
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const bmi = weight / (height * height);
    let advice = "";

    if (bmi < 18.5) {
        advice = "体重偏轻，可以适当增加营养。";
    } else if (bmi < 24) {
        advice = "体重正常，请继续保持。";
    } else if (bmi < 28) {
        advice = "体重偏重，可以适当增加运动。";
    } else {
        advice = "体重较高，建议注意饮食并咨询专业人士。";
    }

    document.getElementById("bmiResult").textContent =
        `你的 BMI 是 ${bmi.toFixed(2)}。${advice}`;
}
