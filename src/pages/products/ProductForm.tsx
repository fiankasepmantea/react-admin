import React, { useState, SyntheticEvent, useEffect } from "react";
import Layout from "../../components/Layout";
import { Button, TextField } from "@mui/material";
import { Navigate, useParams } from 'react-router-dom';
import axios from "axios";
const ProductForm = (props: any) => {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [price, setPrice] = useState("");
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        if (id) {
            (async () => {
                const { data } = await axios.get(`products/${id}`);
                setTitle(data.title);
                setDescription(data.description);
                setImage(data.image);
                setPrice(data.price);
            })();
        }
    }, [id]);
    const handleSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();

        const data = {
            title,
            description,
            image,
            price: Number(price),
        }

        if (id) {
            await axios.put(`products/${id}`, data);
        } else {
            await axios.post("products", data);
        }

        setRedirect(true);
    };

    if (redirect) {
        return <Navigate to="/products" />
    }

    return (
        <Layout>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <TextField
                        label="Title"
                        fullWidth
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <TextField
                        label="Description"
                        multiline
                        rows={4}
                        fullWidth
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <TextField
                        label="Image URL"
                        fullWidth
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <TextField
                        label="Price"
                        type="number"
                        fullWidth
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>

                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    fullWidth
                >
                    Submit
                </Button>
            </form>
        </Layout>
    );
};

export default ProductForm;