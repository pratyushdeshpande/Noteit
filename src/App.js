import React, { useState, useEffect } from "react";
import {
  Typography,
  Container,
  Paper,
  Box,
  AppBar,
  Toolbar,
  Avatar,
  IconButton,
  Switch,
  FormControlLabel,
  Grid,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  InsertDriveFile as FileIcon,
  LightMode,
  DarkMode,
} from "@mui/icons-material";
import AddNoteForm from "./AddNoteForm";
import NoteList from "./NoteList";
import "./App.css";

// Create a modern theme
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#3b82f6", // Blue
    },
    secondary: {
      main: "#10b981", // Green
    },
    background: {
      default: "#f8fafc", // Light background
    },
  },
  typography: {
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    h2: {
      fontWeight: 700,
      fontSize: "2.5rem",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0px 4px 20px rgba(0, 0, 0.08)",
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          marginTop: "20px",
          marginBottom: "20px",
        },
      },
    },
  },
});

// NotesContext for centralized state management
const NotesContext = React.createContext();

const App = () => {
  // Load notes from localStorage on initial render
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // State to track which note is being edited and its new content
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add note function
  const handleAddNote = (note) => {
    setNotes([...notes, note]);
  };

  // Delete note function
  const onDeleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
    // If we're deleting the note that's currently being edited, reset editing state
    if (editingNoteId === id) {
      setEditingNoteId(null);
      setEditingContent("");
    }
  };

  // Start editing a note
  const onStartEditing = (id, currentContent) => {
    setEditingNoteId(id);
    setEditingContent(currentContent);
  };

  // Save the edited note
  const onSaveEdit = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? { ...note, content: editingContent, edited: true }
          : note
      )
    );
    setEditingNoteId(null);
    setEditingContent("");
  };

  // Cancel editing
  const onCancelEditing = () => {
    setEditingNoteId(null);
    setEditingContent("");
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          background: "#f8fafc", // Light background
        }}
      >
        <AppBar
          position="static"
          color="default"
          sx={{
            boxShadow: "0px 2px 10px rgba(0, 0, 0.1)",
            background: "white",
            color: "black",
          }}
        >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="file"
              sx={{ mr: 2 }}
            >
              <FileIcon />
            </IconButton>
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, fontWeight: "bold" }}
            >
              NoteIt
            </Typography>
            <FormControlLabel
              control={<Switch color="primary" />}
              label="Dark Mode"
              labelPlacement="start"
              sx={{ mr: 2, ml: 2 }}
            />
            <Avatar sx={{ bgcolor: "#3b82f6" }}>U</Avatar>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", mt: 4, mb: 3 }}>
            <Typography variant="h2" sx={{ fontWeight: "bold" }}>
              My Notes
            </Typography>
          </Box>

          <Paper
            elevation={3}
            sx={{
              padding: 3,
              marginTop: 2,
              marginBottom: 3,
              borderRadius: 4,
              background: "white",
            }}
          >
            {/* Note taking interface */}
            <AddNoteForm onAddNote={handleAddNote} />
            <Box sx={{ marginTop: 2 }}>
              <NoteList
                notes={notes}
                onAddNote={handleAddNote}
                onDeleteNote={onDeleteNote}
                onStartEditing={onStartEditing}
                onSaveEdit={onSaveEdit}
                onCancelEditing={onCancelEditing}
                editingNoteId={editingNoteId}
                editingContent={editingContent}
                setEditingContent={setEditingContent}
              />
            </Box>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default App;
export { NotesContext };
