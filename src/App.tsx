import React, { useState, useMemo } from 'react';
import { Camera, Plus, AlertCircle, CheckCircle2, Clock, ArrowLeft, ArrowRight, Wrench, Phone, Calendar as CalIcon, ChevronLeft, ChevronRight, X, Car as CarIcon } from 'lucide-react';

const STAGES = ['Mechanical', 'Paint', 'Detail', 'Photos', 'Posted'];
const STAGE_COLORS: Record<string, string> = {
  Mechanical: 'bg-orange-100 text-orange-800 border-orange-200',
  Paint: 'bg-purple-100 text-purple-800 border-purple-200',
  Detail: 'bg-blue-100 text-blue-800 border-blue-200',
  Photos: 'bg-pink-100 text-pink-800 border-pink-200',
  Posted: 'bg-green-100 text-green-800 border-green-200',
};

const seedCars = [
  { id: 1, vin: '1HGCM82633A123456', year: 2018, make: 'Honda', make_model: 'Honda Accord', mileage: 67432, current_stage: 'Mechanical', intake_date: '2026-05-22' },
  { id: 2, vin: '5YJSA1E26HF123789', year: 2017, make: 'Tesla', make_model: 'Tesla Model S', mileage: 54210, current_stage: 'Paint', intake_date: '2026-05-20' },
  { id: 3, vin: '1FTFW1ET5DFC12345', year: 2019, make: 'Ford', make_model: 'Ford F-150', mileage: 89320, current_stage: 'Detail', intake_date: '2026-05-19' },
  { id: 4, vin: 'WBA3A5C50DF123456', year: 2020, make: 'BMW', make_model: 'BMW 328i', mileage: 41200, current_stage: 'Photos', intake_date: '2026-05-18' },
  { id: 5, vin: 'JTDKARFU8H3098765', year: 2021, make: 'Toyota', make_model: 'Toyota Prius', mileage: 28900, current_stage: 'Posted', intake_date: '2026-05-15' },
  { id: 6, vin: '2HGFC2F59KH543210', year: 2019, make: 'Honda', make_model: 'Honda Civic', mileage: 72100, current_stage: 'Mechanical', intake_date: '2026-05-24' },
];

const seedIssues = [
  { id: 1, car_id: 1, description: 'Suspension noise turning left', blocking: true, status: 'open', reporter: 'Mike (driver)', created_at: '2026-05-22 08:14' },
  { id: 2, car_id: 1, description: 'Check engine light intermittent', blocking: true, status: 'in_progress', reporter: 'Dmitri', created_at: '2026-05-22 10:30' },
  { id: 3, car_id: 1, description: 'Small dent rear quarter panel', blocking: false, status: 'open', reporter: 'Mike (driver)', created_at: '2026-05-22 08:15' },
  { id: 4, car_id: 2, description: 'Front bumper scratch', blocking: false, status: 'in_progress', reporter: 'Dmitri', created_at: '2026-05-20 14:22' },
  { id: 5, car_id: 3, description: 'Interior stain rear seat', blocking: false, status: 'open', reporter: 'Jose', created_at: '2026-05-21 09:00' },
];

const seedAppointments = [
  { id: 1, vin: 'JTDKARFU8H3098765', car_label: '2021 Toyota Prius', customer_name: 'Sarah Chen', customer_phone: '(555) 234-1890', complaint: 'Brake squeal returned 2 weeks after recon', appointment_at: '2026-05-26 09:00', status: 'scheduled' },
  { id: 2, vin: '1HGCM82633A999888', car_label: '2017 Honda Accord', customer_name: 'Marcus Webb', customer_phone: '(555) 442-7711', complaint: 'AC not cooling', appointment_at: '2026-05-26 14:00', status: 'scheduled' },
  { id: 3, vin: '5TFUY5F18AX123123', car_label: '2018 Toyota Tundra', customer_name: 'Linda Park', customer_phone: '(555) 119-3340', complaint: 'Check engine light on after rain', appointment_at: '2026-05-28 10:30', status: 'scheduled' },
  { id: 4, vin: 'WAUFFAFL5BN045678', car_label: '2019 Audi A4', customer_name: 'Tom Reilly', customer_phone: '(555) 887-2200', complaint: "Window won't roll up", appointment_at: '2026-06-02 11:00', status: 'scheduled' },
];

