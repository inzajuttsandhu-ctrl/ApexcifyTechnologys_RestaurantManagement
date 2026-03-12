let tables = [
    { id: 1, capacity: 2, isReserved: false, reservedBy: null },
    { id: 2, capacity: 2, isReserved: false, reservedBy: null },
    { id: 3, capacity: 4, isReserved: true, reservedBy: "Raj", reservationTime: new Date() },
    { id: 4, capacity: 4, isReserved: false, reservedBy: null },
    { id: 5, capacity: 6, isReserved: false, reservedBy: null }
];

module.exports = tables;