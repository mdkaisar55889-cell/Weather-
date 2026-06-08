// --- NEXURA SKY WEATHER LOGIC ENGINE ---

// 1. तुम्हारी सीक्रेट API Key और बेस URL
const apiKey = "0a70b4f3eb11369c149ae48dd7642430";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// 2. HTML Elements को वेरिएबल्स में पकड़ना
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorBox = document.getElementById('error-box');

const cityName = document.getElementById('city-name');
const weatherDesc = document.getElementById('weather-desc');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const weatherIcon = document.getElementById('weather-icon');

// 3. सर्च बटन पर क्लिक इवेंट लगाना
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city !== "") {
        checkWeather(city);
    }
});

// 4. कीबोर्ड के 'Enter' बटन से भी सर्च होना चाहिए (User Experience)
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city !== "") {
            checkWeather(city);
        }
    }
});

// 5. 🚀 ASYNC/AWAIT - इंटरनेट से लाइव मौसम का डेटा खींचने वाला फंक्शन
async function checkWeather(city) {
    try {
        // fetch() की मदद से सर्वर को सिग्नल भेजना
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        // कंडीशन: अगर शहर का नाम गलत है (Error 404)
        if (response.status === 404) {
            errorBox.style.display = "block";    // एरर मैसेज दिखाओ
            weatherCard.style.display = "none";  // पुराना वेदर कार्ड छिपाओ
            return;
        }

        // सर्वर से मिले डेटा को JSON (जावास्क्रिप्ट ऑब्जेक्ट) में बदलना
        const data = await response.json();
        
        console.log(data); // अपने क्रोम कंसोल में पूरा डेटा चेक करने के लिए भाई

        // --- DOM MANIPULATION: स्क्रीन पर डेटा चमकाना ---
        
        // A. शहर का नाम और देश (जैसे: Patna, IN)
        cityName.innerText = `${data.name}, ${data.sys.country}`;
        
        // B. मौसम का हाल (जैसे: cloudy, rain)
        weatherDesc.innerText = data.weather[0].description;
        
        // C. तापमान (Math.round से दशमलव हटाकर गोल नंबर करेंगे, जैसे: 28.6°C -> 29°C)
        temperature.innerText = `${Math.round(data.main.temp)}°C`;
        
        // D. ह्यूमिडिटी और हवा की रफ्तार
        humidity.innerText = `${data.main.humidity}%`;
        windSpeed.innerText = `${data.wind.speed} km/h`;
        
        // E. मौसम के हिसाब से लाइव आइकॉन बदलना
        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        // सब सही होने पर एरर बॉक्स छुपाओ और वेदर कार्ड को दिखाओ
        errorBox.style.display = "none";
        weatherCard.style.display = "block";

    } catch (error) {
        console.error("Kuch gadbad hui bhai:", error);
        alert("Internet issue ya koi server error hai bhai!");
    }
}
