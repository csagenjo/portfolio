import { Headline, Text, Button } from 'cs-design-system';

// Portada provisional: comprueba que el sistema se instala y pinta.
// La portada real sale por el pipeline Figma → código (fase 5).
export default function App() {
  return (
    <main className="page">
      <Text color="secondary" weight="regular">Senior Product Designer</Text>
      <Headline level={1}>Hi, I’m Carol Sánchez</Headline>
      <Text weight="regular">
        I simplify complex product systems so teams can operate with clarity, control, and confidence.
      </Text>
      <div>
        <Button>Work in progress</Button>
      </div>
    </main>
  );
}
