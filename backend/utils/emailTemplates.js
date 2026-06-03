const dayjs = require('dayjs');

const lateFineMail = ({ employeeName, date, amount, totalLatesThisMonth }) => ({
  subject: `Snack Fund — Late Fine for ${dayjs(date).format('DD MMM YYYY')}`,
  html: `
    <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
      <h2 style="color:#ef4444;margin-bottom:4px;">⏰ Late Fine Issued</h2>
      <p style="color:#6b7280;font-size:13px;margin-top:0;">Snack Fund Automated Notification</p>
      <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
      <p style="font-size:15px;">Hi <strong>${employeeName}</strong>,</p>
      <p style="font-size:15px;">You were marked <strong>late</strong> on <strong>${dayjs(date).format('dddd, DD MMM YYYY')}</strong>.</p>
      <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:16px;margin:16px 0;text-align:center;">
        <p style="margin:0;font-size:13px;color:#6b7280;">Fine Amount</p>
        <p style="margin:4px 0 0;font-size:32px;font-weight:900;color:#ef4444;">₹${amount}</p>
      </div>
      <p style="font-size:13px;color:#6b7280;">You have been late <strong>${totalLatesThisMonth}</strong> time(s) this month.</p>
      <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
      <p style="font-size:12px;color:#d1d5db;text-align:center;">Snack Fund System — Auto Notification</p>
    </div>
  `,
});

