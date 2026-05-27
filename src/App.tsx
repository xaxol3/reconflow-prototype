import React, { useState, useMemo } from 'react';
import { Camera, Plus, CheckCircle2, Clock, ArrowLeft, ArrowRight, Wrench, Phone, Calendar as CalIcon, ChevronLeft, ChevronRight, X, Car as CarIcon, Tag, Undo2, AlertTriangle } from 'lucide-react';

const STAGES = ['Mechanical', 'Paint', 'Detail', 'Photos', 'Posted'];
const STAGE_COLORS: Record<string, string> = {
  Mechanical: 'bg-orange-100 text-orange-800 border-orange-200',
  Paint: 'bg-purple-100 text-purple-800 border-purple-200',
  Detail: 'bg-blue-100 text-blue-800 border-blue-200',
  Photos: 'bg-pink-100 text-pink-800 border-pink-200',
  Posted: 'bg-green-100 text-green-800 border-green-200',
};

const seedCars = [
  { id: 1, vin: '1HGCM82633A123456', year: 2018, make: 'Honda', make_model: 'Honda Accord', mileage: 67432, current_stage: 'Mechanical', intake_date: '2026-05-22', disposition: 'retail' },
  { id: 2, vin: '5YJSA1E26HF123789', year: 2017, make: 'Tesla', make_model: 'Tesla Model S', mileage: 54210, current_stage: 'Paint', intake_date: '2026-05-20', disposition: 'retail' },
  { id: 3, vin: '1FTFW1ET5DFC12345', year: 2019, make: 'Ford', make_model: 'Ford F-150', mileage: 89320, current_stage: 'Detail', intake_date: '2026-05-19', disposition: 'retail' },
  { id: 4, vin: 'WBA3A5C50DF123456', year: 2020, make: 'BMW', make_model: 'BMW 328i', mileage: 41200, current_stage: 'Photos', intake_date: '2026-05-18', disposition: 'retail' },
  { id: 5, vin: 'JTDKARFU8H3098765', year: 2021, make: 'Toyota', make_model: 'Toyota Prius', mileage: 28900, current_stage: 'Posted', intake_date: '2026-05-15', disposition: 'retail' },
  { id: 6, vin: '2HGFC2F59KH543210', year: 2019, make: 'Honda', make_model: 'Honda Civic', mileage: 72100, current_stage: 'Mechanical', intake_date: '2026-05-24', disposition: 'retail' },
  { id: 7, vin: 'KMHD84LF7HU123987', year: 2016, make: 'Hyundai', make_model: 'Hyundai Elantra', mileage: 118400, current_stage: 'Mechanical', intake_date: '2026-05-21', disposition: 'wholesale' },
  { id: 8, vin: '3VWFE21C04M000111', year: 2018, make: 'VW', make_model: 'VW Jetta', mileage: 61200, current_stage: 'Posted', intake_date: '2026-05-10', disposition: 'retail' },
];

const seedIssues = [
  { id: 1, car_id: 1, appointment_id: null, lot_repair_id: null, description: 'Suspension noise turning left', status: 'open', reporter: 'Mike (driver)', created_at: '2026-05-22 08:14' },
  { id: 2, car_id: 1, appointment_id: null, lot_repair_id: null, description: 'Check engine light intermittent', status: 'in_progress', reporter: 'Dmitri', created_at: '2026-05-22 10:30' },
  { id: 3, car_id: 1, appointment_id: null, lot_repair_id: null, description: 'Small dent rear quarter panel', status: 'open', reporter: 'Mike (driver)', created_at: '2026-05-22 08:15' },
  { id: 4, car_id: 2, appointment_id: null, lot_repair_id: null, description: 'Front bumper scratch', status: 'in_progress', reporter: 'Dmitri', created_at: '2026-05-20 14:22' },
  { id: 5, car_id: 3, appointment_id: null, lot_repair_id: null, description: 'Interior stain rear seat', status: 'open', reporter: 'Jose', created_at: '2026-05-21 09:00' },
  { id: 6, car_id: 7, appointment_id: null, lot_repair_id: null, description: 'Transmission slipping in 3rd', status: 'open', reporter: 'Dmitri', created_at: '2026-05-21 11:00' },
];

const seedAppointments = [
  { id: 1, vin: 'JTDKARFU8H3098765', car_label: '2021 Toyota Prius', customer_name: 'Sarah Chen', customer_phone: '(555) 234-1890', complaint: 'Brake squeal returned 2 weeks after recon', appointment_at: '2026-05-26 09:00', status: 'scheduled' },
  { id: 2, vin: '1HGCM82633A999888', car_label: '2017 Honda Accord', customer_name: 'Marcus Webb', customer_phone: '(555) 442-7711', complaint: 'AC not cooling', appointment_at: '2026-05-26 14:00', status: 'scheduled' },
  { id: 3, vin: '5TFUY5F18AX123123', car_label: '2018 Toyota Tundra', customer_name: 'Linda Park', customer_phone: '(555) 119-3340', complaint: 'Check engine light on after rain', appointment_at: '2026-05-28 10:30', status: 'scheduled' },
  { id: 4, vin: 'WAUFFAFL5BN045678', car_label: '2019 Audi A4', customer_name: 'Tom Reilly', customer_phone: '(555) 887-2200', complaint: "Window won't roll up", appointment_at: '2026-06-02 11:00', status: 'scheduled' },
];

