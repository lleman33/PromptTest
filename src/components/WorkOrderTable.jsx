import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Typography,
  Box,
  Tooltip,
} from '@mui/material';
import { StatusColor } from '../data/statuses';

const columns = [
  { id: 'workOrderNumber', label: 'Work Order', minWidth: 110 },
  { id: 'processId', label: 'Process ID', minWidth: 90 },
  { id: 'itemId', label: 'Item ID', minWidth: 80 },
  { id: 'itemDescription', label: 'Item Description', minWidth: 150 },
  { id: 'units', label: 'Units', minWidth: 60, align: 'right' },
  { id: 'dueDate', label: 'Due Date', minWidth: 100 },
  { id: 'status', label: 'Status', minWidth: 100 },
  { id: 'quantity', label: 'Quantity', minWidth: 70, align: 'right' },
  { id: 'storageLocation', label: 'Storage Location', minWidth: 120 },
];

function WorkOrderTable({ workOrders, selectedWorkOrder, onSelectWorkOrder }) {
  if (workOrders.length === 0) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', p: 4 }}>
        <Typography variant="body1" color="text.secondary">
          No work orders found for the selected equipment.
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer sx={{ maxHeight: 500 }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <Tooltip key={col.id} title={col.label} enterDelay={600}>
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: '#f5f5f5',
                    minWidth: col.minWidth,
                    whiteSpace: 'nowrap',
                  }}
                  align={col.align || 'left'}
                >
                  {col.label}
                </TableCell>
              </Tooltip>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {workOrders.map((wo) => {
            const isSelected = selectedWorkOrder?.workOrderNumber === wo.workOrderNumber;
            return (
              <TableRow
                key={wo.workOrderNumber}
                hover
                selected={isSelected}
                onClick={() => onSelectWorkOrder(wo)}
                sx={{
                  cursor: 'pointer',
                  '&.Mui-selected': {
                    backgroundColor: 'primary.light',
                    '&:hover': {
                      backgroundColor: 'primary.light',
                    },
                  },
                  '&.Mui-selected td': {
                    color: 'primary.contrastText',
                  },
                }}
              >
                {columns.map((col) => (
                  <TableCell
                    key={col.id}
                    align={col.align || 'left'}
                    sx={{
                      maxWidth: 200,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {col.id === 'status' ? (
                      <Chip
                        label={wo.status}
                        size="small"
                        sx={{
                          backgroundColor: StatusColor[wo.status],
                          color: '#fff',
                          fontWeight: 500,
                        }}
                      />
                    ) : (
                      wo[col.id]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default WorkOrderTable;