const weeklyAdminMail = ({ weekStart, weekEnd, summaryRows, grandTotal, inventoryBalance }) => {
  const tableRows = summaryRows.length > 0
    ? summaryRows.map(r => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #f3f4f6;">${r.name}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f3f4f6;font-family:monospace;">${r.empCode}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f3f4f6;text-align:center;">${r.days}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f3f4f6;text-align:center;color:#ef4444;font-weight:bold;">₹${r.total}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #f3f4f6;font-size:12px;color:#6b7280;">${r.dates.join(', ')}</td>
        </tr>
      `).join('')
    : `<tr><td colspan="5" style="padding:16px;text-align:center;color:#9ca3af;">No late entries this week 🎉</td></tr>`;

  return {
    subject: `Snack Fund Weekly Report — ${dayjs(weekStart).format('DD MMM')} to ${dayjs(weekEnd).format('DD MMM YYYY')}`,
    html: `
      <div style="font-family:sans-serif;max-width:640px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#1f2937;margin-bottom:4px;">📊 Weekly Snack Fund Report</h2>
        <p style="color:#6b7280;font-size:14px;margin-top:0;">
          ${dayjs(weekStart).format('DD MMM YYYY')} → ${dayjs(weekEnd).format('DD MMM YYYY')}
        </p>
        <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:#f9fafb;">
              <th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:#9ca3af;">Name</th>
              <th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:#9ca3af;">Code</th>
              <th style="padding:10px 12px;text-align:center;font-size:11px;text-transform:uppercase;color:#9ca3af;">Days Late</th>
              <th style="padding:10px 12px;text-align:center;font-size:11px;text-transform:uppercase;color:#9ca3af;">Fine</th>
              <th style="padding:10px 12px;text-align:left;font-size:11px;text-transform:uppercase;color:#9ca3af;">Dates</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
        <div style="display:flex;gap:12px;margin:16px 0;">
          <div style="flex:1;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:16px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#6b7280;">Week Collected</p>
            <p style="margin:4px 0 0;font-size:24px;font-weight:900;color:#16a34a;">₹${grandTotal}</p>
          </div>
          <div style="flex:1;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:16px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#6b7280;">Inventory Balance</p>
            <p style="margin:4px 0 0;font-size:24px;font-weight:900;color:#2563eb;">₹${inventoryBalance}</p>
          </div>
        </div>
        <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
        <p style="font-size:12px;color:#d1d5db;text-align:center;">Snack Fund System — Weekly Auto Report</p>
      </div>
    `,
  };
};

const monthlyPersonalMail = ({ employeeName, monthName, year, totalLates, totalFine, lateDates }) => ({
  subject: `Snack Fund — Your ${monthName} ${year} Summary`,
  html: `
    <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
      <h2 style="color:#1f2937;margin-bottom:4px;">📅 Monthly Summary</h2>
      <p style="color:#6b7280;font-size:13px;margin-top:0;">${monthName} ${year}</p>
      <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
      <p style="font-size:15px;">Hi <strong>${employeeName}</strong>,</p>
      ${totalLates === 0 ? `
        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:20px;margin:16px 0;text-align:center;">
          <p style="font-size:24px;margin:0;">🏆</p>
          <p style="font-size:16px;font-weight:bold;color:#16a34a;margin:8px 0 0;">Perfect Attendance!</p>
          <p style="font-size:13px;color:#6b7280;margin:4px 0 0;">You had zero late entries this month. Great work!</p>
        </div>
      ` : `
        <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:16px;margin:16px 0;">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span style="font-size:13px;color:#6b7280;">Times Late</span>
            <span style="font-size:15px;font-weight:bold;color:#ef4444;">${totalLates}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span style="font-size:13px;color:#6b7280;">Total Fine</span>
            <span style="font-size:15px;font-weight:bold;color:#ef4444;">₹${totalFine}</span>
          </div>
          <div style="border-top:1px solid #fecaca;margin-top:8px;padding-top:8px;">
            <p style="font-size:12px;color:#9ca3af;margin:0 0 4px;">Late on:</p>
            <p style="font-size:13px;color:#6b7280;margin:0;">${lateDates.join(', ')}</p>
          </div>
        </div>
      `}
      <hr style="border:none;border-top:1px solid #f3f4f6;margin:16px 0;"/>
      <p style="font-size:12px;color:#d1d5db;text-align:center;">Snack Fund System — Monthly Auto Summary</p>
    </div>
  `,
});

const thresholdWarningMail = ({ employeeName, monthName, lateCount, totalFine }) => ({
  subject: `Snack Fund — Late Warning for ${monthName}`,
  html: `
    <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #fca5a5;border-radius:12px;background:#fff7f7;">
      <h2 style="color:#dc2626;margin-bottom:4px;">⚠️ Punctuality Warning</h2>
      <p style="color:#6b7280;font-size:13px;margin-top:0;">Snack Fund Alert</p>
      <hr style="border:none;border-top:1px solid #fecaca;margin:16px 0;"/>
      <p style="font-size:15px;">Hi <strong>${employeeName}</strong>,</p>
      <p style="font-size:15px;">You have been marked late <strong style="color:#dc2626;">${lateCount} times</strong> this month (${monthName}).</p>
      <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:16px;margin:16px 0;text-align:center;">
        <p style="margin:0;font-size:13px;color:#6b7280;">Total Fine This Month</p>
        <p style="margin:4px 0 0;font-size:28px;font-weight:900;color:#dc2626;">₹${totalFine}</p>
      </div>
      <p style="font-size:13px;color:#6b7280;">Please make sure to arrive on time to avoid further fines.</p>
      <hr style="border:none;border-top:1px solid #fecaca;margin:16px 0;"/>
      <p style="font-size:12px;color:#d1d5db;text-align:center;">Snack Fund System — Auto Alert</p>
    </div>
  `,
});

const punctualityMail = ({ employeeName, monthName, year }) => ({
  subject: `Snack Fund — Perfect Attendance in ${monthName} ${year} 🏆`,
  html: `
    <div style="font-family:sans-serif;max-width:500px;margin:auto;padding:24px;border:1px solid #bbf7d0;border-radius:12px;background:#f0fdf4;">
      <h2 style="color:#16a34a;margin-bottom:4px;">🏆 Perfect Attendance!</h2>
      <p style="color:#6b7280;font-size:13px;margin-top:0;">Snack Fund Recognition</p>
      <hr style="border:none;border-top:1px solid #bbf7d0;margin:16px 0;"/>
      <p style="font-size:15px;">Hi <strong>${employeeName}</strong>,</p>
      <p style="font-size:15px;">Congratulations! You had <strong style="color:#16a34a;">zero late entries</strong> in <strong>${monthName} ${year}</strong>.</p>
      <div style="background:#dcfce7;border:1px solid #bbf7d0;border-radius:8px;padding:20px;margin:16px 0;text-align:center;">
        <p style="font-size:32px;margin:0;">⭐</p>
        <p style="font-size:16px;font-weight:bold;color:#16a34a;margin:8px 0 0;">Keep it up!</p>
        <p style="font-size:13px;color:#6b7280;margin:4px 0 0;">Your punctuality contributes to a better team.</p>
      </div>
      <hr style="border:none;border-top:1px solid #bbf7d0;margin:16px 0;"/>
      <p style="font-size:12px;color:#d1d5db;text-align:center;">Snack Fund System — Monthly Recognition</p>
    </div>
  `,
});

module.exports = {
  lateFineMail,
  weeklyAdminMail,
  monthlyPersonalMail,
  thresholdWarningMail,
  punctualityMail,
};