const seedLotRepairs = [
  { id: 1, car_id: 8, problem: 'Dead battery — won\'t start for test drive', reported_by: 'Jose', reported_at: '2026-05-25 09:00', status: 'open' },
];

export default function App() {
  const [section, setSection] = useState('home');
  const [screen, setScreen] = useState('home');
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);
  const [selectedApptId, setSelectedApptId] = useState<number | null>(null);
  const [selectedLotRepairId, setSelectedLotRepairId] = useState<number | null>(null);
  const [cars, setCars] = useState(seedCars);
  const [issues, setIssues] = useState(seedIssues);
  const [appointments] = useState(seedAppointments);
  const [lotRepairs, setLotRepairs] = useState(seedLotRepairs);
  const [calMonth, setCalMonth] = useState(new Date(2026, 4, 1));
  const [showAddIssue, setShowAddIssue] = useState(false);
  const [showMoveStage, setShowMoveStage] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);
  const [showConfirmDispo, setShowConfirmDispo] = useState<string | null>(null);
  const [showNewLotRepair, setShowNewLotRepair] = useState<any>(null);
  const [showMarkLotRepairDone, setShowMarkLotRepairDone] = useState(false);

  const selectedCar = cars.find(c => c.id === selectedCarId);
  const selectedAppt = appointments.find(a => a.id === selectedApptId);
  const selectedLotRepair = lotRepairs.find(l => l.id === selectedLotRepairId);
  const lotRepairCar = selectedLotRepair ? cars.find(c => c.id === selectedLotRepair.car_id) : null;
  const carIssues = selectedCar ? issues.filter(i => i.car_id === selectedCar.id && !i.lot_repair_id) : [];
  const lotRepairIssues = selectedLotRepair ? issues.filter(i => i.lot_repair_id === selectedLotRepair.id) : [];

  const goHome = () => { setSection('home'); setScreen('home'); setSelectedCarId(null); setSelectedApptId(null); setSelectedLotRepairId(null); };

  const retailCars = cars.filter(c => c.disposition === 'retail');
  const wholesaleCars = cars.filter(c => c.disposition === 'wholesale');
  const activeLotRepairs = lotRepairs.filter(l => l.status !== 'done');

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center py-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col" style={{ minHeight: '740px' }}>
        <div className="bg-slate-900 text-white px-5 py-2 text-xs flex justify-between items-center">
          <span>9:41</span><span className="font-semibold">ReconFlow</span><span>100%</span>
        </div>
        <div className="flex-1 overflow-y-auto">
          {screen === 'home' && <HomeScreen retailCars={retailCars} wholesaleCars={wholesaleCars} activeLotRepairs={activeLotRepairs} appointments={appointments} onScan={() => setShowScanModal(true)} onReconList={() => { setSection('recon'); setScreen('reconList'); }} onWholesaleList={() => { setSection('wholesale'); setScreen('wholesaleList'); }} onLotRepairList={() => { setSection('lotRepair'); setScreen('lotRepairList'); }} onComebacksList={() => { setSection('comebacks'); setScreen('comebacksList'); }} />}
          {screen === 'reconList' && <ReconListScreen cars={retailCars} issues={issues} onBack={goHome} onCarTap={(id: number) => { setSelectedCarId(id); setScreen('carDetail'); }} onScan={() => setShowScanModal(true)} />}
          {screen === 'wholesaleList' && <WholesaleListScreen cars={wholesaleCars} issues={issues} onBack={goHome} onCarTap={(id: number) => { setSelectedCarId(id); setScreen('carDetail'); }} />}
          {screen === 'lotRepairList' && <LotRepairListScreen lotRepairs={activeLotRepairs} cars={cars} onBack={goHome} onLotRepairTap={(id: number) => { setSelectedLotRepairId(id); setScreen('lotRepairDetail'); }} onScan={() => setShowScanModal(true)} />}
          {screen === 'lotRepairDetail' && selectedLotRepair && lotRepairCar && <LotRepairDetailScreen lotRepair={selectedLotRepair} car={lotRepairCar} issues={lotRepairIssues} onBack={() => setScreen('lotRepairList')} onAddIssue={() => setShowAddIssue(true)} onToggleIssue={(id: number) => setIssues(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'resolved' ? 'open' : 'resolved' } : i))} onMarkDone={() => setShowMarkLotRepairDone(true)} />}
          {screen === 'carDetail' && selectedCar && <CarDetailScreen car={selectedCar} issues={carIssues} lotRepairHistory={lotRepairs.filter(l => l.car_id === selectedCar.id)} onBack={() => setScreen(selectedCar.disposition === 'wholesale' ? 'wholesaleList' : 'reconList')} onAddIssue={() => setShowAddIssue(true)} onMoveStage={() => setShowMoveStage(true)} onToggleIssue={(id: number) => setIssues(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'resolved' ? 'open' : 'resolved' } : i))} onSendToWholesale={() => setShowConfirmDispo('toWholesale')} onReturnToRetail={() => setShowConfirmDispo('toRetail')} onMarkSold={() => setShowConfirmDispo('sold')} onReportLotIssue={() => setShowNewLotRepair(selectedCar)} />}
          {screen === 'comebacksList' && <ComebacksListScreen appointments={appointments} calMonth={calMonth} setCalMonth={setCalMonth} onBack={goHome} onApptTap={(id: number) => { setSelectedApptId(id); setScreen('appointmentDetail'); }} onNewAppointment={() => setScreen('newAppointment')} />}
          {screen === 'appointmentDetail' && selectedAppt && <AppointmentDetailScreen appt={selectedAppt} issues={issues.filter(i => i.appointment_id === selectedAppt.id)} onBack={() => setScreen('comebacksList')} onAddIssue={() => setShowAddIssue(true)} onToggleIssue={(id: number) => setIssues(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'resolved' ? 'open' : 'resolved' } : i))} />}
          {screen === 'newAppointment' && <NewAppointmentScreen onBack={() => setScreen('comebacksList')} />}
        </div>
        <div className="bg-white border-t border-slate-200 flex">
          <NavButton active={section === 'home'} icon={<CarIcon size={18} />} label="Home" onClick={goHome} />
          <NavButton active={section === 'recon'} icon={<Wrench size={18} />} label="Recon" onClick={() => { setSection('recon'); setScreen('reconList'); }} />
          <NavButton active={section === 'wholesale'} icon={<Tag size={18} />} label="Wholesale" onClick={() => { setSection('wholesale'); setScreen('wholesaleList'); }} />
          <NavButton active={section === 'lotRepair'} icon={<AlertTriangle size={18} />} label="Lot Repair" onClick={() => { setSection('lotRepair'); setScreen('lotRepairList'); }} />
          <NavButton active={section === 'comebacks'} icon={<CalIcon size={18} />} label="Service" onClick={() => { setSection('comebacks'); setScreen('comebacksList'); }} />
        </div>
        {showScanModal && <ScanModal onClose={() => setShowScanModal(false)} onFoundExisting={(carId: number) => { setShowScanModal(false); setSelectedCarId(carId); setScreen('carDetail'); const c = cars.find(x => x.id === carId); setSection(c?.disposition === 'wholesale' ? 'wholesale' : 'recon'); }} onNewIntake={(newCar: any) => { const id = Math.max(...cars.map(c => c.id)) + 1; setCars(prev => [...prev, { ...newCar, id, disposition: 'retail' }]); setShowScanModal(false); setSelectedCarId(id); setScreen('carDetail'); setSection('recon'); }} existingCars={cars} />}
        {showAddIssue && (selectedCar || selectedAppt || selectedLotRepair) && <AddIssueModal onClose={() => setShowAddIssue(false)} onAdd={(issue: any) => { const id = Math.max(...issues.map(i => i.id), 0) + 1; let newIssue; if (selectedLotRepair) { newIssue = { ...issue, id, car_id: null, appointment_id: null, lot_repair_id: selectedLotRepair.id, status: 'open', reporter: 'Dmitri', created_at: new Date().toISOString().slice(0, 16).replace('T', ' ') }; } else if (selectedCar) { newIssue = { ...issue, id, car_id: selectedCar.id, appointment_id: null, lot_repair_id: null, status: 'open', reporter: 'Dmitri', created_at: new Date().toISOString().slice(0, 16).replace('T', ' ') }; } else { newIssue = { ...issue, id, car_id: null, appointment_id: selectedAppt!.id, lot_repair_id: null, status: 'open', reporter: 'Dmitri', created_at: new Date().toISOString().slice(0, 16).replace('T', ' ') }; } setIssues(prev => [...prev, newIssue]); setShowAddIssue(false); }} />}
        {showMoveStage && selectedCar && <MoveStageModal currentStage={selectedCar.current_stage} onClose={() => setShowMoveStage(false)} onMove={(newStage: string) => { setCars(prev => prev.map(c => c.id === selectedCar.id ? { ...c, current_stage: newStage } : c)); setShowMoveStage(false); }} />}
        {showConfirmDispo && selectedCar && <ConfirmDispositionModal kind={showConfirmDispo} car={selectedCar} onClose={() => setShowConfirmDispo(null)} onConfirm={() => { if (showConfirmDispo === 'toWholesale') { setCars(prev => prev.map(c => c.id === selectedCar.id ? { ...c, disposition: 'wholesale' } : c)); setSection('wholesale'); setScreen('wholesaleList'); setSelectedCarId(null); } else if (showConfirmDispo === 'toRetail') { setCars(prev => prev.map(c => c.id === selectedCar.id ? { ...c, disposition: 'retail' } : c)); setSection('recon'); setScreen('reconList'); setSelectedCarId(null); } else if (showConfirmDispo === 'sold') { setCars(prev => prev.map(c => c.id === selectedCar.id ? { ...c, disposition: 'sold' } : c)); setScreen(selectedCar.disposition === 'wholesale' ? 'wholesaleList' : 'reconList'); setSelectedCarId(null); } setShowConfirmDispo(null); }} />}
        {showNewLotRepair && <NewLotRepairModal car={showNewLotRepair} onClose={() => setShowNewLotRepair(null)} onCreate={(problem: string) => { const id = Math.max(...lotRepairs.map(l => l.id), 0) + 1; setLotRepairs(prev => [...prev, { id, car_id: showNewLotRepair.id, problem, reported_by: 'Dmitri', reported_at: new Date().toISOString().slice(0, 16).replace('T', ' '), status: 'open' }]); setShowNewLotRepair(null); setSelectedLotRepairId(id); setScreen('lotRepairDetail'); setSection('lotRepair'); setSelectedCarId(null); }} />}
        {showMarkLotRepairDone && selectedLotRepair && <ConfirmGenericModal title="Mark Lot Repair Done?" body="This repair will be archived. The record stays attached to the car's history forever." cta="Mark Done" ctaColor="bg-green-600 text-white" onClose={() => setShowMarkLotRepairDone(false)} onConfirm={() => { setLotRepairs(prev => prev.map(l => l.id === selectedLotRepair.id ? { ...l, status: 'done', completed_at: new Date().toISOString().slice(0, 16).replace('T', ' ') } : l)); setShowMarkLotRepairDone(false); setScreen('lotRepairList'); setSelectedLotRepairId(null); }} />}
      </div>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: any) {
  return <button onClick={onClick} className={`flex-1 py-3 flex flex-col items-center gap-0.5 ${active ? 'text-blue-600' : 'text-slate-500'}`}>{icon}<span className="text-[10px] font-medium">{label}</span></button>;
}

