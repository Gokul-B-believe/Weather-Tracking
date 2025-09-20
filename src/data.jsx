import React from 'react'

function data() {
    const apiKey = '';
    const url = '';
    const input = document.getElementById("textt").value;

    const details = async (e) => {
        if (input == '') {
            e.preventDefault();
            alert("Enter the text");
        }
        try {
            const res = await fetch(url);
            const data = await res.json();
            if (res.ok) {
                setWeather(data)
            }
        }
        catch (error) {
            setWeather(error);
        }

    }
    return (
        <>
            <div>data</div>
            <button onClick={details}>Click</button>
        </>
    )
}

export default data