/* Loading skeleton for the products page */
export default function ProductsLoading() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Header skeleton */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div className="skeleton" style={{ width: 120, height: 28, marginBottom: 8 }} />
          <div className="skeleton" style={{ width: 240, height: 14 }} />
        </div>
        <div className="skeleton" style={{ width: 130, height: 40, borderRadius: 10 }} />
      </div>
      {/* Filter bar skeleton */}
      <div style={{ display: 'flex', gap: 10 }}>
        <div className="skeleton" style={{ width: 240, height: 38, borderRadius: 10 }} />
        <div className="skeleton" style={{ width: 180, height: 38, borderRadius: 10 }} />
        <div className="skeleton" style={{ width: 240, height: 38, borderRadius: 10 }} />
      </div>
      {/* Grid skeleton */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 18 }}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 210, borderRadius: 14 }} />
        ))}
      </div>
    </div>
  )
}
