import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
import { useCategories } from "../../../Hooks/useCategories";
import ConfirmDeleteModal from "./Modal/ConfirmDeleteModal";
import EditModal from "./Modal/EditModal";
import { useProducts } from "../../../Hooks/useProducts";
import { useRequests } from "../../../Hooks/useRequests";
import RequestsModal from "./Modal/RequestsModal";
import { useUsers } from "../../../Hooks/useUsers";
export default function DataTable({ data = [], title }) {
  const dataHead = data.length > 0 ? Object.keys(data[0]) : [];
  console.log(data);

  const [item, setItem] = useState("");
  const { deleteCategory, updateCategory, updateCategoryStatus } =
    useCategories();
  const { deleteProduct } = useProducts();
  const { editUserStatus } = useRequests();
  const { deleteUsers, editUserRole } = useUsers();
  const handleDelete = () => {
    if (item && title === "Categories") {
      deleteCategory(item);
    }
    if (item && title === "Products") {
      deleteProduct(item);
    }
    if (item && title === "Users") {
      deleteUsers(item);
    }
    setItem("");
    setOpen(false);
  };
  const handleEdit = (id, newData) => {
    if (title === "Categories") {
      updateCategory(id, newData);
    }

    if (title === "Products") {
      updateCategory(id, newData);
    }
    if (title === "Users") {
      editUserRole(id, newData);
    }
    if (title === "Requests") {
      console.log(editedItem);
      if (editedItem.requestType === "categories") {
        console.log("newData", newData);

        updateCategoryStatus(id, newData);
      }
      if (editedItem.requestType === "users") {
        editUserStatus(id, newData.status);
      }
    }
    setEditedItem("");
    setOpenEditModal(false);
  };
  const formatValue = (value, header, idx) => {
    if (value === null) return "-";
    const dates = ["created_at", "updated_at"];

    const statusColor = {
      approved: "success",
      pending: "warning",
      rejected: "error",
    };
    const roleColor = {
      admin: "error",
      trader: "warning",
      user: "info",
    };
    const acrhiveColor = {
      true: "secondary",
      false: "info",
    };
    if (dates.includes(header)) {
      return new Date(value).toLocaleString();
    }
    // task
    if (header === "id") {
      return idx + 1;
    }
    if (header === "status") {
      return <Chip label={value} color={statusColor[value].toLowerCase()} />;
    }
    if (header === "role" || header === "user_role") {
      return <Chip label={value} color={roleColor[value].toLowerCase()} />;
    }

    if (header === "is_acrhived") {
      return (
        <Chip
          label={true ? "archived" : "not acrihved"}
          color={acrhiveColor[value]}
        />
      );
    }

    return value;
  };
  const [open, setOpen] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [editedItem, setEditedItem] = useState({});
  const excludedHeaders = ["category_id", "created_by"];
  return (
    <>
      {dataHead.length === 0 && <Typography>NO PRODUCTS</Typography>}
      <TableContainer
        component={Paper}
        sx={{
          width: "100%",
          overflowX: "scroll", // Enables horizontal scroll on small screens
        }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="responsive data table">
          <TableHead>
            <TableRow>
              {dataHead.map((header) => (
                <TableCell key={header} sx={{ whiteSpace: "nowrap" }}>
                  {header}
                </TableCell>
              ))}
              <TableCell
                align="right"
                sx={{
                  position: "sticky",
                  right: 0,
                  backgroundColor: "background.paper",
                  zIndex: 2,
                  whiteSpace: "nowrap",
                }}
              >
                ACTIONS
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((item, idx) => (
              <TableRow key={item.id} hover>
                {dataHead.map((header) => (
                  <TableCell key={header} sx={{ whiteSpace: "nowrap" }}>
                    {formatValue(item[header], header, idx)}
                  </TableCell>
                ))}

                {/* Sticky Actions Cell */}
                <TableCell
                  align="right"
                  sx={{
                    position: "sticky",
                    right: 0,
                    backgroundColor: "background.paper",
                    zIndex: 1,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Box sx={{ display: "inline-flex", gap: 0.5 }}>
                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => {
                          setOpenEditModal(true);
                          setEditedItem(item);
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => {
                          setOpen(true);
                          setItem(item.id);
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <ConfirmDeleteModal
        open={open}
        handleClose={() => setOpen(false)}
        item={title}
        handleConfirmDelete={handleDelete}
      />
      {title === "Requests" ? (
        <>
          <RequestsModal
            open={openEditModal}
            handleClose={() => setOpenEditModal(false)}
            title={"Requests"}
            data={editedItem}
            handleEdit={handleEdit}
          />
        </>
      ) : (
        <EditModal
          open={openEditModal}
          handleClose={() => setOpenEditModal(false)}
          title={title === "Categories" ? "Categories" : "Users"}
          data={editedItem}
          handleEdit={handleEdit}
        />
      )}
    </>
  );
}
