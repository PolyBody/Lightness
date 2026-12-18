import './styles.css'
import { supabase } from './supabase'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  app.innerHTML = `
    <main class="auth-page">
      <section class="auth-card">
        <div class="logo">LIGHT<span>NESS</span></div>
        <p class="subtitle">Твой игровой мир начинается здесь</p>

        <div class="tabs">
          <button class="tab active" id="loginTab">Войти</button>
          <button class="tab" id="registerTab">Создать аккаунт</button>
        </div>

        <form id="authForm">
          <label>Email</label>
          <input id="email" type="email" placeholder="name@example.com" required />

          <label>Пароль</label>
          <input id="password" type="password" placeholder="Введите пароль" required />

          <button class="submit" type="submit" id="submitButton">Войти</button>
          <p id="message"></p>
        </form>
      </section>
    </main>
  `

  let mode: 'login' | 'register' = 'login'

  const loginTab = document.querySelector('#loginTab')!
  const registerTab = document.querySelector('#registerTab')!
  const submitButton = document.querySelector<HTMLButtonElement>('#submitButton')!

  function setMode(nextMode: 'login' | 'register') {
    mode = nextMode
    loginTab.classList.toggle('active', mode === 'login')
    registerTab.classList.toggle('active', mode === 'register')
    submitButton.textContent = mode === 'login' ? 'Войти' : 'Создать аккаунт'
  }

  loginTab.addEventListener('click', () => setMode('login'))
  registerTab.addEventListener('click', () => setMode('register'))

  document.querySelector('#authForm')!.addEventListener('submit', async (event) => {
    event.preventDefault()

    const email = (document.querySelector('#email') as HTMLInputElement).value
    const password = (document.querySelector('#password') as HTMLInputElement).value
    const message = document.querySelector('#message')!

    submitButton.disabled = true
    message.textContent = 'Подождите...'

    try {
      const result = mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })

      if (result.error) throw result.error

      message.textContent = mode === 'login'
        ? 'Вы успешно вошли!'
        : 'Аккаунт создан! Проверьте почту для подтверждения.'
    } catch (error) {
      message.textContent = error instanceof Error
        ? error.message
        : 'Произошла ошибка'
    } finally {
      submitButton.disabled = false
    }
  })
}
