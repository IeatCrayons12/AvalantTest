"use client";
import { Button, Paper, Stack, TextField } from "@mui/material";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [errorMail, setErrorMail] = useState("");
  const [errorPassword1, setErrorPassword1] = useState("");
  const [errorPassword2, setErrorPassword2] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const hasRequiredCharacters = (value: string) => {
    const hasNumber = /[0-9]/.test(value);
    var regex = /^[a-zA-Z0-9!@#\$%\^\&*\)\(+=._-]+$/g;
    return hasNumber && regex.test(value);
  };

  const handleEmail = () => {
    if (!email.endsWith(".com") || !email.includes("@")) {
      setErrorMail("Email format is wrong please recheck");
      return;
    }
    return true;
  };

  const handlePasswordNoMatch = () => {
    if (password1 !== password2) {
      setErrorPassword2("Passwords do not match");
      return false;
    }
    return true;
  };

  const handlePasswordValidate1 = (password1: string) => {
    if (password1.length < 6 || !hasRequiredCharacters(password1)) {
      setErrorPassword1("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

  const handlePasswordValidate2 = (password2: string) => {
    if (password2.length < 6 || !hasRequiredCharacters(password2)) {
      setErrorPassword2("Password must be at least 6 characters long");
      return false;
    }
    return true;
  };

const disableSubmit = () => {
  const emailValid = email.endsWith(".com") && email.includes("@");
  const password1Valid = password1.length >= 8 && hasRequiredCharacters(password1);
  const password2Valid = password2.length >= 8 && hasRequiredCharacters(password2);
  const passwordsMatch = password1 === password2;
  return !(emailValid && password1Valid && password2Valid && passwordsMatch);
};

  const handleSubmit = () => {
    if (
      handleEmail() === true &&
      handlePasswordNoMatch() === true &&
      handlePasswordValidate1(password1) === true &&
      handlePasswordValidate2(password2) === true
    ) {
      setErrorMail("");
      setErrorPassword1("");
      setErrorPassword2("");
      alert("sent!");
    } else {
      alert("Please fix the errors above.");
    }
  };

  return (
    <Paper className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Stack spacing={2}>
        <TextField
          id="outlined-basic"
          label="Email"
          variant="outlined"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (
              !e.target.value.endsWith(".com") ||
              !e.target.value.includes("@")
            ) {
              setErrorMail("Email format is wrong please recheck");
            } else {
              setErrorMail("");
            }
          }}
          error={!!errorMail}
          helperText={errorMail}
        />
        <TextField
          id="outlined-basic"
          label="Password"
          variant="outlined"
          type="password"
          value={password1}
          error={!!errorPassword1}
          helperText={errorPassword1}
          onChange={(e) => {
            setPassword1(e.target.value);
            if (
              e.target.value.length < 8 ||
              !hasRequiredCharacters(e.target.value)
            ) {
              setErrorPassword1("Password must be at least 8 characters long");
            } else {
              setErrorPassword1("");
            }
          }}
        />
        <TextField
          id="outlined-basic"
          label="Password Resubmission"
          variant="outlined"
          type="password"
          value={password2}
          error={!!errorPassword2}
          helperText={errorPassword2}
          onChange={(e) => {
            setPassword2(e.target.value);
            if (e.target.value !== password1) {
              setErrorPassword2("Passwords do not match");
            } else if (
              e.target.value.length < 8 ||
              !hasRequiredCharacters(e.target.value)
            ) {
              setErrorPassword2("Password must be at least 8 characters long");
            } else {
              setErrorPassword2("");
            }
          }}
        />
        <Button disabled={disableSubmit()} variant="outlined" onClick={handleSubmit}>
          submit
        </Button>
      </Stack>
    </Paper>
  );
}
