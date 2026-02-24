import { Box, LinearProgress, Typography } from '@mui/material';

function ProgressBar({ unitsMade, unitsNeeded }) {
  const percent = unitsNeeded > 0 ? Math.round((unitsMade / unitsNeeded) * 100) : 0;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
        <Typography variant="body2" color="text.secondary">
          Progress: {unitsMade} / {unitsNeeded} units
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {percent}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={percent}
        sx={{ height: 10, borderRadius: 5 }}
      />
    </Box>
  );
}

export default ProgressBar;
