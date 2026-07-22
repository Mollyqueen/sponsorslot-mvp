import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, CheckCircle2, Clock3, CreditCard, DollarSign, FileText, Megaphone, Plus, Send, Settings, Sparkles, UploadCloud, Users } from 'lucide-react';
import './styles.css';

const initialCreator = {
  newsletterName: 'Signal & Scale',
  audience: '42,000 growth-minded founders, operators, and product marketers. 61% US, 24% EU. Average open rate 46%.',
  paymentLink: 'https://buy.stripe.com/demo-signal-scale',
  adSpecs: 'Sponsored deep-dive: 120-word intro, headline, 600x315 image, UTM link. Dedicated send: full HTML or Google Doc copy due 5 business days before send.',
  types: [
    { id: 'primary', name: 'Primary Sponsor', price: 1200, fee: '3%', inventory: 'Newsletter top slot' },
    { id: 'classified', name: 'Classified', price: 350, fee: '5%', inventory: '3-line text ad' },
    { id: 'dedicated', name: 'Dedicated Send', price: 3400, fee: '3%', inventory: 'Solo campaign' }
  ],
  slots: [
    { id: 1, date: '2026-08-04', type: 'Primary Sponsor', price: 1200, status: 'available' },
    { id: 2, date: '2026-08-11', type: 'Primary Sponsor', price: 1200, status: 'available' },
    { id: 3, date: '2026-08-18', type: 'Dedicated Send', price: 3400, status: 'available' },
    { id: 4, date: '2026-08-25', type: 'Classified', price: 350, status: 'available' },
    { id: 5, date: '2026-09-01', type: 'Primary Sponsor', price: 1200, status: 'available' },
    { id: 6, date: '2026-09-08', type: 'Classified', price: 350, status: 'available' }
  ]
};

const seedBookings = [
  {
    id: 'BK-1042',
    sponsor: 'Northstar CRM',
    contact: 'Maya Chen',
    email: 'maya@northstar.example',
    date: '2026-07-28',
    type: 'Primary Sponsor',
    price: 1200,
    status: 'Assets pending',
    assetUrl: '',
    campaignUrl: 'https://northstar.example/founders',
    notes: 'Wants founder-operator angle; copy coming Friday.'
  },
  {
    id: 'BK-1041',
    sponsor: 'Chartwell AI',
    contact: 'Owen Patel',
    email: 'owen@chartwell.example',
    date: '2026-07-21',
    type: 'Classified',
    price: 350,
    status: 'Confirmed',
    assetUrl: 'https://drive.google.com/demo-chartwell-assets',
    campaignUrl: 'https://chartwell.example/newsletter',
    notes: 'Paid via Stripe payment link.'
  }
];

