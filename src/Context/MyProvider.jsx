import { createContext, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyContext = createContext();

const MyProvider = (props) => {
    const [stage, setStage] = useState(1);
    const [player, setPlayer] = useState([]);
    const [result, setResult] = useState("");

    const addPlayerHandler = (name) => {
        setPlayer((prev) => ([...prev, name]))
    }

    const removePlayerHandler = (id) => {
        let newArray = [...player];
        newArray.splice(id, 1);
        setPlayer(newArray)
    }

    const newHandler = () => {
        if (player.length < 2) {
            toast.error("You need more than one player", { position: "top-left", autoClose: 5000 })
        } else {
            setStage(2)
        }
    }
    const generateLoser = () => {
        const result = player[Math.floor(Math.random() * player.length)]
        setResult(result)
    }

    const resetGameHandler = () => {
        setStage(1);
        setPlayer([])
        setResult("")
    }

    return (
        <>
            <MyContext.Provider
                value={{
                    // State
                    stage: stage,
                    player: player,
                    result: result,
                    addPlayer: addPlayerHandler,
                    removePlayer: removePlayerHandler,
                    next: newHandler,
                    loser: generateLoser,
                    resetGame: resetGameHandler
                }}>

                {props.children}
            </MyContext.Provider>
            < ToastContainer />
        </>
    )
}

export { MyProvider, MyContext };
