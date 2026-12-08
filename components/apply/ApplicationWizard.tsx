"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Pencil } from "lucide-react";
import { submitNetlifyForm } from "@/lib/forms";
import { contact } from "@/lib/content";
import * as A from "@/lib/application";
import { Area, Checks, Consent, Grid, MonthYear, Repeater, Select, StateSelect, SubHead, Text, YesNo } from "./fields";

type V = string | string[] | undefined;
type R = Record<string, V>;
const s = (r: R, k: string) => (typeof r[k] === "string" ? (r[k] as string) : "");
const a = (r: R, k: string) => (Array.isArray(r[k]) ? (r[k] as string[]) : []);

const newLicense = (): R => ({ country: "United States", current: "", commercial: "" });
const newHistory = (type = "Employment / Contract"): R => ({ type });
const newItem = (): R => ({});

export default function ApplicationWizard() {
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [personal, setPersonal] = useState<R>({});
  const [general, setGeneral] = useState<R>({});
  const [licenses, setLicenses] = useState<R[]>([newLicense()]);
  const [historyQ, setHistoryQ] = useState<R>({});
  const [history, setHistory] = useState<R[]>([newHistory()]);
  const [fmcsr, setFmcsr] = useState<R>({});
  const [violQ, setViolQ] = useState<R>({});
  const [violations, setViolations] = useState<R[]>([newItem()]);
  const [accQ, setAccQ] = useState<R>({});
  const [accidents, setAccidents] = useState<R[]>([newItem()]);
  const [criminal, setCriminal] = useState<R>({});
  const [sign, setSign] = useState<R>({});
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const panel = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const patch = (set: (fn: (r: R) => R) => void) => (k: string) => (v: V) => {
    setError("");
    set((r) => ({ ...r, [k]: v }));
  };
  const P = patch(setPersonal);
  const G = patch(setGeneral);
  const H = patch(setHistoryQ);
  const F = patch(setFmcsr);
  const C = patch(setCriminal);
  const S = patch(setSign);

  const total = A.SECTIONS.length;
  const pct = Math.round((step / total) * 100);

  function customCheck(): string {
    if (step === 1 && s(personal, "email").trim().toLowerCase() !== s(personal, "email2").trim().toLowerCase())
      return "Email addresses don't match.";
    if (step === 9) {
      const full = `${s(personal, "first")} ${s(personal, "last")}`.trim().toLowerCase().replace(/\s+/g, " ");
      if (s(sign, "signature").trim().toLowerCase().replace(/\s+/g, " ") !== full)
        return `Please type your full name exactly as entered: ${s(personal, "first")} ${s(personal, "last")}`;
    }
    return "";
  }

  function valid() {
    const bad = [...(panel.current?.querySelectorAll<HTMLInputElement>("input,select,textarea") ?? [])].find((f) => !f.checkValidity());
    if (bad) {
      bad.reportValidity();
      setError("Please complete the required fields marked with *.");
      return false;
    }
    const msg = customCheck();
    setError(msg);
    return !msg;
  }

  function go(n: number) {
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
    setError("");
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function submit() {
    if (!valid()) return;
    setStatus("sending");
    try {
      await submitNetlifyForm("driver-application", buildPayload());
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  /* ---------- plain-text summary sent to Netlify (and shown on Review) ---------- */
  function sections(): [string, string][] {
    const L = licenses
      .map((l, i) =>
        `License ${i + 1}\n` +
        A.lines(l, {
          number: "License #", country: "Country", state: "State", exp: "Expires", medExp: "DOT medical card expires",
          current: "Current license", commercial: "Commercial (CDL)", cls: "Class", endorsements: "Endorsements", hazmatExp: "HazMat expires",
        }),
      )
      .join("\n\n");
    const Hs = history
      .map((h, i) =>
        `${i + 1}. ${s(h, "type")}\n` +
        A.lines(h, {
          company: "Company", name: "Name", branch: "Branch", start: "Start", end: "End", street: "Address", city: "City", state: "State",
          zip: "ZIP", phone: "Phone", position: "Position", reason: "Reason for leaving", terminated: "Terminated/laid off",
          terminatedWhy: "Explanation", current: "Current employer", contact: "May contact", cmv: "Operated CMV", fmcsr: "Subject to FMCSRs",
          safety: "Safety-sensitive / drug tested", areas: "Areas driven", miles: "Miles weekly", pay: "Pay (cents/mile)", truck: "Truck",
          trailer: "Trailer", trailerLen: "Trailer length", rank: "Rank at discharge", dd214: "Can obtain DD214", dd214Why: "DD214 explanation",
          studied: "Studied", grad: "Graduated", graduated: "Graduated", gpa: "GPA", hours: "Training hours", comments: "Comments",
        }),
      )
      .join("\n\n");
    const Vs = s(violQ, "has") === "Yes"
      ? violations.map((v, i) => `Violation ${i + 1}\n` + A.lines(v, { date: "Date", charge: "Charge", mph: "MPH over", state: "State", cmv: "In CMV", penalties: "Penalty", fine: "Fine", comments: "Comments" })).join("\n\n")
      : "None in the past 3 years";
    const As = s(accQ, "has") === "Yes"
      ? accidents.map((x, i) => `Accident ${i + 1}\n` + A.lines(x, { date: "Date", type: "Type", hazmat: "HazMat", towed: "Vehicle towed", city: "City", state: "State", cmv: "In CMV", recordable: "DOT recordable", fault: "At fault", ticketed: "Ticketed", details: "Details" })).join("\n\n")
      : "None in the past 5 years";
    return [
      ["Personal Information", A.lines(personal, {
        first: "First name", middle: "Middle name", last: "Last name", suffix: "Suffix", dob: "Date of birth",
        addr1: "Address", addr2: "Address 2", city: "City", state: "State", zip: "ZIP", resided3: "At address 3+ years",
        prevAddresses: "Previous addresses (3 yrs)", phone: "Primary phone", cell: "Cell phone", email: "Email",
        optEmail: "Email opt-in", optSms: "Text opt-in",
      })],
      ["General Information", A.lines(general, {
        position: "Position", location: "Location", eligible: "Legally eligible to work in US", employed: "Currently employed",
        lastEnd: "Last employment ended", english: "Reads/writes/speaks English", workedBefore: "Worked here before",
        workedBeforeDetails: "Previous Vanguard employment", twic: "TWIC card", twicExp: "TWIC expires", otherName: "Known by other name",
        otherNameValue: "Other name", heardFrom: "Heard about us", referral: "Referred by", heardOther: "Other source",
        expStraight: "Exp. straight truck", expTractor: "Exp. tractor + semi-trailer", expDoubles: "Exp. tractor + two trailers", expOther: "Other experience",
      })],
      ["Licenses", L],
      ["Employment History", A.lines(historyQ, {
        military: "Ever in the military", employed3: "Employed/contracted in last 3 yrs", drivingSchool: "Attended driver training school",
        school: "Other school in last 3 yrs", unemployed: "Unemployed in last 3 yrs",
      }) + "\n\n" + Hs],
      ["FMCSR", A.lines(fmcsr, {
        q1: "1. Currently disqualified (391.15)", q1d: "Details", q2: "2. License ever suspended/revoked", q2d: "Details",
        q3: "3. Ever denied a license", q3d: "Details", q4: "4. Positive/refused pre-employment test (2 yrs)", q4d: "Details", q4date: "Date",
        q5: "5. On-duty offense conviction (3 yrs)", q5list: "Offenses", q5date: "Most recent conviction", q5d: "Details",
      })],
      ["Violations", Vs],
      ["Accidents", As],
      ["Criminal Record", A.lines(criminal, {
        c1: "Convicted of a crime", c1d: "Details", c2: "Deferred prosecutions", c2d: "Details", c3: "Charges pending", c3d: "Details",
        c4: "Felony (guilty / no contest)", c4d: "Details", c5: "Minister's permit for Canada", c5d: "Details",
        c6: "Misdemeanor in last 5 yrs", c6d: "Details",
      })],
    ];
  }

  function buildPayload(): Record<string, string> {
    const map = Object.fromEntries(sections());
    return {
      name: `${s(personal, "first")} ${s(personal, "last")}`,
      phone: s(personal, "phone"),
      email: s(personal, "email"),
      position: s(general, "position"),
      location: s(general, "location"),
      cdlClass: s(licenses[0] ?? {}, "cls"),
      personal: map["Personal Information"],
      general: map["General Information"],
      licenses: map["Licenses"],
      history: map["Employment History"],
      fmcsr: map["FMCSR"],
      violations: map["Violations"],
      accidents: map["Accidents"],
      criminal: map["Criminal Record"],
      signature: `Signed electronically by "${s(sign, "signature")}" on ${new Date().toLocaleDateString("en-US")}. Certified information true and complete; acknowledged that separate background-check (MVR, PSP, prior DOT employer, drug & alcohol) authorizations will follow.`,
    };
  }

  /* ---------------- sections ---------------- */
  const yesNoDetail = (r: R, set: (k: string) => (v: V) => void, k: string, label: string, detail: string, extra?: ReactNode) => (
    <>
      <YesNo label={label} required value={s(r, k)} onChange={set(k)} />
      {s(r, k) === "Yes" && (
        <>
          <Area label={detail} required value={s(r, k + "d")} onChange={set(k + "d")} />
          {extra}
        </>
      )}
    </>
  );

  const views: ReactNode[] = [
    /* 0 Requirements */
    <div key="req" className="space-y-6">
      <p className="text-lg text-muted">
        Thank you for your interest in Vanguard Truckers. To apply for a driving position, please complete this application.
        Incomplete information will delay processing. It takes about 10–15 minutes.
      </p>
      <div className="rounded-lg border border-line bg-soft p-6">
        <h3 className="font-display text-lg font-bold">To qualify with Vanguard Truckers, you must meet the following criteria:</h3>
        <ul className="mt-4 space-y-2.5">
          {A.REQUIREMENTS.map((r) => (
            <li key={r} className="flex items-center gap-3">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Check className="size-3" />
              </span>
              {r}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display text-lg font-bold">To fill out this form, you will need:</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
          <li>Home address history for the past 3 years</li>
          <li>Current driver license number and license history for the past 3 years</li>
          <li>Employment history for up to 10 years</li>
          <li>History of traffic accidents, violations and/or convictions for the past 3 years</li>
          <li>Military history (if applicable)</li>
        </ul>
      </div>
      <p className="text-sm text-muted">
        We never ask for your Social Security number online. A recruiter will collect it securely, together with background-check
        authorizations, after we review your application. Required fields are marked with <span className="text-red-600">*</span>.
        Questions? Call {contact.phone}.
      </p>
      <p className="text-xs text-muted">
        In compliance with federal and state equal employment opportunity laws, qualified applicants are considered for all positions
        without regard to race, color, religion, sex, national origin, age, marital status, veteran status, disability, or any other
        protected group status.
      </p>
    </div>,

    /* 1 Personal */
    <Grid key="personal">
      <SubHead>Name</SubHead>
      <Text label="First Name" required autoComplete="given-name" value={s(personal, "first")} onChange={P("first")} />
      <Text label="Middle Name" autoComplete="additional-name" value={s(personal, "middle")} onChange={P("middle")} />
      <Text label="Last Name" required autoComplete="family-name" value={s(personal, "last")} onChange={P("last")} />
      <Select label="Suffix" options={A.SUFFIXES} placeholder="None" value={s(personal, "suffix")} onChange={P("suffix")} />
      <Text label="Date of Birth" required type="date" max="2003-12-31" value={s(personal, "dob")} onChange={P("dob")} />
      <SubHead>Address</SubHead>
      <Text label="Current Street Address (line 1)" required wide autoComplete="address-line1" value={s(personal, "addr1")} onChange={P("addr1")} />
      <Text label="Current Street Address (line 2)" autoComplete="address-line2" value={s(personal, "addr2")} onChange={P("addr2")} />
      <Text label="City" required autoComplete="address-level2" value={s(personal, "city")} onChange={P("city")} />
      <StateSelect label="State" required value={s(personal, "state")} onChange={P("state")} />
      <Text label="ZIP Code" required inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code" value={s(personal, "zip")} onChange={P("zip")} />
      <YesNo label="Residence at this address for 3 or more years?" required value={s(personal, "resided3")} onChange={P("resided3")} />
      {s(personal, "resided3") === "No" && (
        <Area
          label="Please list all residence addresses within the last 3 years"
          hint="Include start and end dates for each address. Example: 123 E. 15th St., Tulsa, OK 74133, 9-2021 to 12-2024"
          required
          value={s(personal, "prevAddresses")}
          onChange={P("prevAddresses")}
        />
      )}
      <SubHead>Contact</SubHead>
      <Text label="Primary Phone" required type="tel" autoComplete="tel" value={s(personal, "phone")} onChange={P("phone")} />
      <Text label="Cell Phone" type="tel" hint="If your cell is your primary phone, enter it in both fields." value={s(personal, "cell")} onChange={P("cell")} />
      <div className="hidden lg:block" />
      <Text label="Email Address" required type="email" autoComplete="email" value={s(personal, "email")} onChange={P("email")} />
      <Text label="Confirm Email Address" required type="email" value={s(personal, "email2")} onChange={P("email2")} />
      <div className="hidden lg:block" />
      <Consent checked={s(personal, "optEmail") === "Yes"} onChange={(v) => P("optEmail")(v ? "Yes" : "")}>
        Yes, I agree to receive information about future opportunities from Vanguard Truckers by email.
      </Consent>
      <Consent checked={s(personal, "optSms") === "Yes"} onChange={(v) => P("optSms")(v ? "Yes" : "")}>
        Yes, Vanguard Truckers may send me recruiting text messages. Consent is not a condition of being hired. Message and data rates
        may apply. Reply STOP at any time to opt out.
      </Consent>
      <Consent required checked={s(personal, "privacy") === "Yes"} onChange={(v) => P("privacy")(v ? "Yes" : "")}>
        I agree to the use of my information by Vanguard Truckers to process my application, as described in the privacy policy.
      </Consent>
    </Grid>,

    /* 2 General */
    <Grid key="general">
      <SubHead>General Information</SubHead>
      <Select label="What position are you applying for?" required options={A.POSITIONS} value={s(general, "position")} onChange={G("position")} />
      <Select label="What location are you applying for?" required options={A.LOCATIONS} value={s(general, "location")} onChange={G("location")} />
      <div className="hidden lg:block" />
      <YesNo label="Are you legally eligible for employment in the United States?" required value={s(general, "eligible")} onChange={G("eligible")} />
      <YesNo label="Are you currently employed?" required value={s(general, "employed")} onChange={G("employed")} />
      {s(general, "employed") === "No" && (
        <Text label="What date did your last employment end?" required type="date" value={s(general, "lastEnd")} onChange={G("lastEnd")} />
      )}
      <YesNo label="Do you read, write, and speak English?" required value={s(general, "english")} onChange={G("english")} />
      <YesNo label="Have you ever worked for this company before?" required value={s(general, "workedBefore")} onChange={G("workedBefore")} />
      {s(general, "workedBefore") === "Yes" && (
        <Area label="Enter start and end dates, location, position, and reason for leaving" required value={s(general, "workedBeforeDetails")} onChange={G("workedBeforeDetails")} />
      )}
      <YesNo label="Do you have a current TWIC card?" required value={s(general, "twic")} onChange={G("twic")} />
      {s(general, "twic") === "Yes" && <Text label="TWIC expiration date" required type="date" value={s(general, "twicExp")} onChange={G("twicExp")} />}
      <YesNo label="Have you ever been known by any other name?" required value={s(general, "otherName")} onChange={G("otherName")} />
      {s(general, "otherName") === "Yes" && <Text label="Enter name" required wide value={s(general, "otherNameValue")} onChange={G("otherNameValue")} />}
      <Select label="How did you hear about us?" options={A.HEARD_FROM} value={s(general, "heardFrom")} onChange={G("heardFrom")} />
      {s(general, "heardFrom") === "Driver referral" && <Text label="Referring driver's name" value={s(general, "referral")} onChange={G("referral")} />}
      {s(general, "heardFrom") === "Other" && <Text label="Please explain" value={s(general, "heardOther")} onChange={G("heardOther")} />}
      <SubHead>Driving Experience</SubHead>
      <p className="-mt-2 text-sm text-muted sm:col-span-2 lg:col-span-3">For each class of equipment, select years of experience. If none, select &quot;None&quot;.</p>
      <Select label="Straight Truck" required options={A.EXPERIENCE} value={s(general, "expStraight")} onChange={G("expStraight")} />
      <Select label="Tractor and Semi-Trailer" required options={A.EXPERIENCE} value={s(general, "expTractor")} onChange={G("expTractor")} />
      <Select label="Tractor - Two Trailers" required options={A.EXPERIENCE} value={s(general, "expDoubles")} onChange={G("expDoubles")} />
      <Area label="Other experience" value={s(general, "expOther")} onChange={G("expOther")} />
    </Grid>,

    /* 3 Licenses */
    <div key="licenses" className="space-y-5">
      <p className="text-muted">Please provide all licenses you have held within the last 3 years.</p>
      <Repeater
        items={licenses}
        onChange={setLicenses}
        make={newLicense}
        addLabel="Add another license"
        title={(l, i) => (i === 0 ? "Current License" : `License ${i + 1}`) + (s(l, "number") ? ` · ${s(l, "number")}` : "")}
        render={(l, up) => (
          <Grid>
            <Text label="License Number" required value={s(l, "number")} onChange={(v) => up({ number: v })} />
            <Select label="Country" required options={["United States", "Canada", "Mexico"]} value={s(l, "country")} onChange={(v) => up({ country: v })} />
            <StateSelect label="Licensing Authority (State)" required value={s(l, "state")} onChange={(v) => up({ state: v })} />
            <Text label="License Expiration Date" required type="date" value={s(l, "exp")} onChange={(v) => up({ exp: v })} />
            <Text label="DOT Medical Card Expiration Date" type="date" value={s(l, "medExp")} onChange={(v) => up({ medExp: v })} />
            <Select label="License Class" required options={A.LICENSE_CLASSES} value={s(l, "cls")} onChange={(v) => up({ cls: v })} />
            <YesNo label="Is this your current driver license?" required wide value={s(l, "current")} onChange={(v) => up({ current: v })} />
            <YesNo label="Is this a commercial driver license?" required wide value={s(l, "commercial")} onChange={(v) => up({ commercial: v })} />
            <Checks label="Endorsements" options={A.ENDORSEMENTS} value={a(l, "endorsements")} onChange={(v) => up({ endorsements: v })} />
            {a(l, "endorsements").includes("HazMat") && (
              <Text label="HazMat expiration date" required type="date" value={s(l, "hazmatExp")} onChange={(v) => up({ hazmatExp: v })} />
            )}
          </Grid>
        )}
      />
    </div>,

    /* 4 Employment history */
    <div key="history" className="space-y-8">
      <Grid>
        <YesNo label="Were you ever in the military?" required value={s(historyQ, "military")} onChange={H("military")} />
        <YesNo label="Have you been employed, contracted, or attended a company orientation in the last 3 years?" required value={s(historyQ, "employed3")} onChange={H("employed3")} />
        <YesNo label="Have you attended a driver training school?" required value={s(historyQ, "drivingSchool")} onChange={H("drivingSchool")} />
        <YesNo label="Have you attended a school (not related to truck driving) in the last 3 years?" required value={s(historyQ, "school")} onChange={H("school")} />
        <YesNo label="Have you been unemployed at any time within the last 3 years?" required value={s(historyQ, "unemployed")} onChange={H("unemployed")} />
      </Grid>
      <div>
        <h3 className="font-display text-lg font-bold">History</h3>
        <p className="mt-1 mb-5 text-sm text-muted">
          List every job, school, military service and period of unemployment for the last 3 years (10 years if you drove a commercial
          vehicle), most recent first. For a current job or school, use the current month as the end date.
        </p>
        <Repeater
          items={history}
          onChange={setHistory}
          make={() => newHistory()}
          addLabel="Add history item"
          title={(h, i) => `${i + 1}. ${s(h, "type")}` + (s(h, "company") || s(h, "name") ? ` · ${s(h, "company") || s(h, "name")}` : "")}
          render={(h, up) => {
            const t = s(h, "type");
            const T = (k: string, label: string, req?: boolean, extra?: object) => (
              <Text label={label} required={req} value={s(h, k)} onChange={(v) => up({ [k]: v })} {...extra} />
            );
            const MY = (k: string, label: string, req = true) => <MonthYear label={label} required={req} value={s(h, k)} onChange={(v) => up({ [k]: v })} />;
            const YN = (k: string, label: string, req = true) => <YesNo label={label} required={req} value={s(h, k)} onChange={(v) => up({ [k]: v })} />;
            const SEL = (k: string, label: string, opts: string[], req?: boolean) => (
              <Select label={label} required={req} options={opts} value={s(h, k)} onChange={(v) => up({ [k]: v })} />
            );
            return (
              <Grid>
                <Select label="History type" required options={[...A.HISTORY_TYPES]} value={t} onChange={(v) => up({ type: v })} />
                <div className="hidden sm:block lg:col-span-2" />
                {t === "Employment / Contract" && (
                  <>
                    {T("company", "Company Name", true)}
                    {MY("start", "Start Date")}
                    {MY("end", "End Date")}
                    {T("street", "Street Address")}
                    {T("city", "City", true)}
                    <StateSelect label="State" required value={s(h, "state")} onChange={(v) => up({ state: v })} />
                    {T("zip", "ZIP")}
                    {T("phone", "Telephone", false, { type: "tel" })}
                    {T("position", "Position Held")}
                    {T("reason", "Reason for leaving?", true, { wide: true })}
                    {YN("terminated", "Were you terminated / discharged / laid off?")}
                    {s(h, "terminated") === "Yes" && <Area label="Please explain" required value={s(h, "terminatedWhy")} onChange={(v) => up({ terminatedWhy: v })} />}
                    {YN("current", "Is this your current employer?")}
                    {YN("contact", "May we contact this employer at this time?")}
                    {YN("cmv", "Did you operate a commercial motor vehicle?")}
                    {YN("fmcsr", "Were you subject to the FMCSRs while employed / contracted here?", false)}
                    {YN("safety", "Did you perform safety-sensitive functions subject to DOT drug and alcohol testing?", false)}
                    {T("areas", "Areas Driven")}
                    {SEL("miles", "Miles driven weekly", A.MILES_WEEKLY)}
                    {T("pay", "Pay Range (cents/mile)")}
                    {SEL("truck", "Most common truck driven", A.TRUCK_TYPES)}
                    {SEL("trailer", "Most common trailer", A.TRAILER_TYPES)}
                    {SEL("trailerLen", "Trailer length", A.TRAILER_LENGTHS)}
                  </>
                )}
                {t === "Unemployment" && (
                  <>
                    {MY("start", "Start Date")}
                    {MY("end", "End Date")}
                    <Area label="Comments" value={s(h, "comments")} onChange={(v) => up({ comments: v })} />
                  </>
                )}
                {t === "School" && (
                  <>
                    {T("name", "School Name", true)}
                    {MY("start", "Start Date")}
                    {MY("end", "End Date")}
                    {T("city", "City", true)}
                    <StateSelect label="State" required value={s(h, "state")} onChange={(v) => up({ state: v })} />
                    {T("phone", "Telephone", false, { type: "tel" })}
                    {T("studied", "What did you study?", true)}
                    {MY("grad", "Graduation Date (leave blank if none)", false)}
                  </>
                )}
                {t === "Driving School" && (
                  <>
                    {T("name", "School Name", true)}
                    {MY("start", "Start Date")}
                    {MY("end", "End Date")}
                    {T("city", "City", true)}
                    <StateSelect label="State" required value={s(h, "state")} onChange={(v) => up({ state: v })} />
                    {T("phone", "Telephone", false, { type: "tel" })}
                    {YN("graduated", "Did you graduate?")}
                    {YN("fmcsr", "Were you subject to the FMCSRs while attending?", false)}
                    {T("gpa", "GPA")}
                    {SEL("hours", "Hours of training", A.TRAINING_HOURS)}
                  </>
                )}
                {t === "Military" && (
                  <>
                    {SEL("branch", "Branch of Service", A.MILITARY_BRANCHES, true)}
                    {MY("start", "Start Date")}
                    {MY("end", "End Date")}
                    {T("rank", "Rank at discharge", true)}
                    {YN("dd214", "Can you obtain your DD214?")}
                    {s(h, "dd214") === "No" && <Area label="Please explain" required value={s(h, "dd214Why")} onChange={(v) => up({ dd214Why: v })} />}
                  </>
                )}
              </Grid>
            );
          }}
        />
      </div>
    </div>,

    /* 5 FMCSR */
    <Grid key="fmcsr">
      {yesNoDetail(fmcsr, F, "q1", "1. Under FMCSR 391.15, are you currently disqualified from driving a commercial motor vehicle?", "Please provide additional detail")}
      {yesNoDetail(fmcsr, F, "q2", "2. Has your license, permit, or privilege to drive ever been suspended or revoked for any reason? [49 CFR 391.21(b)(9)]", "Please provide additional detail, including the dates of the suspension(s) / revocation(s)")}
      {yesNoDetail(fmcsr, F, "q3", "3. Have you ever been denied a license, permit, or privilege to operate a motor vehicle? [49 CFR 391.21(b)(9)]", "Please provide additional detail, including relevant dates")}
      {yesNoDetail(
        fmcsr, F, "q4",
        "4. Within the past two years, have you tested positive, or refused to test, on a DOT pre-employment drug or alcohol test for a job you applied for but did not get? [49 CFR 40.25(j)]",
        "Please provide additional detail about what happened",
        <Text label="Date of last positive test or refusal" required type="date" value={s(fmcsr, "q4date")} onChange={F("q4date")} />,
      )}
      <div className="sm:col-span-2 lg:col-span-3">
        <p className="mb-2 text-sm font-semibold text-fg/80">
          5. In the past three years, have you been convicted of any of the following offenses committed during on-duty time? [49 CFR 391.15]
        </p>
        <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-muted">
          {A.FMCSR_OFFENSES.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
      <YesNo label="Answer" required value={s(fmcsr, "q5")} onChange={F("q5")} />
      {s(fmcsr, "q5") === "Yes" && (
        <>
          <Checks label="Which offense(s)?" options={A.FMCSR_OFFENSES} value={a(fmcsr, "q5list")} onChange={F("q5list")} />
          <Text label="Date of most recent conviction" required type="date" value={s(fmcsr, "q5date")} onChange={F("q5date")} />
          <Area label="Please provide detail on each conviction" required value={s(fmcsr, "q5d")} onChange={F("q5d")} />
        </>
      )}
    </Grid>,

    /* 6 Violations */
    <div key="violations" className="space-y-6">
      <Grid>
        <YesNo label="Have you had any moving violations or traffic convictions in the past 3 years?" required value={s(violQ, "has")} onChange={patch(setViolQ)("has")} />
      </Grid>
      {s(violQ, "has") === "Yes" && (
        <Repeater
          items={violations}
          onChange={setViolations}
          make={newItem}
          addLabel="Add another violation"
          title={(v, i) => `Violation ${i + 1}` + (s(v, "charge") ? ` · ${s(v, "charge")}` : "")}
          render={(v, up) => (
            <Grid>
              <Text label="Violation Date" required type="date" value={s(v, "date")} onChange={(x) => up({ date: x })} />
              <Select label="Charge / Description" required options={A.VIOLATION_CHARGES} value={s(v, "charge")} onChange={(x) => up({ charge: x })} />
              <Text label="MPH Over Limit" type="number" min={1} max={60} value={s(v, "mph")} onChange={(x) => up({ mph: x })} />
              <StateSelect label="State" required value={s(v, "state")} onChange={(x) => up({ state: x })} />
              <YesNo label="Were you in a commercial vehicle?" required wide value={s(v, "cmv")} onChange={(x) => up({ cmv: x })} />
              <Checks label="Penalty / Fine (check all that apply)" options={A.PENALTIES} value={a(v, "penalties")} onChange={(x) => up({ penalties: x })} />
              <Select label="Fine Amount (if applicable)" options={A.FINE_AMOUNTS} value={s(v, "fine")} onChange={(x) => up({ fine: x })} />
              <Area label="Comments" hint='If you answered "Other" to any question, please provide additional detail.' value={s(v, "comments")} onChange={(x) => up({ comments: x })} />
            </Grid>
          )}
        />
      )}
    </div>,

    /* 7 Accidents */
    <div key="accidents" className="space-y-6">
      <Grid>
        <YesNo label="Were you involved in any accidents / incidents with any vehicle in the last 5 years (even if not at fault)?" required value={s(accQ, "has")} onChange={patch(setAccQ)("has")} />
      </Grid>
      {s(accQ, "has") === "Yes" && (
        <Repeater
          items={accidents}
          onChange={setAccidents}
          make={newItem}
          addLabel="Add another accident"
          title={(x, i) => `Accident ${i + 1}` + (s(x, "date") ? ` · ${s(x, "date")}` : "")}
          render={(x, up) => (
            <Grid>
              <Text label="Date of Accident / Incident" required type="date" value={s(x, "date")} onChange={(v) => up({ date: v })} />
              <Select label="Type of Accident / Incident" required options={A.ACCIDENT_TYPES} value={s(x, "type")} onChange={(v) => up({ type: v })} />
              <Text label="City" value={s(x, "city")} onChange={(v) => up({ city: v })} />
              <StateSelect label="State" required value={s(x, "state")} onChange={(v) => up({ state: v })} />
              <YesNo label="HazMat accident / incident?" wide value={s(x, "hazmat")} onChange={(v) => up({ hazmat: v })} />
              <YesNo label="Was any vehicle towed away?" wide value={s(x, "towed")} onChange={(v) => up({ towed: v })} />
              <YesNo label="Were you in a commercial vehicle?" required wide value={s(x, "cmv")} onChange={(v) => up({ cmv: v })} />
              {s(x, "cmv") === "Yes" && (
                <YesNo label="Was this a DOT recordable accident?" required wide value={s(x, "recordable")} onChange={(v) => up({ recordable: v })} />
              )}
              <YesNo label="Were you at fault?" required wide value={s(x, "fault")} onChange={(v) => up({ fault: v })} />
              <YesNo label="Were you ticketed?" required wide value={s(x, "ticketed")} onChange={(v) => up({ ticketed: v })} />
              <Area
                label="Please describe the accident"
                hint="Include whether the accident was chargeable, recordable, reportable, or your fault."
                required
                value={s(x, "details")}
                onChange={(v) => up({ details: v })}
              />
            </Grid>
          )}
        />
      )}
    </div>,

    /* 8 Criminal */
    <Grid key="criminal">
      {yesNoDetail(criminal, C, "c1", "Have you ever been convicted of a crime?", "Please describe: felony or misdemeanor, date of conviction, fine or sentence, any pardon")}
      {yesNoDetail(criminal, C, "c2", "Do you have any deferred prosecutions?", "Please describe, including location and dates of the deferral")}
      {yesNoDetail(criminal, C, "c3", "Do you have criminal charges pending?", "Please describe, including location and dates")}
      <SubHead>Felonies</SubHead>
      {yesNoDetail(criminal, C, "c4", 'Have you ever pled "guilty" to, been convicted of, or pled "no contest" to a felony?', "Please describe: date of conviction, fine or sentence")}
      {s(criminal, "c4") === "Yes" &&
        yesNoDetail(criminal, C, "c5", "Do you currently hold a minister's permit to enter or exit Canada?", "Please describe")}
      <SubHead>Misdemeanors</SubHead>
      {yesNoDetail(
        criminal, C, "c6",
        'Within the last five years, have you pled "guilty" to, been convicted of, had prosecution deferred for, or pled "no contest" to a misdemeanor?',
        "Please describe: date of conviction, fine or sentence",
      )}
    </Grid>,

    /* 9 Review & sign */
    <div key="review" className="space-y-6">
      <p className="text-muted">Please verify that all of the information below is correct. Use Edit to change a section.</p>
      <div className="space-y-4">
        {sections().map(([title, body], i) => (
          <details key={title} className="group rounded-lg border border-line bg-white open:shadow-soft">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display font-bold">
              {title}
              <span className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    go(i + 1);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline"
                >
                  <Pencil className="size-3.5" /> Edit
                </button>
                <span className="text-sm text-muted group-open:hidden">Show</span>
                <span className="hidden text-sm text-muted group-open:inline">Hide</span>
              </span>
            </summary>
            <pre className="border-t border-line px-5 py-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-fg/80">{body || "—"}</pre>
          </details>
        ))}
      </div>
      <div className="rounded-lg border border-line bg-soft p-6">
        <h3 className="font-display text-lg font-bold">Certification &amp; Signature</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Consent required checked={s(sign, "certify") === "Yes"} onChange={(v) => S("certify")(v ? "Yes" : "")}>
            I certify that this application was completed by me, and that all entries and information in it are true and complete to
            the best of my knowledge. I understand that false or missing information may disqualify me.
          </Consent>
          <Consent required checked={s(sign, "authorize") === "Yes"} onChange={(v) => S("authorize")(v ? "Yes" : "")}>
            I understand that, if my application moves forward, Vanguard Truckers will ask me to sign separate disclosures authorizing
            checks of my driving record (MVR), PSP report, prior DOT employers, and drug and alcohol history, as required by the FMCSA.
          </Consent>
          <Consent required checked={s(sign, "esign") === "Yes"} onChange={(v) => S("esign")(v ? "Yes" : "")}>
            I agree to use an electronic signature. Typing my name below is as legally binding as an ink signature.
          </Consent>
          <Text
            label="Type your full name to sign"
            required
            wide
            placeholder={`${s(personal, "first")} ${s(personal, "last")}`}
            value={s(sign, "signature")}
            onChange={S("signature")}
          />
          <Text label="Date" value={new Date().toLocaleDateString("en-US")} onChange={() => {}} readOnly />
        </div>
      </div>
    </div>,
  ];

  if (status === "done") {
    return (
      <div className="flex min-h-[480px] flex-col items-center justify-center rounded-lg border border-line bg-white p-10 text-center shadow-soft">
        <CheckCircle2 className="size-16 text-brand" />
        <h2 className="mt-6 font-display text-3xl font-extrabold">Application submitted</h2>
        <p className="mt-3 max-w-md text-muted">
          Thank you, {s(personal, "first")}. A Vanguard recruiter will call you within 24 hours to go over next steps.
        </p>
        <Link href="/" className="mt-8 rounded-md bg-brand-dark px-7 py-3.5 font-semibold text-white hover:bg-brand-darker">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div ref={top} className="grid scroll-mt-28 gap-8 lg:grid-cols-[260px_1fr]">
      {/* section list */}
      <aside className="hidden lg:block">
        <ol className="sticky top-28 space-y-1">
          {A.SECTIONS.map((name, i) => {
            const done = i < step || (i <= maxStep && i !== step);
            return (
              <li key={name}>
                <button
                  type="button"
                  disabled={i > maxStep}
                  onClick={() => i < step ? go(i) : valid() && go(i)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-semibold transition ${
                    i === step ? "bg-mint text-brand-darker" : i <= maxStep ? "text-fg/80 hover:bg-soft" : "text-fg/35"
                  }`}
                >
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${
                      i === step ? "bg-brand-dark text-white" : done ? "bg-brand text-white" : "border border-line"
                    }`}
                  >
                    {done ? <Check className="size-3.5" /> : i + 1}
                  </span>
                  {name}
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        <div className="border-b border-line bg-soft px-6 py-4 md:px-8">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="font-semibold text-muted">
              {pct}% completed ({step} of {total} sections)
            </span>
            <span className="text-muted lg:hidden">
              Step {step + 1}: {A.SECTIONS[step]}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${Math.max(pct, 3)}%` }} />
          </div>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (step < total - 1) {
              if (valid()) go(step + 1);
            } else submit();
          }}
        >
          <div className="px-6 py-8 md:px-8">
            <h2 className="mb-6 font-display text-2xl font-extrabold">{A.SECTIONS[step]}</h2>
            <div ref={panel}>{views[step]}</div>
            {error && <p className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}
            {status === "failed" && (
              <p className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                We couldn&apos;t submit your application right now. Please try again in a minute or call {contact.phone}.
              </p>
            )}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line bg-navy px-6 py-4 md:px-8">
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 font-semibold text-fg hover:bg-white/90">
                <ArrowLeft className="size-4" /> Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-md bg-brand-hi px-6 py-2.5 font-semibold text-navy hover:bg-brand disabled:opacity-60"
            >
              {status === "sending" && <Loader2 className="size-4 animate-spin" />}
              {step === 0 ? "Start Application" : step < total - 1 ? "Next" : "Submit Application"}
              {status !== "sending" && step < total - 1 && <ArrowRight className="size-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
