import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: 'primary.main',
        color: '#fff',
        py: { xs: 10, md: 16 },
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <Typography variant="overline" sx={{ color: 'var(--color-accent)' }}>
          01 · HERO
        </Typography>
        <Typography variant="h2" component="h1" sx={{ mt: 1, mb: 3, fontSize: { xs: '2rem', md: '3rem' } }}>
          Hero Section
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.85, lineHeight: 1.8 }}>
          여기는 Hero 섹션입니다. 메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다.
        </Typography>
      </Container>
    </Box>
  )
}

export default HeroSection
