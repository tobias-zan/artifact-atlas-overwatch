import Link from "next/link";

export default function Home() {
  const dropItems = [
    "Match clip",
    "Annotated replay",
    "Screenshot evidence",
    "Coach prompt",
  ];

  const trendingItems = [
    "King's Row hold",
    "Circuit Royal off-angle punish",
    "Shambali tempo reset",
  ];

  const learningSignals = [
    "Competency tag frequency",
    "Peer agreement on tags",
    "Improvement over time",
    "Reuse in related artifacts",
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
              background: "rgba(125,211,199,0.16)",
              border: "1px solid rgba(125,211,199,0.22)",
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
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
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

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "12px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#7dd3c7",
                marginBottom: "8px",
              }}
            >
              Overwatch Learning System
            </div>
            <h1 style={{ fontSize: "48px", margin: 0 }}>Artifact Atlas</h1>
            <p style={{ color: "#b7c7d1", maxWidth: "700px", lineHeight: 1.6 }}>
              A structured shell for submitting, reviewing, tagging, and
              learning from Overwatch gameplay artifacts.
            </p>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            Discord-first ingestion
          </div>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 0.9fr",
            gap: "20px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "24px",
              padding: "28px",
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
              Media Dropbox
            </div>

            <h2 style={{ marginTop: 0 }}>Drop media into the learning flow</h2>

            <p style={{ color: "#b7c7d1", lineHeight: 1.6 }}>
              Start with clips, screenshots, replay notes, and coaching prompts.
              Each submission becomes a learning artifact instead of just a post.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              {dropItems.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: "16px",
                    borderRadius: "18px",
                    border: "1px dashed rgba(255,255,255,0.18)",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gap: "20px" }}>
            <div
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
                  marginBottom: "10px",
                }}
              >
                Portfolio Preview
              </div>

              <h3 style={{ marginTop: 0 }}>Review cycle completion</h3>

              <div
                style={{
                  width: "100%",
                  height: "12px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    width: "68%",
                    height: "100%",
                    background: "linear-gradient(90deg, #7dd3c7, #f08b52)",
                  }}
                />
              </div>

              <p style={{ color: "#b7c7d1", margin: 0 }}>
                68% complete this week
              </p>
            </div>

            <div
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
                  marginBottom: "10px",
                }}
              >
                Trending Artifacts
              </div>

              <div style={{ display: "grid", gap: "12px" }}>
                {trendingItems.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: "14px",
                      borderRadius: "16px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "24px",
            padding: "28px",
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
            Learning Signals
          </div>

          <h2 style={{ marginTop: 0 }}>What makes this a learning system</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "12px",
              marginTop: "18px",
            }}
          >
            {learningSignals.map((item) => (
              <div
                key={item}
                style={{
                  padding: "16px",
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}