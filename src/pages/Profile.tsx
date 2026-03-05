import React, { useState, useEffect, SyntheticEvent } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import {
  Button,
  TextField,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { updateUser } from "../redux/slices/userSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const loadUserData = async () => {
    try {
      const { data } = await axios.get("/usercookie");
      setFirstName(data.first_name);
      setLastName(data.last_name);
      setEmail(data.email);
    } catch (error) {
      console.error("Failed to load profile data:", error);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const handleInfoSubmit = async (e: SyntheticEvent) => {
  e.preventDefault();
  try {
    const { data } = await axios.put("/users/info", {
      first_name: firstName,
      last_name: lastName,
      email,
    });

    dispatch(updateUser(data)); // 🔥 UPDATE REDUX WITHOUT RELOAD
    alert("Account information updated successfully!");
  } catch (error) {
    console.error("Failed to update account information:", error);
    alert("An error occurred while saving.");
  }
};


  const handlePasswordSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      alert("Password and confirmation do not match.");
      return;
    }

    try {
      await axios.put("/users/password", {
        password,
        password_confirm: passwordConfirm,
      });

      alert("Password changed successfully!");
      setPassword("");
      setPasswordConfirm("");

    } catch (error) {
      console.error("Failed to change password:", error);
      alert("An error occurred while changing the password.");
    }
  };

  return (
    <Layout>
      <Typography variant="h3" gutterBottom>
        Account Information
      </Typography>

      <form onSubmit={handleInfoSubmit}>
        <Box className="mb-3">
          <TextField
            label="First Name"
            fullWidth
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </Box>

        <Box className="mb-3">
          <TextField
            label="Last Name"
            fullWidth
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </Box>

        <Box className="mb-3">
          <TextField
            label="Email"
            fullWidth
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Box>

        <Button variant="contained" color="primary" type="submit" fullWidth>
          Submit
        </Button>
      </form>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h3" gutterBottom>
        Change Password
      </Typography>

      <form onSubmit={handlePasswordSubmit}>
        <Box className="mb-3">
          <TextField
            label="Password"
            fullWidth
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Box>

        <Box className="mb-3">
          <TextField
            label="Password Confirm"
            fullWidth
            type="password"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
          />
        </Box>

        <Button variant="contained" color="primary" type="submit" fullWidth>
          Submit
        </Button>
      </form>
    </Layout>
  );
};

export default Profile;
