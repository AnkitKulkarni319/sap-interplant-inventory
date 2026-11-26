
const cds = require('@sap/cds');

async function getWarehouseAssignment(req) {
    const userId = req.user.id;

    if (!userId) {
        req.reject(401, 'User identity not found');
    }

    const assignments = await cds.run(
        SELECT.from('interplant.WarehouseUserAssignments')
            .columns('ID', 'userId', 'plant_ID')
            .where({
                userId: userId,
                isActive: true
            })
    );

    if (!assignments || assignments.length === 0) {
        req.reject(403, 'No active warehouse assignment found');
    }

    if (assignments.length > 1) {
        req.reject(403, 'Multiple warehouse assignments found');
    }

    return assignments[0].plant_ID;
}

module.exports = {
    getWarehouseAssignment
};
