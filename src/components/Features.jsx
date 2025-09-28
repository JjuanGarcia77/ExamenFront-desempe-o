import React from 'react'

const features = [
  { title: 'Envío gratis', desc: 'En compras +$50', icon: 'local_shipping' },
  { title: 'Garantía', desc: '1 año incluido', icon: 'verified_user' },
  { title: 'Devoluciones', desc: '30 días', icon: 'autorenew' },
]

export default function Features() {
  return (
    <section id="features" className="container" style={{padding: '40px 0'}}>
      <div style={{display:'flex', justifyContent:'space-around', gap:'24px'}}>
        {features.map((f, i) => (
          <div key={i} style={{display:'flex', alignItems:'center', gap:'12px'}}>
            <span className="material-icons">{f.icon}</span>
            <div>
              <strong>{f.title}</strong>
              <p style={{margin:0, fontSize:'0.9rem', color:'#444'}}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
