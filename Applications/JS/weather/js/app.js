const cityForm = document.querySelector('[data-js="change-location"]')
const cityCardContainer = document.querySelector('[data-js="city-card"]')
const cityNameContainer = document.querySelector('[data-js="city-name"]')
const cityWeatherContainer = document.querySelector('[data-js="city-weather"]')
const cityTemperatureContainer = document.querySelector(
  '[data-js="city-temperature"]',
)
const timeImg = document.querySelector('[data-js="time"]')
const timeIconContainer = document.querySelector('[data-js="time-icon"]')

const showCityCardContainer = () => {
  const isCityCardHidden = cityCardContainer.classList.contains('d-none')
  if (isCityCardHidden) {
    cityCardContainer.classList.remove('d-none')
  }
}

const showCityWeatherInfo = async inputValue => {
  const [{ Key, LocalizedName }] = await getCityData(inputValue)
  const [{ IsDayTime, Temperature, WeatherIcon, WeatherText }] =
    await getWeatherCity(Key)

  const timeIcon = `<img src="../src/icons/${WeatherIcon}.svg" />`

  timeImg.src = IsDayTime ? '../src/day.svg' : '../src/night.svg'
  timeIconContainer.innerHTML = timeIcon
  cityNameContainer.textContent = LocalizedName
  cityWeatherContainer.textContent = WeatherText
  cityTemperatureContainer.textContent = Temperature.Metric.Value

  showCityCardContainer()
}

const showCityLocalStorage = () => {
  const city = localStorage.getItem('city')

  if (city) {
    showCityWeatherInfo(city)
  }
}

cityForm.addEventListener('submit', async event => {
  event.preventDefault()

  const inputValue = event.target.city.value
  showCityWeatherInfo(inputValue)

  localStorage.setItem('city', inputValue)

  cityForm.reset()
})

showCityLocalStorage()
