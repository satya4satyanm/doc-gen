import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import diagramUrl from '../docs/images/sample-architecture.svg?url'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            doc-gen
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              React · Vite · MUI
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Documentation diagrams live under{' '}
              <Typography component="span" variant="body1" sx={{ fontFamily: 'monospace' }}>
                docs/images/
              </Typography>
              . Use the rules in{' '}
              <Typography component="span" variant="body1" sx={{ fontFamily: 'monospace' }}>
                .cursorrules
              </Typography>{' '}
              when generating SVGs in Cursor.
            </Typography>
          </Box>

          <Card variant="outlined">
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Sample documentation SVG (same asset referenced from Markdown)
              </Typography>
              <Box
                component="img"
                src={diagramUrl}
                alt="Architecture diagram: React, Vite, MUI, documentation SVGs"
                sx={{
                  width: '100%',
                  maxWidth: 680,
                  height: 'auto',
                  display: 'block',
                  mx: 'auto',
                  mt: 1,
                }}
              />
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  )
}

export default App
