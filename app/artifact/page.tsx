import Link from "next/link";

export default function ArtifactPage() {
  const competencies = [
    "Positioning",
    "Cooldown usage",
    "Fight planning",
  ];

  const analytics = [
    "Tag frequency points to repeated positioning feedback across tank artifacts.",
    "Peer agreement is high on the first cooldown trade, but mixed on the re-peek timing.",
    "This artifact links to two later clips that show improved corner patience.",
  ];

  const relatedArtifacts = [
    "Circuit Royal defense reset after off-angle pressure",
    "Midtown choke contest with delayed Nemesis form",
    "Scrim note comparing pre-fight shield timing",
  ];

  const lifecycle = [
    "Upload",
    "Tag",
    "Analyze",
    "Link",
    "Reflect",
  ];

  const comments = [
    {
      author: "Mina",
      role: "Coach",
      body: "Your first cooldown cycle is clean. The next gain comes from trusting the corner longer instead of re-peeking before your support line is ready.",
    },
    {
      author: "Jules",
      role: "Peer reviewer",
      body: "I tagged this as positioning first because the timing problem starts after space is already given away.",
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
              background: "rgba(125,211,199,0.16)",
              border: "1px solid rgba(125,211,199,0.22)",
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
            Artifact Page
          </div>

          <h1 style={{ fontSize: "46px", margin: 0 }}>
            Holding corner discipline on first defense
          </h1>

          <p style={{ color: "#b7c7d1", maxWidth: "760px", lineHeight: 1.6 }}>
            A single artifact review surface for media, competencies, analytics,
            related artifacts, and coaching discussion.
          </p>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.3fr 0.9fr",
            gap: "20px",
          }}
        >
          <div style={{ display: "grid", gap: "20px" }}>
            <div
              style={{
                minHeight: "360px",
                padding: "28px",
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg, rgba(240,139,82,0.18), rgba(125,211,199,0.08)), rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#7dd3c7",
                    marginBottom: "8px",
                  }}
                >
                  Media Viewer
                </div>

                <h2 style={{ marginTop: 0 }}>
                  Watch the opening hold through the lens of space control and timing.
                </h2>

                <p style={{ color: "#c4d2da", lineHeight: 1.6, maxWidth: "620px" }}>
                  This is where the actual clip, replay still, or embedded Discord media
                  would appear in the full app.
                </p>
              </div>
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
                  marginBottom: "12px",
                }}
              >
                Comment Threads
              </div>

              <div style={{ display: "grid", gap: "14px" }}>
                {comments.map((comment) => (
                  <div
                    key={comment.author}
                    style={{
                      padding: "18px",
                      borderRadius: "18px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "#7dd3c7",
                        marginBottom: "8px",
                      }}
                    >
                      {comment.author} · {comment.role}
                    </div>

                    <div style={{ color: "#d9e3e8", lineHeight: 1.6 }}>
                      {comment.body}
                    </div>
                  </div>
                ))}
              </div>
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
                  marginBottom: "12px",
                }}
              >
                Competencies
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "16px",
                }}
              >
                {competencies.map((item) => (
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

              <div style={{ display: "grid", gap: "10px" }}>
                {analytics.map((item) => (
                  <div
                    key={item}
                    style={{
                      padding: "14px",
                      borderRadius: "16px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#d9e3e8",
                      lineHeight: 1.5,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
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
                  marginBottom: "12px",
                }}
              >
                Related Artifacts
              </div>

              <div style={{ display: "grid", gap: "10px" }}>
                {relatedArtifacts.map((item) => (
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
                  marginBottom: "12px",
                }}
              >
                Artifact Lifecycle
              </div>

              <div style={{ display: "grid", gap: "10px" }}>
                {lifecycle.map((item, index) => (
                  <div
                    key={item}
                    style={{
                      display: "flex",
                      gap: "12px",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "999px",
                        background: "rgba(125,211,199,0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#7dd3c7",
                        fontWeight: 700,
                      }}
                    >
                      {index + 1}
                    </div>

                    <div>{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
