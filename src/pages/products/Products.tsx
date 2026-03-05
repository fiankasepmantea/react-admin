import React, { useEffect } from "react";
import Layout from "../../components/Layout";
import axios from "axios";
import { Product } from "../../models/product";

import {
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    Paper,
    TableFooter,
    TablePagination,
    Button,
    ToggleButtonGroup
} from "@mui/material";

const Products = () => {
    const [products, setProducts] = React.useState<Product[]>([]);
    const [page, setPage] = React.useState(0);
    const perPage = 10;

    useEffect(() => {
        (async () => {
            const { data } = await axios.get("products");
            setProducts(data);
        })();
    }, []);

    const handleDelete = async (id: number) => {
        if (window.confirm("Are you sure?")) {
            await axios.delete(`products/${id}`);
            setProducts(products.filter((product) => product.id !== id));
        }
    };
    return (
        <Layout>

            <div className="pt-3 pb-2 mb-3 border-bottom">
                <Button
                    component="a"
                    href="/products/create"
                    variant="contained"
                    color="primary"
                >
                    Add
                </Button>
            </div>

            <TableContainer component={Paper} sx={{ marginTop: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>#</TableCell>
                            <TableCell>Image</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Price</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {products.slice(page * perPage, (page + 1) * perPage).map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>{product.id}</TableCell>
                                <TableCell>
                                    <img
                                        src={product.image}
                                        width={50}
                                    />
                                </TableCell>
                                <TableCell>{product.title}</TableCell>
                                <TableCell>{product.description}</TableCell>
                                <TableCell>{product.price}</TableCell>
                                <TableCell>
                                    <ToggleButtonGroup>
                                        <Button variant="contained" color="primary"
                                            href={`/products/${product.id}/edit`}
                                        > Edit </Button>
                                        <Button variant="contained" color="secondary"
                                            onClick={() => handleDelete(product.id)}
                                        > Delete </Button>
                                    </ToggleButtonGroup>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                    <TableFooter>
                        <TableRow>
                            <TablePagination
                                count={products.length}
                                page={page}
                                onPageChange={(event, newPage) => setPage(newPage)}
                                rowsPerPage={perPage}
                                rowsPerPageOptions={[perPage]}
                            />
                        </TableRow>
                    </TableFooter>
                </Table>
            </TableContainer>
        </Layout>
    );
};

export default Products;
