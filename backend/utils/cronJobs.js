require('dotenv').config();
const cron  = require('node-cron');
const dayjs = require('dayjs');
const { Op, fn, col } = require('sequelize');
const { LateEntry, Employee, WeeklySettlement } = require('../models');
const { sendMail } = require('./mailer');
const {
  lateFineMail,
  weeklyAdminMail,
  monthlyPersonalMail,
  thresholdWarningMail,
  punctualityMail,
} = require('./emailTemplates');

// ── Helper: get current inventory balance ────────────────────────────────────
const getInventoryBalance = async () => {
  const result = await LateEntry.findAll({
    attributes: [[fn('SUM', col('amount')), 'total']],
    raw: true,
  });
  const totalCollected = parseInt(result[0]?.total || 0);
  const settlements    = await WeeklySettlement.findAll();
  const totalSpent     = settlements.reduce((s, r) => s + (r.actualSpent || 0), 0);
  return totalCollected - totalSpent;
};

// ── Job 1: EOD late notifications — 6 PM every weekday ──────────────────────
const runEODLateNotifications = async () => {
  console.log('Running EOD late notifications...');
  const today      = dayjs().format('YYYY-MM-DD');
  const monthStart = dayjs().startOf('month').format('YYYY-MM-DD');
  const monthEnd   = dayjs().endOf('month').format('YYYY-MM-DD');

  const todayEntries = await LateEntry.findAll({
    where:   { date: today },
    include: [{ model: Employee, attributes: ['name', 'email'] }],
  });

  for (const entry of todayEntries) {
    const employee = entry.Employee;
    if (!employee || !employee.email) continue;

    const monthCount = await LateEntry.count({
      where: {
        EmployeeId: entry.EmployeeId,
        date: { [Op.between]: [monthStart, monthEnd] },
      },
    });

    const { subject, html } = lateFineMail({
      employeeName:        employee.name,
      date:                today,
      amount:              entry.amount,
      totalLatesThisMonth: monthCount,
    });

    await sendMail({ to: employee.email, subject, html });

    // Send threshold warning on exactly the 3rd late
    if (monthCount === 3) {
      const fineResult = await LateEntry.findAll({
        where: {
          EmployeeId: entry.EmployeeId,
          date: { [Op.between]: [monthStart, monthEnd] },
        },
        attributes: [[fn('SUM', col('amount')), 'total']],
        raw: true,
      });
      const totalFine = parseInt(fineResult[0]?.total || 0);

      const warning = thresholdWarningMail({
        employeeName: employee.name,
        monthName:    dayjs().format('MMMM'),
        lateCount:    monthCount,
        totalFine,
      });
      await sendMail({ to: employee.email, subject: warning.subject, html: warning.html });
      console.log(`Threshold warning sent to ${employee.name}`);
    }
  }

  console.log(`EOD notifications done — ${todayEntries.length} entries processed`);
};

// ── Job 2: Weekly admin report — every Monday 8 AM ──────────────────────────
const runWeeklyAdminReport = async () => {
  console.log('Running weekly admin report...');
  const weekStart = dayjs().subtract(1, 'week').startOf('week').add(1, 'day');
  const weekEnd   = weekStart.add(6, 'day');

  const entries = await LateEntry.findAll({
    where: {
      date: {
        [Op.between]: [
          weekStart.format('YYYY-MM-DD'),
          weekEnd.format('YYYY-MM-DD'),
        ],
      },
    },
    include: [{ model: Employee, attributes: ['name', 'empCode'] }],
    order:   [['date', 'ASC']],
  });

  const summaryMap = {};
  entries.forEach(e => {
    const id = e.EmployeeId;
    if (!summaryMap[id]) {
      summaryMap[id] = {
        name:    e.Employee.name,
        empCode: e.Employee.empCode,
        days:    0,
        total:   0,
        dates:   [],
      };
    }
    summaryMap[id].days  += 1;
    summaryMap[id].total += e.amount;
    summaryMap[id].dates.push(dayjs(e.date).format('DD MMM (ddd)'));
  });

  const summaryRows      = Object.values(summaryMap);
  const grandTotal       = summaryRows.reduce((s, r) => s + r.total, 0);
  const inventoryBalance = await getInventoryBalance();

  const { subject, html } = weeklyAdminMail({
    weekStart:        weekStart.format('YYYY-MM-DD'),
    weekEnd:          weekEnd.format('YYYY-MM-DD'),
    summaryRows,
    grandTotal,
    inventoryBalance,
  });

  await sendMail({ to: process.env.ADMIN_EMAIL, subject, html });
  console.log('Weekly admin report sent');
};

