import React, { useState, useReducer, FC } from "react"
import { initialState, reducer } from './reducer'

const InputText: FC = () => {
    const [text, setText] = useState("");
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleDelete = (id: number) => {
        dispatch({ type: 'Delete', payload: id });
    }

    const handleAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter")  {
            if (text === "") return
            dispatch({
                type: "Add Todo",
                payload: {
                    id: Math.random(),
                    text
                }
            })
            setText("");
        }
    }

    return (
        <>
            <input type= "text"
                value = { text }
                onChange = { e => setText(e.target.value)}
                onKeyDown = { handleAdd }
            />
            <ul>
                { state.todos.map(todo => (
                    <li key={ todo.id }>
                        { todo.text }
                        <button onClick={ () => handleDelete(todo.id) }>Delete</button>
                    </li>
                )) }
            </ul>
        </>
    )
}