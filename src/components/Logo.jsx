function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
   
      <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          className="fill-accent/10 stroke-accent"
          strokeWidth="2.5"
        />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
          className="fill-text"
        >
          AR
        </text>
      </svg>

   
      <span className="text-lg font-bold">
        Aswathy<span className="text-accent"> A R</span>
      </span>
    </span>
  )
}

export default Logo