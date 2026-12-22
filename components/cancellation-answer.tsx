export function CancellationAnswer() {
  const cell = {padding:"12px 10px", borderBottom:"1px solid color-mix(in srgb, currentColor 17%, transparent)"}
  return <div style={{lineHeight:1.85, fontSize:"1rem", maxWidth:"42rem", paddingBlock:"4px 12px"}}>
    <p>マイページから以下の期限までお手続きいただけます。</p>
    <table aria-label="マイページの受付期限" style={{width:"100%",tableLayout:"fixed",borderCollapse:"collapse",textAlign:"left",fontSize:"clamp(.875rem, 3.8vw, 1rem)",marginBlock:"18px",lineHeight:1.6}}>
      <thead style={{background:"color-mix(in srgb, currentColor 6%, transparent)"}}>
        <tr><th scope="col" style={{...cell,width:"36%",textAlign:"left"}}>手続き</th><th scope="col" style={{...cell,textAlign:"left"}}>受付期限</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row" style={{...cell,textAlign:"left",fontWeight:500}}>予約変更</th><td style={{...cell,fontWeight:600}}>ご利用日の前日23:59まで</td></tr>
        <tr><th scope="row" style={{...cell,textAlign:"left",fontWeight:500}}>キャンセル</th><td style={{...cell,fontWeight:600}}>ご予約開始時刻の直前まで</td></tr>
      </tbody>
    </table>
    <p style={{fontSize:"1rem",lineHeight:1.8,textWrap:"pretty"}}>直前の変更やキャンセルで、次回のご予約が事前払いになる場合があります。</p>
    <a href="https://reserve.united-studio.com/cancellation-policy" style={{display:"inline-block",paddingBlock:"14px 8px",fontSize:"1.0625rem",fontWeight:700,textDecoration:"underline",textUnderlineOffset:"4px"}}>キャンセルポリシーを見る</a>
  </div>
}
