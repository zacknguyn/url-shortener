import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { getUrl, getUrls, postUrl } from './api/api'

function App() {
  const [originalUrl, setOriginalUrl] = useState(null);
  const [shortUrl, setShortUrl] = useState("abc123");
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`localhost:5173/api/${shortUrl}`);
      setIsCopied(true);

      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!originalUrl) {
      console.log('No URL entered');
      return;
    }

    try {
      const data = await postUrl(originalUrl);
      console.log('Success:', data);
      setShortUrl(data.shortCode)
    } catch (error) {
      console.error('Error shortening URL:', error);
    }
  };

  return (
    <>
      <section id="center">
        <div>
          <h1>Url Shortener</h1>
          <p>
            Enter <code>https://google.com</code> and <strong>submit</strong> to see your short URL
          </p>
        </div>

        {/* URL Shortener Form */}
        <form className="url-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="url"
              className="url-input"
              placeholder="https://example.com/your-long-url"
              required
              onChange={(e) => setOriginalUrl(e.target.value)}
            />
            <button type="submit" className="counter">
              Shorten URL
            </button>
          </div>
        </form>

        <div className="result-section">
          <div className="result-card">
            <p className="result-label">Your shortened URL:</p>
            <div className="url-output">
              <code className="short-url">localhost:5173/api/{shortUrl}</code>
              <button className="copy-btn" onClick={handleCopy}>
                {isCopied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="original-url">
              Original: https://www.example.com/some/very/long/url/path
            </p>
          </div>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Check all urls</h2>
          <p>This is where you could check out all urls that already been shortened</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Check specific URL</h2>
          <p>You might wonder how's your url doing. You could check them out by just inputting the minimized code here.</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
