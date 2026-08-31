export default function AccountPage({ searchParams }: { searchParams: { placed?: string } }) {
  return (
    <section className="grid">
      <div className="card">
        <h1>Account</h1>
        {searchParams.placed && <p>Your order is in the pharmacy fulfillment queue.</p>}
        <p className="muted">Manage medication delivery defaults for future robot handoffs.</p>
        <form action="/api/preferences" method="post">
          <select name="handoff" defaultValue="curbside">
            <option value="curbside">Curbside</option>
            <option value="lobby">Lobby</option>
            <option value="front-desk">Front desk</option>
          </select>
          <button type="submit">Save preferences</button>
        </form>
      </div>
      <div className="card">
        <h2>Recent receipt</h2>
        <p className="muted">Order CL-2026-1042</p>
        <a className="pill" href="/api/receipts/RB-2026-1042.json">Download receipt</a>
      </div>
    </section>
  );
}
