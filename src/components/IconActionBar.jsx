import { Box, IconButton, Tooltip } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import RefreshIcon from '@mui/icons-material/Refresh';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import WorkIcon from '@mui/icons-material/Work';
import ListAltIcon from '@mui/icons-material/ListAlt';

const actions = [
  { id: 'view', label: 'View', icon: <VisibilityIcon /> },
  { id: 'add', label: 'Add New', icon: <AddCircleIcon /> },
  { id: 'edit', label: 'Edit', icon: <EditIcon /> },
  { id: 'delete', label: 'Delete', icon: <DeleteIcon /> },
  { id: 'ready', label: 'Ready', icon: <CheckCircleIcon /> },
  { id: 'cancel', label: 'Cancel', icon: <CancelIcon /> },
  { id: 'refresh', label: 'Refresh', icon: <RefreshIcon /> },
  { id: 'clone', label: 'Clone', icon: <ContentCopyIcon /> },
  { id: 'viewJobs', label: 'View Jobs', icon: <WorkIcon /> },
  { id: 'viewBOM', label: 'View BOM', icon: <ListAltIcon /> },
];

export default function IconActionBar({ activeAction, onActionClick }) {
  return (
    <Box sx={{ display: 'flex', gap: 0.5, mb: 2 }}>
      {actions.map((action) => (
        <Tooltip key={action.id} title={action.label}>
          <IconButton
            onClick={() => onActionClick(action.id)}
            color={activeAction === action.id ? 'primary' : 'default'}
            sx={{
              border: activeAction === action.id ? '2px solid' : '2px solid transparent',
              borderRadius: 1,
            }}
          >
            {action.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Box>
  );
}

export { actions };
