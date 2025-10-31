import './App.css'


function App({display}) {
  return(
    <>
      <Hello display = "Sohum"/>
      <Hello display = "is Good!"> 
        
      </Hello>
    </>
  )
}

function Hello({display}) {
  return(
    <p>{display}</p>
  )
}

export default App