export default function ReconFlowPrototype() {
  const [section, setSection] = useState('home');
  const [screen, setScreen] = useState('home');
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);
  const [selectedApptId, setSelectedApptId] = useState<number | null>(null);
  const [cars, setCars] = useState(seedCars);
  const [issues, setIssues] = useState(seedIssues);
  const [appointments] = useState(seedAppointments);
  const [calMonth, setCalMonth] = useState(new Date(2026, 4, 1));
  const [showAddIssue, setShowAddIssue] = useState(false);
  const [showMoveStage, setShowMoveStage] = useState(false);
  const [showScanModal, setShowScanModal] = useState(false);

  const selectedCar = cars.find(c => c.id === selectedCarId);
  const selectedAppt = appointments.find(a => a.id === selectedApptId);
  const carIssues = selectedCar ? issues.filter(i => i.car_id === selectedCar.id) : [];
  const blockingOpen = carIssues.filter(i => i.blocking && i.status !== 'resolved').length;

  const goHome = () => { setSection('home'); setScreen('home'); setSelectedCarId(null); setSelectedApptId(null); };

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center py-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl overflow-hidden flex flex-col" style={{ minHeight: '740px' }}>
        <div className="bg-slate-900 text-white px-5 py-2 text-xs flex justify-between items-center">
          <span>9:41</span>
          <span className="font-semibold">ReconFlow</span>
          <span>100%</span>
        </div>

        <div className="flex-1 overflow-y-auto">
          {screen === 'home' && (
            <HomeScreen
              cars={cars}
              appointments={appointments}
              onScan={() => setShowScanModal(true)}
              onReconList={() => { setSection('recon'); setScreen('reconList'); }}
              onComebacksList={() => { setSection('comebacks'); setScreen('comebacksList'); }}
            />
          )}
          {screen === 'reconList' && (
            <ReconListScreen
              cars={cars}
              issues={issues}
              onBack={goHome}
              onCarTap={(id) => { setSelectedCarId(id); setScreen('carDetail'); }}
              onScan={() => setShowScanModal(true)}
            />
          )}
          {screen === 'carDetail' && selectedCar && (
            <CarDetailScreen
              car={selectedCar}
              issues={carIssues}
              blockingOpen={blockingOpen}
              onBack={() => setScreen('reconList')}
              onAddIssue={() => setShowAddIssue(true)}
              onMoveStage={() => setShowMoveStage(true)}
              onToggleIssue={(id: number) => {
                setIssues(prev => prev.map(i => i.id === id ? { ...i, status: i.status === 'resolved' ? 'open' : 'resolved' } : i));
              }}
            />
          )}
          {screen === 'comebacksList' && (
            <ComebacksListScreen
              appointments={appointments}
              calMonth={calMonth}
              setCalMonth={setCalMonth}
              onBack={goHome}
              onApptTap={(id) => { setSelectedApptId(id); setScreen('appointmentDetail'); }}
              onNewAppointment={() => setScreen('newAppointment')}
            />
          )}
          {screen === 'appointmentDetail' && selectedAppt && (
            <AppointmentDetailScreen
              appt={selectedAppt}
              onBack={() => setScreen('comebacksList')}
            />
          )}
          {screen === 'newAppointment' && (
            <NewAppointmentScreen onBack={() => setScreen('comebacksList')} />
          )}
        </div>

        <div className="bg-white border-t border-slate-200 flex">
          <NavButton active={section === 'home'} icon={<CarIcon size={20} />} label="Home" onClick={goHome} />
          <NavButton active={section === 'recon'} icon={<Wrench size={20} />} label="Recon" onClick={() => { setSection('recon'); setScreen('reconList'); }} />
          <NavButton active={section === 'comebacks'} icon={<CalIcon size={20} />} label="Comebacks" onClick={() => { setSection('comebacks'); setScreen('comebacksList'); }} />
        </div>

        {showScanModal && (
          <ScanModal
            onClose={() => setShowScanModal(false)}
            onFoundExisting={(carId: number) => {
              setShowScanModal(false);
              setSelectedCarId(carId);
              setScreen('carDetail');
              setSection('recon');
            }}
            onNewIntake={(newCar: any) => {
              const id = Math.max(...cars.map(c => c.id)) + 1;
              const car = { ...newCar, id };
              setCars(prev => [...prev, car]);
              setShowScanModal(false);
              setSelectedCarId(id);
              setScreen('carDetail');
              setSection('recon');
            }}
            existingCars={cars}
          />
        )}
        {showAddIssue && selectedCar && (
          <AddIssueModal
            onClose={() => setShowAddIssue(false)}
            onAdd={(issue: any) => {
              const id = Math.max(...issues.map(i => i.id), 0) + 1;
              setIssues(prev => [...prev, { ...issue, id, car_id: selectedCar.id, status: 'open', reporter: 'Dmitri', created_at: new Date().toISOString().slice(0, 16).replace('T', ' ') }]);
              setShowAddIssue(false);
            }}
          />
        )}
        {showMoveStage && selectedCar && (
          <MoveStageModal
            currentStage={selectedCar.current_stage}
            blockingOpen={blockingOpen}
            onClose={() => setShowMoveStage(false)}
            onMove={(newStage: string) => {
              setCars(prev => prev.map(c => c.id === selectedCar.id ? { ...c, current_stage: newStage } : c));
              setShowMoveStage(false);
            }}
          />
        )}
      </div>
    </div>
  );
}

