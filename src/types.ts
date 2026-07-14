export type AdminUser = { id: string; name: string; email: string };

export type Stats = {
  customers: number;
  inspections: number;
  collections: number;
  returns: number;
  accidents: number;
  procedures: number;
  mediaCount: number;
  procedureUsage: { title: string; count: number }[];
  adEvents: { type: string; count: number }[];
};

export type CustomerRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  _count: { inspections: number; accidents: number };
};

export type ProcedureDef = {
  id: string;
  procId: string;
  title: string;
  subtitle: string | null;
  icon: string | null;
  xml: string;
  active: boolean;
  updatedAt: string;
};

export type AdSlot = {
  id: string;
  placement: 'HOME' | 'EVIDENCE' | 'WHAT_TO_DO' | 'RETURN';
  title: string;
  subtitle: string | null;
  ctaLabel: string | null;
  targetUrl: string | null;
  sponsor: string | null;
  active: boolean;
  _count?: { events: number };
};

export type Broker = {
  id: string;
  code: string;
  name: string;
  emailAddress: string;
  detailsEmailAddress: string | null;
  logoUrl: string | null;
  logoWidth: number;
  logoHeight: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};
