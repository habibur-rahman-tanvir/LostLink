export default function Loading() {
  return (
    <div className="container" style={{ padding: "70px 0", minHeight: "55vh" }}>
      <div className="item-grid">
        {[1, 2, 3].map((n) => (
          <div className="item-card" key={n}>
            <div className="item-image" />
            <div className="item-body">
              <div
                style={{
                  height: 12,
                  width: "38%",
                  background: "var(--soft)",
                  borderRadius: 6,
                }}
              />
              <div
                style={{
                  height: 17,
                  width: "70%",
                  background: "var(--soft)",
                  borderRadius: 6,
                  marginTop: 15,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
