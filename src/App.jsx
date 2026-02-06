import PixelTransition from './components/PixelTransition';

function App() {
  return (
    <div className="app-center">
      <PixelTransition
        gridSize={45}
        pixelColor="#ffffff"
        animationStepDuration={0.3}
        firstContent={
          <img
            src="https://chirayumishra24.github.io/pixel-transition-demo/image.gif"
            alt="cat"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        }
        secondContent={
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background:
        'radial-gradient(circle at center, #1f2933 0%, #0b0f14 70%)',
      textAlign: 'center',
      padding: '2rem'
    }}
  >
    {/* MAIN TITLE */}
   <h1
  style={{
    fontSize: '3.8rem',
    fontWeight: 900,
    margin: 0,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    background:
      'linear-gradient(90deg, #38bdf8, #22c55e, #38bdf8)',
    backgroundSize: '200%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '0 0 25px rgba(56,189,248,0.35)',
    animation: 'gradientMove 4s ease infinite' // 👈 ADD THIS
  }}
>

      Build Lab
    </h1>

    {/* DIVIDER LINE */}
    <div
      style={{
        width: '120px',
        height: '3px',
        margin: '18px 0',
        background:
          'linear-gradient(90deg, transparent, #38bdf8, transparent)',
        borderRadius: '999px'
      }}
    />

    {/* SUBTITLE */}
    <p
      style={{
        fontSize: '1.6rem',
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: '#e5e7eb',
        margin: 0,
        opacity: 0.9
      }}
    >
      Engineering Adventure
    </p>
  </div>
}


      />
    </div>
  );
}

export default App;