// ── Job 3: Monthly personal summary — 1st of every month 8 AM ───────────────
const runMonthlySummary = async () => {
  console.log('Running monthly personal summary...');
  const lastMonth  = dayjs().subtract(1, 'month');
  const monthName  = lastMonth.format('MMMM');
  const year       = lastMonth.year();
  const monthStart = lastMonth.startOf('month').format('YYYY-MM-DD');
  const monthEnd   = lastMonth.endOf('month').format('YYYY-MM-DD');

  const employees = await Employee.findAll({
    where:      { active: true },
    attributes: ['id', 'name', 'email'],
  });

  for (const emp of employees) {
    if (!emp.email) continue;

    const entries = await LateEntry.findAll({
      where: {
        EmployeeId: emp.id,
        date: { [Op.between]: [monthStart, monthEnd] },
      },
      order: [['date', 'ASC']],
    });

    const totalLates = entries.length;
    const totalFine  = entries.reduce((s, e) => s + e.amount, 0);
    const lateDates  = entries.map(e => dayjs(e.date).format('DD MMM (ddd)'));

    const { subject, html } = monthlyPersonalMail({
      employeeName: emp.name,
      monthName,
      year,
      totalLates,
      totalFine,
      lateDates,
    });

    await sendMail({ to: emp.email, subject, html });
  }

  console.log(`Monthly summaries sent to ${employees.length} employees`);
};

// ── Job 4: Punctuality appreciation — last day of month 6 PM ────────────────
const runPunctualityAppreciation = async () => {
  console.log('Running punctuality appreciation...');
  const monthStart = dayjs().startOf('month').format('YYYY-MM-DD');
  const monthEnd   = dayjs().endOf('month').format('YYYY-MM-DD');
  const monthName  = dayjs().format('MMMM');
  const year       = dayjs().year();

  const lateIds = (await LateEntry.findAll({
    where:      { date: { [Op.between]: [monthStart, monthEnd] } },
    attributes: ['EmployeeId'],
    group:      ['EmployeeId'],
  })).map(e => e.EmployeeId);

  const punctualEmployees = await Employee.findAll({
    where: {
      active: true,
      ...(lateIds.length > 0 ? { id: { [Op.notIn]: lateIds } } : {}),
    },
    attributes: ['id', 'name', 'email'],
  });

  for (const emp of punctualEmployees) {
    if (!emp.email) continue;
    const { subject, html } = punctualityMail({ employeeName: emp.name, monthName, year });
    await sendMail({ to: emp.email, subject, html });
  }

  console.log(`Appreciation emails sent to ${punctualEmployees.length} employees`);
};

// ── Schedule all jobs ────────────────────────────────────────────────────────
const startAllCronJobs = () => {
  // 6 PM every weekday
  cron.schedule('0 18 * * 1-5', () => {
    runEODLateNotifications().catch(console.error);
  });

  // Monday 8 AM
  cron.schedule('0 8 * * 1', () => {
    runWeeklyAdminReport().catch(console.error);
  });

  // 1st of every month 8 AM
  cron.schedule('0 8 1 * *', () => {
    runMonthlySummary().catch(console.error);
  });

  // Last day of month 6 PM
  cron.schedule('0 18 28-31 * *', () => {
    const tomorrow = dayjs().add(1, 'day');
    if (tomorrow.date() === 1) {
      runPunctualityAppreciation().catch(console.error);
    }
  });
  console.log('✅ All cron jobs scheduled');
};

module.exports = {
  startAllCronJobs,
  runEODLateNotifications,
  runWeeklyAdminReport,
  runMonthlySummary,
  runPunctualityAppreciation,
};