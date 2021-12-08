export const isArtifactEvents = (eventName: string): boolean => {
  return (
    'ApplyMysteryBoxArtifact' === eventName ||
    'ApplyDiamondArtifact' === eventName ||
    'ApplyBombArtifact' === eventName ||
    'ApplyMouseArtifact' === eventName ||
    'ApplyShadowSnakeArtifact' === eventName ||
    'ApplyTrophyArtifact' === eventName ||
    'ApplyRainbowUnicornArtifact' === eventName ||
    'ApplySnakeHunterArtifact' === eventName ||
    'ApplySnakeCharmerArtifact' === eventName ||
    'ApplySnakeTimeArtifact' === eventName
  )
}

export const isHandledArtifactEvents = (eventName: string): boolean =>
  'ApplyMysteryBoxArtifact' === eventName || 'ApplyBombArtifact' === eventName || 'ApplyTrophyArtifact' == eventName
