import {
  Box,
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
  console.log(dataBody);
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
            {dataBody.map((item, idx) => {
              console.log(item);
              console.log(dataHead);
              return (
                <TableRow key={idx}>
                  <TableCell>{item.dataHead}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