function HomeScreen({ retailCars, wholesaleCars, activeLotRepairs, appointments, onScan, onReconList, onWholesaleList, onLotRepairList, onComebacksList }: any) {
  const todayAppts = appointments.filter((a: any) => a.appointment_at.startsWith('2026-05-26'));
  return (
    <div className="p-5 space-y-5">
      <div><h1 className="text-2xl font-bold text-slate-900">Good morning, Dmitri</h1><p className="text-sm text-slate-500 mt-1">{retailCars.length} recon · {wholesaleCars.length} wholesale · {activeLotRepairs.length} lot repair · {appointments.length} service</p></div>
      <button onClick={onScan} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-6 flex flex-col items-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition"><Camera size={36} /><span className="text-lg font-semibold">Scan VIN</span><span className="text-xs text-blue-100">or tap to type</span></button>
      <div className="grid grid-cols-2 gap-3">
        <QuickCard icon={<Wrench size={20} />} count={retailCars.length} label="Recon" color="bg-orange-50 text-orange-700 border-orange-200" onClick={onReconList} />
        <QuickCard icon={<Tag size={20} />} count={wholesaleCars.length} label="Wholesale" color="bg-amber-50 text-amber-700 border-amber-200" onClick={onWholesaleList} />
        <QuickCard icon={<AlertTriangle size={20} />} count={activeLotRepairs.length} label="Lot Repair" color="bg-red-50 text-red-700 border-red-200" onClick={onLotRepairList} />
        <QuickCard icon={<CalIcon size={20} />} count={appointments.length} label="Service" color="bg-purple-50 text-purple-700 border-purple-200" onClick={onComebacksList} />
      </div>
      {todayAppts.length > 0 && (<div><h2 className="text-sm font-semibold text-slate-700 mb-2">Today's appointments</h2><div className="space-y-2">{todayAppts.map((a: any) => (<div key={a.id} className="bg-purple-50 border border-purple-200 rounded-xl p-3"><div className="flex justify-between items-start"><div><div className="font-semibold text-slate-900 text-sm">{a.car_label}</div><div className="text-xs text-slate-600 mt-0.5">{a.customer_name} · {a.complaint}</div></div><div className="text-xs font-semibold text-purple-700">{a.appointment_at.slice(11)}</div></div></div>))}</div></div>)}
    </div>
  );
}

function QuickCard({ icon, count, label, color, onClick }: any) {
  return <button onClick={onClick} className={`${color} border rounded-2xl p-3 flex flex-col items-start gap-1 active:scale-95 transition`}><div className="flex justify-between items-center w-full">{icon}<span className="text-xl font-bold">{count}</span></div><span className="text-xs font-medium">{label}</span></button>;
}

function ReconListScreen({ cars, issues, onBack, onCarTap, onScan }: any) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? cars : cars.filter((c: any) => c.current_stage === filter);
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between"><button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button><button onClick={onScan} className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"><Plus size={14} /> Intake</button></div>
      <h1 className="text-2xl font-bold text-slate-900">Recon Pipeline</h1>
      <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1">{['All', ...STAGES].map(s => (<button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${filter === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>{s} {s !== 'All' && `(${cars.filter((c: any) => c.current_stage === s).length})`}</button>))}</div>
      <div className="space-y-2">
        {filtered.length === 0 && <div className="text-sm text-slate-400 italic text-center py-6">No cars here.</div>}
        {filtered.map((c: any) => { const ic = issues.filter((i: any) => i.car_id === c.id && i.status !== 'resolved').length; return (
          <button key={c.id} onClick={() => onCarTap(c.id)} className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 active:scale-[0.99]">
            <div className="flex justify-between items-start mb-2"><div><div className="font-semibold text-slate-900">{c.make_model}</div><div className="text-xs text-slate-500 font-mono mt-0.5">{c.vin}</div></div><span className={`text-xs font-semibold px-2 py-1 rounded-full border ${STAGE_COLORS[c.current_stage]}`}>{c.current_stage}</span></div>
            <div className="flex gap-3 text-xs text-slate-600"><span>{c.mileage.toLocaleString()} mi</span>{ic > 0 && <span>{ic} open {ic === 1 ? 'issue' : 'issues'}</span>}</div>
          </button>
        ); })}
      </div>
    </div>
  );
}

