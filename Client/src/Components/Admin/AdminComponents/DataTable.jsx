import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
export default function DataTable({ data = [] }) {
  const dataHead = data.length > 0 ? Object.keys(data[0]) : [];
  const dataBody = data.length > 0 ? Object.values(data) : [];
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
    if (header === "status") {
      return <Chip label={value} color={statusColor[value].toLowerCase()} />;
    }
    return value;
  };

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
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item) => {
              return (
                <TableRow key={item.id}>
                  {dataHead.map((header) => {
                    return (
                      <TableCell key={header}>
                        {formatValue(item[header], header)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
