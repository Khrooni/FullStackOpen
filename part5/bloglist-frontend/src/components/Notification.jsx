import { Alert } from '@mui/material'

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  const severities = ['success', 'error']

  if (!severities.includes(notification.type)) {
    console.log(`Unknown notification type: "${notification.type}"`)
  }

  return (
    <Alert
      style={{ marginTop: 10, marginBottom: 10 }}
      severity={severities.includes(notification.type) ? notification.type : 'info'}
    >
      {notification.message}
    </Alert>
  )
}

export default Notification