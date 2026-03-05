import React, { useEffect } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import { User } from "../models/user";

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
    Button
} from "@mui/material";
import { useNavigate } from "react-router-dom"

const Users = () => {
    const [users, setUsers] = React.useState<User[]>([]);
    const [page, setPage] = React.useState(0);
    const perPage = 10;

    const navigate = useNavigate()

    useEffect(() => {
        (async () => {
            const { data } = await axios.get("ambassador");
            setUsers(data);
        })();
    }, []);

    return (
        <Layout>
            <TableContainer component={Paper} sx={{ marginTop: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>#</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {users.slice(page * perPage, (page + 1) * perPage).map((user: User) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.first_name} {user.last_name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Button variant="contained" color="primary"
                                        onClick={() => navigate(`/users/${user.id}/links`)}
                                    > View </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                    <TableFooter>
                        <TableRow>
                            <TablePagination
                                count={users.length}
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

export default Users;
