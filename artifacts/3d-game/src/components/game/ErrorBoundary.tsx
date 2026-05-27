import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #050015 0%, #130028 50%, #0d1a3a 100%)",
          color: "#fff",
          fontFamily: "Georgia, serif",
          textAlign: "center",
          padding: "32px",
          gap: "16px",
        }}>
          <div style={{ fontSize: "64px" }}>🐱</div>
          <h1 style={{ fontSize: "28px", color: "#ff8c00", letterSpacing: "2px" }}>
            Cat Calico Adventure
          </h1>
          <p style={{ color: "rgba(255,220,150,0.8)", fontSize: "16px", maxWidth: "420px", lineHeight: "1.6" }}>
            Este juego 3D requiere WebGL. Abre la app en un{" "}
            <strong style={{ color: "#ff8c00" }}>dispositivo móvil</strong> o en{" "}
            <strong style={{ color: "#ff8c00" }}>Chrome/Firefox</strong> para jugarlo.
          </p>
          <div style={{
            marginTop: "8px",
            padding: "16px 32px",
            background: "rgba(255,140,0,0.15)",
            border: "1px solid rgba(255,140,0,0.4)",
            borderRadius: "16px",
            color: "rgba(255,255,255,0.7)",
            fontSize: "14px",
            maxWidth: "420px",
            lineHeight: "1.6",
          }}>
            <strong>Nota:</strong> El preview de Replit usa un sandbox que bloquea WebGL.
            Haz clic en <strong>"Open in new tab"</strong> o publica la app para jugar.
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
