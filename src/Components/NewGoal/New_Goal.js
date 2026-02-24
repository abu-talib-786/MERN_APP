import React from "react";
import './New_Goal.css'
import { useState } from "react";

const New_Goal = props => {

    const [enteredText, setEnteredText] = useState("");
    const TextChangeHandler = (event) => {
        setEnteredText(event.target.value);
        console.log("TextChangeHandler called !", enteredText);
    }

    const addGoalHandler = event => {
        event.preventDefault();

        const NewGoal = {
            id: Math.random().toString(),
            text: enteredText
        };

        props.onAddGoal(NewGoal);
    };

    return (
        <form className="form-goal" onSubmit={addGoalHandler}>
            <input type="text" onChange={TextChangeHandler}/>
            <button type="submit">Add Goal</button>
        </form>
    )
}

export default New_Goal;