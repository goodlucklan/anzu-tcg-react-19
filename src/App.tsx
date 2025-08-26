import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import Chat from "./screens/Chat";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Mi Aplicación
            </Typography>
            <Button color="inherit" component={Link} to="/">
              Inicio
            </Button>
            <Button color="inherit" component={Link} to="/about">
              Acerca
            </Button>
            <Button color="inherit" component={Link} to="/chat">
              Chat
            </Button>
          </Toolbar>
        </AppBar>
        <Container sx={{ mt: 4 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/chat" element={<Chat />} />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

const Home = () => (
  <div>
    <Typography variant="h4" gutterBottom>
      Página de Inicio
    </Typography>
    <Typography variant="body1">
      Bienvenido a la página principal, estilizada con Material-UI.
    </Typography>
  </div>
);

const About = () => (
  <div>
    <Typography variant="h4" gutterBottom>
      Página Acerca
    </Typography>
    <Typography variant="body1">
      Esta es la página de información, usando componentes de MUI.
    </Typography>
  </div>
);

export default App;
