
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#fffaf7",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
      padding: "24px"
    }}>
      <div style={{
        background: "#ef6b4a",
        color: "white",
        borderRadius: "20px",
        padding: "20px",
        fontWeight: "bold",
        fontSize: "25px"
      }}>
        SC
      </div>

      <h1 style={{fontSize: "48px", color: "#18212f"}}>
        Spikers <span style={{color: "#ef6b4a"}}>Club</span>
      </h1>

      <p style={{color: "#667085", textAlign: "center"}}>
        Tu equipo, organizado en un solo lugar.
      </p>

      <div style={{
        background: "white",
        padding: "28px",
        borderRadius: "18px",
        maxWidth: "380px",
        width: "100%",
        boxShadow: "0 8px 30px #00000010"
      }}>
        <h2>Bienvenida a Spikers Club</h2>
        <p>Próximamente tendrás acceso a tu calendario, clases y asistencia.</p>
      </div>
    </main>
  );
}
