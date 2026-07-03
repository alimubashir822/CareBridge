'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Senior,
  FamilyMember,
  Caregiver,
  Appointment,
  CarePlan,
  Medication,
  MedicationLog,
  DailyWellness,
  CareNote,
  Message,
  Document,
  Payment,
  Notification,
  AuditLog,
  Organization,
  initialUsers,
  initialSeniors,
  initialFamilyMembers,
  initialCaregivers,
  initialCarePlans,
  initialMedications,
  initialMedicationLogs,
  initialDailyWellness,
  initialCareNotes,
  initialAppointments,
  initialMessages,
  initialDocuments,
  initialPayments,
  initialNotifications,
  initialAuditLogs,
  initialOrganizations,
} from '@/lib/mockData';

interface CareDataContextType {
  // Lists
  users: User[];
  currentRoleUser: User;
  seniors: Senior[];
  familyMembers: FamilyMember[];
  caregivers: Caregiver[];
  appointments: Appointment[];
  carePlans: CarePlan[];
  medications: Medication[];
  medicationLogs: MedicationLog[];
  dailyWellness: DailyWellness[];
  careNotes: CareNote[];
  messages: Message[];
  documents: Document[];
  payments: Payment[];
  notifications: Notification[];
  auditLogs: AuditLog[];
  organizations: Organization[];

  // Selected patient/senior context
  selectedSeniorId: string;
  selectedSenior: Senior | undefined;
  selectedSeniorUser: User | undefined;

  // Actions
  switchUser: (userId: string) => void;
  selectSenior: (seniorId: string) => void;
  
  addMedication: (med: Omit<Medication, 'id'>) => void;
  refillMedication: (medId: string, qty: number) => void;
  logMedication: (medId: string, status: 'TAKEN' | 'MISSED' | 'DELAYED', loggedBy: string) => void;
  
  addWellnessLog: (log: Omit<DailyWellness, 'id'>) => void;
  addAppointment: (apt: Omit<Appointment, 'id'>) => void;
  deleteAppointment: (id: string) => void;
  updateCarePlan: (plan: CarePlan) => void;
  
  addCareNote: (content: string, caregiverId: string, aiSummary?: string) => void;
  sendMessage: (channel: 'family-mary' | 'staff-coordination', content: string) => void;
  addDocument: (title: string, category: Document['category'], fileUrl?: string) => void;
  clearNotifications: () => void;
  markNotificationRead: (id: string) => void;
  addAuditLog: (action: string, target: string, details?: string) => void;
}

const CareDataContext = createContext<CareDataContextType | undefined>(undefined);

