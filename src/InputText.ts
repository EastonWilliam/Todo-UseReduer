import React, { useState, useReducer } from "react"
import { initialState, reducer } from './reducer'

const InputText = () => {
    const [text, setText] = useState("");
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleDelete = id => {
        dispatch({ type: 'Delete', payload: id });
    }

    const handleAdd = e => {
        if (e.KeyCode === 13  {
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
    onchange = { e => setText(e.target.value)}
pla
    </>
    )
}