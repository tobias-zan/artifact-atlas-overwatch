import Link from "next/link";

export default function PortfolioPage() {
  const focusAreas = [
    "Positioning",
    "Ultimate timing",
    "Target priority",
    "Team coordination",
  ];

  const progressSignals = [
    { label: "Artifacts reviewed", value: "18" },
    { label: "Peer tag agreement", value: "82%" },
    { label: "Improvement trend", value: "+14%" },
    { label: "Related artifact reuse", value: "9 links" },
  ];

  const artifactMap = [
    {
      label: "Defense setups",
      items: ["King's Row hold", "Midtown choke", "Circuit reset"],
    },
    {
      label: "Ult cycles",
      items: ["Beat tempo", "Blizzard trade", "Overclock confirm"],
    },
    {
      label: "Target focus",
      items: ["Backline punish", "Tank burn", "Peel decision"],
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #08131a 0%, #0d1b24 50%, #122430 100%)",
        color: "#f4f8fb",
        padding: "40px 24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "24px",
          }}
        >
          <Link
            href="/"
            style={{
              padding: "10px 14px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#f4f8fb",
              textDecoration: "none",
            }}
          >
            Home
          </Link>

          <Link
            href="/portfolio"
            style={{
              padding: "10px 14px",
              borderRadius: "999px",
              background: "rgba(125,211,199,0.16)",
              border: "1px solid rgba(125,211,199,0.22)",
              color: "#f4f8fb",
              textDecoration: "none",
            }}
          >
            Portfolio
          </Link>

          <Link
            href="/artifact"
            style={{
              padding: "10px 14px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#f4f8fb",
              textDecoration: "none",
            }}
          >
            Artifact
          </Link>
        </div>

        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              fontSize: "12px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#7dd3c7",
              marginBottom: "8px",
            }}
          >
            Portfolio Page
          </div>

          <h1 style={{ fontSize: "46px", margin: 0 }}>Avery Stone</h1>

          <p style={{ color: "#b7c7d1", maxWidth: "700px", lineHeight: 1.6 }}>
            A portfolio shell for tracking learning progress, recurring
            competencies, and growth across Overwatch gameplay artifacts.
          </p>
        </div>

        <section
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "24px",
            padding: "24px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#7dd3c7",
              marginBottom: "12px",
            }}
          >
            Focus Areas
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            {focusAreas.map((item) => (
              <div
                key={item}
                style={{
                  padding: "10px 14px",
                  borderRadius: "999px",
                  background: "rgba(240,139,82,0.16)",
                  border: "1px solid rgba(240,139,82,0.25)",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          {progressSignals.map((item) => (
            <div
              key={item.label}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "24px",
                padding: "22px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#7dd3c7",
                  marginBottom: "10px",
                }}
              >
                {item.label}
              </div>

              <div style={{ fontSize: "30px", fontWeight: 700 }}>
                {item.value}
              </div>
            </div>
          ))}
        </section>

        <section
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#7dd3c7",
              marginBottom: "12px",
            }}
          >
            Artifact Map
          </div>

          <div style={{ display: "grid", gap: "16px" }}>
            {artifactMap.map((group) => (
              <div key={group.label}>
                <div
                  style={{
                    color: "#b7c7d1",
                    marginBottom: "8px",
                    fontSize: "14px",
                  }}
                >
                  {group.label}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  {group.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        padding: "10px 14px",
                        borderRadius: "999px",
                        background: "rgba(125,211,199,0.12)",
                        border: "1px solid rgba(125,211,199,0.18)",
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}