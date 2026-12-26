export function attachNotificationHelpers(req, res, next) {
  if (req.user) {
    req.user._notificationUnreadCount = function count() {
      return 0
    }
  }
  next()
}