function WholesaleListScreen({ cars, issues, onBack, onCarTap }: any) {
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button>
      <div><h1 className="text-2xl font-bold text-slate-900">Wholesale</h1><p className="text-sm text-slate-500 mt-1">{cars.length} {cars.length === 1 ? 'car' : 'cars'} going to auction</p></div>
      <div className="space-y-2">
        {cars.length === 0 && <div className="text-sm text-slate-400 italic text-center py-8 bg-slate-50 rounded-xl">No wholesale cars.<br/><span className="text-xs">Send cars here from their detail page.</span></div>}
        {cars.map((c: any) => { const ic = issues.filter((i: any) => i.car_id === c.id && i.status !== 'resolved').length; return (
          <button key={c.id} onClick={() => onCarTap(c.id)} className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 active:scale-[0.99]">
            <div className="flex justify-between items-start mb-2"><div><div className="font-semibold text-slate-900">{c.make_model}</div><div className="text-xs text-slate-500 font-mono mt-0.5">{c.vin}</div></div><span className="text-xs font-semibold px-2 py-1 rounded-full border bg-amber-100 text-amber-800 border-amber-200">Wholesale</span></div>
            <div className="flex gap-3 text-xs text-slate-600"><span>{c.mileage.toLocaleString()} mi</span>{ic > 0 && <span>{ic} open {ic === 1 ? 'issue' : 'issues'}</span>}</div>
          </button>
        ); })}
      </div>
    </div>
  );
}

