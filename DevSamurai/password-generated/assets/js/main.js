const passwordInputEl = document.querySelector('[data-password="password"]')
let passwordLengthChars = 16
const passwordInputRangeEl = document.querySelector(
  '[data-password="password-length"]',
)
const copyButton = document.querySelector('[data-password="copy-button"]')

function generatedPassword() {
  const chars =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!@#$%&*(){}]'
  let password = ''

  for (let i = 0; i < passwordLengthChars; i++) {
    const randomCharsNumber = Math.floor(Math.random() * chars.length)

    password += chars.substring(randomCharsNumber, randomCharsNumber + 1)
  }

  passwordInputEl.value = password
}

passwordInputRangeEl.addEventListener('input', () => {
  passwordLengthChars = passwordInputRangeEl.value
  generatedPassword()
})

function copy() {
  navigator.clipboard.writeText(passwordInputEl.value)
}

document
  .querySelector('[data-password="copy-button"]')
  .addEventListener('click', copy)
document.querySelector('[data-password="copy"]').addEventListener('click', copy)

generatedPassword()
