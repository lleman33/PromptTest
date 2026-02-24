import { useState, useMemo } from 'react';
import { Box, Card, Container, Typography } from '@mui/material';
import EquipmentDropdown from './components/EquipmentDropdown';
import ProgressBar from './components/ProgressBar';
import IconActionBar from './components/IconActionBar';
import WorkOrderTable from './components/WorkOrderTable';
import ViewPanel from './components/ViewPanel';
import equipment from './data/equipment';
import workOrders from './data/workOrders';

function App() {
  const [selectedEquipmentId, setSelectedEquipmentId] = useState(equipment[0].id);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
  const [activeAction, setActiveAction] = useState(null);

  const filteredOrders = useMemo(
    () => workOrders.filter((wo) => wo.equipmentId === selectedEquipmentId),
    [selectedEquipmentId]
  );

  // Find the first Running work order for the progress bar, or fall back to the first order
  const activeOrder = useMemo(() => {
    return filteredOrders.find((wo) => wo.status === 'Running') || filteredOrders[0];
  }, [filteredOrders]);

  const handleEquipmentChange = (equipmentId) => {
    setSelectedEquipmentId(equipmentId);
    setSelectedWorkOrder(null);
    setActiveAction(null);
  };

  const handleActionClick = (actionId) => {
    setActiveAction(activeAction === actionId ? null : actionId);
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 3 }}>
      <Typography variant="h5" gutterBottom fontWeight="bold">
        Work Order Manager
      </Typography>

      {/* Equipment Dropdown */}
      <Box sx={{ maxWidth: 350, mb: 2 }}>
        <EquipmentDropdown
          selectedEquipmentId={selectedEquipmentId}
          onChange={handleEquipmentChange}
        />
      </Box>

      {/* Progress Bar */}
      <Box sx={{ mb: 2 }}>
        {activeOrder ? (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
              Active: {activeOrder.workOrderNumber} — {activeOrder.itemDescription}
            </Typography>
            <ProgressBar
              unitsMade={activeOrder.unitsMade}
              unitsNeeded={activeOrder.units}
            />
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No active work orders for the selected equipment.
          </Typography>
        )}
      </Box>

      {/* Icon Action Bar */}
      <IconActionBar activeAction={activeAction} onActionClick={handleActionClick} />

      {/* Split Card Layout */}
      <Card variant="outlined" sx={{ display: 'flex', minHeight: 450 }}>
        {/* Left — Work Order Table */}
        <Box sx={{ flex: 2, overflow: 'auto', borderRight: '1px solid #e0e0e0' }}>
          <WorkOrderTable
            workOrders={filteredOrders}
            selectedWorkOrder={selectedWorkOrder}
            onSelectWorkOrder={setSelectedWorkOrder}
          />
        </Box>

        {/* Right — View Panel */}
        <Box sx={{ flex: 1 }}>
          <ViewPanel activeAction={activeAction} selectedWorkOrder={selectedWorkOrder} />
        </Box>
      </Card>
    </Container>
  );
}

export default App;
