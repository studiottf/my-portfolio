import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Me', path: '/about' },
  { label: 'Projects', path: '/projects' },
]

function Navigation() {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'primary.main' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', flexWrap: 'wrap', py: 1 }}>
          <Typography
            variant="h6"
            sx={{ color: '#fff', fontWeight: 700, letterSpacing: 1 }}
          >
            MY PORTFOLIO
          </Typography>
          <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 } }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === '/'}
                sx={{
                  color: '#fff',
                  fontWeight: 500,
                  borderRadius: 0,
                  borderBottom: '2px solid transparent',
                  px: { xs: 1, sm: 2 },
                  '&.active': {
                    borderBottom: '2px solid var(--color-accent)',
                    color: 'var(--color-accent)',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navigation
