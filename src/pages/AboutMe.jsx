import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

function AboutMe() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 8, md: 12 } }}>
      <Paper
        elevation={0}
        sx={{
          textAlign: 'center',
          p: { xs: 4, md: 6 },
          borderRadius: 3,
          bgcolor: 'background.paper',
        }}
      >
        <Typography
          variant="overline"
          sx={{ color: 'var(--color-accent)' }}
        >
          ABOUT ME
        </Typography>
        <Typography variant="h4" component="h1" gutterBottom sx={{ mt: 1 }}>
          About Me
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
          About Me 페이지가 개발될 공간입니다. 상세한 자기소개가 들어갈 예정입니다.
        </Typography>
      </Paper>
    </Container>
  )
}

export default AboutMe
