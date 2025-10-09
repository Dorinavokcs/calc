import { useState, useEffect } from 'react'
import './App.css'
import Calculator from './components/Calculator'

function App() {
  const [DarkMode, setDarkMode] = useState<boolean>(false)

  useEffect(() => {
    if (DarkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode') 
    }
  }, [DarkMode])
  
  return (
    <>
      <header className={`${DarkMode ? "bg-purple-600 shadow-amber-500/50" : "bg-purple-200 shadow-amber-500/50"}py-6 text-center shadow-md`}>
        <h1 className='text-5xl'>Egyszeru számológép</h1>
        <button
          className={`bg-gray-600 px-4 pb-1 rounded-2xl mt-2 cursor-pointer`}
          onClick={() => setDarkMode(prev => !prev)}
        >
          {DarkMode ? "☀️" : "🌑"}
        </button>
      </header>
      <main className='flex flex-col items-center gap-5 justify-center h-[40vh]'>
        <Calculator darkT={DarkMode} />
      </main>
    </>
  )
}

export default App
