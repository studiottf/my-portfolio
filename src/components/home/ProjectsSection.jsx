import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

function ProjectsSection() {
  return (
    <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 8, md: 12 } }}>
      <Container maxWidth="sm">
        <Card elevation={0} sx={{ textAlign: 'center', p: { xs: 2, md: 4 }, bgcolor: 'background.paper' }}>
          <CardContent>
            <Typography variant="overline" sx={{ color: 'secondary.main' }}>
              04 · PROJECTS
            </Typography>
            <Typography variant="h4" component="h2" sx={{ mt: 1, mb: 2 }}>
              Projects
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              여기는 Projects 섹션입니다. 대표작 썸네일 3~4개와 '더 보기' 버튼이 들어갈 예정입니다.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default ProjectsSection
