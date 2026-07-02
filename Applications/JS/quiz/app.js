const quizForm = document.querySelector('.quiz-form')
const finalScoreContainer = document.querySelector('.final-score-container')

const correctAnswers = ['D', 'A', 'C', 'A', 'A']
let score = 0

const getUsersAnswers = () =>
  correctAnswers.map((_, index) => quizForm[`inputQuestion${index + 1}`].value)

const calculateUserScore = userAnswers =>
  userAnswers.forEach((userAnswer, index) => {
    if (userAnswer === correctAnswers[index]) {
      score += 20
    }
  })

const showFinalScore = () => {
  scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth',
  })

  const isFinalScoreContainerHidden =
    finalScoreContainer.classList.contains('d-none')

  if (isFinalScoreContainerHidden) {
    finalScoreContainer.classList.remove('d-none')
  }
}

const animatedFinalScore = () => {
  let counter = 0
  const timer = setInterval(() => {
    if (counter === score) {
      clearInterval(timer)
    }

    finalScoreContainer.querySelector('span').textContent = `${counter++}%`
  }, 15)
}

quizForm.addEventListener('submit', event => {
  event.preventDefault()
  score = 0

  const userAnswers = getUsersAnswers()

  calculateUserScore(userAnswers)
  showFinalScore()
  animatedFinalScore()
})
