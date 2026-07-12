export default function DummyMapBackground() {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* 陸地（ベース） */}
      <rect width="800" height="500" fill="#EAF0F6" />

      {/* 海（東側／右側＝太平洋・九十九里浜） */}
      <path
        d="M640,0 C610,90 660,180 630,260 C605,330 650,410 620,500 L800,500 L800,0 Z"
        fill="#BEDDF3"
      />
      <path
        d="M640,0 C610,90 660,180 630,260 C605,330 650,410 620,500"
        stroke="#FFFFFF"
        strokeWidth="3"
        fill="none"
        opacity="0.7"
      />

      {/* 緑地（森・田園） */}
      <ellipse cx="170" cy="120" rx="140" ry="85" fill="#D9EEDD" />
      <ellipse cx="470" cy="90" rx="110" ry="60" fill="#D9EEDD" />
      <ellipse cx="140" cy="360" rx="130" ry="90" fill="#D9EEDD" />
      <ellipse cx="440" cy="400" rx="120" ry="70" fill="#D9EEDD" />

      {/* 主要道路 */}
      <path
        d="M0,270 C150,230 280,300 400,260 S560,190 620,230"
        stroke="#FFFFFF"
        strokeWidth="9"
        fill="none"
      />
      <path d="M120,0 C160,140 130,300 180,500" stroke="#FFFFFF" strokeWidth="7" fill="none" />
      <path d="M330,0 C310,150 360,320 340,500" stroke="#FFFFFF" strokeWidth="6" fill="none" />

      {/* 鉄道路線（JR線イメージ／破線） */}
      <path
        d="M40,320 C180,280 320,320 460,250 C540,210 590,220 620,240"
        stroke="#9AA6B8"
        strokeWidth="2.5"
        strokeDasharray="10 6"
        fill="none"
      />

      {/* 市街地（大網駅周辺のイメージ） */}
      <g opacity="0.5">
        <rect x="330" y="290" width="10" height="10" fill="#B9C4D4" />
        <rect x="345" y="300" width="8" height="8" fill="#B9C4D4" />
        <rect x="320" y="305" width="9" height="9" fill="#B9C4D4" />
        <rect x="355" y="285" width="7" height="7" fill="#B9C4D4" />
      </g>

      {/* 地名ラベル */}
      <text x="700" y="250" textAnchor="middle" fontSize="15" fill="#3E6FA8" fontWeight="700" opacity="0.85">
        太平洋
      </text>
      <text x="700" y="270" textAnchor="middle" fontSize="11" fill="#3E6FA8" opacity="0.7">
        （九十九里浜）
      </text>
      <text x="345" y="330" textAnchor="middle" fontSize="12" fill="#5C6B82" opacity="0.75">
        大網駅
      </text>
      <text x="170" y="115" textAnchor="middle" fontSize="11" fill="#4C8B63" opacity="0.7">
        季美の森
      </text>

      {/* 市名の透かし */}
      <text x="400" y="40" textAnchor="middle" fontSize="20" fill="#152A4E" fontWeight="800" opacity="0.18">
        千葉県 大網白里市
      </text>
    </svg>
  );
}
