import React, { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('home')
  const [wallet, setWallet] = useState(0)

  const gifts = [
    { id: 1, name: 'Flowers + Letter', price: 15000, desc: 'Beautiful flowers with love letter' },
    { id: 2, name: 'Cake + Teddy', price: 25000, desc: 'Cake and teddy bear package' },
    { id: 3, name: 'Gift Box', price: 35000, desc: 'Surprise gift box delivery' },
  ]

  const logs = [
    { id: 1, name: 'PayPal Log', price: 50000, balance: '$2,500 Balance' },
    { id: 2, name: 'CashApp Log', price: 40000, balance: '$1,800 Balance' },
    { id: 3, name: 'Bank Log', price: 80000, balance: '$5,000 Balance' },
  ]

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <header style={{ padding: 20, borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#00ff88', margin: 0 }}>MetaDex Tools HQ</h1>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span>Wallet: ₦{wallet.toLocaleString()}</span>
          <button onClick={() => setWallet(wallet + 10000)} style={{ background: '#00ff88', border: 'none', padding: '8px 15px', borderRadius: 8, fontWeight: 'bold' }}>Add ₦10k</button>
        </div>
      </header>

      <nav style={{ display: 'flex', gap: 10, padding: 20, justifyContent: 'center' }}>
        {['home', 'gifts', 'logs', 'sms'].map(p => (
          <button key={p} onClick={() => setPage(p)} style={{ background: page === p ? '#00ff88' : '#222', color: page === p ? '#000' : '#fff', border: 'none', padding: '10px 20px', borderRadius: 20, textTransform: 'capitalize', fontWeight: 'bold' }}>{p}</button>
        ))}
      </nav>

      {page === 'home' && (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <h2 style={{ fontSize: 32 }}>Welcome to MetaDex Tools HQ</h2>
          <p style={{ color: '#aaa' }}>Gifts, Logs & SMS - All in one place. Fast, Safe, Secure.</p>
          <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 30, flexWrap: 'wrap' }}>
            <div onClick={() => setPage('gifts')} style={{ background: '#111', padding: 25, borderRadius: 15, width: 200, cursor: 'pointer', border: '1px solid #333' }}><h3>🎁 Gifts</h3><p>Send love to anyone</p></div>
            <div onClick={() => setPage('logs')} style={{ background: '#111', padding: 25, borderRadius: 15, width: 200, cursor: 'pointer', border: '1px solid #333' }}><h3>📊 Logs</h3><p>Premium logs available</p></div>
            <div onClick={() => setPage('sms')} style={{ background: '#111', padding: 25, borderRadius: 15, width: 200, cursor: 'pointer', border: '1px solid #333' }}><h3>💬 SMS</h3><p>Buy numbers & SMS logs</p></div>
          </div>
        </div>
      )}

      {page === 'gifts' && (
        <div style={{ padding: 20, display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          {gifts.map(g => (
            <div key={g.id} style={{ background: '#111', padding: 20, borderRadius: 15, width: 250, border: '1px solid #333' }}>
              <h3>{g.name}</h3><p style={{ color: '#aaa' }}>{g.desc}</p><h3 style={{ color: '#00ff88' }}>₦{g.price.toLocaleString()}</h3>
              <button onClick={() => alert('Order ' + g.name + ' - Add your letter + address in checkout')} style={{ background: '#00ff88', border: 'none', padding: '10px', width: '100%', borderRadius: 8, fontWeight: 'bold' }}>Buy Now</button>
            </div>
          ))}
        </div>
      )}

      {page === 'logs' && (
        <div style={{ padding: 20, display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          {logs.map(l => (
            <div key={l.id} style={{ background: '#111', padding: 20, borderRadius: 15, width: 250, border: '1px solid #333' }}>
              <h3>{l.name}</h3><p style={{ color: '#aaa' }}>{l.balance}</p><h3 style={{ color: '#00ff88' }}>₦{l.price.toLocaleString()}</h3>
              <button onClick={() => alert('Buy ' + l.name)} style={{ background: '#00ff88', border: 'none', padding: '10px', width: '100%', borderRadius: 8, fontWeight: 'bold' }}>Buy Log</button>
            </div>
          ))}
        </div>
      )}

      {page === 'sms' && (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <h2>SMS Services</h2>
          <p style={{ color: '#aaa' }}>Buy numbers and view SMS logs</p>
          <div style={{ background: '#111', padding: 20, borderRadius: 15, maxWidth: 400, margin: '20px auto', border: '1px solid #333' }}>
            <h3>Buy USA Number - ₦5,000</h3>
            <button onClick={() => alert('Number purchase coming soon')} style={{ background: '#00ff88', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 'bold' }}>Buy Number</button>
          </div>
        </div>
      )}

      <footer style={{ textAlign: 'center', padding: 20, color: '#666', borderTop: '1px solid #222', marginTop: 40 }}>
        MetaDex Tools HQ © 2026 - All Rights Reserved
      </footer>
    </div>
  )
            }
