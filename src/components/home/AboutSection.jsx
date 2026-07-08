import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

function AboutSection() {
  return (
    <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 8, md: 12 } }}>
      <Container maxWidth="sm">
        <Card elevation={0} sx={{ textAlign: 'center', p: { xs: 2, md: 4 }, bgcolor: 'background.paper' }}>
          <CardContent>
            <Typography variant="overline" sx={{ color: 'secondary.main' }}>
              02 · ABOUT ME
            </Typography>
            <Typography variant="h4" component="h2" sx={{ mt: 1, mb: 2 }}>
              About Me
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              여기는 About Me 섹션입니다. 간단한 자기소개와 '더 알아보기' 버튼이 들어갈 예정입니다.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default AboutSection
