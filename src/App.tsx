import './App.css'
import Calculator from './components/Calculator'

function App() {

  return (
    <>
      <header className='bg-amber-50 py-3 text-center shadow-lg shadow-amber-500/50'>
        <h1 className='text-5xl'>Egyszeru számológép</h1>
      </header>
      <main className='flex justify-center items-center h-[80vh]'> 
        <Calculator/>
      </main>
    </>
  )
}

export default App
