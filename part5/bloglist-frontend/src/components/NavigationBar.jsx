import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button } from '@mui/material'

const NavigationBar = ({ user, handleLogout }) => {
  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/" sx={style}>
          blogs
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create" sx={style}>
            new blog
          </Button>
        )}
        {user
          ? <Button color="inherit" onClick={handleLogout} sx={style}>
              logout
          </Button>
          : <Button color="inherit" component={Link} to="/login" sx={style}>
              login
          </Button>
        }
      </Toolbar>
    </AppBar>
  )
}

export default NavigationBar