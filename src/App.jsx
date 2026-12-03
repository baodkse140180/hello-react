import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="default-page">
      <section id="center">
        <div className="hero-art" aria-label="Logo React và Vite">
          <div className="hero-glow" />
          <img src={heroImg} className="base" width="170" height="179" alt="Vite lập thể" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div className="intro">
          <span className="eyebrow">Xin chào, mình là</span>
          <h1>Đoàn Khoa Bảo</h1>
          <p>Frontend Learner · React Developer · UI Enthusiast</p>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((value) => value + 1)}
        >
          Đã tương tác: <strong>{count}</strong>
        </button>
      </section>

      <section id="next-steps">
        <article id="docs">
          <div className="section-icon purple-icon">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 3h10a2 2 0 0 1 2 2v16l-7-4-7 4V5a2 2 0 0 1 2-2Z" />
            </svg>
          </div>
          <h2>Tài liệu học tập</h2>
          <p>Bắt đầu với công nghệ nền tảng.</p>
          <div className="card-links">
            <a href="https://vite.dev/" target="_blank" rel="noreferrer">
              <img className="logo" src={viteLogo} alt="" />
              Vite
            </a>
            <a href="https://react.dev/" target="_blank" rel="noreferrer">
              <img className="button-icon" src={reactLogo} alt="" />
              React
            </a>
          </div>
        </article>

        <article id="social">
          <div className="section-icon blue-icon">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 11a4 4 0 1 0-8 0v2H6v2h2v5h3v-5h2v5h3v-5h2v-2h-2v-2Zm-4-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
            </svg>
          </div>
          <h2>Kết nối cùng mình</h2>
          <p>Nơi chia sẻ mã nguồn và dự án học tập.</p>
          <div className="card-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
              </svg>
              GitHub
            </a>
            <a href="https://discord.com/" target="_blank" rel="noreferrer">
              <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.5 5.3A16 16 0 0 0 15.4 4l-.5 1c-1.9-.3-3.8-.3-5.7 0l-.5-1a16 16 0 0 0-4.2 1.3C1.8 9 1.1 12.7 1.4 16.3c1.8 1.3 3.5 2.1 5.2 2.6l1.2-1.7a7 7 0 0 1-1.9-.9l.5-.4c3.7 1.7 7.5 1.7 11.1 0l.5.4c-.6.4-1.2.7-1.9.9l1.2 1.7c1.7-.5 3.4-1.3 5.2-2.6.4-4.2-.7-7.8-3-11ZM8.8 14.2c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
              </svg>
              Discord
            </a>
          </div>
        </article>
      </section>

      <div className="marquee-container" aria-label="Thông tin cá nhân">
        <div className="marquee-text">
          <span>STT: 1</span>
          <i>•</i>
          <span>Đoàn Khoa Bảo</span>
          <i>•</i>
          <span>Chuyên ngành hẹp: Hacker</span>
          <i>•</i>
          <span>Đang học: Lập trình ứng dụng Web</span>
          <i>•</i>
        </div>
      </div>
    </main>
  )
}

export default App
