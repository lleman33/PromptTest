import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import equipment from '../data/equipment';

function EquipmentDropdown({ selectedEquipmentId, onChange }) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>Equipment</InputLabel>
      <Select
        value={selectedEquipmentId}
        label="Equipment"
        onChange={(e) => onChange(e.target.value)}
      >
        {equipment.map((eq) => (
          <MenuItem key={eq.id} value={eq.id}>
            {eq.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default EquipmentDropdown;
