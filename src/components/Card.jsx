
import React from 'react'
import axios from 'axios'

export default function Card({image, name, price, pid}) {

    const stl = {
        backgroundColor: '#ffffff',
        color: '#333333',
        height: '280px',
        width: '220px',
        border: '1px solid #e5e7eb',
        borderRadius: '15px',
        padding: '12px',
        margin: '15px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
        transition: '0.3s',
        overflow: 'hidden'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(
                `http://localhost:5000/api/delete/${idd}`
            )
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl}>

            <img
                src={image}
                alt={name}
                style={{
                    height: '140px',
                    width: '100%',
                    objectFit: 'cover',
                    borderRadius: '10px',
                    backgroundColor: '#f3f4f6'
                }}
            />

            <h3 style={{
                fontSize: '18px',
                color: '#1f2937',
                margin: '12px 0 5px',
                fontWeight: 'bold'
            }}>
                {name}
            </h3>

            <h5 style={{
                fontSize: '17px',
                color: '#2563eb',
                margin: '8px 0 12px'
            }}>
                ${price}
            </h5>

            <button
                onClick={() => handleDelete(pid)}
                style={{
                    backgroundColor: '#ef4444',
                    color: 'white',
                    border: 'none',
                    padding: '9px 22px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                }}
            >
                Delete
            </button>

        </div>
    )
}
