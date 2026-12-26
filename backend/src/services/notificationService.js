export const notificationService = {
  getAll: function userNotifications(user) {
    if (!user || !user.role) return []
    const role = String(user.role || '').toUpperCase()
    const userIdentifier = String(user.rollNumber || user.id || '').toUpperCase()

    if (role === 'ADMIN') return []

    if (role === 'DRIVER') {
      if (user.assignedBusNumber) {
        return [
          { _id: 'n1', title: 'New trip assigned', message: 'You have a new trip on ' + (user.assignedBusNumber || 'bus'), type: 'TRIP', isRead: false, time: new Date().toISOString(), targetRole: 'DRIVER', targetId: userIdentifier },
          { _id: 'n2', title: 'Vehicle check required', message: 'Please check your vehicle before departure.', type: 'SYSTEM', isRead: false, time: new Date().toISOString(), targetRole: 'DRIVER', targetId: userIdentifier },
        ]
      }
      return []
    }

    if (role === 'STUDENT') {
      return [
        { _id: 'n3', title: 'Seat booked', message: 'Your seat was booked.', type: 'SEAT', isRead: false, time: new Date().toISOString(), targetRole: 'STUDENT', targetId: userIdentifier },
        { _id: 'n4', title: 'Bus delayed', message: 'Your bus is delayed by 10 minutes.', type: 'DELAY', isRead: false, time: new Date().toISOString(), targetRole: 'STUDENT', targetId: userIdentifier },
      ]
    }

    return []
  },
  markAllRead: async function markAllReadForUser(user) {
    if (!user || !user.role) return
    const role = String(user.role || '').toUpperCase()
    if (role === 'ADMIN') return
    if (role === 'DRIVER') return
    if (role === 'STUDENT') return
    return
  },
}
