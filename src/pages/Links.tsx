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
import { Link } from "../models/link";
import { useParams } from "react-router-dom";

const Links = (props: any) => {
    const { id } = useParams();
    const [links, setLinks] = React.useState<Link[]>([]);
    const [page, setPage] = React.useState(0);
    const perPage = 10;

    useEffect(() => {
        (async () => {
            const { data } = await axios.get(`users/${id}/links`);
            setLinks(data);
        })();
    }, [id]);

    return (
        <Layout>
            <TableContainer component={Paper} sx={{ marginTop: 3 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>#</TableCell>
                            <TableCell>Code</TableCell>
                            <TableCell>Count</TableCell>
                            <TableCell>Revenue</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {links.slice(page * perPage, (page + 1) * perPage).map((link: Link) => (
                            <TableRow key={link.id}>
                                <TableCell>{link.id}</TableCell>
                                <TableCell>{link.code}</TableCell>
                                <TableCell>{link.orders?.length ?? 0}</TableCell>
                                <TableCell>
                                    {link.orders?.reduce((sum, order) => sum + order.total, 0) ?? 0}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>

                    <TableFooter>
                        <TableRow>
                            <TablePagination
                                count={links.length}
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

export default Links;
