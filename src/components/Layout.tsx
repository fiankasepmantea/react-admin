import { useEffect, useState } from "react";
import axios from "axios";
import { useAppDispatch } from "../redux/hooks";
import { setUser, logoutUser } from "../redux/slices/userSlice";
import Nav from "./Nav";
import Menu from "./Menu";
import { Navigate } from "react-router-dom";

const Layout = (props: any) => {
    const dispatch = useAppDispatch();
    const [redirect, setRedirect] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get("/usercookie");
                dispatch(setUser(data));
            } catch {
                dispatch(logoutUser());
                setRedirect(true);
            }
        })();
    }, []);

    if (redirect) return <Navigate to="/login" />;

    return (
        <>
            <Nav />
            <div className="container-fluid">
                <div className="row">
                    <Menu />
                    <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4">
                        {props.children}
                    </main>
                </div>
            </div>
        </>
    );
};

export default Layout;
