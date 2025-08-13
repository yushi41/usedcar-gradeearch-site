// 簡易WMIコードマッピング
const WMI_MAP = {
  'JTD': 'toyota', 'JT2': 'toyota', 'JT3': 'toyota',
  '1NX': 'toyota', '4T1': 'toyota',
  'JF1': 'subaru', 'JF2': 'subaru',
  'JH4': 'honda', 'JHM': 'honda', '1HG': 'honda',
  'JM1': 'mazda', 'JM3': 'mazda',
  'JN1': 'nissan', 'JN8': 'nissan',
  'JS1': 'suzuki', 'JS3': 'suzuki',
  'JA4': 'mitsubishi', '4A3': 'mitsubishi',
  'JDA': 'daihatsu', 'SCP': 'daihatsu' // 仮データ
};

export function detectMakeByWMI(vin) {
  if (!vin || vin.length < 3) return null;
  const prefix = vin.substring(0, 3).toUpperCase();
  return WMI_MAP[prefix] || null;
}
