import { formatDate } from '@repo/utils'
import { Button } from '@repo/ui'

function App() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Turbo Monorepo Web App</h1>
      <p>当前时间: {formatDate(new Date())}</p>
      <Button>点击我</Button>
    </div>
  )
}

export default App

