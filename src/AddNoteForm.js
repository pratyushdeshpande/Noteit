import React from "react";
import { TextField, Button, Box } from "@mui/material";

const AddNoteForm = ({ onAddNote }) => {
  const [noteText, setNoteText] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (noteText.trim()) {
      const newNote = {
        id: Date.now(), // Generate a unique ID using timestamp
        content: noteText,
        edited: false,
        date: new Date().toLocaleDateString(), // Add date to the note
      };
      onAddNote(newNote);
      setNoteText("");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        gap: 2,
        alignItems: "center",
        marginBottom: 2,
      }}
    >
      <TextField
        fullWidth
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Add a new note..."
        variant="outlined"
        size="small"
        sx={{
          background: "white",
          boxShadow: "0px 4px 12px #39E079", // Blue shadow
          "&:hover": {
            boxShadow: "0px 6px 16px #187e3fff",
          },
          borderRadius: "12px",
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
          },
        }}
      />
      <Button
        type="submit"
        variant="contained"
        color="#39E079"
        sx={{
          width: "120px",
          wordBreak: "keep-all",
          height: "40px",
          borderRadius: "12px",
          fontWeight: "bold",
          textTransform: "none",
          boxShadow: "0px 4px 12px #39E079", // Blue shadow
          "&:hover": {
            boxShadow: "0px 6px 16px #187e3fff",
          },
        }}
      >
        Add Note
      </Button>
    </Box>
  );
};

export default AddNoteForm;
