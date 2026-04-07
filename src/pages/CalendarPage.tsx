import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { BackButton } from '@/components/layout/BackButton';
import { DashboardCard } from '@/components/dashboard/DashboardCards';
import { mockCalendarEvents } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar as CalendarIcon, Clock, Plus, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const typeColors = {
  deadline: { bg: 'bg-destructive', text: 'text-destructive', border: 'border-destructive/20', light: 'bg-destructive/10 text-destructive' },
  event: { bg: 'bg-primary', text: 'text-primary', border: 'border-primary/20', light: 'bg-primary/10 text-primary' },
  exam: { bg: 'bg-orange-500', text: 'text-orange-600', border: 'border-orange-200', light: 'bg-orange-50 text-orange-600 dark:bg-orange-500/10' },
  personal: { bg: 'bg-primary', text: 'text-primary', border: 'border-primary/20', light: 'bg-primary/10 text-primary' },
};

type CalendarEvent = { id: string; title: string; date: string; type: 'deadline' | 'event' | 'exam' | 'personal' };

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarPage = () => {
  const { user } = useAuth();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [personalEvents, setPersonalEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');

  const allEvents = useMemo(() => {
    const base = mockCalendarEvents as CalendarEvent[];
    return [...base, ...personalEvents];
  }, [personalEvents]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    allEvents.forEach(ev => {
      (map[ev.date] ||= []).push(ev);
    });
    return map;
  }, [allEvents]);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };
  const goToday = () => { setCurrentMonth(today.getMonth()); setCurrentYear(today.getFullYear()); };

  const formatDateStr = (day: number) =>
    `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  const isToday = (day: number) =>
    today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear;

  const addEvent = () => {
    if (!newEventTitle.trim() || !selectedDate) return;
    const type = user?.role === 'teacher' ? 'deadline' : 'personal';
    setPersonalEvents(prev => [...prev, { id: `pe${Date.now()}`, title: newEventTitle.trim(), date: selectedDate, type }]);
    setNewEventTitle('');
    setShowAddDialog(false);
  };

  const selectedEvents = selectedDate ? (eventsByDate[selectedDate] || []) : [];

  const calendarCells = [];
  for (let i = 0; i < firstDay; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarCells.push(d);

  return (
    <DashboardLayout>
      <BackButton />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Calendar</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {user?.role === 'teacher' ? 'Manage deadlines and events' : 'View deadlines & manage your schedule'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <DashboardCard title="">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={prevMonth}><ChevronLeft className="w-4 h-4" /></Button>
                <h2 className="text-lg font-semibold text-foreground min-w-[180px] text-center">{MONTHS[currentMonth]} {currentYear}</h2>
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={nextMonth}><ChevronRight className="w-4 h-4" /></Button>
              </div>
              <Button variant="ghost" size="sm" onClick={goToday} className="text-xs text-muted-foreground">Today</Button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-medium text-muted-foreground py-2">{d}</div>
              ))}
            </div>

            {/* Date cells */}
            <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden">
              {calendarCells.map((day, i) => {
                if (day === null) return <div key={`e${i}`} className="bg-card min-h-[80px]" />;
                const dateStr = formatDateStr(day);
                const events = eventsByDate[dateStr] || [];
                const todayClass = isToday(day);
                const isSelected = selectedDate === dateStr;

                return (
                  <Tooltip key={dateStr}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => setSelectedDate(isSelected ? null : dateStr)}
                        className={`bg-card min-h-[80px] p-1.5 text-left transition-colors hover:bg-accent/50 relative ${isSelected ? 'ring-2 ring-primary ring-inset' : ''}`}
                      >
                        <span className={`text-xs font-medium inline-flex items-center justify-center w-6 h-6 rounded-full ${todayClass ? 'bg-primary text-primary-foreground' : 'text-foreground'}`}>
                          {day}
                        </span>
                        <div className="mt-1 space-y-0.5">
                          {events.slice(0, 2).map(ev => (
                            <div key={ev.id} className={`text-[10px] leading-tight truncate rounded px-1 py-0.5 ${typeColors[ev.type]?.light || 'bg-muted text-muted-foreground'}`}>
                              {ev.title}
                            </div>
                          ))}
                          {events.length > 2 && (
                            <span className="text-[10px] text-muted-foreground">+{events.length - 2} more</span>
                          )}
                        </div>
                      </button>
                    </TooltipTrigger>
                    {events.length > 0 && (
                      <TooltipContent side="top" className="max-w-[200px]">
                        <p className="font-medium text-xs mb-1">{dateStr}</p>
                        {events.map(ev => (
                          <p key={ev.id} className="text-xs">{ev.title} <span className="capitalize text-muted-foreground">({ev.type})</span></p>
                        ))}
                      </TooltipContent>
                    )}
                  </Tooltip>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive" /> Deadline</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> {user?.role === 'student' ? 'Personal' : 'Event'}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Exam</span>
            </div>
          </DashboardCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <DashboardCard title={selectedDate ? `Events on ${selectedDate}` : 'Select a date'}>
            {selectedDate && (
              <Button size="sm" className="w-full mb-4 gap-1" onClick={() => setShowAddDialog(true)}>
                <Plus className="w-3.5 h-3.5" />
                {user?.role === 'teacher' ? 'Add Deadline' : 'Add Personal Event'}
              </Button>
            )}
            <AnimatePresence mode="wait">
              {selectedEvents.length > 0 ? (
                <motion.div key={selectedDate} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                  {selectedEvents.map(ev => (
                    <div key={ev.id} className={`flex items-start gap-3 p-3 rounded-lg border ${typeColors[ev.type]?.light || ''} ${typeColors[ev.type]?.border || 'border-border'}`}>
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${typeColors[ev.type]?.bg || 'bg-muted'}`} />
                      <div>
                        <p className="text-sm font-medium">{ev.title}</p>
                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{ev.date}</span>
                          <span className="px-1.5 py-0.5 rounded bg-card capitalize text-[10px]">{ev.type}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : selectedDate ? (
                <p className="text-sm text-muted-foreground text-center py-4">No events on this date</p>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">Click a date to view events</p>
              )}
            </AnimatePresence>
          </DashboardCard>

          {/* Upcoming */}
          <DashboardCard title="Upcoming">
            <div className="space-y-2 max-h-[300px] overflow-y-auto">
              {allEvents
                .filter(e => e.date >= today.toISOString().slice(0, 10))
                .sort((a, b) => a.date.localeCompare(b.date))
                .slice(0, 5)
                .map(ev => (
                  <div key={ev.id} className="flex items-center gap-2 text-sm">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${typeColors[ev.type]?.bg || 'bg-muted'}`} />
                    <span className="truncate flex-1">{ev.title}</span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{ev.date.slice(5)}</span>
                  </div>
                ))}
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Add Event Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{user?.role === 'teacher' ? 'Add Deadline' : 'Add Personal Event'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 pt-2">
            <p className="text-sm text-muted-foreground">Date: <span className="font-medium text-foreground">{selectedDate}</span></p>
            <Input
              placeholder="Event title..."
              value={newEventTitle}
              onChange={e => setNewEventTitle(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addEvent()}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowAddDialog(false)}>Cancel</Button>
              <Button size="sm" onClick={addEvent} disabled={!newEventTitle.trim()}>Add</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default CalendarPage;