export function CareDataProvider({ children }: { children: React.ReactNode }) {
  // State initialization
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentRoleUserId, setCurrentRoleUserId] = useState<string>('user-sarah'); // Default to Family
  const [seniors, setSeniors] = useState<Senior[]>(initialSeniors);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers);
  const [caregivers, setCaregivers] = useState<Caregiver[]>(initialCaregivers);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [carePlans, setCarePlans] = useState<CarePlan[]>(initialCarePlans);
  const [medications, setMedications] = useState<Medication[]>(initialMedications);
  const [medicationLogs, setMedicationLogs] = useState<MedicationLog[]>(initialMedicationLogs);
  const [dailyWellness, setDailyWellness] = useState<DailyWellness[]>(initialDailyWellness);
  const [careNotes, setCareNotes] = useState<CareNote[]>(initialCareNotes);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [organizations, setOrganizations] = useState<Organization[]>(initialOrganizations);
  
  const [selectedSeniorId, setSelectedSeniorId] = useState<string>('senior-mary');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const localCurrentUserId = localStorage.getItem('cb_current_role_user_id');
        if (localCurrentUserId) setCurrentRoleUserId(localCurrentUserId);

        const localMeds = localStorage.getItem('cb_medications');
        if (localMeds) setMedications(JSON.parse(localMeds));

        const localLogs = localStorage.getItem('cb_medication_logs');
        if (localLogs) setMedicationLogs(JSON.parse(localLogs));

        const localWellness = localStorage.getItem('cb_daily_wellness');
        if (localWellness) setDailyWellness(JSON.parse(localWellness));

        const localApts = localStorage.getItem('cb_appointments');
        if (localApts) setAppointments(JSON.parse(localApts));

        const localNotes = localStorage.getItem('cb_care_notes');
        if (localNotes) setCareNotes(JSON.parse(localNotes));

        const localMsg = localStorage.getItem('cb_messages');
        if (localMsg) setMessages(JSON.parse(localMsg));

        const localDocs = localStorage.getItem('cb_documents');
        if (localDocs) setDocuments(JSON.parse(localDocs));

        const localNotif = localStorage.getItem('cb_notifications');
        if (localNotif) setNotifications(JSON.parse(localNotif));

        const localAudits = localStorage.getItem('cb_audit_logs');
        if (localAudits) setAuditLogs(JSON.parse(localAudits));

        const localPlan = localStorage.getItem('cb_care_plans');
        if (localPlan) setCarePlans(JSON.parse(localPlan));
      } catch (e) {
        console.error('Failed to load storage: ', e);
      }
    }
  }, []);

  // Save utility helper
  const saveToStorage = (key: string, data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  };

  // Get active session user
  const currentRoleUser = users.find((u) => u.id === currentRoleUserId) || users[1];

  // Selected Senior Profiles details
  const selectedSenior = seniors.find((s) => s.id === selectedSeniorId);
  const selectedSeniorUser = selectedSenior ? users.find((u) => u.id === selectedSenior.userId) : undefined;

  // Actions implementation
  const switchUser = (userId: string) => {
    setCurrentRoleUserId(userId);
    if (typeof window !== 'undefined') {
      localStorage.setItem('cb_current_role_user_id', userId);
    }
    
    // Add audit log
    const u = users.find(x => x.id === userId);
    if (u) {
      logAudit('SESSION_SWITCH', u.name, `User simulated switching to role ${u.role}`);
    }
  };

  const selectSenior = (seniorId: string) => {
    setSelectedSeniorId(seniorId);
  };

  const logAudit = (action: string, target: string, details?: string) => {
    const newLog: AuditLog = {
      id: `aud-${Date.now()}`,
      action,
      target,
      performedById: currentRoleUser.id,
      performedByName: currentRoleUser.name,
      timestamp: new Date().toISOString(),
      details,
    };
    const updated = [newLog, ...auditLogs];
    setAuditLogs(updated);
    saveToStorage('cb_audit_logs', updated);
  };

  const addMedication = (med: Omit<Medication, 'id'>) => {
    const newMed: Medication = {
      ...med,
      id: `med-${Date.now()}`,
    };
    const updated = [...medications, newMed];
    setMedications(updated);
    saveToStorage('cb_medications', updated);
    logAudit('MEDICATION_ADDED', med.name, `Prescribed dosage: ${med.dosage}, frequency: ${med.frequency}`);
  };

  const refillMedication = (medId: string, qty: number) => {
    const updated = medications.map((med) => {
      if (med.id === medId) {
        logAudit('MEDICATION_REFILLED', med.name, `Refilled stock quantity: +${qty} pills`);
        return { ...med, stock: med.stock + qty };
      }
      return med;
    });
    setMedications(updated);
    saveToStorage('cb_medications', updated);
  };

  const logMedication = (medId: string, status: 'TAKEN' | 'MISSED' | 'DELAYED', loggedBy: string) => {
    const log: MedicationLog = {
      id: `ml-${Date.now()}`,
      medicationId: medId,
      timestamp: new Date().toISOString(),
      status,
      loggedBy,
    };
    
    const updatedLogs = [log, ...medicationLogs];
    setMedicationLogs(updatedLogs);
    saveToStorage('cb_medication_logs', updatedLogs);

    // Decrement stock if taken/delayed
    if (status !== 'MISSED') {
      const updatedMeds = medications.map((med) => {
        if (med.id === medId) {
          const newStock = Math.max(0, med.stock - 1);
          if (newStock <= med.refillAlertAt) {
            // Trigger refill alert notification
            addSystemNotification(
              'Refill Reminder Alert',
              `Medication "${med.name}" is low in stock (${newStock} remaining). Please order refill.`
            );
          }
          return { ...med, stock: newStock };
        }
        return med;
      });
      setMedications(updatedMeds);
      saveToStorage('cb_medications', updatedMeds);
    }

    const medName = medications.find((m) => m.id === medId)?.name || 'Unknown medication';
    logAudit('MEDICATION_LOGGED', medName, `Logged status: ${status} by ${loggedBy}`);

    // If family dashboard needs sync notify
    if (currentRoleUser.role !== 'FAMILY') {
      addSystemNotification(
        'Medication compliance update',
        `${medName} was logged as ${status.toLowerCase()} by ${loggedBy}.`
      );
    }
  };

  const addWellnessLog = (log: Omit<DailyWellness, 'id'>) => {
    const newLog: DailyWellness = {
      ...log,
      id: `dw-${Date.now()}`,
    };
    const updated = [newLog, ...dailyWellness];
    setDailyWellness(updated);
    saveToStorage('cb_daily_wellness', updated);
    logAudit('WELLNESS_LOGGED', `Vitals Update`, `BP: ${log.systolicBP}/${log.diastolicBP}, Sleep: ${log.sleepHours} hrs, Hydration: ${log.hydrationMl}ml`);

    // Alert check
    if (log.systolicBP >= 140 || log.diastolicBP >= 90) {
      addSystemNotification(
        'Elevated Blood Pressure Warning',
        `Mary's blood pressure was logged at ${log.systolicBP}/${log.diastolicBP} mmHg. Please monitor closely.`
      );
    }
    if (log.hydrationMl < 1000) {
      addSystemNotification(
        'Hydration Alert',
        `Daily fluid intake is low (${log.hydrationMl}ml). Encourage hydration immediately.`
      );
    }
  };

  const addAppointment = (apt: Omit<Appointment, 'id'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
    };
    const updated = [...appointments, newApt];
    setAppointments(updated);
    saveToStorage('cb_appointments', updated);
    logAudit('APPOINTMENT_SCHEDULED', apt.title, `Date: ${new Date(apt.date).toLocaleDateString()}, type: ${apt.type}`);
  };

  const deleteAppointment = (id: string) => {
    const apt = appointments.find((a) => a.id === id);
    const updated = appointments.filter((a) => a.id !== id);
    setAppointments(updated);
    saveToStorage('cb_appointments', updated);
    if (apt) {
      logAudit('APPOINTMENT_CANCELLED', apt.title, 'Removed from calendar');
    }
  };

  const updateCarePlan = (plan: CarePlan) => {
    const updated = carePlans.map((p) => (p.id === plan.id ? plan : p));
    setCarePlans(updated);
    saveToStorage('cb_care_plans', updated);
    logAudit('CAREPLAN_UPDATED', `Mary's Daily Plan`, `Plan updated containing tasks revision`);
  };

  const addCareNote = (content: string, caregiverId: string, aiSummary?: string) => {
    const newNote: CareNote = {
      id: `cn-${Date.now()}`,
      seniorId: selectedSeniorId,
      caregiverId,
      date: new Date().toISOString(),
      content,
      aiSummary,
    };
    const updated = [newNote, ...careNotes];
    setCareNotes(updated);
    saveToStorage('cb_care_notes', updated);
    logAudit('CARE_NOTE_ADDED', 'Daily Visit Summary', 'New caregiver note was uploaded with AI summary');

    // Notify family member
    addSystemNotification(
      'New Caregiver Update Available',
      `David Miller uploaded a visit note. Summary: "${aiSummary || 'Read details on the dashboard'}"`
    );
  };

  const sendMessage = (channel: 'family-mary' | 'staff-coordination', content: string) => {
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentRoleUser.id,
      channel,
      content,
      timestamp: new Date().toISOString(),
      senderName: currentRoleUser.name,
      senderRole: currentRoleUser.role,
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    saveToStorage('cb_messages', updated);
  };

  const addDocument = (title: string, category: Document['category'], fileUrl?: string) => {
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      seniorId: selectedSeniorId,
      title,
      category,
      fileUrl: fileUrl || '#',
      uploadedAt: new Date().toISOString(),
    };
    const updated = [...documents, newDoc];
    setDocuments(updated);
    saveToStorage('cb_documents', updated);
    logAudit('DOCUMENT_UPLOADED', title, `Category: ${category}`);
  };

  const clearNotifications = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    saveToStorage('cb_notifications', updated);
  };

  const markNotificationRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(updated);
    saveToStorage('cb_notifications', updated);
  };

  // Internal helper to dispatch system notification alerts
  const addSystemNotification = (title: string, message: string) => {
    // Notify sarah-family user
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      userId: 'user-sarah',
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => {
      const updated = [newNotif, ...prev];
      saveToStorage('cb_notifications', updated);
      return updated;
    });
  };

  return (
    <CareDataContext.Provider
      value={{
        users,
        currentRoleUser,
        seniors,
        familyMembers,
        caregivers,
        appointments,
        carePlans,
        medications,
        medicationLogs,
        dailyWellness,
        careNotes,
        messages,
        documents,
        payments,
        notifications,
        auditLogs,
        organizations,
        selectedSeniorId,
        selectedSenior,
        selectedSeniorUser,
        switchUser,
        selectSenior,
        addMedication,
        refillMedication,
        logMedication,
        addWellnessLog,
        addAppointment,
        deleteAppointment,
        updateCarePlan,
        addCareNote,
        sendMessage,
        addDocument,
        clearNotifications,
        markNotificationRead,
        addAuditLog: logAudit,
      }}
    >
      {children}
    </CareDataContext.Provider>
  );
}

export function useCareData() {
  const context = useContext(CareDataContext);
  if (!context) {
    throw new Error('useCareData must be used within a CareDataProvider');
  }
  return context;
}
