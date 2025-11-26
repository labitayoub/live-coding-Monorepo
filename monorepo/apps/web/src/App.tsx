import { useState } from 'react';
import { Button, Card } from '@monorepo/ui';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <h1>🚀 Monorepo Demo App</h1>
      <p>Application Vite React utilisant la bibliothèque UI partagée</p>

      <Card title="Compteur" footer={<small>Powered by @monorepo/ui</small>}>
        <div className="counter-section">
          <p className="count-display">Compte: {count}</p>
          <div className="button-group">
            <Button variant="primary" onClick={() => setCount(count + 1)}>
              Incrémenter
            </Button>
            <Button variant="secondary" onClick={() => setCount(0)}>
              Réinitialiser
            </Button>
            <Button variant="danger" onClick={() => setCount(count - 1)}>
              Décrémenter
            </Button>
          </div>
        </div>
      </Card>

      <Card title="À propos">
        <p>
          Ce projet démontre un monorepo avec:
        </p>
        <ul style={{ textAlign: 'left', margin: '10px auto', maxWidth: '400px' }}>
          <li>✅ pnpm workspace</li>
          <li>✅ Turborepo pour l'orchestration</li>
          <li>✅ Bibliothèque UI partagée (@monorepo/ui)</li>
          <li>✅ Application Vite React</li>
        </ul>
      </Card>
    </div>
  );
}

export default App;
