import {
  Box,
  Button,
  Chip,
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
export default function DataTable({ data = [], title }) {
  const dataHead = data.length > 0 ? Object.keys(data[0]) : [];
  const dataBody = data.length > 0 ? Object.values(data) : [];
  const [item, setItem] = useState("");
  const { deleteCategory } = useCategories();
  const handleDelete = () => {
    if (item && title === "Categories") {
      deleteCategory(item);
    }
    setItem("");
    setOpen(false);
  };
  const formatValue = (value, header) => {
    if (value === null) return "-";
    const dates = ["created_at", "updated_at"];
    const statusColor = {
      approved: "success",
      pending: "warning",
      rejected: "error",
    };
    if (dates.includes(header)) {
      return new Date(value).toLocaleString();
    }
    // task
    if (header === "id") {
      return;
    }
    if (header === "status") {
      return <Chip label={value} color={statusColor[value].toLowerCase()} />;
    }
    return value;
  };
  const [open, setOpen] = useState(false);
  return (
    <>
      {dataHead.length === 0 && <Typography>NO PRODUCTS</Typography>}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {dataHead.map((header) => (
                <TableCell key={header}>{header}</TableCell>
              ))}
              <TableCell>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, idx) => {
              return (
                <TableRow key={item.id}>
                  {dataHead.map((header) => {
                    return (
                      <TableCell key={header}>
                        {formatValue(item[header], header)}
                      </TableCell>
                    );
                  })}
                  <TableCell>
                    <Tooltip title="Edit">
                      <Button>
                        <EditIcon />
                      </Button>
                    </Tooltip>
                    <Tooltip title="Delete">
                      <Button onClick={() => (setOpen(true), setItem(item.id))}>
                        <DeleteIcon />
                      </Button>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <ConfirmDeleteModal
        open={open}
        handleClose={() => setOpen(false)}
        item={"categry"}
        handleConfirmDelete={handleDelete}
      />
    </>
  );
}
