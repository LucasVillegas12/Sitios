import { registerRoot, Composition } from 'remotion';
import { Reel } from './Reel.jsx';
const Root = () => (
  <Composition id="Reel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={900}
    defaultProps={{ palabras: [], escenas: [], dur: 30, color: '#c6ff3d' }}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.ceil((props.dur + 0.8) * 30) })} />
);
registerRoot(Root);
