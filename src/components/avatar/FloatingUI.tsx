const ITEMS = [
  { className: 'ui-1', label: 'DEMO BUILDS', value: '4', valueColor: undefined },
  { className: 'ui-2', label: 'LIGHTHOUSE', value: '98', valueColor: undefined },
  { className: 'ui-3', label: 'STACK', value: '14+', valueColor: undefined },
  { className: 'ui-4', label: 'STATUS', value: 'OPEN', valueColor: '#4ade80' },
];

export default function FloatingUI() {
  return (
    <>
      {ITEMS.map((item) => (
        <div key={item.className} className={`float-ui ${item.className}`} aria-hidden="true">
          <div className="label">{item.label}</div>
          <div className="value" style={item.valueColor ? { color: item.valueColor } : undefined}>
            {item.value}
          </div>
        </div>
      ))}
    </>
  );
}
