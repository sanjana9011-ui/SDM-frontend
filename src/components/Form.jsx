
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setProducts] = useState([])

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleSubmit = async () => {
        try {
            const res = await axios.post(
                "http://localhost:5000/api/add", data
            )
            console.log(res)
            alert("Data added")
            fetchdata()
        } catch (error) {
            console.log(error)
            alert("Data not saved")
        }
    }

    const fetchdata = async () => {
        try {
            const dt = await axios.get(
                "http://localhost:5000/api/ret"
            )
            setProducts(dt.data.data)
            console.log(dt)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchdata()
    }, [])

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #e0e7ff, #fce7f3)',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif'
        }}>

            <h1 style={{
                textAlign: 'center',
                color: '#312e81',
                fontSize: '32px',
                marginBottom: '10px'
            }}>
                Product Management
            </h1>

            <p style={{
                textAlign: 'center',
                color: '#64748b',
                marginBottom: '35px'
            }}>
                Add and manage your products easily
            </p>

            {/* Form Section */}
            <div style={{
                maxWidth: '450px',
                margin: 'auto',
                backgroundColor: 'white',
                padding: '30px',
                borderRadius: '18px',
                boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                marginBottom: '45px'
            }}>

                <h2 style={{
                    color: '#4338ca',
                    textAlign: 'center',
                    marginBottom: '25px'
                }}>
                    Add New Product
                </h2>

                <label style={labelStyle}>Product Name</label>
                <input
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Price</label>
                <input
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                    style={inputStyle}
                />

                <label style={labelStyle}>Product Image URL</label>
                <input
                    type="text"
                    placeholder="Paste image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                    style={inputStyle}
                />

                <button
                    onClick={handleSubmit}
                    style={{
                        width: '100%',
                        padding: '13px',
                        background: 'linear-gradient(90deg, #6366f1, #9333ea)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        marginTop: '15px'
                    }}
                >
                    + Add Product
                </button>

            </div>

            {/* Products Section */}
            <h2 style={{
                textAlign: 'center',
                color: '#312e81',
                marginBottom: '25px'
            }}>
                Our Products ({products.length})
            </h2>

            <div style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '25px',
                maxWidth: '1200px',
                margin: 'auto'
            }}>

                {products.map((prod, idx) => (
                    <Card
                        key={idx}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />
                ))}

            </div>

        </div>
    )
}

// Inline CSS styles

const labelStyle = {
    display: 'block',
    color: '#334155',
    fontWeight: 'bold',
    marginBottom: '8px',
    fontSize: '14px'
}

const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '18px',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: '#f8fafc'
}
