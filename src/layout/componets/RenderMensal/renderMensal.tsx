import Image from "next/image";

import * as React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { FormControl, TextField } from "@mui/material";

export default function FixedContainer() {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container
        fixed
        sx={{
          display: "flex",
          flexWrap: "wrap",
          width: "90%",
          height: "10%",
          bgcolor: "rgb(252, 251, 251)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            height: "20vh",
            width: "100%",
            m: 1,
          }}
        >
          <FormControl
            sx={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              height: "30vh",
              width: "100%",
              m: 1,
            }}
          >
            <Box>
              <TextField
                select
                sx={{ width: "20%", m: 2 }}
                label="Ano"
                focused
              />
              <TextField
                select
                sx={{ width: "20%", m: 2 }}
                label="Mês"
                focused
              />
            </Box>

            <TextField
              select
              sx={{ width: "20%", m: 2 }}
              label="Situação"
              focused
            />
            <TextField sx={{ width: "20%", m: 2 }} label="Passageiro" focused />
          </FormControl>
        </Box>
        <Box
          sx={{
            bgcolor: "#8b2aa3",
            height: "30vh",
            width: "100%",
            m: 1,
            borderRadius: "2vh",
          }}
        />
      </Container>
    </React.Fragment>
  );
}