function LotRepairListScreen({ lotRepairs, cars, onBack, onLotRepairTap, onScan }: any) {
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between"><button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button><button onClick={onScan} className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"><Camera size={14} /> Scan VIN</button></div>
      <div><h1 className="text-2xl font-bold text-slate-900">Lot Repair</h1><p className="text-sm text-slate-500 mt-1">Cars on the lot needing repair</p></div>
      <div className="space-y-2">
        {lotRepairs.length === 0 && <div className="text-sm text-slate-400 italic text-center py-8 bg-slate-50 rounded-xl">No lot repairs.<br/><span className="text-xs">Scan a posted car's VIN to report an issue at the lot.</span></div>}
        {lotRepairs.map((lr: any) => { const car = cars.find((c: any) => c.id === lr.car_id); if (!car) return null; return (
          <button key={lr.id} onClick={() => onLotRepairTap(lr.id)} className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 active:scale-[0.99]">
            <div className="flex justify-between items-start mb-2"><div><div className="font-semibold text-slate-900">{car.make_model}</div><div className="text-xs text-slate-500 font-mono mt-0.5">{car.vin}</div></div><span className="text-xs font-semibold px-2 py-1 rounded-full border bg-red-100 text-red-800 border-red-200">Needs Repair</span></div>
            <div className="text-sm text-slate-700 mt-2 italic">"{lr.problem}"</div>
            <div className="text-xs text-slate-500 mt-1">Reported by {lr.reported_by} · {lr.reported_at}</div>
          </button>
        ); })}
      </div>
    </div>
  );
}