function NavButton({ active, icon, label, onClick }: any) {
  return (
    <button onClick={onClick} className={`flex-1 py-3 flex flex-col items-center gap-1 ${active ? 'text-blue-600' : 'text-slate-500'}`}>
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function HomeScreen({ cars, appointments, onScan, onReconList, onComebacksList }: any) {
  const todayAppts = appointments.filter((a: any) => a.appointment_at.startsWith('2026-05-26'));
  return (
    <div className="p-5 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Good morning, Dmitri</h1>
        <p className="text-sm text-slate-500 mt-1">{cars.length} cars in recon · {appointments.length} comebacks scheduled</p>
      </div>

      <button onClick={onScan} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-6 flex flex-col items-center gap-2 shadow-lg shadow-blue-600/30 active:scale-95 transition">
        <Camera size={36} />
        <span className="text-lg font-semibold">Scan VIN</span>
        <span className="text-xs text-blue-100">or tap to type</span>
      </button>

      <div className="grid grid-cols-2 gap-3">
        <QuickCard icon={<Wrench size={22} />} count={cars.length} label="In Recon" color="bg-orange-50 text-orange-700 border-orange-200" onClick={onReconList} />
        <QuickCard icon={<CalIcon size={22} />} count={appointments.length} label="Comebacks" color="bg-purple-50 text-purple-700 border-purple-200" onClick={onComebacksList} />
      </div>

      {todayAppts.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-slate-700 mb-2">Today's appointments</h2>
          <div className="space-y-2">
            {todayAppts.map((a: any) => (
              <div key={a.id} className="bg-purple-50 border border-purple-200 rounded-xl p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{a.car_label}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{a.customer_name} · {a.complaint}</div>
                  </div>
                  <div className="text-xs font-semibold text-purple-700">{a.appointment_at.slice(11)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function QuickCard({ icon, count, label, color, onClick }: any) {
  return (
    <button onClick={onClick} className={`${color} border rounded-2xl p-4 flex flex-col items-start gap-1 active:scale-95 transition`}>
      <div className="flex justify-between items-center w-full">
        {icon}
        <span className="text-2xl font-bold">{count}</span>
      </div>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function ReconListScreen({ cars, issues, onBack, onCarTap, onScan }: any) {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? cars : cars.filter((c: any) => c.current_stage === filter);
  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button>
        <button onClick={onScan} className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"><Plus size={14} /> Intake</button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Recon Pipeline</h1>

      <div className="flex gap-2 overflow-x-auto -mx-5 px-5 pb-1" style={{ scrollbarWidth: 'none' }}>
        {['All', ...STAGES].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${filter === s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
            {s} {s !== 'All' && `(${cars.filter((c: any) => c.current_stage === s).length})`}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {filtered.map((c: any) => {
          const carIssueCount = issues.filter((i: any) => i.car_id === c.id && i.status !== 'resolved').length;
          const blockingCount = issues.filter((i: any) => i.car_id === c.id && i.blocking && i.status !== 'resolved').length;
          return (
            <button key={c.id} onClick={() => onCarTap(c.id)} className="w-full text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-4 active:scale-[0.99] transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-semibold text-slate-900">{c.make_model}</div>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">{c.vin}</div>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${STAGE_COLORS[c.current_stage]}`}>{c.current_stage}</span>
              </div>
              <div className="flex gap-3 text-xs text-slate-600">
                <span>{c.mileage.toLocaleString()} mi</span>
                {carIssueCount > 0 && (
                  <span className={`flex items-center gap-1 ${blockingCount > 0 ? 'text-red-600 font-semibold' : ''}`}>
                    <AlertCircle size={12} /> {carIssueCount} open {blockingCount > 0 && `(${blockingCount} blocking)`}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CarDetailScreen({ car, issues, blockingOpen, onBack, onAddIssue, onMoveStage, onToggleIssue }: any) {
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Recon</button>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{car.make_model}</h1>
        <div className="text-xs text-slate-500 font-mono mt-1">{car.vin}</div>
        <div className="text-sm text-slate-600 mt-1">{car.mileage.toLocaleString()} mi · Intake {car.intake_date}</div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
        <div className="text-xs font-semibold text-slate-500 uppercase mb-2">Current Stage</div>
        <div className="flex items-center justify-between">
          <span className={`text-base font-semibold px-3 py-1.5 rounded-full border ${STAGE_COLORS[car.current_stage]}`}>{car.current_stage}</span>
          <button onClick={onMoveStage} className="bg-slate-900 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">Move <ArrowRight size={14} /></button>
        </div>
        {blockingOpen > 0 && (
          <div className="mt-3 bg-red-50 border border-red-200 rounded-lg p-2 text-xs text-red-700 flex items-start gap-2">
            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            <span><strong>{blockingOpen} blocking issue{blockingOpen > 1 ? 's' : ''}</strong> — cannot advance until resolved.</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold text-slate-700">Issues ({issues.length})</h2>
        <button onClick={onAddIssue} className="text-blue-600 text-sm font-medium flex items-center gap-1"><Plus size={14} /> Add</button>
      </div>

      <div className="space-y-2">
        {issues.length === 0 && <div className="text-sm text-slate-400 italic text-center py-4">No issues logged.</div>}
        {issues.map((i: any) => (
          <div key={i.id} className={`border rounded-xl p-3 ${i.status === 'resolved' ? 'bg-slate-50 border-slate-200 opacity-60' : i.blocking ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
            <div className="flex justify-between items-start gap-2">
              <div className="flex-1">
                <div className={`text-sm font-medium text-slate-900 ${i.status === 'resolved' ? 'line-through' : ''}`}>{i.description}</div>
                <div className="text-xs text-slate-500 mt-1">
                  {i.blocking && <span className="text-red-600 font-semibold">BLOCKING · </span>}
                  {i.reporter} · {i.created_at}
                </div>
              </div>
              <button onClick={() => onToggleIssue(i.id)} className={`flex-shrink-0 ${i.status === 'resolved' ? 'text-green-600' : 'text-slate-300 hover:text-green-600'}`}>
                <CheckCircle2 size={22} />
              </button>
            </div>
            {i.status === 'in_progress' && <div className="text-xs text-blue-600 font-semibold mt-1 flex items-center gap-1"><Clock size={12} /> In progress</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ComebacksListScreen({ appointments, calMonth, setCalMonth, onBack, onApptTap, onNewAppointment }: any) {
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const monthName = calMonth.toLocaleString('default', { month: 'long' });
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const apptsByDay = useMemo(() => {
    const map: Record<number, any[]> = {};
    appointments.forEach((a: any) => {
      const d = a.appointment_at.slice(0, 10);
      const [y, m, day] = d.split('-').map(Number);
      if (y === year && m === month + 1) {
        map[day] = map[day] || [];
        map[day].push(a);
      }
    });
    return map;
  }, [appointments, year, month]);

  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Home</button>
        <button onClick={onNewAppointment} className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1"><Plus size={14} /> New</button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Comebacks</h1>

      <div className="bg-white border border-slate-200 rounded-2xl p-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setCalMonth(new Date(year, month - 1, 1))} className="p-1"><ChevronLeft size={18} /></button>
          <div className="text-sm font-semibold text-slate-900">{monthName} {year}</div>
          <button onClick={() => setCalMonth(new Date(year, month + 1, 1))} className="p-1"><ChevronRight size={18} /></button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400 mb-1">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const has = apptsByDay[day];
            return (
              <div key={day} className={`aspect-square flex flex-col items-center justify-center text-xs rounded-lg ${has ? 'bg-purple-100 text-purple-900 font-semibold' : 'text-slate-700'}`}>
                <span>{day}</span>
                {has && <span className="w-1 h-1 rounded-full bg-purple-600 mt-0.5" />}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-700 mb-2">Upcoming</h2>
        <div className="space-y-2">
          {appointments.map((a: any) => (
            <button key={a.id} onClick={() => onApptTap(a.id)} className="w-full text-left bg-white border border-slate-200 rounded-xl p-3 active:scale-[0.99] transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-semibold text-slate-900 text-sm">{a.car_label}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{a.customer_name}</div>
                  <div className="text-xs text-slate-500 mt-1 italic">"{a.complaint}"</div>
                </div>
                <div className="text-right ml-2">
                  <div className="text-xs font-semibold text-purple-700">{a.appointment_at.slice(5, 10)}</div>
                  <div className="text-xs text-slate-500">{a.appointment_at.slice(11)}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AppointmentDetailScreen({ appt, onBack }: any) {
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Comebacks</button>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{appt.car_label}</h1>
        <div className="text-xs text-slate-500 font-mono mt-1">{appt.vin}</div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 space-y-3">
        <Row label="When" value={appt.appointment_at.replace('T', ' ')} />
        <Row label="Customer" value={appt.customer_name} />
        <Row label="Phone" value={appt.customer_phone} icon={<Phone size={14} />} />
        <div>
          <div className="text-xs font-semibold text-slate-500 uppercase mb-1">Complaint</div>
          <div className="text-sm text-slate-900">{appt.complaint}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-sm font-semibold">Open Job</button>
        <button className="flex-1 bg-white border border-slate-200 py-3 rounded-xl text-sm font-semibold text-slate-700">Close Job</button>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-slate-700 mb-2">Issues on this comeback</h2>
        <div className="text-sm text-slate-400 italic text-center py-4 bg-slate-50 rounded-xl">No issues logged yet.<br/><span className="text-xs">Issues will appear here once the mechanic starts the job.</span></div>
      </div>
    </div>
  );
}

function Row({ label, value, icon }: any) {
  return (
    <div>
      <div className="text-xs font-semibold text-slate-500 uppercase mb-1 flex items-center gap-1">{icon}{label}</div>
      <div className="text-sm text-slate-900">{value}</div>
    </div>
  );
}

function NewAppointmentScreen({ onBack }: any) {
  const [vin, setVin] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [complaint, setComplaint] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="text-blue-600 flex items-center gap-1 text-sm font-medium"><ArrowLeft size={18} /> Comebacks</button>
      <h1 className="text-2xl font-bold text-slate-900">New Appointment</h1>

      <div className="space-y-3">
        <Field label="VIN" value={vin} onChange={setVin} placeholder="17 chars" mono />
        <Field label="Customer name" value={name} onChange={setName} placeholder="Jane Doe" />
        <Field label="Phone" value={phone} onChange={setPhone} placeholder="(555) 123-4567" />
        <Field label="Complaint" value={complaint} onChange={setComplaint} placeholder="What is the customer saying?" multiline />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date" value={date} onChange={setDate} placeholder="2026-06-01" />
          <Field label="Time" value={time} onChange={setTime} placeholder="10:00" />
        </div>
      </div>

      <button onClick={onBack} className="w-full bg-blue-600 text-white py-3 rounded-xl text-sm font-semibold">Schedule Appointment</button>
      <p className="text-xs text-slate-500 text-center">Notifications will fire 1 day and 1 hour before, to the whole team.</p>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, mono, multiline }: any) {
  return (
    <div>
      <div className="text-xs font-semibold text-slate-700 mb-1">{label}</div>
      {multiline ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 ${mono ? 'font-mono' : ''}`} />
      )}
    </div>
  );
}

function ScanModal({ onClose, onFoundExisting, onNewIntake, existingCars }: any) {
  const [step, setStep] = useState('scan');
  const [vin, setVin] = useState('');
  const [mileage, setMileage] = useState('');
  const [initialIssue, setInitialIssue] = useState('');

  const simulateScan = (existingVin: string) => {
    const car = existingCars.find((c: any) => c.vin === existingVin);
    if (car) {
      onFoundExisting(car.id);
    } else {
      setVin(existingVin);
      setStep('intake');
    }
  };

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">{step === 'scan' ? 'Scan VIN' : step === 'vinEntry' ? 'Type VIN' : 'New Intake'}</h2>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          {step === 'scan' && (
            <>
              <div className="bg-slate-900 rounded-xl aspect-square flex items-center justify-center relative">
                <div className="border-2 border-white/40 rounded-lg w-3/4 h-1/3 flex items-center justify-center">
                  <Camera size={36} className="text-white/40" />
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <p className="text-white text-xs">Camera preview (mock)</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 text-center">Tap a sample below to simulate a scan:</p>
              <div className="space-y-1.5">
                <button onClick={() => simulateScan('1HGCM82633A123456')} className="w-full text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono">
                  Scan existing: 1HGCM82633A123456 (2018 Honda Accord)
                </button>
                <button onClick={() => simulateScan('1N4AL3AP8FC123456')} className="w-full text-left text-xs bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono">
                  Scan new: 1N4AL3AP8FC123456 (Nissan Altima)
                </button>
              </div>
              <button onClick={() => setStep('vinEntry')} className="w-full text-blue-600 text-sm font-medium py-2">Type VIN instead</button>
            </>
          )}
          {step === 'vinEntry' && (
            <>
              <Field label="VIN (17 characters)" value={vin} onChange={setVin} placeholder="1N4AL3AP8FC123456" mono />
              <button onClick={() => simulateScan(vin)} disabled={vin.length !== 17} className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Look up VIN</button>
            </>
          )}
          {step === 'intake' && (
            <>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-900">
                <div className="font-semibold">New car detected</div>
                <div className="font-mono mt-1">{vin}</div>
                <div className="mt-1 text-slate-600">Decoded: 2020 Nissan Altima (mock)</div>
              </div>
              <Field label="Current mileage" value={mileage} onChange={setMileage} placeholder="62300" />
              <Field label="Known issues at intake (optional)" value={initialIssue} onChange={setInitialIssue} placeholder="e.g. suspension noise turning left" multiline />
              <button
                onClick={() => onNewIntake({
                  vin,
                  year: 2020,
                  make: 'Nissan',
                  make_model: '2020 Nissan Altima',
                  mileage: parseInt(mileage) || 0,
                  current_stage: 'Mechanical',
                  intake_date: '2026-05-25',
                })}
                disabled={!mileage}
                className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold"
              >
                Create Car · Enter Recon
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AddIssueModal({ onClose, onAdd }: any) {
  const [desc, setDesc] = useState('');
  const [blocking, setBlocking] = useState(false);
  const [photos, setPhotos] = useState<{ id: number; color: string }[]>([]);

  const addMockPhoto = () => {
    if (photos.length >= 3) return;
    const colors = ['bg-slate-300', 'bg-slate-400', 'bg-slate-500'];
    setPhotos(prev => [...prev, { id: Date.now(), color: colors[prev.length % colors.length] }]);
  };

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Add Issue</h2>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          <Field label="What's wrong?" value={desc} onChange={setDesc} placeholder="Suspension noise turning left" multiline />

          <div>
            <div className="text-xs font-semibold text-slate-700 mb-1">Photos (optional)</div>
            <div className="flex gap-2 flex-wrap">
              {photos.map(p => (
                <div key={p.id} className={`w-16 h-16 rounded-lg ${p.color} relative flex items-center justify-center`}>
                  <Camera size={20} className="text-white/70" />
                  <button onClick={() => setPhotos(prev => prev.filter(x => x.id !== p.id))} className="absolute -top-1.5 -right-1.5 bg-white border border-slate-300 rounded-full w-5 h-5 flex items-center justify-center">
                    <X size={12} className="text-slate-700" />
                  </button>
                </div>
              ))}
              {photos.length < 3 && (
                <button onClick={addMockPhoto} className="w-16 h-16 rounded-lg border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 hover:border-blue-400 hover:text-blue-500">
                  <Camera size={18} />
                  <span className="text-[10px] mt-0.5">Add</span>
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1.5">{photos.length}/3 photos. Tap to add (mock — real camera in build).</p>
          </div>

          <button onClick={() => setBlocking(!blocking)} className={`w-full text-left rounded-lg p-3 border ${blocking ? 'bg-red-50 border-red-200' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-semibold text-slate-900">{blocking ? 'Blocking' : 'Non-blocking'}</div>
                <div className="text-xs text-slate-600 mt-0.5">{blocking ? 'Prevents the car from advancing.' : 'Logged but does not halt the flow.'}</div>
              </div>
              <div className={`w-11 h-6 rounded-full p-0.5 ${blocking ? 'bg-red-500' : 'bg-slate-300'}`}>
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${blocking ? 'translate-x-5' : ''}`} />
              </div>
            </div>
          </button>
          <button onClick={() => onAdd({ description: desc, blocking, photo_count: photos.length })} disabled={!desc} className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold">Add Issue</button>
        </div>
      </div>
    </div>
  );
}

function MoveStageModal({ currentStage, blockingOpen, onClose, onMove }: any) {
  const [target, setTarget] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const currentIdx = STAGES.indexOf(currentStage);
  const targetIdx = target ? STAGES.indexOf(target) : -1;
  const isBackward = target && targetIdx < currentIdx;
  const isBlockedForward = target && targetIdx > currentIdx && blockingOpen > 0;

  return (
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-10">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Move Stage</h2>
          <button onClick={onClose}><X size={20} className="text-slate-400" /></button>
        </div>
        <div className="p-4 space-y-3">
          <div className="text-xs text-slate-500">Currently in <span className={`font-semibold px-2 py-0.5 rounded-full border ${STAGE_COLORS[currentStage]}`}>{currentStage}</span></div>
          <div className="space-y-1.5">
            {STAGES.filter(s => s !== currentStage).map(s => (
              <button key={s} onClick={() => setTarget(s)} className={`w-full text-left rounded-lg p-3 border-2 ${target === s ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white'}`}>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-900">{s}</span>
                  <span className="text-xs text-slate-500">{STAGES.indexOf(s) < currentIdx ? '← backward' : '→ forward'}</span>
                </div>
              </button>
            ))}
          </div>
          {isBlockedForward && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
              <span>Cannot advance — {blockingOpen} blocking issue{blockingOpen > 1 ? 's' : ''} must be resolved first.</span>
            </div>
          )}
          {isBackward && (
            <Field label="Reason for moving back" value={reason} onChange={setReason} placeholder="e.g. Detail found scratch, sending back to Paint" multiline />
          )}
          <button
            onClick={() => onMove(target, reason)}
            disabled={!target || !!isBlockedForward || (!!isBackward && !reason)}
            className="w-full bg-blue-600 disabled:bg-slate-200 text-white py-3 rounded-xl text-sm font-semibold"
          >
            Move to {target || '...'}
          </button>
        </div>
      </div>
    </div>
  );
}
