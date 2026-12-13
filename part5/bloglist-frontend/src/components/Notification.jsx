const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  const colors = {
    success: 'green',
    error: 'red',
  }

  const color = colors[notification.type]
  if (!color) {
    console.log(`Unknown notification type: "${notification.type}"`)
  }

  const notificationStyle = {
    color: color || 'black',  // use black in case of a bad color type
    background: 'lightgrey',
    fontSize: '20px',
    borderStyle: 'solid',
    borderRadius: '5px',
    padding: '10px',
    marginBottom: '10px'
  }

  return (
    <div style={notificationStyle}>
      {notification.message}
    </div>
  )
}

export default Notification