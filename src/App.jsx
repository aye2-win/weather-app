import { Container, Stack, TextField, Button, Typography } from "@mui/material";

function App() {
  return (
    <Container maxWidth="xs">
      <Stack spacing={3} mt={10}>
        <Typography variant="h5" textAlign="center" fontWeight={600}>
          Weather App
        </Typography>

        <Stack direction="row" spacing={1}>
          <TextField size="small" placeholder="Enter city" fullWidth />
          <Button variant="contained">Search</Button>
        </Stack>
      </Stack>
    </Container>
  );
}

export default App;