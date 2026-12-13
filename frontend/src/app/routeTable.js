import { Activity, CalendarDays, CheckCircle2, ClipboardCheck, DoorOpen, LayoutDashboard, ScanLine, Users } from 'lucide-react'
export const routeTable=Object.freeze({
  student:[['overview','Overview',LayoutDashboard],['passes','Gate passes',DoorOpen],['events','Events',CalendarDays],['attendance','Attendance',ClipboardCheck]],
  security:[['overview','Live desk',LayoutDashboard],['verify','Verify QR',ScanLine],['history','Scan history',Activity]],
  organizer:[['overview','Overview',LayoutDashboard],['events','Events',CalendarDays],['registrations','Registrations',Users]],
  faculty:[['overview','Overview',LayoutDashboard],['sessions','Class sessions',ClipboardCheck],['attendance','Attendance',Users]],
  admin:[['overview','Overview',LayoutDashboard],['approvals','Approvals',CheckCircle2],['activity','Campus activity',Activity],['users','Users',Users]],
})
export const routesFor=(role)=>routeTable[role]||routeTable.student
export const isRouteAllowed=(role,page)=>routesFor(role).some(([key])=>key===page)
