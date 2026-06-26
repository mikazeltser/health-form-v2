export interface QItem {
  question: string;
  answer: string;
  detail?: string;
}

export interface PersonalData {
  firstName: string;
  lastName: string;
  idNumber: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  occupation: string;
  employer: string;
  gender: string;
}

export function buildEmailHtml(
  personal: PersonalData,
  general: QItem[],
  medical: QItem[],
  submittedAt: Date
): string {
  const dateStr = submittedAt.toLocaleString("he-IL", {
    timeZone: "Asia/Jerusalem",
    dateStyle: "full",
    timeStyle: "short",
  });

  const genderLabel = personal.gender === "male" ? "זכר" : "נקבה";

  const personalRow = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 16px;font-weight:700;color:#0f1f45;background:#f7f9fc;border:1px solid #dde5f8;width:150px;font-size:13px;white-space:nowrap">${label}</td>
      <td style="padding:10px 16px;border:1px solid #dde5f8;font-size:13px;color:#2d3a5a">${value || "—"}</td>
    </tr>`;

  const yesColor  = "#fff3cd";
  const yesBorder = "#e8b420";
  const noColor   = "#f0fdf4";
  const noBorder  = "#86efac";

  const qRow = (q: QItem, index: number) => {
    const isYes = q.answer === "כן";
    const bg    = index % 2 === 0 ? "#ffffff" : "#f9fafc";
    return `
    <tr style="background:${bg}">
      <td style="padding:10px 16px;border:1px solid #dde5f8;font-size:13px;color:#2d3a5a;direction:rtl;text-align:right">
        ${q.question}
        ${q.detail ? `<div style="margin-top:4px;font-size:12px;color:#6b7280;font-style:italic">פירוט: ${q.detail}</div>` : ""}
      </td>
      <td style="padding:10px 16px;border:1px solid #dde5f8;text-align:center;white-space:nowrap">
        <span style="display:inline-block;padding:3px 12px;border-radius:20px;font-size:12px;font-weight:700;
          background:${isYes ? yesColor : noColor};
          border:1px solid ${isYes ? yesBorder : noBorder};
          color:${isYes ? "#92600a" : "#166534"}">
          ${q.answer}
        </span>
      </td>
    </tr>`;
  };

  const yesCount = [...general, ...medical].filter(q => q.answer === "כן").length;
  const total    = general.length + medical.length;

  return `<!DOCTYPE html>
<html dir="rtl" lang="he">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>הצהרת בריאות חדשה</title>
</head>
<body style="margin:0;padding:0;background:#f0f2f7;font-family:Arial,sans-serif;direction:rtl">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f2f7;padding:32px 16px">
<tr><td align="center">
<table width="660" cellpadding="0" cellspacing="0" style="max-width:660px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dde5f8;box-shadow:0 4px 24px rgba(15,31,69,0.10)">

  <!-- ══ HEADER ══ -->
  <tr>
    <td style="background:linear-gradient(135deg,#0f1f45 0%,#1e3a6e 100%);padding:28px 32px">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <div style="display:inline-flex;align-items:center;gap:10px">
              <div style="width:36px;height:36px;border-radius:50%;border:2px solid #e8b420;display:flex;align-items:center;justify-content:center;text-align:center;line-height:36px;font-size:18px;color:#e8b420">✦</div>
            </div>
            <div style="color:#ffffff;font-size:22px;font-weight:800;margin-top:6px">הצהרת בריאות חדשה התקבלה</div>
            <div style="color:#a0b4d6;font-size:13px;margin-top:4px">${dateStr}</div>
          </td>
          <td style="text-align:left;vertical-align:top">
            <div style="color:#ffffff;font-size:17px;font-weight:800;text-align:left;line-height:1.3">מנורה<br/>מבטחים</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- ══ SUMMARY BADGES ══ -->
  <tr>
    <td style="background:#0f1f45;padding:0 32px 24px">
      <table cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-left:12px">
            <div style="background:rgba(255,255,255,0.12);border-radius:10px;padding:10px 18px;text-align:center;min-width:90px;display:inline-block">
              <div style="color:#e8b420;font-size:22px;font-weight:800">${total}</div>
              <div style="color:#a0b4d6;font-size:11px">שאלות</div>
            </div>
          </td>
          <td style="padding-left:12px">
            <div style="background:rgba(255,255,255,0.12);border-radius:10px;padding:10px 18px;text-align:center;min-width:90px;display:inline-block">
              <div style="color:#f87171;font-size:22px;font-weight:800">${yesCount}</div>
              <div style="color:#a0b4d6;font-size:11px">תשובות "כן"</div>
            </div>
          </td>
          <td>
            <div style="background:rgba(255,255,255,0.12);border-radius:10px;padding:10px 18px;text-align:center;min-width:90px;display:inline-block">
              <div style="color:#86efac;font-size:22px;font-weight:800">${total - yesCount}</div>
              <div style="color:#a0b4d6;font-size:11px">תשובות "לא"</div>
            </div>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- ══ PERSONAL ══ -->
  <tr>
    <td style="padding:28px 32px 0">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
              <div style="width:32px;height:32px;background:#0f1f45;border-radius:8px;text-align:center;line-height:32px;font-size:16px;color:white">👤</div>
              <div>
                <div style="font-size:17px;font-weight:800;color:#0f1f45">פרטים אישיים</div>
                <div style="height:3px;width:48px;background:#e8b420;border-radius:2px;margin-top:3px"></div>
              </div>
            </div>
          </td>
        </tr>
      </table>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-radius:10px;overflow:hidden;border:1px solid #dde5f8">
        ${personalRow("שם פרטי", personal.firstName)}
        ${personalRow("שם משפחה", personal.lastName)}
        ${personalRow("תעודת זהות", personal.idNumber)}
        ${personalRow("תאריך לידה", personal.birthDate)}
        ${personalRow("טלפון", personal.phone)}
        ${personalRow('דוא"ל', personal.email)}
        ${personalRow("כתובת", personal.address)}
        ${personalRow("מקצוע", personal.occupation)}
        ${personal.employer ? personalRow("מעסיק", personal.employer) : ""}
        ${personalRow("מין", genderLabel)}
      </table>
    </td>
  </tr>

  <!-- ══ GENERAL Q ══ -->
  <tr>
    <td style="padding:28px 32px 0">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        <div style="width:32px;height:32px;background:#0f1f45;border-radius:8px;text-align:center;line-height:32px;font-size:16px;color:white">❓</div>
        <div>
          <div style="font-size:17px;font-weight:800;color:#0f1f45">שאלות כלליות</div>
          <div style="height:3px;width:48px;background:#e8b420;border-radius:2px;margin-top:3px"></div>
        </div>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #dde5f8;border-radius:10px;overflow:hidden">
        <tr style="background:#0f1f45">
          <th style="padding:10px 16px;color:#ffffff;font-size:13px;font-weight:700;text-align:right;border:1px solid #1e3a6e">שאלה</th>
          <th style="padding:10px 16px;color:#ffffff;font-size:13px;font-weight:700;text-align:center;width:80px;border:1px solid #1e3a6e">תשובה</th>
        </tr>
        ${general.map((q, i) => qRow(q, i)).join("")}
      </table>
    </td>
  </tr>

  <!-- ══ MEDICAL ══ -->
  <tr>
    <td style="padding:28px 32px 0">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        <div style="width:32px;height:32px;background:#0f1f45;border-radius:8px;text-align:center;line-height:32px;font-size:16px;color:white">🏥</div>
        <div>
          <div style="font-size:17px;font-weight:800;color:#0f1f45">מצב רפואי</div>
          <div style="height:3px;width:48px;background:#e8b420;border-radius:2px;margin-top:3px"></div>
        </div>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #dde5f8;border-radius:10px;overflow:hidden">
        <tr style="background:#0f1f45">
          <th style="padding:10px 16px;color:#ffffff;font-size:13px;font-weight:700;text-align:right;border:1px solid #1e3a6e">שאלה</th>
          <th style="padding:10px 16px;color:#ffffff;font-size:13px;font-weight:700;text-align:center;width:80px;border:1px solid #1e3a6e">תשובה</th>
        </tr>
        ${medical.map((q, i) => qRow(q, i)).join("")}
      </table>
    </td>
  </tr>

  <!-- ══ YES HIGHLIGHTS ══ -->
  ${yesCount > 0 ? `
  <tr>
    <td style="padding:28px 32px 0">
      <div style="background:#fffbeb;border:1px solid #e8b420;border-radius:12px;padding:18px 20px">
        <div style="font-size:14px;font-weight:800;color:#92600a;margin-bottom:12px">⚠️ סיכום תשובות "כן" — לתשומת לבך</div>
        ${[...general, ...medical].filter(q => q.answer === "כן").map(q => `
          <div style="margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid #fde68a">
            <div style="font-size:13px;font-weight:700;color:#0f1f45">${q.question}</div>
            ${q.detail ? `<div style="font-size:12px;color:#6b7280;margin-top:3px">פירוט: ${q.detail}</div>` : ""}
          </div>
        `).join("")}
      </div>
    </td>
  </tr>` : ""}

  <!-- ══ FOOTER ══ -->
  <tr>
    <td style="padding:24px 32px;background:#f7f9fc;border-top:1px solid #dde5f8;text-align:center;margin-top:28px">
      <div style="margin-top:0;color:#9aabbf;font-size:11px">המידע שלך מוגן ומאובטח. המידע ישמש אך ורק לצורך הערכת סיכונים וביטוח.</div>
      <div style="color:#9aabbf;font-size:11px;margin-top:4px">© מנורה מבטחים בע"מ. כל הזכויות שמורות.</div>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`;
}
