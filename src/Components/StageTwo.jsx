import { useContext } from "react"
import { MyContext } from "../Context/MyProvider"
const StageTwo = () => {
  const context = useContext(MyContext);
  console.log(context)
  return (
    <div>
      <div className="result_wrapper">
        <h3>The Losser is : {context.result}</h3>
        
      </div>
      <div className="action_button" onClick={() => context.resetGame()}>
        Start Over
      </div>
      <div className="action_button btn_2" onClick={() => context.loser()}>Get new looser</div>
    </div>
  )
}

export default StageTwo
