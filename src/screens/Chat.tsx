import { useEffect, useState } from "react";
import io, { Socket } from "socket.io-client";
import {
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Typography,
  Paper,
} from "@mui/material";

const socket: Socket = io("http://localhost:4001", {
  withCredentials: true,
  extraHeaders: {
    "my-custom-header": "abcd",
  },
});

const Chat: React.FC = () => {
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    socket.on("message", (data: string) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("message", message);
      setMessage("");
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        Chat en Tiempo Real
      </Typography>
      <Paper elevation={3} sx={{ p: 2 }}>
        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            label="Escribe un mensaje..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && message.trim()) {
                sendMessage();
              }
            }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={sendMessage}
            disabled={!message.trim()}
          >
            Enviar
          </Button>
        </Box>
        <List
          sx={{
            maxHeight: 300,
            overflowY: "auto",
            border: "1px solid",
            borderColor: "grey.300",
            borderRadius: 1,
            p: 1,
          }}
        >
          {messages.map((msg, index) => (
            <ListItem key={index} disablePadding>
              <ListItemText primary={msg} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default Chat;
