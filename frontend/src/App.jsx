import './styles/main.scss'
import FileUpload from './components/FileUpload'

function App() {
  return (
    <>
      <div className="bg-animation">
        <div id="stars"></div>
        <div id="stars2"></div>
        <div id="stars3"></div>
      </div>
      <div className="app-container">
        <FileUpload />
      </div>
    </>
  )
}

export default App
