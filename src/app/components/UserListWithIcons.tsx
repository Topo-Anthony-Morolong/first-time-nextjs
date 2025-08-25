"use client";

import { useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import IconButton from "@mui/material/IconButton";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";
import Badge from "@mui/material/Badge";

type User = { id: number; name: string };

export function UsersClient({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState(initialUsers);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  const handleDelete = (id: number) =>
    setUsers((prev) => prev.filter((user) => user.id !== id));

  const handleEdit = (id: number, currentName: string) => {
    setEditingId(id);
    setEditValue(currentName);
  };

  const handleSave = (id: number) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, name: editValue } : user))
    );
    setEditingId(null);
    setEditValue("");
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 800, margin: "0 auto" }}>
      <Badge
          sx={{
            mt: 4,
            flexShrink: 0,
            "& .MuiBadge-badge": {
              fontSize: "0.9rem",
              padding: "0 20px",
              minWidth: "180px",
              height: "24px",
              whiteSpace: "nowrap",
            },
          }}
          badgeContent="Can't Add New Users"
          color="warning"
        />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
          flexWrap: "nowrap",
          gap: 3,
        }}
      >
        <Typography
          sx={{
            mt: 4,
            mb: 2,
            minWidth: "150px",
            flexShrink: 0,
          }}
          variant="h6"
          component="div"
        >
          {users.length > 0 ? "Users List" : "No Current Users"}
        </Typography>
        
      </Box>

      <List sx={{ width: "100%" }}>
        {users.map((user) => (
          <Box key={user.id}>
            <ListItem
              sx={{
                py: 1,
                bgcolor: "grey.900",
                color: "white",
                "&:hover": {
                  bgcolor: "grey.800",
                },
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexGrow: 1,
                  marginRight: "100px",
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "primary.light" }}>
                    <PermIdentityIcon />
                  </Avatar>
                </ListItemAvatar>

                {editingId === user.id ? (
                  <TextField
                    size="small"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    autoFocus
                    sx={{ minWidth: "200px" }}
                  />
                ) : (
                  <Typography
                    variant="body1"
                    sx={{ flexGrow: 1, color: "inherit" }}
                  >
                    {user.name}
                  </Typography>
                )}
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  minWidth: "96px",
                }}
              >
                {editingId === user.id ? (
                  <IconButton
                    onClick={() => handleSave(user.id)}
                    sx={{
                      color: "success.main",
                      "&:hover": { bgcolor: "success.light" },
                    }}
                  >
                    <SaveIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    onClick={() => handleEdit(user.id, user.name)}
                    sx={{
                      color: "primary.main",
                      "&:hover": { bgcolor: "primary.light" },
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                )}
                <IconButton
                  onClick={() => handleDelete(user.id)}
                  sx={{
                    color: "error.main",
                    "&:hover": { bgcolor: "error.light" },
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </ListItem>
            <Divider variant="inset" component="li" />
          </Box>
        ))}
      </List>
    </Box>
  );
}
