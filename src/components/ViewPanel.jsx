import { Box, Typography, TextField, Button, Stack, Divider, List, ListItem, ListItemText } from '@mui/material';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function PanelWrapper({ title, children }) {
  return (
    <Box sx={{ p: 2, height: '100%', overflow: 'auto' }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      {children}
    </Box>
  );
}

function DetailRow({ label, value }) {
  return (
    <Box sx={{ display: 'flex', mb: 1 }}>
      <Typography variant="body2" fontWeight="bold" sx={{ minWidth: 130 }}>
        {label}:
      </Typography>
      <Typography variant="body2">{value}</Typography>
    </Box>
  );
}

function ViewPanel({ activeAction, selectedWorkOrder }) {
  if (!activeAction) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', p: 3, gap: 1 }}>
        <TouchAppIcon sx={{ fontSize: 40, color: 'text.disabled' }} />
        <Typography variant="body1" color="text.secondary">
          Select an action from the toolbar above
        </Typography>
      </Box>
    );
  }

  const wo = selectedWorkOrder;

  switch (activeAction) {
    case 'view':
      if (!wo) return <NoSelection message="Select a work order to view details" />;
      return (
        <PanelWrapper title="Work Order Details">
          <DetailRow label="Work Order" value={wo.workOrderNumber} />
          <DetailRow label="Process ID" value={wo.processId} />
          <DetailRow label="Item ID" value={wo.itemId} />
          <DetailRow label="Description" value={wo.itemDescription} />
          <DetailRow label="Units" value={`${wo.unitsMade} / ${wo.units}`} />
          <DetailRow label="Due Date" value={wo.dueDate} />
          <DetailRow label="Status" value={wo.status} />
          <DetailRow label="Quantity" value={wo.quantity} />
          <DetailRow label="Storage" value={wo.storageLocation} />
        </PanelWrapper>
      );

    case 'add':
      return (
        <PanelWrapper title="Add New Work Order">
          <Stack spacing={2}>
            <TextField size="small" label="Process ID" />
            <TextField size="small" label="Item ID" />
            <TextField size="small" label="Item Description" />
            <TextField size="small" label="Units Needed" type="number" />
            <TextField size="small" label="Due Date" type="date" InputLabelProps={{ shrink: true }} />
            <TextField size="small" label="Quantity" type="number" />
            <TextField size="small" label="Storage Location" />
            <Button variant="contained" size="small">Add Work Order</Button>
          </Stack>
        </PanelWrapper>
      );

    case 'edit':
      if (!wo) return <NoSelection message="Select a work order to edit" />;
      return (
        <PanelWrapper title={`Edit ${wo.workOrderNumber}`}>
          <Stack spacing={2}>
            <TextField size="small" label="Process ID" defaultValue={wo.processId} />
            <TextField size="small" label="Item Description" defaultValue={wo.itemDescription} />
            <TextField size="small" label="Units Needed" type="number" defaultValue={wo.units} />
            <TextField size="small" label="Due Date" type="date" defaultValue={wo.dueDate} InputLabelProps={{ shrink: true }} />
            <TextField size="small" label="Quantity" type="number" defaultValue={wo.quantity} />
            <TextField size="small" label="Storage Location" defaultValue={wo.storageLocation} />
            <Button variant="contained" size="small">Save Changes</Button>
          </Stack>
        </PanelWrapper>
      );

    case 'delete':
      if (!wo) return <NoSelection message="Select a work order to delete" />;
      return (
        <PanelWrapper title="Delete Work Order">
          <Typography variant="body2" sx={{ mb: 2 }}>
            Are you sure you want to delete <strong>{wo.workOrderNumber}</strong> ({wo.itemDescription})?
          </Typography>
          <Button variant="contained" color="error" size="small">Confirm Delete</Button>
        </PanelWrapper>
      );

    case 'ready':
      if (!wo) return <NoSelection message="Select a work order to mark as Ready" />;
      return (
        <PanelWrapper title="Mark as Ready">
          <Typography variant="body2" sx={{ mb: 2 }}>
            Set <strong>{wo.workOrderNumber}</strong> status to <strong>Ready</strong>?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Current status: {wo.status}
          </Typography>
          <Button variant="contained" color="success" size="small">Mark Ready</Button>
        </PanelWrapper>
      );

    case 'cancel':
      if (!wo) return <NoSelection message="Select a work order to cancel" />;
      return (
        <PanelWrapper title="Cancel Work Order">
          <Typography variant="body2" sx={{ mb: 2 }}>
            Cancel <strong>{wo.workOrderNumber}</strong> ({wo.itemDescription})?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Current status: {wo.status}
          </Typography>
          <Button variant="contained" color="warning" size="small">Confirm Cancel</Button>
        </PanelWrapper>
      );

    case 'refresh':
      return (
        <PanelWrapper title="Refresh">
          <Typography variant="body2" sx={{ mb: 2 }}>
            Work order data has been refreshed.
          </Typography>
          <Button variant="outlined" size="small">Refresh Again</Button>
        </PanelWrapper>
      );

    case 'clone':
      if (!wo) return <NoSelection message="Select a work order to clone" />;
      return (
        <PanelWrapper title={`Clone ${wo.workOrderNumber}`}>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Create a copy of <strong>{wo.workOrderNumber}</strong> with a new work order number?
          </Typography>
          <DetailRow label="Item" value={wo.itemDescription} />
          <DetailRow label="Units" value={wo.units} />
          <DetailRow label="Quantity" value={wo.quantity} />
          <Box sx={{ mt: 2 }}>
            <Button variant="contained" size="small">Clone Work Order</Button>
          </Box>
        </PanelWrapper>
      );

    case 'viewJobs':
      if (!wo) return <NoSelection message="Select a work order to view jobs" />;
      return (
        <PanelWrapper title={`Jobs — ${wo.workOrderNumber}`}>
          <List dense>
            <ListItem>
              <ListItemText primary="Job 1 — Setup" secondary="Estimated: 2h" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Job 2 — Machining" secondary="Estimated: 5h" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Job 3 — Inspection" secondary="Estimated: 1h" />
            </ListItem>
          </List>
        </PanelWrapper>
      );

    case 'viewBOM':
      if (!wo) return <NoSelection message="Select a work order to view BOM" />;
      return (
        <PanelWrapper title={`Bill of Materials — ${wo.workOrderNumber}`}>
          <List dense>
            <ListItem>
              <ListItemText primary="Raw Material A" secondary="Qty: 10" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Component B" secondary="Qty: 4" />
            </ListItem>
            <ListItem>
              <ListItemText primary="Fastener C" secondary="Qty: 20" />
            </ListItem>
          </List>
        </PanelWrapper>
      );

    default:
      return null;
  }
}

function NoSelection({ message }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', p: 3, gap: 1 }}>
      <InfoOutlinedIcon sx={{ fontSize: 32, color: 'text.disabled' }} />
      <Typography variant="body2" color="text.secondary" textAlign="center">
        {message}
      </Typography>
    </Box>
  );
}

export default ViewPanel;