function LotRepairDetailScreen({ lotRepair, car, issues, onBack, onAddIssue, onToggleIssue, onMarkDone }: any) {
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Lot Repair</button>
      <div><h1 className="text-2xl font-bold text-slate-900">{car.make_model}</h1><div className="text-xs text-slate-500 font-mono mt-1">{car.vin}</div><div className="text-sm text-slate-600 mt-1">{car.mileage.toLocaleString()} mi</div></div>
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2"><AlertTriangle size={18} className="text-red-700" /><div className="text-sm font-semibold text-red-900">Reported Problem</div></div>
        <p className="text-sm text-slate-900">{lotRepair.problem}</p>
        <div className="text-xs text-slate-500 mt-2">Reported by {lotRepair.reported_by} · {lotRepair.reported_at}</div>
      </div>
      <button onClick={onMarkDone} className="w-full bg-green-600 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"><CheckCircle2 size={18} /> Mark Done</button>
      <div className="flex justify-between items-center"><h2 className="text-sm font-semibold text-slate-700">Issues ({issues.length})</h2><button onClick={onAddIssue} className="text-blue-600 text-sm font-medium flex items-center gap-1"><Plus size={14} /> Add</button></div>
      <div className="space-y-2">
        {issues.length === 0 && <div className="text-sm text-slate-400 italic text-center py-4">No issues logged yet.</div>}
        {issues.map((i: any) => (
          <div key={i.id} className={`border rounded-xl p-3 ${i.status === 'resolved' ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-start gap-2"><div className="flex-1"><div className={`text-sm font-medium text-slate-900 ${i.status === 'resolved' ? 'line-through' : ''}`}>{i.description}</div><div className="text-xs text-slate-500 mt-1">{i.reporter} · {i.created_at}</div></div><button onClick={() => onToggleIssue(i.id)} className={`flex-shrink-0 ${i.status === 'resolved' ? 'text-green-600' : 'text-slate-300'}`}><CheckCircle2 size={22} /></button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CarDetailScreen({ car, issues, lotRepairHistory, onBack, onAddIssue, onMoveStage, onToggleIssue, onSendToWholesale, onReturnToRetail, onMarkSold, onReportLotIssue }: any) {
  const isWholesale = car.disposition === 'wholesale';
  const isPostedRetail = !isWholesale && car.current_stage === 'Posted';
  const activeLotRepairs = lotRepairHistory.filter((l: any) => l.status !== 'done');
  const pastLotRepairs = lotRepairHistory.filter((l: any) => l.status === 'done');
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> {isWholesale ? 'Wholesale' : 'Recon'}</button>
      <div><h1 className="text-2xl font-bold text-slate-900">{car.make_model}</h1><div className="text-xs text-slate-500 font-mono mt-1">{car.vin}</div><div className="text-sm text-slate-600 mt-1">{car.mileage.toLocaleString()} mi · Intake {car.intake_date}</div></div>
      {!isWholesale && (<div className="bg-slate-50 border border-slate-200 rounded-2xl p-4"><div className="text-xs font-semibold text-slate-500 uppercase mb-2">Current Stage</div><div className="flex items-center justify-between"><span className={`text-base font-semibold px-3 py-1.5 rounded-full border ${STAGE_COLORS[car.current_stage]}`}>{car.current_stage}</span><button onClick={onMoveStage} className="bg-slate-900 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">Move <ArrowRight size={14} /></button></div></div>)}
      {isWholesale && (<div className="bg-amber-50 border border-amber-200 rounded-2xl p-4"><div className="flex items-center gap-2 mb-2"><Tag size={18} className="text-amber-700" /><div className="text-sm font-semibold text-amber-900">Going to wholesale / auction</div></div><p className="text-xs text-amber-800">This car is out of the retail pipeline. Last stage before switch: <strong>{car.current_stage}</strong>.</p></div>)}
      {activeLotRepairs.length > 0 && (<div className="bg-red-50 border border-red-200 rounded-2xl p-4"><div className="flex items-center gap-2 mb-1"><AlertTriangle size={18} className="text-red-700" /><div className="text-sm font-semibold text-red-900">{activeLotRepairs.length} active lot repair{activeLotRepairs.length > 1 ? 's' : ''}</div></div><p className="text-xs text-red-800">See the Lot Repair section to work on this.</p></div>)}
      <div className="space-y-2">
        {isPostedRetail && activeLotRepairs.length === 0 && (<button onClick={onReportLotIssue} className="w-full bg-red-100 text-red-800 border border-red-200 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"><AlertTriangle size={16} /> Report Lot Issue</button>)}
        <div className="flex gap-2">
          {!isWholesale && (<><button onClick={onSendToWholesale} className="flex-1 bg-amber-100 text-amber-800 border border-amber-200 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"><Tag size={16} /> Send to Wholesale</button>{isPostedRetail && (<button onClick={onMarkSold} className="flex-1 bg-green-600 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"><CheckCircle2 size={16} /> Mark Sold</button>)}</>)}
          {isWholesale && (<><button onClick={onReturnToRetail} className="flex-1 bg-slate-100 text-slate-700 border border-slate-200 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"><Undo2 size={16} /> Return to Recon</button><button onClick={onMarkSold} className="flex-1 bg-green-600 text-white py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5"><CheckCircle2 size={16} /> Mark Sold</button></>)}
        </div>
      </div>
      <div className="flex justify-between items-center"><h2 className="text-sm font-semibold text-slate-700">Issues ({issues.length})</h2><button onClick={onAddIssue} className="text-blue-600 text-sm font-medium flex items-center gap-1"><Plus size={14} /> Add</button></div>
      <div className="space-y-2">
        {issues.length === 0 && <div className="text-sm text-slate-400 italic text-center py-4">No issues logged.</div>}
        {issues.map((i: any) => (<div key={i.id} className={`border rounded-xl p-3 ${i.status === 'resolved' ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200'}`}><div className="flex justify-between items-start gap-2"><div className="flex-1"><div className={`text-sm font-medium text-slate-900 ${i.status === 'resolved' ? 'line-through' : ''}`}>{i.description}</div><div className="text-xs text-slate-500 mt-1">{i.reporter} · {i.created_at}</div></div><button onClick={() => onToggleIssue(i.id)} className={`flex-shrink-0 ${i.status === 'resolved' ? 'text-green-600' : 'text-slate-300'}`}><CheckCircle2 size={22} /></button></div>{i.status === 'in_progress' && <div className="text-xs text-blue-600 font-semibold mt-1 flex items-center gap-1"><Clock size={12} /> In progress</div>}</div>))}
      </div>
      {pastLotRepairs.length > 0 && (<div><h2 className="text-sm font-semibold text-slate-700 mb-2">Past Lot Repairs ({pastLotRepairs.length})</h2><div className="space-y-2">{pastLotRepairs.map((lr: any) => (<div key={lr.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 opacity-75"><div className="text-sm text-slate-900">{lr.problem}</div><div className="text-xs text-slate-500 mt-1">Done · {lr.completed_at}</div></div>))}</div></div>)}
    </div>
  );
}

function ComebacksListScreen({ appointments, calMonth, setCalMonth, onBack, onApptTap, onNewAppointment }: any) {
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const monthName = calMonth.toLocaleString('default', { month: 'long' });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const apptsByDay = useMemo(() => { const map: Record<number, any[]> = {}; appointments.forEach((a: any) => { const d = a.appointment_at.slice(0, 10); const [y, m, day] = d.split('-').map(Number); if (y === year && m === month + 1) { map[day] = map[day] || []; map[day].push(a); } }); return map; }, [appointments, year, month]);
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between"><button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button><button onClick={onNewAppointment} className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"><Plus size={14} /> New</button></div>
      <h1 className="text-2xl font-bold text-slate-900">Service</h1>
      <div className="bg-white border border-slate-200 rounded-2xl p-3">
        <div className="flex items-center justify-between mb-3"><button onClick={() => setCalMonth(new Date(year, month - 1, 1))} className="p-1"><ChevronLeft size={18} /></button><div className="text-sm font-semibold text-slate-900">{monthName} {year}</div><button onClick={() => setCalMonth(new Date(year, month + 1, 1))} className="p-1"><ChevronRight size={18} /></button></div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400 mb-1">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i}>{d}</div>)}</div>
        <div className="grid grid-cols-7 gap-1">{Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}{Array.from({ length: daysInMonth }).map((_, i) => { const day = i + 1; const has = apptsByDay[day]; return (<div key={day} className={`aspect-square flex flex-col items-center justify-center text-xs rounded-lg ${has ? 'bg-purple-100 text-purple-900 font-semibold' : 'text-slate-700'}`}><span>{day}</span>{has && <span className="w-1 h-1 rounded-full bg-purple-600 mt-0.5" />}</div>); })}</div>
      </div>
      <div><h2 className="text-sm font-semibold text-slate-700 mb-2">Upcoming</h2><div className="space-y-2">{appointments.map((a: any) => (<button key={a.id} onClick={() => onApptTap(a.id)} className="w-full text-left bg-white border border-slate-200 rounded-xl p-3 active:scale-[0.99]"><div className="flex justify-between items-start"><div className="flex-1"><div className="font-semibold text-slate-900 text-sm">{a.car_label}</div><div className="text-xs text-slate-600 mt-0.5">{a.customer_name}</div><div className="text-xs text-slate-500 mt-1 italic">"{a.complaint}"</div></div><div className="text-right ml-2"><div className="text-xs font-semibold text-purple-700">{a.appointment_at.slice(5, 10)}</div><div className="text-xs text-slate-500">{a.appointment_at.slice(11)}</div></div></div></button>))}</div></div>
    </div>
  );
}

function AppointmentDetailScreen({ appt, issues, onBack, onAddIssue, onToggleIssue }: any) {
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Service</button>
      <div><h1 className="text-2xl font-bold text-slate-900">{appt.car_label}</h1><div className="text-xs text-slate-500 font-mono mt-1">{appt.vin}</div></div>
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 space-y-3">
        <div><div className="text-xs font-semibold text-slate-500 uppercase mb-1">When</div><div className="text-sm text-slate-900">{appt.appointment_at.replace('T', ' ')}</div></div>
        <div><div className="text-xs font-semibold text-slate-500 uppercase mb-1">Customer</div><div className="text-sm text-slate-900">{appt.customer_name}</div></div>
        <div><div className="text-xs font-semibold text-slate-500 uppercase mb-1 flex items-center gap-1"><Phone size={14} />Phone</div><div className="text-sm text-slate-900">{appt.customer_phone}</div></div>
        <div><div className="text-xs font-semibold text-slate-500 uppercase mb-1">Complaint</div><div className="text-sm text-slate-900">{appt.complaint}</div></div>
      </div>
      <div className="flex gap-2"><button className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-sm font-semibold">Open Job</button><button className="flex-1 bg-white border border-slate-200 py-3 rounded-xl text-sm font-semibold text-slate-700">Close Job</button></div>
      <div className="flex justify-between items-center"><h2 className="text-sm font-semibold text-slate-700">Issues ({issues.length})</h2><button onClick={onAddIssue} className="text-blue-600 text-sm font-medium flex items-center gap-1"><Plus size={14} /> Add</button></div>
      <div className="space-y-2">
        {issues.length === 0 && <div className="text-sm text-slate-400 italic text-center py-4">No issues logged yet.</div>}
        {issues.map((i: any) => (<div key={i.id} className={`border rounded-xl p-3 ${i.status === 'resolved' ? 'bg-slate-50 border-slate-200 opacity-60' : 'bg-white border-slate-200'}`}><div className="flex justify-between items-start gap-2"><div className="flex-1"><div className={`text-sm font-medium text-slate-900 ${i.status === 'resolved' ? 'line-through' : ''}`}>{i.description}</div><div className="text-xs text-slate-500 mt-1">{i.reporter} · {i.created_at}</div></div><button onClick={() => onToggleIssue(i.id)} className={`flex-shrink-0 ${i.status === 'resolved' ? 'text-green-600' : 'text-slate-300'}`}><CheckCircle2 size={22} /></button></div></div>))}
      </div>
    </div>
  );
}

function NewAppointmentScreen({ onBack }: any) {
  const [vin, setVin] = useState('');
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Service</button>
      <h1 className="text-2xl font-bold text-slate-900">New Appointment</h1>
      <Field label="VIN" value={vin} onChange={setVin} placeholder="17 chars" mono />
      <button onClick={onBack} className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-semibold">Schedule</button>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, mono, multiline }: any) {
  return <div><div className="text-xs font-semibold text-slate-700 mb-1">{label}</div>{multiline ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" /> : <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 ${mono ? 'font-mono' : ''}`} />}</div>;
}

function ScanModal({ onClose, onFoundExisting, onNewIntake, existingCars }: any) {
  const [step, setStep] = useState('scan');
  const [vin, setVin] = useState('');
  const [mileage, setMileage] = useState('');
  const simulateScan = (v: string) => { const car = existingCars.find((c: any) => c.vin === v); if (car) onFoundExisting(car.id); else { setVin(v); setStep('intake'); } };
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">{step === 'scan' ? 'Scan VIN' : 'New Intake'}</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-3">
        {step === 'scan' && (<>
          <div className="bg-slate-900 rounded-xl aspect-square flex items-center justify-center"><Camera size={48} className="text-white/40" /></div>
          <p className="text-xs text-slate-500 text-center">Tap a sample below:</p>
          <button onClick={() => simulateScan('3VWFE21C04M000111')} className="w-full text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono">Scan posted: VW Jetta (try Report Lot Issue)</button>
          <button onClick={() => simulateScan('1HGCM82633A123456')} className="w-full text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono">Scan recon: Honda Accord</button>
          <button onClick={() => simulateScan('1N4AL3AP8FC123456')} className="w-full text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono">Scan new: Nissan Altima</button>
        </>)}
        {step === 'intake' && (<>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs"><div className="font-semibold">New car detected</div><div className="font-mono mt-1">{vin}</div><div className="mt-1 text-slate-600">2020 Nissan Altima (mock)</div></div>
          <Field label="Mileage" value={mileage} onChange={setMileage} placeholder="62300" />
          <button onClick={() => onNewIntake({ vin, year: 2020, make: 'Nissan', make_model: '2020 Nissan Altima', mileage: parseInt(mileage) || 0, current_stage: 'Mechanical', intake_date: '2026-05-25' })} disabled={!mileage} className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Create</button>
        </>)}
      </div>
    </div></div>
  );
}

function AddIssueModal({ onClose, onAdd }: any) {
  const [desc, setDesc] = useState('');
  const [photos, setPhotos] = useState<number[]>([]);
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">Add Issue</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-3">
        <Field label="What's wrong?" value={desc} onChange={setDesc} placeholder="Suspension noise turning left" multiline />
        <div><div className="text-xs font-semibold text-slate-700 mb-1">Photos (optional)</div><div className="flex gap-2 flex-wrap">{photos.map(p => (<div key={p} className="w-16 h-16 rounded-lg bg-slate-300 relative flex items-center justify-center"><Camera size={20} className="text-white/70" /><button onClick={() => setPhotos(photos.filter(x => x !== p))} className="absolute -top-1.5 -right-1.5 bg-white border border-slate-300 rounded-full w-5 h-5 flex items-center justify-center"><X size={12} /></button></div>))}{photos.length < 3 && (<button onClick={() => setPhotos([...photos, Date.now()])} className="w-16 h-16 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400"><Camera size={18} /></button>)}</div></div>
        <button onClick={() => onAdd({ description: desc })} disabled={!desc} className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Add Issue</button>
      </div>
    </div></div>
  );
}

function MoveStageModal({ currentStage, onClose, onMove }: any) {
  const [target, setTarget] = useState<string | null>(null);
  const currentIdx = STAGES.indexOf(currentStage);
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">Move Stage</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-2">
        <div className="text-xs text-slate-500 mb-2">Currently in <span className={`font-semibold px-2 py-0.5 rounded-full border ${STAGE_COLORS[currentStage]}`}>{currentStage}</span></div>
        {STAGES.filter(s => s !== currentStage).map(s => (<button key={s} onClick={() => setTarget(s)} className={`w-full text-left rounded-lg p-3 border-2 ${target === s ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white'}`}><div className="flex justify-between"><span className="text-sm font-semibold">{s}</span><span className="text-xs text-slate-500">{STAGES.indexOf(s) < currentIdx ? '← back' : '→ forward'}</span></div></button>))}
        <button onClick={() => onMove(target)} disabled={!target} className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Move</button>
      </div>
    </div></div>
  );
}

function ConfirmDispositionModal({ kind, car, onClose, onConfirm }: any) {
  const config: Record<string, any> = {
    toWholesale: { title: 'Send to Wholesale?', body: `${car.make_model} will leave the retail pipeline and appear in the Wholesale section.`, cta: 'Send to Wholesale', ctaColor: 'bg-amber-500 text-stone-900' },
    toRetail: { title: 'Return to Recon?', body: `${car.make_model} will go back to the retail pipeline at its current stage (${car.current_stage}).`, cta: 'Return to Recon', ctaColor: 'bg-blue-600 text-white' },
    sold: { title: 'Mark as Sold?', body: `${car.make_model} will be removed from the active list. Its full history stays attached to the VIN.`, cta: 'Mark Sold', ctaColor: 'bg-green-600 text-white' },
  };
  const c = config[kind];
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">{c.title}</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-3"><p className="text-sm text-slate-700">{c.body}</p><div className="flex gap-2"><button onClick={onClose} className="flex-1 bg-white border border-slate-200 py-3 rounded-xl text-sm font-semibold text-slate-700">Cancel</button><button onClick={onConfirm} className={`flex-1 ${c.ctaColor} py-3 rounded-xl text-sm font-semibold`}>{c.cta}</button></div></div>
    </div></div>
  );
}

function ConfirmGenericModal({ title, body, cta, ctaColor, onClose, onConfirm }: any) {
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">{title}</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-3"><p className="text-sm text-slate-700">{body}</p><div className="flex gap-2"><button onClick={onClose} className="flex-1 bg-white border border-slate-200 py-3 rounded-xl text-sm font-semibold text-slate-700">Cancel</button><button onClick={onConfirm} className={`flex-1 ${ctaColor} py-3 rounded-xl text-sm font-semibold`}>{cta}</button></div></div>
    </div></div>
  );
}

function NewLotRepairModal({ car, onClose, onCreate }: any) {
  const [problem, setProblem] = useState('');
  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10"><div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
      <div className="flex justify-between items-center p-4 border-b border-slate-100"><h2 className="font-semibold text-slate-900">Report Lot Issue</h2><button onClick={onClose}><X size={20} /></button></div>
      <div className="p-4 space-y-3">
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs"><div className="font-semibold text-slate-900">{car.make_model}</div><div className="font-mono text-slate-600 mt-0.5">{car.vin}</div></div>
        <Field label="What's the problem?" value={problem} onChange={setProblem} placeholder="e.g. Dead battery, won't start" multiline />
        <button onClick={() => onCreate(problem)} disabled={!problem} className="w-full bg-red-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Send to Lot Repair</button>
      </div>
    </div></div>
  );
}
