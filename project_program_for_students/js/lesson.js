const phoneInput1 = document.querySelector('#phone_input');
const phoneButton1 = document.querySelector('#phone_button');
const phoneSpan1 = document.querySelector('#phone_result');
// Метод querySelector ищет первый элемент в документе, который совпадает с указанным CSS-селектором. 
// В данном случае селектор #phone_input — это элемент с id="phone_input". 
// Если такой элемент найден, метод возвращает его; если нет — возвращает null.

const reqExp1 = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/;

phoneButton1.addEventListener('click', () => {
    if (reqExp1.test(phoneInput1.value)) {
        phoneSpan1.innerHTML = 'Этот номер существует';
        phoneSpan1.style.color = '#7FFF00';
    } else {
        phoneSpan1.innerHTML = 'Этот номер не существует';
        phoneSpan1.style.color = '#800000';
    }
});
// Российский номер
const phoneInput = document.querySelector('#phone_input_for_russian');
const phoneButton = document.querySelector('#phone_button_for_russian');
const phoneSpan = document.querySelector('#phone_result_for_russian');

const reqExp = /^\+7 [992]\d{2} \d{3}-\d{2}-\d{2}$/;

phoneButton.addEventListener('click', () => {
    if (reqExp.test(phoneInput.value)) {
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = '#7FFF00';
    } else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = '#800000';
    }
})


// TAB SLIDER
 const tabsContentCards = document.querySelectorAll('.tab_content_block');
 const tabsItems = document.querySelectorAll('.tab_content_item');
 const tabsItemsParents = document.querySelector('.tab_content_items');

 const highTabsContentCards = () =>{
    tabsContentCards.forEach((tabsContentCard)=>{
        tabsContentCard.style.display = 'none'
    })
    tabsItems.forEach((tabItem)=>{
        tabItem.classList.remove('tab_content_item_active')
    })
 }

 const showTabsContentCards = (indexElement = 0)=>{
    tabsContentCards[indexElement].style.display = 'flex';
    tabsItems[indexElement].classList.add('tab_content_item_active')
 }

 highTabsContentCards();
 showTabsContentCards();

 // кликабельность 
 tabsItemsParents.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex) =>{
            if(event.target === tabItem){
                highTabsContentCards()
                showTabsContentCards(tabItemIndex)
            }
        })
    }
 }


 let currentIndex = 0;// первая вскладка
 let intervalId; // Переменная для хранения интервала

 // Ф-ия для автоматического переключения

 const startAuthoSlider = ()=>{
    intervalId = setInterval(()=>{
        highTabsContentCards();
        showTabsContentCards(currentIndex);
        currentIndex = (currentIndex +1) % tabsItems.length
    }, 2000) //2 секунды (тк здесь не указывается в секундах указываем в милесекундах - 2000 =2 секунды))
 }
 //Запуск автослайдера
 startAuthoSlider()

 // Остановка слайдера при клике на вкладку
 tabsItemsParents.onclick = (event) => {
    clearInterval(intervalId);
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex) => {
            if(event.target === tabItem){
                highTabsContentCards();
                showTabsContentCards(tabItemIndex);
                currentIndex = tabItemIndex
                startAuthoSlider();
            }
        })
    }
 }



 //converter

 // Получаем input элементы
const somInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
    element.addEventListener('input', async () => {
        try {
            const response = await fetch('../data/converter.json');
            if (!response.ok) throw new Error('Не удалось загрузить данные');

            const data = await response.json();
            const value = parseFloat(element.value);

            if (!element.value || isNaN(value)) {
                target1.value = '';
                target2.value = '';
                return;
            }

            switch(currentType) {
                case 'som':
                    target1.value = (value / data.usd).toFixed(2);
                    target2.value = (value / data.eur).toFixed(2);
                    break;
                case 'usd':
                    target1.value = (value * data.usd).toFixed(2);
                    target2.value = ((value * data.usd) / data.eur).toFixed(2);
                    break;
                case 'eur':
                    target1.value = (value * data.eur).toFixed(2);
                    target2.value = ((value * data.eur) / data.usd).toFixed(2);
                    break;
            }
        } catch (error) {
            console.error(error);
        }
    });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');



//Card Swicher

// const card = document.querySelector('.card');
// const btnPrev = document.querySelector('#btn-prev');
// const btnNext = document.querySelector('#btn-next');

// let count = 1
// const totalCards = 200

// async function getCardData(cardNumber){
//     try{

//         const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${cardNumber}`);
//         if(!response.ok){
//             throw new Error('Error in server')
//         }
//         return await response.json()

//     }catch (error){
//         console.log('errrr data: ', error);
//         return null;
        
//     }
// }

// function updateCard(cardData){
//     card.innerHTML = `
//     <p>${cardData.title}</p>
//     <p style='color: ${cardData.completed ? "green": "yellow"}'> ${cardData.completed}
//     <span>${cardData.id}</span>
//     `
// }


const card = document.querySelector('.card');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');

let count = 1;
const totalCards = 200;

async function getCardData(cardNumber) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${cardNumber}`);
        if (!response.ok) throw new Error('Error in server');
        return await response.json();
    } catch (error) {
        console.log('errrr data: ', error);
        return null;
    }
}

function updateCard(cardData) {
    if (!cardData) return;
    card.innerHTML = `
        <p>${cardData.title}</p>
        <p style="color: ${cardData.completed ? "green" : "yellow"}">
            Completed: ${cardData.completed}
        </p>
        <span>ID: ${cardData.id}</span>
    `;
}

// Начальная загрузка карточки
getCardData(count).then(updateCard);

// Обработчики кнопок
btnPrev.addEventListener('click', () => {
    if (count > 1) count--;
    getCardData(count).then(updateCard);
});

btnNext.addEventListener('click', () => {
    if (count < totalCards) count++;
    getCardData(count).then(updateCard);
});


// 5: ПОГОДА 

const cityNameInput = document.querySelector('.cityName');
const citySpan = document.querySelector('.city');
const tempSpan = document.querySelector('.temp');

// API
const API_KEY = '5f49bcc2f4e4b04bce3b04442ae5d70c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const getWeatherData = async (city) => {
    // Состояние загрузки
    citySpan.textContent = 'Загрузка...';
    tempSpan.textContent = '';

    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);

        if (!response.ok) {
            if (response.status === 404) {
                citySpan.textContent = `Город "${city}" не найден 🏙️`;
                tempSpan.textContent = '';
            } else {
                throw new Error(`Ошибка HTTP: ${response.status}`);
            }
            return;
        }

        const data = await response.json();

        // Данные
        citySpan.textContent = data.name;
        tempSpan.textContent = `${Math.round(data.main.temp)}°C`;

    } catch (error) {
        console.error('Ошибка при получении данных о погоде:', error);
        citySpan.textContent = 'Ошибка загрузки данных ⚠️';
        tempSpan.textContent = '';
    }
};

// Запрос по Enter
cityNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const city = cityNameInput.value.trim();

        if (city) {
            getWeatherData(city);
        } else {
            citySpan.textContent = 'Введите название города';
            tempSpan.textContent = '';
        }
    }
});

// Погода по умолчанию
getWeatherData('Bishkek');

