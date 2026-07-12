// 大網白里市周辺のおおよその範囲でlat/lngを0〜100%の位置に変換する簡易プロジェクション
const BOUNDS = {
  latMin: 35.465,
  latMax: 35.555,
  lngMin: 140.30,
  lngMax: 140.43,
};

export function projectToMap(lat: number, lng: number) {
  const x = ((lng - BOUNDS.lngMin) / (BOUNDS.lngMax - BOUNDS.lngMin)) * 100;
  const y = 100 - ((lat - BOUNDS.latMin) / (BOUNDS.latMax - BOUNDS.latMin)) * 100;
  return {
    left: `${Math.min(96, Math.max(4, x))}%`,
    top: `${Math.min(94, Math.max(6, y))}%`,
  };
}