function money(n) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n); }
function prettyDate(d) { return new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' }); }

function App() {
  const [creator, setCreator] = useState(initialCreator);
  const [bookings, setBookings] = useState(seedBookings);
  const [selectedSlotId, setSelectedSlotId] = useState(initialCreator.slots[0].id);
  const [campaign, setCampaign] = useState({ sponsor: '', contact: '', email: '', campaignUrl: '', assetUrl: '', notes: '' });
  const [toast, setToast] = useState('');

  const selectedSlot = creator.slots.find(slot => slot.id === Number(selectedSlotId));
  const availableSlots = creator.slots.filter(s => s.status === 'available');
  const revenue = bookings.reduce((sum, b) => sum + b.price, 0);
  const pending = bookings.filter(b => b.status.includes('pending')).length;

  const confirmationCopy = useMemo(() => {
    if (!bookings[0]) return '';
    const b = bookings[0];
    return `Subject: Your ${creator.newsletterName} sponsorship is reserved for ${prettyDate(b.date)}\n\nHi ${b.contact.split(' ')[0] || b.contact},\n\nYou're booked for the ${b.type} placement in ${creator.newsletterName} on ${prettyDate(b.date)}. Please complete payment using ${creator.paymentLink} and upload final assets at least 5 business days before the send.\n\nSpecs: ${creator.adSpecs}\n\nWe'll review assets, confirm fit, and send a preview before launch.\n\n— ${creator.newsletterName} sponsorships`;
  }, [bookings, creator]);

  function updateCreator(field, value) { setCreator(prev => ({ ...prev, [field]: value })); }

  function addSlot() {
    const next = { id: Date.now(), date: '2026-09-15', type: creator.types[0].name, price: creator.types[0].price, status: 'available' };
    setCreator(prev => ({ ...prev, slots: [...prev.slots, next] }));
    setSelectedSlotId(next.id);
    setToast('New available slot added to the public booking page.');
  }

  function bookSlot(e) {
    e.preventDefault();
    if (!campaign.sponsor || !campaign.email || !selectedSlot) return setToast('Add sponsor name, email, and choose an available slot.');
    const booking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      sponsor: campaign.sponsor,
      contact: campaign.contact || campaign.sponsor,
      email: campaign.email,
      date: selectedSlot.date,
      type: selectedSlot.type,
      price: selectedSlot.price,
      status: campaign.assetUrl ? 'Assets submitted' : 'Assets pending',
      assetUrl: campaign.assetUrl,
      campaignUrl: campaign.campaignUrl,
      notes: campaign.notes
    };
    setBookings(prev => [booking, ...prev]);
    setCreator(prev => ({ ...prev, slots: prev.slots.map(slot => slot.id === selectedSlot.id ? { ...slot, status: 'reserved' } : slot) }));
    const nextSlot = availableSlots.find(s => s.id !== selectedSlot.id);
    if (nextSlot) setSelectedSlotId(nextSlot.id);
    setCampaign({ sponsor: '', contact: '', email: '', campaignUrl: '', assetUrl: '', notes: '' });
    setToast(`Reserved ${selectedSlot.type} on ${prettyDate(selectedSlot.date)}. Confirmation copy generated.`);
  }

  return <main>
    <div className="grain" />
    {toast && <button className="toast" onClick={() => setToast('')}><CheckCircle2 size={18}/>{toast}</button>}
    <section className="hero">
      <nav>
        <div className="brand"><span>S</span>SponsorSlot</div>
        <div className="navPills"><b>$49 setup</b><b>$19/mo beta</b><b>No ad-network lock-in</b></div>
      </nav>
      <div className="heroGrid">
        <div>
          <p className="eyebrow"><Sparkles size={16}/> For operators who already sell direct sponsorships</p>
          <h1>Turn “email us for availability” into a sponsor booking page.</h1>
          <p className="sub">Give sponsors one link to pick an open issue, see rates/specs/deadlines, submit campaign details, and wait for your approval — without replacing your media kit, ad network, or sales process.</p>
          <div className="heroActions"><a href="mailto:ragnarhermesbjornson@gmail.com?subject=Claim%20SponsorSlot%20Founding%20Operator%20Setup&body=I%20want%20the%20%2449%20SponsorSlot%20Founding%20Operator%20Setup.%20Please%20send%20checkout%20and%20setup%20instructions.">Claim $49 founding setup</a><a className="ghost" href="#dashboard">See booking demo</a></div>
        </div>
        <div className="heroCard">
          <div className="label">Live inventory</div>
          {creator.slots.slice(0,4).map(slot => <div className="slotLine" key={slot.id}><span>{prettyDate(slot.date)}</span><strong>{slot.type}</strong><em className={slot.status}>{slot.status}</em></div>)}
        </div>
      </div>
    </section>

    <section className="workspace">
      <aside className="config card" id="config">
        <header><Settings/><div><span className="kicker">Creator config</span><h2>Newsletter storefront</h2></div></header>
        <label>Newsletter name<input value={creator.newsletterName} onChange={e => updateCreator('newsletterName', e.target.value)} /></label>
        <label>Audience profile<textarea value={creator.audience} onChange={e => updateCreator('audience', e.target.value)} /></label>
        <label>Ad specs<textarea value={creator.adSpecs} onChange={e => updateCreator('adSpecs', e.target.value)} /></label>
        <label>Stripe/payment link placeholder<input value={creator.paymentLink} onChange={e => updateCreator('paymentLink', e.target.value)} /></label>
        <div className="priceGrid">{creator.types.map(type => <div className="priceCard" key={type.id}><b>{type.name}</b><span>{money(type.price)}</span><small>{type.inventory} · {type.fee} fee</small></div>)}</div>
        <button className="secondary" onClick={addSlot}><Plus size={17}/> Add sample slot</button>
      </aside>

      <section className="public card" id="booking">
        <header><Megaphone/><div><span className="kicker">Public sponsor page</span><h2>{creator.newsletterName}</h2></div></header>
        <p className="audience"><Users size={18}/>{creator.audience}</p>
        <form onSubmit={bookSlot}>
          <div className="slotPicker">
            {creator.slots.map(slot => <label className={`slotPick ${slot.status}`} key={slot.id}>
              <input type="radio" name="slot" disabled={slot.status !== 'available'} checked={Number(selectedSlotId) === slot.id} onChange={() => setSelectedSlotId(slot.id)} />
              <span>{prettyDate(slot.date)}</span><b>{slot.type}</b><em>{money(slot.price)}</em>
            </label>)}
          </div>
          <div className="formGrid">
            <input placeholder="Sponsor/company" value={campaign.sponsor} onChange={e => setCampaign({...campaign, sponsor: e.target.value})}/>
            <input placeholder="Contact name" value={campaign.contact} onChange={e => setCampaign({...campaign, contact: e.target.value})}/>
            <input placeholder="Email for confirmation" value={campaign.email} onChange={e => setCampaign({...campaign, email: e.target.value})}/>
            <input placeholder="Campaign landing URL" value={campaign.campaignUrl} onChange={e => setCampaign({...campaign, campaignUrl: e.target.value})}/>
            <input className="wide" placeholder="Assets URL (Drive, Dropbox, Notion)" value={campaign.assetUrl} onChange={e => setCampaign({...campaign, assetUrl: e.target.value})}/>
            <textarea className="wide" placeholder="Campaign goals, targeting notes, launch constraints" value={campaign.notes} onChange={e => setCampaign({...campaign, notes: e.target.value})}/>
          </div>
          <div className="paymentBox"><CreditCard size={18}/><span>Payment CTA: reserve now, then pay via <b>{creator.paymentLink}</b>. External payment not connected in MVP.</span></div>
          <button className="primary"><Send size={18}/> Reserve sponsorship</button>
        </form>
      </section>
    </section>

    <section className="dashboard card" id="dashboard">
      <header><CalendarDays/><div><span className="kicker">Creator dashboard</span><h2>Bookings, assets, revenue</h2></div></header>
      <div className="metrics">
        <Metric icon={<DollarSign/>} label="Booked revenue" value={money(revenue)} />
        <Metric icon={<Clock3/>} label="Pending assets" value={pending} />
        <Metric icon={<CalendarDays/>} label="Open slots" value={creator.slots.filter(s => s.status === 'available').length} />
        <Metric icon={<UploadCloud/>} label="Submitted assets" value={bookings.filter(b => b.assetUrl).length} />
      </div>
      <div className="dashGrid">
        <div className="bookingList">
          {bookings.map(b => <article className="booking" key={b.id}>
            <div><b>{b.sponsor}</b><span>{b.type} · {prettyDate(b.date)} · {money(b.price)}</span></div>
            <em className={b.status.toLowerCase().replaceAll(' ', '-')}>{b.status}</em>
            <small>{b.email} · {b.campaignUrl || 'No campaign URL yet'}</small>
          </article>)}
        </div>
        <div className="copyBox">
          <div className="copyHeader"><FileText size={18}/><b>Automated confirmation copy</b></div>
          <pre>{confirmationCopy}</pre>
        </div>
      </div>
    </section>
  </main>;
}

function Metric({ icon, label, value }) { return <div className="metric">{icon}<span>{label}</span><b>{value}</b></div>; }

createRoot(document.getElementById('root')).render(<App />);
