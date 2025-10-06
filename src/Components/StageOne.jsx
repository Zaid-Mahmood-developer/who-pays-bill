import { Form, Button, Alert } from "react-bootstrap";
import { useContext, useRef, useState } from "react";
import { MyContext } from "../Context/MyProvider";

const StageOne = () => {
    const textInput = useRef();
    const context = useContext(MyContext);
    const [error, setError] = useState([false, ""])
    const handleSubmit = (e) => {
        e.preventDefault();
        const value = textInput.current.value;
        const validate = validateInput(value)
        if (validate) {
            setError([false, ""])
            context.addPlayer(value);
            textInput.current.value = "";
        }
    }

    const validateInput = (value) => {
        if (value === "") {
            setError([true, "Sorry, Enter something to add"])
            return false;
        }
        if (value.length <= 2) {
            setError([true, "Sorry you need to enter atleast three characters"])
            return false;
        }
        context.loser()
        return true;
        
    }

    return (
        <form className="mt-4" onSubmit={handleSubmit}>
            <Form.Group>
                <Form.Control type="text" placeholder="Add Player Name" name="player" ref={textInput} />
            </Form.Group>
            {error[0] ? <Alert>{error[1]}</Alert> : null}
            <Button type="submit" className="miami" variant="primary">Add Player</Button>
            {context.player && context.player.length > 0 ? (
                <>
                    <div>
                        <hr />
                        <div>
                            {context.player.map((player, id) => (
                                <ul key={id} className="list-group">
                                    <li className="list-group-item d-flex justify-content-between align-item-center list-group-item-action" >
                                        <p>{player}</p>
                                        <span onClick={() => context.removePlayer(id)} className="badge badge-danger">X</span>
                                    </li>
                                </ul>
                            ))}
                        </div>
                        <div onClick={()=>context.next()} className="action_button">Next</div>
                    </div>
                </>
            ) : null}
        </form>
    )
}

export default StageOne
