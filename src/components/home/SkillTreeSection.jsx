import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'

function SkillTreeSection() {
  return (
    <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 8, md: 12 } }}>
      <Container maxWidth="sm">
        <Card elevation={0} sx={{ textAlign: 'center', p: { xs: 2, md: 4 }, bgcolor: 'background.default' }}>
          <CardContent>
            <Typography variant="overline" sx={{ color: 'secondary.main' }}>
              03 · SKILL TREE
            </Typography>
            <Typography variant="h4" component="h2" sx={{ mt: 1, mb: 2 }}>
              Skill Tree
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              여기는 Skill Tree 섹션입니다. 기술 스택을 트리나 프로그레스바로 시각화할 예정입니다.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}

export default SkillTreeSection
