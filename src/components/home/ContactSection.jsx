import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

function ContactSection() {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: 'primary.light',
        color: '#fff',
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <Typography variant="overline" sx={{ color: 'var(--color-accent)' }}>
          05 · CONTACT
        </Typography>
        <Typography variant="h4" component="h2" sx={{ mt: 1, mb: 2 }}>
          Contact
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.85, lineHeight: 1.8 }}>
          여기는 Contact 섹션입니다. 연락처, SNS, 간단한 메시지 폼이 들어갈 예정입니다.
        </Typography>
      </Container>
    </Box>
  )
}

export default ContactSection
