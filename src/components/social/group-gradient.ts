// Helper trả về CSS gradient cho cover của group/cộng đồng
// Dùng chung cho /social, /social/groups, /social/profile

export function groupGradient(cover: string): string {
  const map: Record<string, string> = {
    green:
      "radial-gradient(at top right, rgba(252,211,77,0.3), transparent 60%), linear-gradient(135deg, #15803D, #064E27)",
    orange:
      "radial-gradient(at top right, rgba(252,211,77,0.3), transparent 60%), linear-gradient(135deg, #C2410C, #92400E)",
    red: "radial-gradient(at top right, rgba(252,211,77,0.2), transparent 60%), linear-gradient(135deg, #B91C1C, #7F1D1D)",
    purple:
      "radial-gradient(at top right, rgba(252,211,77,0.3), transparent 60%), linear-gradient(135deg, #7E22CE, #581C87)",
    blue: "radial-gradient(at top right, rgba(252,211,77,0.3), transparent 60%), linear-gradient(135deg, #1D4ED8, #1E3A8A)",
    amber:
      "radial-gradient(at top right, rgba(252,211,77,0.4), transparent 60%), linear-gradient(135deg, #B45309, #78350F)",
    gold: "radial-gradient(at top right, rgba(255,255,255,0.3), transparent 60%), linear-gradient(135deg, #D97706, #92400E)",
    pink: "radial-gradient(at top right, rgba(252,211,77,0.3), transparent 60%), linear-gradient(135deg, #BE185D, #831843)",
  };
  return map[cover] || map.green;
}
