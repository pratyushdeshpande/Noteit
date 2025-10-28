import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  IconButton,
  TextField,
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";

const NoteItem = ({
  note,
  onStartEditing,
  onSaveEdit,
  onCancelEditing,
  editingNoteId,
  editingContent,
  setEditingContent,
  onDelete,
}) => {
  const isEditing = editingNoteId === note.id;

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        marginBottom: 2,
        borderRadius: "16px",
        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.1)",
        },
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ flexGrow: 1, padding: 2 }}>
        {isEditing ? (
          // Editing mode: show text field
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="h6"
              component="div"
              sx={{ fontWeight: "bold", marginBottom: "4px" }}
            >
              {editingContent ? editingContent.substring(0, 20) : ""}
              {editingContent && editingContent.length > 20 ? "..." : ""}{" "}
              {/* Show first 20 chars as title */}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ marginBottom: "8px", fontSize: "0.8rem" }}
            >
              {note.date}
            </Typography>
            <TextField
              multiline
              fullWidth
              value={editingContent}
              onChange={(e) => setEditingContent(e.target.value)}
              variant="outlined"
              size="small"
              sx={{
                background: "white",
                borderRadius: "8px",
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                },
              }}
            />
          </Box>
        ) : (
          // Display mode: show note content
          <>
            <Typography
              variant="h6"
              component="div"
              sx={{ fontWeight: "bold", marginBottom: "4px" }}
            >
              {note.content ? note.content.substring(0, 20) : ""}
              {note.content && note.content.length > 20 ? "..." : ""}{" "}
              {/* Show first 20 chars as title */}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ marginBottom: "8px", fontSize: "0.8rem" }}
            >
              {note.date}
            </Typography>
            <Typography
              variant="body1"
              color="text.primary"
              sx={{ wordBreak: "break-word" }}
            >
              {note.content}
            </Typography>
          </>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: "flex-end", padding: 1.5 }}>
        {isEditing ? (
          // Editing buttons: Save and Cancel
          <>
            <IconButton
              onClick={() => onSaveEdit(note.id)}
              sx={{
                color: "primary.main",
                backgroundColor: "rgba(16, 185, 129, 0.1)", // Green tint
                "&:hover": {
                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                },
                borderRadius: "8px",
                width: "36px",
                height: "36px",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                width="20"
                height="20"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </IconButton>
            <IconButton
              onClick={onCancelEditing}
              sx={{
                color: "error.main",
                backgroundColor: "rgba(239, 68, 68, 0.1)", // Red tint
                "&:hover": {
                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                },
                borderRadius: "8px",
                width: "36px",
                height: "36px",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                width="20"
                height="20"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </IconButton>
          </>
        ) : (
          // Regular buttons: Edit and Delete
          <>
            <IconButton
              onClick={() => onStartEditing(note.id, note.content)}
              sx={{
                color: "primary.main",
                backgroundColor: "rgba(59, 130, 246, 0.1)", // Blue tint
                "&:hover": {
                  backgroundColor: "rgba(59, 130, 246, 0.2)",
                },
                borderRadius: "8px",
                width: "36px",
                height: "36px",
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              onClick={onDelete}
              sx={{
                color: "error.main",
                backgroundColor: "rgba(239, 68, 0.1)", // Red tint
                "&:hover": {
                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                },
                borderRadius: "8px",
                width: "36px",
                height: "36px",
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </>
        )}
      </CardActions>
    </Card>
  );
};

const NoteList = ({
  notes,
  onAddNote,
  onDeleteNote,
  onStartEditing,
  onSaveEdit,
  onCancelEditing,
  editingNoteId,
  editingContent,
  setEditingContent,
}) => {
  return (
    <Box sx={{ width: "100%" }}>
      {notes.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            padding: 4,
            color: "text.secondary",
            fontStyle: "italic",
          }}
        >
          <Typography variant="h6">
            No notes yet. Add your first note!
          </Typography>
        </Box>
      ) : (
        notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onStartEditing={onStartEditing}
            onSaveEdit={onSaveEdit}
            onCancelEditing={onCancelEditing}
            editingNoteId={editingNoteId}
            editingContent={editingContent}
            setEditingContent={setEditingContent}
            onDelete={() => onDeleteNote(note.id)}
          />
        ))
      )}
    </Box>
  );
};

export default NoteList;
